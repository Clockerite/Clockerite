import assert from "node:assert/strict";
import test from "node:test";
import { onRequestPost } from "../functions/api/contact.js";
import { requireAccess } from "../functions/_shared/access.js";
import { validateAttachments } from "../functions/_shared/attachments.js";
import { onRequest as protectAdmin } from "../functions/admin/_middleware.js";

function statement(database, sql) {
  return {
    args: [],
    bind(...args) { this.args = args; return this; },
    async first() { return { count: database.rateCount }; },
    async run() {
      if (sql.startsWith("INSERT INTO messages")) database.messages.push(this.args);
      if (sql.startsWith("INSERT INTO attachments")) database.attachments.push(this.args);
      if (sql.startsWith("DELETE FROM messages")) database.messages = database.messages.filter(([id]) => id !== this.args[0]);
      return { success: true };
    },
  };
}

function createDatabase(rateCount = 0) {
  const database = { messages: [], attachments: [], rateCount };
  database.prepare = (sql) => statement(database, sql);
  database.batch = async (statements) => Promise.all(statements.map((entry) => entry.run()));
  return database;
}

function createSubmission({ recipient = "support", attachment } = {}) {
  const form = new FormData();
  form.set("senderName", "Test Sender");
  form.set("senderEmail", "sender@example.com");
  form.set("recipient", recipient);
  form.set("subject", "Test subject");
  form.set("message", "A test message.");
  form.set("cf-turnstile-response", "test-token");
  if (attachment) form.append("files", attachment);
  return new Request("https://clockerite.com/api/contact", {
    method: "POST",
    headers: { "CF-Connecting-IP": "203.0.113.10", "Content-Length": "2048" },
    body: form,
  });
}

test("attachment validation uses content signatures rather than the supplied MIME type", async () => {
  const file = new File([new Uint8Array([0x25, 0x50, 0x44, 0x46, 0x2d, 0x31])], "report.exe", { type: "application/x-msdownload" });
  const result = await validateAttachments([file]);
  assert.equal(result.attachments[0].mediaType, "application/pdf");
  assert.equal(result.attachments[0].extension, "pdf");
});

test("binary content outside the allowlist is rejected", async () => {
  const file = new File([new Uint8Array([0x4d, 0x5a, 0, 1])], "image.png", { type: "image/png" });
  const result = await validateAttachments([file]);
  assert.match(result.error, /Only PNG/);
});

test("attachment count is limited before storage", async () => {
  const files = Array.from({ length: 6 }, (_, index) => new File(["text"], `file-${index}.txt`, { type: "text/plain" }));
  const result = await validateAttachments(files);
  assert.match(result.error, /no more than 5/);
});

test("contact submission stores an allowlisted inbox and private attachment metadata", async (t) => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => Response.json({ success: true, action: "contact_mail", hostname: "clockerite.com" });
  t.after(() => { globalThis.fetch = originalFetch; });

  const database = createDatabase();
  const objects = new Map();
  const env = {
    MAIL_DB: database,
    MAIL_ATTACHMENTS: { async put(key, value) { objects.set(key, value); }, async delete(key) { objects.delete(key); } },
    TURNSTILE_SECRET: "turnstile-secret",
    TURNSTILE_HOSTNAME: "clockerite.com",
    RATE_LIMIT_SECRET: "rate-limit-secret",
  };
  const response = await onRequestPost({
    request: createSubmission({ attachment: new File(["plain text"], "notes.txt", { type: "text/plain" }) }),
    env,
    waitUntil() {},
  });

  assert.equal(response.status, 201);
  assert.equal(database.messages.length, 1);
  assert.equal(database.messages[0][3], "support");
  assert.equal(database.attachments.length, 1);
  assert.equal(database.attachments[0][4], "text/plain");
  assert.equal(objects.size, 1);
});

test("arbitrary recipient values cannot select another inbox", async () => {
  const response = await onRequestPost({
    request: createSubmission({ recipient: "admin@example.com" }),
    env: { MAIL_DB: createDatabase(), TURNSTILE_SECRET: "secret", RATE_LIMIT_SECRET: "secret" },
    waitUntil() {},
  });
  assert.equal(response.status, 400);
  assert.equal((await response.json()).error.code, "VALIDATION_ERROR");
});

test("missing Turnstile proof is rejected without calling the verification service", async (t) => {
  const originalFetch = globalThis.fetch;
  let fetchCalled = false;
  globalThis.fetch = async () => { fetchCalled = true; throw new Error("unexpected verification request"); };
  t.after(() => { globalThis.fetch = originalFetch; });
  const request = createSubmission();
  const form = await request.formData();
  form.delete("cf-turnstile-response");
  const response = await onRequestPost({
    request: new Request(request.url, { method: "POST", headers: { "CF-Connecting-IP": "203.0.113.10", "Content-Length": "2048" }, body: form }),
    env: { MAIL_DB: createDatabase(), TURNSTILE_SECRET: "secret", RATE_LIMIT_SECRET: "secret" },
    waitUntil() {},
  });
  assert.equal(response.status, 400);
  assert.equal((await response.json()).error.code, "BOT_CHECK_FAILED");
  assert.equal(fetchCalled, false);
});

test("the rate limit rejects a sixth recent submission before storing it", async (t) => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => Response.json({ success: true, action: "contact_mail", hostname: "clockerite.com" });
  t.after(() => { globalThis.fetch = originalFetch; });
  const database = createDatabase(5);
  const response = await onRequestPost({
    request: createSubmission(),
    env: { MAIL_DB: database, TURNSTILE_SECRET: "secret", TURNSTILE_HOSTNAME: "clockerite.com", RATE_LIMIT_SECRET: "secret" },
    waitUntil() {},
  });
  assert.equal(response.status, 429);
  assert.equal(database.messages.length, 0);
});

test("admin access fails closed when Access configuration is absent", async () => {
  const result = await requireAccess({ request: new Request("https://clockerite.com/admin/api/messages"), env: {} });
  assert.equal(result.response.status, 401);
});

test("admin middleware rejects direct API requests before invoking a handler", async () => {
  let nextCalled = false;
  const response = await protectAdmin({
    request: new Request("https://clockerite.com/admin/api/messages"),
    env: {},
    data: {},
    next() { nextCalled = true; },
  });
  assert.equal(response.status, 401);
  assert.equal(nextCalled, false);
});

test("missing production bindings return a generic user-safe error", async () => {
  const response = await onRequestPost({ request: createSubmission(), env: {}, waitUntil() {} });
  const payload = await response.json();
  assert.equal(response.status, 503);
  assert.equal(payload.error.message, "Your message could not be sent. Please try again.");
  assert.doesNotMatch(JSON.stringify(payload), /\bD1\b|\bbinding\b|\bCloudflare\b|\bsecret\b|\benvironment\b/i);
});
