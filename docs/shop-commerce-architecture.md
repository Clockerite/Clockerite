# Shop commerce architecture

The current Shop is a static storefront preview. Catalog browsing, search, filters, media galleries, and order summaries are functional in the browser. Payment, orders, entitlements, and downloads are intentionally not connected.

## Future purchase boundary

1. The browser submits only a product identifier to a protected server endpoint.
2. The server loads the canonical product and price; it never trusts a client-supplied amount, discount, role, or entitlement.
3. The server creates a checkout session with a legitimate payment provider using server-only credentials.
4. A signed provider webhook is verified, replay-protected, and handled idempotently before an order is marked paid.
5. The paid order grants a product entitlement to the authenticated customer or verified checkout email.
6. Download requests re-check the entitlement and return a short-lived signed R2 URL. Paid files are never placed at permanent public paths.

## Security and reliability requirements

- Store payment-provider, database, session, and R2 secrets only in Cloudflare server-side bindings or encrypted environment secrets.
- Rate-limit checkout creation and download issuance, validate schemas, cap body sizes, and return safe public errors.
- Use HttpOnly, Secure, SameSite cookies for account sessions and CSRF protection for state-changing browser requests.
- Keep webhook event IDs and order transitions unique so retries cannot create duplicate orders or entitlements.
- Use least-privilege database and object-storage bindings. The public catalog never receives write or listing access.
- Keep downloadable assets private, validate upload types and sizes, generate object keys server-side, and scan assets before release.
- Do not log payment payloads, secrets, private customer details, or signed download URLs unnecessarily.

Expected future records include Products, Orders, Entitlements, and processed Webhook Events. No database migration or payment-provider configuration is included in this visual pass.
