# Docker deployment

The app ships as a single container image built from the multi-stage `Dockerfile`.
It runs Next.js in `standalone` output mode (set in `next.config.mjs`), so the
runtime image contains only the traced server files, `.next/static`, and `public/`.

## Image layout

| Stage     | Base image                  | Purpose                                             |
| --------- | --------------------------- | --------------------------------------------------- |
| `deps`    | `node:20.20.2-bookworm-slim`| `npm ci` with the committed lockfile and `.npmrc`    |
| `builder` | `node:20.20.2-bookworm-slim`| `next build` producing `.next/standalone`            |
| `runner`  | `node:20.20.2-bookworm-slim`| Non-root `nextjs` user, `node server.js` on port 3004 |

Debian slim is used instead of Alpine so prebuilt native modules (`sharp`, SWC)
link against glibc without extra compatibility packages.

## Build

```bash
docker build \
  --build-arg NEXT_PUBLIC_SITE_URL=https://example.com \
  --build-arg NEXT_PUBLIC_EUR_TOMAN_RATE=0 \
  -t heaven-flow:latest .
```

`NEXT_PUBLIC_*` values are inlined into the client bundle during `next build`.
Changing them requires rebuilding the image — restarting the container alone is
not enough.

Server-only secrets (`RESEND_API_KEY`, `EMAIL_FROM`, `BOOKING_INBOX`,
`NEXTAUTH_SECRET`, Stripe keys) are read at runtime and can be supplied then.

## Run

```bash
docker run --rm -p 3004:3004 --env-file .env.production heaven-flow:latest
```

or with Compose:

```bash
docker compose up --build -d
```

Compose reads `.env.production` as an optional runtime env file and passes the
public build arguments from your shell environment.

## Health check

`GET /api/health` returns `{"status":"ok","uptime":<seconds>}` and performs no
network calls, so a Resend outage never marks the container unhealthy. The image and Compose file both probe it every 30 seconds.

## Publish to a registry

```bash
docker tag heaven-flow:latest ghcr.io/<owner>/<repo>:latest
docker push ghcr.io/<owner>/<repo>:latest
```

Shipping an image is a build operation; run `docker build` and `docker push` on a
Docker host or CI runner rather than inside the development sandbox.

## Runtime environment

| Variable                      | Needed at | Notes                                      |
| ----------------------------- | --------- | ------------------------------------------ |
| `NEXT_PUBLIC_SITE_URL`        | build     | Canonical URLs, sitemap, metadata base      |
| `NEXT_PUBLIC_EUR_TOMAN_RATE`  | build     | `0` hides the toman estimate                |
| `RESEND_API_KEY`              | runtime   | Required: delivers booking enquiries        |
| `EMAIL_FROM`                  | runtime   | Verified Resend sender address              |
| `BOOKING_INBOX`               | runtime   | Enquiry recipient; falls back to `ADMIN_EMAIL` then `EMAIL_FROM` |
| `NEXTAUTH_SECRET`, `NEXTAUTH_URL` | runtime | Admin session signing                    |
| `PORT`                        | runtime   | Defaults to `3004` inside the image         |
