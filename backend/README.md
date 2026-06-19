# Find Rats Backend

Find Rats works without a hosted backend. The live GitHub Pages version saves workbooks in the visitor's browser, exports Excel, and imports/exports JSON.

This folder adds an optional Cloudflare Workers + D1 backend for people who want workbook backup across browser sessions or devices.

## What The Backend Stores

- Workbook profile inputs.
- Selected verticals.
- Imported lead rows the user pasted.
- Workbook metadata such as name, id, and updated date.

Do not store sensitive private contact lists unless you are comfortable managing privacy, access, and deletion yourself.

## Endpoints

- `GET /api/health`
- `GET /api/workbooks`
- `POST /api/workbooks`
- `GET /api/workbooks/:id`
- `DELETE /api/workbooks/:id`

The frontend sends an anonymous device id in the `x-find-rats-owner` header. This keeps the MVP account-free, but it is not a replacement for real authentication.

## Cloudflare Setup

1. Create a D1 database named `find-rats-workbooks`.
2. Run `schema.sql` against that D1 database.
3. Copy `wrangler.toml.example` to `wrangler.toml`.
4. Replace `database_id` with your real D1 database id.
5. Deploy the Worker.
6. Paste the Worker URL into the Find Rats `Backup URL` field and press `Sync`.

## AI Messages

The public app should not ship with the owner's AI key in the browser. Good free-friendly options are:

- Keep deterministic templates as the default.
- Let users paste their own AI key locally if you add AI later.
- Add server-side rate limits before offering shared AI credits.
- Use a provider's free tier only for demos, not unlimited public usage.
