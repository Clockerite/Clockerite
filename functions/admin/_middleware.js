import { requireAccess } from "../_shared/access.js";

export async function onRequest(context) {
  const auth = await requireAccess(context);
  if (auth.response) return auth.response;
  context.data.identity = auth.identity;
  return context.next();
}
