# IFOURHUB website

Next.js 14 (App Router) site for IFOURHUB, Taliparamba, Kannur. Dark graphite with the brand green, three.js scenes on the home page, and an admin dashboard for the product catalogue.

## Run locally

```
npm install
npm run dev
```

## Catalogue

- Products: `public/catalog.json` (departments, categories, products). Photos: `public/products/*.webp`, 800x800 on white.
- The website never shows prices. Every item has an "Enquire on WhatsApp" button with the item name filled in.
- Product fields: `id`, `c` (category index), `b` brand, `n` name, `d` details, `i` photo file, `st` (out, soon, res, sold), `h` hidden, `bh` battery health %, `gr` grade (Excellent, Very Good, Good), `w` warranty text.
- Pages are built from `catalog.json` at build time, so each publish from the dashboard triggers a new Vercel build.

## Admin

Open `/admin`. Staff log in with an email and password, edit items and photos, and press Publish. Publish makes one commit to this repository (`public/catalog.json` and any new photos), and Vercel redeploys in about a minute.

Set these in Vercel, Project, Settings, Environment Variables, then Redeploy:

| Name | Value |
| --- | --- |
| `ADMIN_EMAIL` | Login email. Several emails may be comma-separated. |
| `ADMIN_PASSWORD` | Login password. |
| `ADMIN_EMAIL_2` / `ADMIN_PASSWORD_2` ... `_5` | Optional extra logins. |
| `SESSION_SECRET` | At least 16 random characters. |
| `GITHUB_TOKEN` | Fine-grained token with Contents read and write on this repository only. |
| `GITHUB_REPO` | Optional, default `iamshebi/ifourhub`. |

Notes:
- Environment variable changes only take effect after a redeploy.
- Changing `SESSION_SECRET` signs everyone out and makes old notes and device details unreadable.
- When the GitHub token expires, Publish stops working. Create a new token and update `GITHUB_TOKEN`.
- Vercel Hobby is for non-commercial use. A shop website should run on a Pro plan or the client's own account.

### Admin notes

Shared notes for all admins, encrypted with `SESSION_SECRET` and stored in `data/admin-notes.enc`. Saving notes does not redeploy the site (`vercel.json` ignores changes under `data/`).

### Admin history

Lists every publish made from the dashboard, with who published, the time, each change, and the device (encrypted). Tell staff that the history records their device and IP address.

### Local test

`node tools/dev-server.js <copy-of-site>` runs a mock GitHub on port 8090. Test login: owner@test.local / Test-Pass-123. Never use real secrets there.
