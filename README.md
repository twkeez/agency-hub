# Agency Hub

Next.js dashboard for a **current-client repository** and intelligence hub (not a sales CRM). Uses Supabase for data.

## Run locally

```bash
npm install
cp .env.local.example .env.local
# Edit .env.local with your Supabase URL + anon key (Dashboard → Settings → API)
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Database

Apply `supabase/migrations/*.sql` in the Supabase SQL editor (or Supabase CLI). Optional: run `supabase/seed.sql` for sample rows.

## Host it (works without your laptop)

GitHub only stores **code**. For an app that runs 24/7 in the cloud:

1. Push this repo to GitHub.
2. Import the repo in [Vercel](https://vercel.com) (or Netlify / Cloudflare Pages).
3. Add the same env vars: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
4. Deploy — you get a public URL.

Your data stays in **Supabase** (already cloud-hosted).

## Cursor + Supabase MCP (optional)

Add a Supabase MCP server in Cursor’s MCP settings using the URL from your Supabase project docs. Do not commit secrets; `.env.local` is gitignored.
