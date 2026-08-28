# Clockerite Mail: deployment and Cloudflare setup

The repository contains the complete website-form path, private inbox API, private R2 attachment path, D1 migrations, and Cloudflare Access verification. These components fail closed until the Cloudflare resources below are attached.

## Implemented request paths

- `POST /api/contact`: public create-only endpoint. It validates the allowlisted `mail` or `support` destination, fields, Turnstile action/hostname, rate limit, and file signatures before writing anything.
- `GET /admin/api/messages?inbox=mail|support`: Access-protected inbox read.
- `PATCH /admin/api/messages/:id`: Access-protected status/read update with same-origin validation.
- `GET /admin/api/attachments/:id`: Access-protected private R2 download with `Content-Disposition: attachment`, `nosniff`, and no-store caching.
- `/admin/mail`: static dashboard shell whose page and APIs are covered by `/admin/*` Pages middleware and Cloudflare Access.

`public/_routes.json` limits Pages Functions invocation to `/api/*` and `/admin/*`; normal public browsing stays static.

## D1

Expected binding: `MAIL_DB`

Apply migrations in order:

1. `migrations/0001_mail.sql`
2. `migrations/0002_mail_attachments.sql`

The first creates messages and rate-limit indexes. The second creates attachment metadata only. File binaries never enter D1.

## R2

Expected private bucket binding: `MAIL_ATTACHMENTS`

Do not enable an R2 public development URL or custom public domain for this bucket. Object keys are generated as `messages/<message-id>/<attachment-id>.<validated-extension>`. The original filename is metadata for the authenticated dashboard only.

Supported types are PNG, JPEG, GIF, WebP, PDF, and UTF-8 plain text. Validation uses file signatures/content, not browser MIME alone. Limits are five files, 5 MB per file, and 10 MB total.

## Turnstile

- Public Astro build variable: `PUBLIC_TURNSTILE_SITE_KEY`
- Encrypted Pages secret: `TURNSTILE_SECRET`
- Server variable: `TURNSTILE_HOSTNAME=clockerite.com`
- Expected Turnstile action: `contact_mail`

The submit button remains disabled until Turnstile completes. Tokens are validated with Siteverify on the server and are reset after every attempt.

## Rate limiting

Encrypted Pages secret: `RATE_LIMIT_SECRET`

Use at least 32 random bytes. It HMAC-pseudonymizes `CF-Connecting-IP`; raw IP addresses are not stored. The current D1 guard allows five accepted messages per pseudonymized source in 15 minutes. Turnstile runs before the D1 rate-limit query, limiting bot-driven database usage.

## Cloudflare Access

Server variables:

- `ACCESS_TEAM_DOMAIN`, for example `team.cloudflareaccess.com`
- `ACCESS_AUD`, the application audience tag
- `ADMIN_EMAILS`, a comma-separated exact administrator email allowlist

Create a self-hosted Access application for `clockerite.com/admin/*`. Keep the edge policy and in-function JWT verification; the function validates the signature, issuer, audience, expiry, and exact email allowlist independently.

## Optional website-submission notifications

Binding: `MAIL_NOTIFICATIONS` (`send_email` binding)

Variable: `MAIL_NOTIFICATION_FROM=notifications@clockerite.com`

Configure the binding with one fixed verified `destination_address` and restrict the allowed sender to `notifications@clockerite.com`. The notification contains no private message body; it only says a stored Mail or Support message is waiting in the dashboard. Storage success does not depend on notification success.

## Direct incoming email

For the initial free architecture, configure Cloudflare Email Routing rules:

- `mail@clockerite.com` → your verified external destination mailbox
- `support@clockerite.com` → your verified external destination mailbox

This makes both addresses real receiving aliases without creating an email server. Direct emails are forwarded, not inserted into D1. Feeding direct MIME email into the dashboard would require a separate Email Worker, MIME parsing, attachment validation/storage, deduplication, and forwarding policy; that is intentionally not presented as complete.

## Local configuration

`wrangler.toml.example` documents all binding names without real IDs or private addresses. Copy it to `wrangler.toml` only after replacing placeholders. Keep `.dev.vars`, `.env`, secrets, and Wrangler local state out of Git.

## Security limitations and later work

- D1 rate limiting is an initial abuse guard, not an atomic globally serialized limiter. Use a Cloudflare Rate Limiting binding or Durable Object if abuse volume warrants it.
- Add a retention/deletion policy and audit events before expanding staff access.
- The current admin email allowlist grants both inboxes. Add server-side roles before granting Support-only staff access.
- R2 objects are private and served only as downloads, but malware scanning is not included. Keep the strict allowlist and avoid opening unknown files on unmanaged devices.
- Direct incoming email and website form submissions remain separate until a deliberate Email Worker integration is implemented.
