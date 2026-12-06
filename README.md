# Good Vision Events Management Website

Premium English-language Indian event-management website built with React, TypeScript, Vite, Tailwind CSS, Motion, GSAP, and i18next.

The project currently uses the brand name **Good Vision Events Management**. Portfolio projects, locations, photographs, and planning content are managed through the project content and configuration files.

## 1. Main features

- Nine responsive pages:
  - Home
  - About Us
  - Services & Packages
  - Event Themes
  - Portfolio
  - Contact Us
- Indian wedding, family, traditional, corporate, college, festival, and destination event categories.
- Services filtering, theme filtering, portfolio filtering, and query-linked enquiry CTAs.
- Portfolio lightbox with previous/next navigation.
- Before-and-after venue transformation slider.
- Clear sample portfolio and event-planning references without invented customer proof.
- Contact enquiry form with validation, loading, success, and failure states.
- Configurable WhatsApp, phone, email, address, map, and enquiry endpoint.
- English-only interface with no language selector or locale persistence.
- Local image assets with alt text and lazy loading where appropriate.
- Motion page transitions, hero reveals, scroll reveals, image clipping, staggered cards, parallax, and hover interactions.
- Reduced-motion accessibility support.
- SEO titles, descriptions, Open Graph metadata, canonical URLs, document language, and `robots.txt`.
- Vercel SPA fallback configuration.

## 2. Technology stack

### Runtime dependencies

- React 19
- React DOM
- TypeScript
- React Router
- Vite
- Tailwind CSS 4
- Motion for React
- GSAP and ScrollTrigger
- i18next and react-i18next
- Lucide React icons

### Development tools

- Vite React plugin
- Tailwind Vite plugin
- TypeScript strict mode
- npm

## 3. Requirements

- Node.js 20 or newer recommended.
- npm 10 or newer recommended.
- A modern browser for local development.

Check installed versions:

```bash
node --version
npm --version
```

## 4. Installation

From the project directory:

```bash
npm install
```

Create the local environment file:

PowerShell:

```powershell
Copy-Item .env.example .env
```

macOS/Linux:

```bash
cp .env.example .env
```

Then update `.env` with verified company information. Do not commit `.env`.

## 5. Environment variables

All variables use the Vite `VITE_` prefix because they are read by the browser application. They are embedded into the production bundle, so never put passwords, private API keys, or server secrets in them.

```env
VITE_COMPANY_NAME=
VITE_COMPANY_PHONE=
VITE_COMPANY_EMAIL=
VITE_COMPANY_ADDRESS=
VITE_WHATSAPP_NUMBER=
VITE_MAP_EMBED_URL=
VITE_ENQUIRY_ENDPOINT=
```

| Variable | Purpose | Behavior when empty |
| --- | --- | --- |
| `VITE_COMPANY_NAME` | Company name shown in the brand mark and footer | Uses Good Vision Events Management when empty |
| `VITE_COMPANY_PHONE` | Phone display and phone link | Shows a not-configured message |
| `VITE_COMPANY_EMAIL` | Email display and email link | Shows a not-configured message |
| `VITE_INSTAGRAM_URL` | Instagram profile link | Shows a not-configured message |
| `VITE_COMPANY_ADDRESS` | Address display | Shows a not-configured message |
| `VITE_WHATSAPP_NUMBER` | WhatsApp CTA | CTA is hidden/disabled unless a valid Indian number is supplied |
| `VITE_MAP_EMBED_URL` | Map iframe source | Map is not embedded |
| `VITE_ENQUIRY_ENDPOINT` | Contact form POST destination | Form displays a not-configured message and does not submit |

The WhatsApp number must contain country code `91` followed by a valid 10-digit Indian mobile number. Replace all temporary or dummy values before production deployment.

## 6. Available commands

Start the development server:

```bash
npm run dev
```

The terminal will show the local Vite URL, normally `http://localhost:5173`.

Run the TypeScript check:

```bash
npm run typecheck
```

Create a production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

There is currently no ESLint or automated browser-test script configured.

## 7. Routes

| Route | Page |
| --- | --- |
| `/` | Home |
| `/about` | About Us |
| `/services` | Services & Packages |
| `/themes` | Event Themes |
| `/portfolio` | Portfolio |
| `/contact` | Contact Us |

The Vercel rewrite in `vercel.json` serves `index.html` for direct access and refreshes on nested routes.

Useful query parameters:

- `/themes?category=traditionalWeddings`
- `/portfolio?category=weddings`
- `/contact?category=weddings`
- `/contact?budget=premium`
- `/contact?theme=maharashtrian&category=weddings`

## 8. Contact form integration

The form collects:

- Name
- Indian phone number
- Email
- Event category
- Event date
- Event location
- Estimated guest count
- Budget range
- Additional requirements

Validation includes required fields, Indian phone format, email format, future/current event date, positive integer guest count, valid category and budget selection, and a 2,000-character requirements limit.

When `VITE_ENQUIRY_ENDPOINT` is configured, the form sends a JSON `POST` request:

```json
{
  "name": "...",
  "phone": "...",
  "email": "...",
  "eventCategory": "...",
  "eventDate": "YYYY-MM-DD",
  "eventLocation": "...",
  "guestCount": "...",
  "budget": "...",
  "requirements": "..."
}
```

The endpoint must return an HTTP 2xx response for the success state. The supplied Google Sheet URL is an edit URL, not a browser submission endpoint. A ready-to-deploy Google Apps Script bridge is included at `google-apps-script/Code.gs`.

### Connect the enquiry form to the supplied Google Sheet

1. Open the supplied spreadsheet and confirm the Google account used for Apps Script has edit access.
2. Open `script.google.com`, create a project, and paste in `google-apps-script/Code.gs`.
3. Deploy it as a **Web app**, execute as your account, and allow access to **Anyone**.
4. Copy the deployed `/exec` URL into `VITE_ENQUIRY_ENDPOINT` in the local `.env` and in the Vercel environment settings.
5. Rebuild/redeploy the site, submit a test enquiry, and confirm a new row appears in the first sheet tab.

The Apps Script uses the spreadsheet ID already supplied in `Code.gs`; it does not expose any spreadsheet credentials in the website bundle.

## 9. GitHub and credential safety

The repository ignores `.env` and all environment variants, private key/certificate files, credential JSON files, local secret folders, and Google Apps Script `.clasp.json` deployment metadata. Commit `.env.example` only; keep real values in the local `.env` and in the hosting provider's environment settings.

Before the first GitHub push, verify that `.env` is ignored and that no credential files are staged. If a secret was ever committed, removing it from the latest commit is not enough; revoke/rotate it and clean the repository history.

## 10. Language configuration

The interface is intentionally English-only. English strings are stored in:

```text
src/i18n/locales/en.json
```

The navbar, mobile drawer, and footer do not expose language-changing controls. The document language and SEO locale are fixed to English (`en` / `en_IN`).

## 11. Project structure

```text
src/
├── assets/images/       Local event images
├── components/
│   ├── cards/           Reusable card components
│   ├── common/          Buttons, SEO, lightbox, accordion, icons
│   ├── layout/          Navbar, footer, page layout, mobile menu
│   └── sections/        Reusable homepage and content sections
├── data/                Typed page and content definitions
├── hooks/               Focus trap, scroll lock, scroll animation hooks
├── i18n/                i18next setup and locale files
├── lib/                 Brand configuration, media maps, routes
├── pages/               Route pages for the complete reference structure
├── styles/              Tailwind entry and brand design tokens
├── App.tsx              Route definitions and lazy page loading
└── main.tsx             React bootstrap and router setup
public/
└── robots.txt
```

Important configuration files:

- `package.json` — scripts and dependencies.
- `vite.config.ts` — Vite, React, Tailwind, and `@` alias configuration.
- `tsconfig.app.json` — strict application TypeScript configuration.
- `vercel.json` — SPA route fallback.
- `.env.example` — environment variable template.
- `DEPLOYMENT.md` — Vercel deployment checklist.

## 11. Design system

Approved brand colors are defined in `src/styles/tokens.css` and exposed to Tailwind through `src/styles/global.css`:

- Royal Maroon: `#681C2B`
- Royal Dark Green: `#173D35`
- Burnt Terracotta: `#AD4D2F`
- Warm Peach: `#F5D2B3`
- Warm Ivory: `#FFF8EF`
- Pure White: `#FFFFFF`
- Deep Charcoal: `#352A29`

Typography:

- English: Playfair Display and Inter.

## 12. Deployment to Vercel

1. Push the project to a repository or import the project directory into Vercel.
2. Select the Vite framework preset.
3. Use these settings:

```text
Install command: npm install
Build command: npm run build
Output directory: dist
```

4. Add verified environment variables in Vercel Project Settings.
5. Deploy the project.
6. Test all nine routes directly after deployment.
7. Test navigation, contact validation, form submission, WhatsApp, phone, email, and map behavior.

Vite environment variables are build-time values. Trigger a new deployment after changing them.

Do not claim successful form submission or deployment until the real endpoint and deployed site have been tested.

## 13. Quality assurance status

Currently verified:

- TypeScript check passes.
- Production build passes.
- English translation keys load correctly.
- Dependency audit reports zero vulnerabilities.
- All nine routes return HTTP 200 in the local development smoke test.
- Image imports resolve through the production build.
- Image `alt` attributes are present.
- Reduced-motion handling and animation cleanup are implemented.

Still requiring browser/deployment verification:

- Desktop, tablet, and mobile visual testing.
- Browser console inspection.
- Real keyboard traversal and screen-reader review.
- Runtime animation and image-loading behavior.
- Live enquiry endpoint response.
- Live WhatsApp, map, phone, and email integrations.
- Lighthouse and Core Web Vitals.

The production build reports an advisory for a shared JavaScript chunk larger than 500 kB. Route-level lazy loading is already enabled; further vendor splitting and image optimization can be performed later if required.

## 14. Updating sample content

Replace sample content only with authorized and verified data. Update translations and typed data together when changing:

- Company story and approved company details.
- Portfolio projects and photographs.
- Customer photographs and other proof assets, if authorized.
- Event dates, locations, and guest counts.
- Contact details and map information.

Do not add real customer names, reviews, photographs, company history, statistics, addresses, or contact details without authorization.

## 15. Related documentation

- [Deployment checklist](DEPLOYMENT.md)
- [Environment template](.env.example)
- [Vercel configuration](vercel.json)
