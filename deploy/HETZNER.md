# transientlabs.ai on Hetzner + Cloudflare

This site moves off Render onto the shared Hetzner VM that also runs Visusta,
behind a Cloudflare Tunnel. The full plan, costs, backup and cutover steps live
in the visusta repo at `deploy/hetzner/README.md` (same branch name,
`infra/hetzner-cloudflare`).

What this repo adds:
- `Dockerfile`: Next.js standalone image (`node server.js`, port 3000, user `node`).
- `/app/data` is a mounted volume on the VM, so `data/leads.json` from the
  lead-magnet route now persists (on Render it was lost on every restart).
- Memory limit 1 GiB in the compose file (Render's tier restarted the
  service for exceeding its limit seven times between 3 and 11 Dec 2026).

Env vars to copy from Render (values stay out of git): RESEND_API_KEY,
EMAIL_FROM, EMAIL_REPLY_TO, RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET,
NEXT_PUBLIC_RAZORPAY_KEY_ID, LEAD_WEBHOOK_URL, GOOGLE_SCRIPT_URL,
NEXT_PUBLIC_GOOGLE_SCRIPT_URL, PAYMENT_TRACKING_URL,
NEXT_PUBLIC_GA_MEASUREMENT_ID, SITE_URL, SOURCE_URL, SKILL_PACK_BASE_URL,
SKILL_PACK_DOCS_URL, MEMORY_WARNING_MIB, NEXT_PUBLIC_STACK_USE_GLTF.
NEXT_PUBLIC_* values are baked in at build time, so pass them as build args
or put them in `.env.production` on the VM before `docker compose build`.
