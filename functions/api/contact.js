import { error, json } from "../_shared/http.js";
import { validateAttachments } from "../_shared/attachments.js";

const INBOXES = new Map([["mail", "mail"], ["support", "support"]]);
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function hashIp(ip, secret) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const signature = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(ip));
  return [...new Uint8Array(signature)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function verifyTurnstile(token, request, env) {
  if (!token) return false;
  const body = new FormData();
  body.set("secret", env.TURNSTILE_SECRET);
  body.set("response", token);
  body.set("remoteip", request.headers.get("CF-Connecting-IP") ?? "");
  const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body });
  if (!response.ok) return false;
  const result = await response.json();
  return result.success === true
    && result.action === "contact_mail"
    && (!env.TURNSTILE_HOSTNAME || result.hostname === env.TURNSTILE_HOSTNAME);
}

async function storeAttachments(env, messageId, attachments) {
  const storedKeys = [];
  const rows = [];
  try {
    for (const attachment of attachments) {
      const attachmentId = crypto.randomUUID();
      const objectKey = `messages/${messageId}/${attachmentId}.${attachment.extension}`;
      await env.MAIL_ATTACHMENTS.put(objectKey, attachment.buffer, {
        httpMetadata: { contentType: attachment.mediaType, contentDisposition: "attachment" },
        customMetadata: { messageId, attachmentId },
        sha256: attachment.sha256Bytes,
      });
      storedKeys.push(objectKey);
      rows.push(env.MAIL_DB.prepare("INSERT INTO attachments (id, message_id, object_key, original_name, media_type, size_bytes, sha256) VALUES (?, ?, ?, ?, ?, ?, ?)")
        .bind(attachmentId, messageId, objectKey, attachment.originalName, attachment.mediaType, attachment.size, attachment.sha256));
    }
    if (rows.length) await env.MAIL_DB.batch(rows);
  } catch (cause) {
    await Promise.allSettled(storedKeys.map((key) => env.MAIL_ATTACHMENTS.delete(key)));
    throw cause;
  }
}

export async function onRequestPost({ request, env, waitUntil }) {
  const requestId = crypto.randomUUID();
  if (!env.MAIL_DB || !env.TURNSTILE_SECRET || !env.RATE_LIMIT_SECRET) return error("SERVICE_UNAVAILABLE", "Your message could not be sent. Please try again.", 503, requestId);
  const contentType = request.headers.get("Content-Type") ?? "";
  const contentLength = Number(request.headers.get("Content-Length"));
  if (!contentType.toLowerCase().startsWith("multipart/form-data;")) return error("UNSUPPORTED_MEDIA_TYPE", "This endpoint expects a form submission.", 415, requestId);
  if (!Number.isFinite(contentLength) || contentLength <= 0) return error("LENGTH_REQUIRED", "The request size could not be verified.", 411, requestId);
  if (contentLength > 12_000_000) return error("PAYLOAD_TOO_LARGE", "The message and attachments are too large.", 413, requestId);

  try {
    const form = await request.formData();
    if (String(form.get("website") ?? "")) return json({ data: { accepted: true } }, 202, requestId);

    const attachmentResult = await validateAttachments([...form.getAll("images"), ...form.getAll("files")]);
    if (attachmentResult.error) return error("ATTACHMENT_VALIDATION_ERROR", attachmentResult.error, 400, requestId);
    const attachments = attachmentResult.attachments;
    if (attachments.length && !env.MAIL_ATTACHMENTS) return error("SERVICE_UNAVAILABLE", "Your message could not be sent. Please try again.", 503, requestId);

    const senderName = String(form.get("senderName") ?? "").trim();
    const senderEmail = String(form.get("senderEmail") ?? "").trim().toLowerCase();
    const recipient = String(form.get("recipient") ?? "").trim().toLowerCase();
    const subject = String(form.get("subject") ?? "").trim();
    const message = String(form.get("message") ?? "").trim();
    const token = String(form.get("cf-turnstile-response") ?? "");
    const inbox = INBOXES.get(recipient);
    const invalid = [];
    if (!senderName || senderName.length > 100) invalid.push({ field: "senderName", reason: "must be 1–100 characters" });
    if (!EMAIL.test(senderEmail) || senderEmail.length > 254) invalid.push({ field: "senderEmail", reason: "must be a valid email address" });
    if (!inbox) invalid.push({ field: "recipient", reason: "must be an available inbox" });
    if (!subject || subject.length > 200) invalid.push({ field: "subject", reason: "must be 1–200 characters" });
    if (!message || message.length > 10000) invalid.push({ field: "message", reason: "must be 1–10,000 characters" });
    if (invalid.length) return error("VALIDATION_ERROR", "Please check the highlighted message fields.", 400, requestId, invalid);
    if (!(await verifyTurnstile(token, request, env))) return error("BOT_CHECK_FAILED", "The security check expired or could not be verified. Please try again.", 400, requestId);

    const ipHash = await hashIp(request.headers.get("CF-Connecting-IP") ?? "unknown", env.RATE_LIMIT_SECRET);
    const recent = await env.MAIL_DB.prepare("SELECT COUNT(*) AS count FROM messages WHERE ip_hash = ? AND created_at > datetime('now', '-15 minutes')").bind(ipHash).first();
    if ((recent?.count ?? 0) >= 5) return error("RATE_LIMITED", "Too many messages were submitted. Please try again later.", 429, requestId);

    const id = crypto.randomUUID();
    await env.MAIL_DB.prepare("INSERT INTO messages (id, sender_name, sender_email, inbox, subject, body, ip_hash) VALUES (?, ?, ?, ?, ?, ?, ?)").bind(id, senderName, senderEmail, inbox, subject, message, ipHash).run();
    try {
      await storeAttachments(env, id, attachments);
    } catch {
      await env.MAIL_DB.prepare("DELETE FROM messages WHERE id = ?").bind(id).run();
      return error("STORAGE_ERROR", "Your message could not be sent. Please try again.", 500, requestId);
    }

    if (env.MAIL_NOTIFICATIONS && env.MAIL_NOTIFICATION_FROM) {
      waitUntil(env.MAIL_NOTIFICATIONS.send({
        to: null,
        from: env.MAIL_NOTIFICATION_FROM,
        subject: `New Clockerite ${inbox === "support" ? "support" : "mail"} message`,
        text: `A new ${inbox} message was stored securely. Sign in to the Clockerite Mail dashboard to review it.`,
      }).catch(() => undefined));
    }
    return json({ data: { accepted: true } }, 201, requestId);
  } catch {
    return error("INTERNAL_ERROR", "Your message could not be sent. Please try again.", 500, requestId);
  }
}

export function onRequest() {
  return error("METHOD_NOT_ALLOWED", "This endpoint only accepts message submissions.", 405, crypto.randomUUID());
}
