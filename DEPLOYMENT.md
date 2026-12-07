# Vercel deployment checklist

## Build

- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install`
- SPA route fallback is configured in `vercel.json`.

## Environment variables

All contact and submission values are intentionally empty by default. The browser-facing enquiry endpoint is defined under `build.env` in the tracked `vercel.json` so Git-triggered Vercel builds receive it without committing `.env`. Configure the remaining verified production values in Vercel Project Settings:

| Variable | Required for | Notes |
| --- | --- | --- |
| `VITE_ENQUIRY_ENDPOINT` | Form submission | Google Apps Script `/exec` URL defined under `build.env` in `vercel.json`; override it in Vercel Project Settings only when changing the endpoint. |
| `VITE_WHATSAPP_NUMBER` | WhatsApp CTA | Verified Indian WhatsApp number with country code (`91` plus 10 digits); malformed values are ignored. |
| `VITE_COMPANY_PHONE` | Phone display | Official phone number only. |
| `VITE_COMPANY_EMAIL` | Email display | Official enquiry email only. |
| `VITE_INSTAGRAM_URL` | Instagram profile link | Official profile URL only. |
| `VITE_COMPANY_ADDRESS` | Address display | Optional override; defaults to the supplied Good Vision address. |
| `VITE_MAP_EMBED_URL` | Embedded map | Optional override; defaults to a Google Maps embed for the supplied Good Vision location. |
| `VITE_COMPANY_NAME` | Brand name override | Optional; Good Vision Events Management is used when omitted. |

After adding or changing `VITE_` variables, trigger a new Vercel deployment because Vite embeds them at build time. The currently deployed site must be redeployed after this configuration change.

The current workspace `.env` contains local development values. The verified public email and Instagram URL are also included in `vercel.json` for the production build. Add the real phone and WhatsApp values in Vercel Project Settings when they are available. Deploy `google-apps-script/Code.gs` as a Google Apps Script Web app for the supplied spreadsheet, keep its `/exec` URL synchronized with the `VITE_ENQUIRY_ENDPOINT` value in `vercel.json`, and rebuild before enabling live enquiries. See [google-apps-script/README.md](google-apps-script/README.md) for the one-time setup.

Never commit `.env`, credential JSON files, private keys, certificates, or `.clasp.json`. The repository `.gitignore` is configured to exclude these files; commit only `.env.example` with blank values.

## Verification after deployment

1. Open all nine routes directly and through internal navigation.
2. Confirm the production domain serves `/about`, `/services`, `/themes`, `/packages`, `/portfolio`, `/testimonials`, `/blog`, and `/contact` through the SPA fallback.
3. Confirm the interface remains English-only and no language selector is displayed.
4. Submit the contact form only after the real enquiry endpoint is configured; verify the receiving service independently.
5. Verify WhatsApp, phone, email, address, and map values against the official supplied details.
6. Check browser console, keyboard navigation, responsive layouts, and Lighthouse results in the deployed environment.
