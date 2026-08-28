import { error, json } from "../../../_shared/http.js";

export async function onRequestPatch({ request, env, params }) {
  const requestId = crypto.randomUUID();
  if (!env.MAIL_DB) return error("SERVICE_UNAVAILABLE", "The mailbox database is not configured.", 503, requestId);
  if (request.headers.get("Origin") !== new URL(request.url).origin) return error("FORBIDDEN", "The request origin could not be verified.", 403, requestId);
  const body = await request.json().catch(() => null);
  if (!body || !["new", "open", "resolved", "archived"].includes(body.status)) return error("VALIDATION_ERROR", "Unknown message status.", 400, requestId);
  const result = await env.MAIL_DB.prepare("UPDATE messages SET status = ?, read_at = COALESCE(read_at, CURRENT_TIMESTAMP), updated_at = CURRENT_TIMESTAMP WHERE id = ?").bind(body.status, String(params.id)).run();
  if (!result.meta.changes) return error("NOT_FOUND", "Message not found.", 404, requestId);
  return json({ data: { updated: true } }, 200, requestId);
}
