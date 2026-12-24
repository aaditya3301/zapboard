# Zapboard

A Next.js prototype for PCB file upload, analysis-result presentation and manufacturing quote previews. The current frontend includes upload, analysis, quote and account interfaces; do not treat a displayed estimate as a validated manufacturing quote.

## Stack

Next.js, React, TypeScript, Tailwind CSS and NextAuth.

## Local development

```sh
npm ci
npm run dev
```

Configure `NEXTAUTH_URL`, `NEXTAUTH_SECRET`, `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` in `.env.local`. Google OAuth is the normal sign-in flow. Credentials sign-in is only enabled for explicit local development with `ZAPBOARD_LOCAL_DEMO=true`, `ZAPBOARD_DEMO_EMAIL` and a unique `ZAPBOARD_DEMO_PASSWORD` at least 16 characters long. Never deploy demo credentials or commit secrets.

Pages live under `src/app`; check the upload and analysis implementations before relying on PCB validation. The original project documentation identifies an MIT license; confirm before redistribution.
