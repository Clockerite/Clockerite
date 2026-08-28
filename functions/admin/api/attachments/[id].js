import { error } from "../../../_shared/http.js";

export async function onRequestGet({ env, params }) {
  const requestId = crypto.randomUUID();
  if (!env.MAIL_DB || !env.MAIL_ATTACHMENTS) return error("SERVICE_UNAVAILABLE", "Attachment storage is unavailable.", 503, requestId);

  const attachment = await env.MAIL_DB.prepare("SELECT object_key, original_name, media_type FROM attachments WHERE id = ?").bind(String(params.id)).first();
  if (!attachment) return error("NOT_FOUND", "Attachment not found.", 404, requestId);
  const object = await env.MAIL_ATTACHMENTS.get(attachment.object_key);
  if (!object || !("body" in object)) return error("NOT_FOUND", "Attachment not found.", 404, requestId);

  const filename = attachment.original_name.replace(/["\\\r\n]/g, "_");
  return new Response(object.body, {
    headers: {
      "Content-Type": attachment.media_type,
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
      "X-Request-Id": requestId,
    },
  });
}
