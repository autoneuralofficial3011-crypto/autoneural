# Deploying Autoneural

The site is a Vite/React SPA plus a small Express API. **There is no database** —
enquiries are emailed, and site content is served from
`artifacts/api-server/src/content/site-content.ts`.

## Local development

Two processes:

```bash
PORT=5001 pnpm --filter @workspace/api-server dev
```

```bash
pnpm --filter @workspace/autoneural dev
```

Vite proxies `/api` to `http://localhost:5001` (override with `API_PROXY_TARGET`).
Port 5001 rather than 5000 because macOS binds 5000 to the AirPlay receiver.

Without SMTP configured the API still accepts submissions: it logs them and
returns `delivered: false`, and the website offers the visitor a pre-filled
Gmail link so no enquiry is lost.

## Vercel

`vercel.json` at the repo root wires everything up:

| Piece | How it deploys |
| --- | --- |
| Website | Static build → `artifacts/autoneural/dist/public` |
| API | `api/[...path].ts` serverless function wrapping the Express app |
| Routing | `/api/*` → function, everything else → `index.html` (SPA) |

Deploy:

```bash
vercel deploy
```

```bash
vercel deploy --prod
```

### Environment variables

Set these in **Vercel → Project → Settings → Environment Variables**. All are
optional for the site to render; they are required for enquiry emails to be
delivered.

| Variable | Example | Notes |
| --- | --- | --- |
| `SMTP_HOST` | `smtp.gmail.com` | |
| `SMTP_PORT` | `465` | 465 uses TLS; 587 uses STARTTLS |
| `SMTP_USER` | `autoneural.official3011@gmail.com` | The sending mailbox |
| `SMTP_PASS` | *app password* | **Never** the account password — create a Google App Password |
| `MAIL_TO` | `priyanshumaity.tech@gmail.com,autoneural.official3011@gmail.com,official@autoneural.in` | Comma-separated recipients. Defaults to these three if unset. |
| `MAIL_FROM` | `Autoneural <autoneural.official3011@gmail.com>` | Optional; defaults to `SMTP_USER` |

For Gmail you must have 2-step verification on the account, then generate an
App Password at <https://myaccount.google.com/apppasswords>. Paste that value —
not your login password — into `SMTP_PASS`.

Enquiries arrive with `Reply-To` set to the visitor, so replying from the inbox
goes straight back to them.

### Custom domain

Add `autoneural.in` under **Settings → Domains** and point the DNS records
Vercel shows you at your registrar. `index.html` already declares
`https://autoneural.in/` as the canonical URL.

## Hostinger (shared hosting)

Hostinger runs Apache + PHP, not Node, so the forms are served by small PHP
handlers that speak the **same JSON contract** as the Express API. The React app
is byte-for-byte the same code — it just talks to PHP instead of Node.

Build the upload package:

```bash
pnpm --filter @workspace/scripts run build:hostinger
```

That produces `deploy/hostinger/autoneural-hostinger.zip` containing:

| Path | What it is |
| --- | --- |
| `index.html`, `assets/…` | the compiled site |
| `api/leads.php` | enquiry form handler → emails the three addresses |
| `api/subscribers.php` | newsletter handler |
| `api/_shared.php` | validation + mail helpers |
| `.htaccess` | HTTPS redirect, SPA routing, form routes, caching, security headers |
| `storage/.htaccess` | blocks web access to the local submission log |

The build sets `VITE_CONTENT_API=off`, so the site renders its bundled content
instead of calling the Node-only content endpoints.

### Upload steps

1. hPanel → **Files → File Manager** → open `public_html`.
2. Delete the old contents (keep any `.well-known` folder if one exists).
3. **Upload** `autoneural-hostinger.zip`, then right-click → **Extract** into `public_html`.
4. Confirm `.htaccess` is present — File Manager hides dotfiles until you enable
   **Settings → Show hidden files**. Without it, `/website-development` and the
   other routes will 404.
5. hPanel → **Advanced → PHP Configuration**: PHP 8.1 or newer.

### Verifying the form on Hostinger

```bash
curl -s -X POST https://autoneural.in/api/leads -H 'Content-Type: application/json' -d '{"name":"Test","email":"you@example.com","phone":"+91 98765 43210","service":"Website development","message":"Checking the live form works."}'
```

- `{"reference":"AN-…","delivered":true}` → mail sent to all three addresses.
- `"delivered":false` → PHP accepted it but `mail()` failed. The submission is
  still saved to `storage/submissions.log`, and the website shows the visitor a
  pre-filled Gmail link so the enquiry is not lost. Fix it by checking hPanel →
  **Emails**, and make sure `MAIL_FROM_ADDRESS` in `api/_shared.php`
  (`noreply@autoneural.in`) is on a domain whose DNS/SPF is at Hostinger.
- `404` → `.htaccess` did not upload, or mod_rewrite is off.

Then submit the real form at `https://autoneural.in/contact` and confirm the
email arrives.

## Editing site content

Stats, services, testimonials, projects, FAQs, and insight posts all live in
`artifacts/api-server/src/content/site-content.ts`. Edit that file and redeploy;
the website picks the changes up with no component edits.

The same content is mirrored in
`artifacts/autoneural/src/lib/content-fallbacks.ts` so the site renders fully
even before the API responds. Keep the two roughly in sync when you make
substantial edits.
