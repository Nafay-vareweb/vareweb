# Deploying the API layer + Blog CMS to Hostinger

This covers everything added on top of the existing Next.js site: the `/api/*`
form endpoints (contact/appointments/newsletter/mockup/careers → GHL + email +
database), and the `/admin` blog CMS (MySQL via Prisma, JWT-based login,
image uploads to local disk). Nothing here changes how the rest of the site
is built or deployed — this only adds the pieces that were missing.

## 1. Create the MySQL database

In hPanel: **Databases → MySQL Databases** → create a new database, a new
database user, and attach the user to the database with all privileges.
Note down the **database name**, **username**, **password**, and the
**host** hPanel shows you (usually `localhost` if the Node app and MySQL run
on the same VPS — which is the case here, since `Caddyfile` at the repo root
already reverse-proxies to `localhost:3000`, meaning the app runs as a
persistent Node process on the same machine).

If the app and MySQL end up on different hosts, enable **Remote MySQL** for
that database in hPanel and allow the app server's IP (or `%` if you're not
worried about restricting by IP — less secure, but common on a single VPS).

## 2. Set environment variables

Copy `.env.example` to `.env` on the server and fill in real values:

```bash
cp .env.example .env
```

- `DATABASE_URL` — `mysql://USERNAME:PASSWORD@HOST:3306/DATABASE_NAME` from step 1.
- `JWT_SECRET` — generate one with `openssl rand -base64 32`. This signs the
  admin login session; treat it like a password.
- `ADMIN_EMAIL` / `ADMIN_PASSWORD` / `ADMIN_NAME` — used once by the seed
  script below to create your first (and, for now, only) admin login. You
  can change the password later by re-running the seed script with a new
  `ADMIN_PASSWORD`.
- `SMTP_*` — same SMTP credentials you'd have used before; the notification
  emails on form submissions are unchanged.
- `GHL_WEBHOOK_URL` — **this replaces `NEXT_PUBLIC_GHL_WEBHOOK_URL`.** The
  webhook call now happens server-side inside the `/api/*` routes instead of
  from the browser, so this must NOT have the `NEXT_PUBLIC_` prefix. If you
  had `NEXT_PUBLIC_GHL_WEBHOOK_URL` set anywhere (hosting dashboard, PM2
  ecosystem file, etc.), remove it and set `GHL_WEBHOOK_URL` instead.

`.env` is already gitignored — it never gets committed, so this step has to
happen on the server (and separately in your local dev environment) every
time you provision a new environment.

## 3. Install, generate, and migrate

```bash
npm install               # also runs `prisma generate` via postinstall
npx prisma migrate dev --name init   # first time only, from a machine that can reach the DB
```

`prisma migrate dev` creates `prisma/migrations/` with real migration files
and applies them — commit that folder to git. On every subsequent deploy,
run:

```bash
npx prisma migrate deploy
```

instead (this applies pending migrations without prompting or regenerating
history — the right command for a production server). If you'd rather skip
migration history entirely for this single-admin, low-traffic site, `npx
prisma db push` also works and is simpler, but you lose the ability to see
what schema changes happened when.

## 4. Create your admin login

```bash
npm run seed:admin
```

This reads `ADMIN_EMAIL` / `ADMIN_PASSWORD` / `ADMIN_NAME` from `.env` and
creates (or updates, if it already exists) that admin user. Log in at
`/admin/login` afterward.

## 5. Build and run

```bash
npm run build
npm run start   # next start, listens on port 3000 — matches the Caddyfile
```

Run this under a process manager (PM2, systemd, or whatever you're already
using) so it survives reboots and restarts on crash — the same way you'd run
any other persistent Node app. `Caddyfile` at the repo root already reverse
-proxies to `localhost:3000`, so no web server config changes are needed.

## 6. Uploaded images persist on local disk — don't wipe them on deploy

Uploaded images (blog content images, featured images, author avatars) are
written to `public/uploads/` on the server's filesystem, not to any external
storage. This only works because the app is a persistent process with a
writable disk (confirmed — this would silently lose every uploaded image on
Vercel or any other serverless host).

**Important:** whatever deploy process you use (git pull, rsync, CI/CD)
must not delete or replace `public/uploads/` on each deploy. A plain `git
pull` in place is safe (the folder is gitignored, so git won't touch it). If
your deploy process does a full re-clone or wipes the working directory,
either switch to an in-place pull, or move `public/uploads/` outside the
deploy directory and symlink it back in before each deploy.

## 7. Verify end to end

1. Visit `/admin/login`, sign in.
2. `/admin/authors` → create an author with an avatar, bio, and at least one
   social link.
3. `/admin/blogs` → New Post → add a title, insert a couple of paragraph
   blocks and at least one image block (this is the "image on any line"
   flow — click the `+` between any two blocks), assign the author, hit
   Publish.
4. Visit `/blog/<slug>` on the public site — confirm the hero, table of
   contents, inline image, and the author box (real avatar/bio/socials,
   not the old hardcoded LinkedIn/Google Scholar placeholders) all render.
5. Visit any `/services/<slug>` page and confirm the "Latest Insights" strip
   at the bottom loads posts without erroring (this used to hit WordPress
   directly and had a URL bug).
6. Submit the homepage contact form. Confirm: it shows up in `/admin/leads`,
   the GHL webhook fires (check your GHL inbox), and the notification email
   arrives at the address configured in `src/lib/email.ts`.
7. `npx prisma studio` is the fastest way to eyeball the database directly
   if anything looks off.
