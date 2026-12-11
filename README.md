# Galih Wibisono Portfolio

Responsive Next.js portfolio for frontend engineering work in payments, insurance and financial operations.

## Pages

- `/` — Home and selected work preview
- `/work` — All project case studies
- `/work/pwa-payment` — PWA Payment case study and UAT preview link
- `/work/ifgpay-hub` — IFGPay Hub case study and sanitized screenshots
- `/work/payok` — React Native app and Android release case study
- `/about` — Background, approach and tools
- `/contact` — Contact links

## Run locally

Install dependencies, then run:

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

The project uses Next.js App Router and static export, so it can be hosted as a static site. Run `npm run build` to generate the export in `out/`.

## Before publishing

1. Set `NEXT_PUBLIC_CONTACT_EMAIL` and your public profile URLs in `.env.local` using `.env.example` as a template. The work email is intentionally not exposed as a default.
2. Confirm that the IFGPay Hub screenshots and the PWA UAT link are approved for public portfolio use.
3. Review the project descriptions for precise role and contribution wording.
4. Replace the existing résumé PDF in `public/` when the résumé changes.

The IFGPay Hub screenshots copied into `public/portfolio/` are the sanitized portfolio copies available in the workspace. The PWA demo note explains that the UAT payment link may stay in a waiting state.
