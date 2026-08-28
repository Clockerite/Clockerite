export function json(data, status = 200, requestId = crypto.randomUUID()) {
  return Response.json(data, {
    status,
    headers: {
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      "X-Request-Id": requestId,
    },
  });
}

export function error(code, message, status, requestId, details) {
  return json({ error: { code, message, request_id: requestId, ...(details ? { details } : {}) } }, status, requestId);
}
