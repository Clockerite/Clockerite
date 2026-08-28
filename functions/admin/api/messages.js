import { error, json } from "../../_shared/http.js";

export async function onRequestGet({ request, env }) {
  const requestId = crypto.randomUUID();
  if (!env.MAIL_DB) return error("SERVICE_UNAVAILABLE", "Messages are temporarily unavailable.", 503, requestId);
  const url = new URL(request.url);
  const inbox = url.searchParams.get("inbox") ?? "mail";
  if (!["mail", "support"].includes(inbox)) return error("VALIDATION_ERROR", "Unknown inbox.", 400, requestId);
  const rows = await env.MAIL_DB.prepare("SELECT id, sender_name, sender_email, inbox, subject, body, created_at, read_at, status FROM messages WHERE inbox = ? ORDER BY created_at DESC, id DESC LIMIT 100").bind(inbox).all();
  const attachmentRows = await env.MAIL_DB.prepare("SELECT id, message_id, original_name, media_type, size_bytes FROM attachments WHERE message_id IN (SELECT id FROM messages WHERE inbox = ? ORDER BY created_at DESC, id DESC LIMIT 100) ORDER BY created_at, id").bind(inbox).all();
  const attachmentsByMessage = new Map();
  for (const attachment of attachmentRows.results) {
    const existing = attachmentsByMessage.get(attachment.message_id) ?? [];
    existing.push(attachment);
    attachmentsByMessage.set(attachment.message_id, existing);
  }
  const messages = rows.results.map((message) => ({ ...message, attachments: attachmentsByMessage.get(message.id) ?? [] }));
  return json({ data: messages }, 200, requestId);
}
