# Ladeena

Bilingual storefront foundation in Next.js 16, React 19, TypeScript and Tailwind CSS 4. The project follows the [MKYCOMM](https://github.com/zeyad2/MKYCOMM) App Router layout.

## Run locally

Use Node 22 or newer and npm.

```sh
npm ci
npm run dev
```

Open [English](http://localhost:3000/) or [Arabic](http://localhost:3000/ar). The homepage pairs the shared header and footer with the hero and every Figma home section. The white navigation variant appears on [inner pages](http://localhost:3000/en/shop).

## Scope

The navigation includes a shipping ticker, desktop dropdowns, mobile drawer, language switch, search over page names, and a store finder with map links. The footer includes the club form, site directory, contact links, commercial details, payment marks and wordmark.

Category, scent family, gift and routine links open the matching catalog template, as they do in the Figma prototype. Their products stay the same until the catalog is connected. Sign in, new account and shopping bag have no Figma design, so their layouts follow the existing site style and need design approval. The account forms do not send or save anything.

Home section copy lives in `app/[locale]/(home)/_components/content.ts`. Product cards, prices and the wishlist toggle are placeholders until the catalog and cart are connected. Add to Cart saves the item in the browser through `components/bag.ts`. Product cards swap the button for a quantity stepper, while the product, bundle and gift card pages open the bag. Checkout is not connected and points to WhatsApp. The English article bodies still use Figma placeholder text. The Arabic articles are drafts in `app/[locale]/blogs/_components/content.ts`, and the `50LADEENA` popup code must exist in the shop before launch. Video cards play muted loops from `public/videos` while in view, through `components/ui/LoopVideo`. The glow banner keeps its still on mobile, as designed.

The contact, corporate, partnership and creators forms show a thank-you message but do not send anything yet. FAQ answers are drafts based on the current policies and storefront. The pins on the store map are decorative. Scent quiz answers and results live in `app/[locale]/scent-quiz/_components/content.ts`.

Copy `.env.example` to `.env.local` and set confirmed public URLs before a production build. The newsletter form posts an `email` field to the configured URL. Without one, it opens an email draft for the visitor to send. This repository does not store subscriptions. Unconfigured social profiles appear as artwork. Verify the contact and commercial details from Figma before launch.

## Design references

| Figma | Implementation |
| --- | --- |
| [Palette](https://www.figma.com/design/QuoIXKDl0dYw4m8vPCAWTa/Ladeena-Website?node-id=243-1784) and [type](https://www.figma.com/design/QuoIXKDl0dYw4m8vPCAWTa/Ladeena-Website?node-id=243-1801) | `app/globals.css`, [Satoshi from Fontshare](https://www.fontshare.com/fonts/satoshi) in `app/fonts`, Tajawal and Plus Jakarta Sans self-hosted in `app/fonts` (SIL OFL) |
| [Desktop hero](https://www.figma.com/design/QuoIXKDl0dYw4m8vPCAWTa/Ladeena-Website?node-id=900-55644) and [mobile](https://www.figma.com/design/QuoIXKDl0dYw4m8vPCAWTa/Ladeena-Website?node-id=791-26537) | Serif prototype logo, floating navigation and responsive hero |
| [Desktop home](https://www.figma.com/design/QuoIXKDl0dYw4m8vPCAWTa/Ladeena-Website?node-id=831-34489), [mobile](https://www.figma.com/design/QuoIXKDl0dYw4m8vPCAWTa/Ladeena-Website?node-id=831-36762), [Arabic desktop](https://www.figma.com/design/QuoIXKDl0dYw4m8vPCAWTa/Ladeena-Website?node-id=774-56956) and [Arabic mobile](https://www.figma.com/design/QuoIXKDl0dYw4m8vPCAWTa/Ladeena-Website?node-id=809-16531) | Category marquee, offers rail, best sellers, scent accordion, glow banner, ritual steps, gift drop, perks, about, gifts and WhatsApp chat button |
| [Desktop gifts](https://www.figma.com/design/QuoIXKDl0dYw4m8vPCAWTa/Ladeena-Website?node-id=831-36672), [mobile](https://www.figma.com/design/QuoIXKDl0dYw4m8vPCAWTa/Ladeena-Website?node-id=831-37450), [Arabic desktop](https://www.figma.com/design/QuoIXKDl0dYw4m8vPCAWTa/Ladeena-Website?node-id=1062-37553) and [Arabic mobile](https://www.figma.com/design/QuoIXKDl0dYw4m8vPCAWTa/Ladeena-Website?node-id=1062-40385) | `app/[locale]/gifts`: shared catalog tabs, filter bar and product grid with gift card artwork |
| [Desktop blogs](https://www.figma.com/design/QuoIXKDl0dYw4m8vPCAWTa/Ladeena-Website?node-id=831-35736), [mobile](https://www.figma.com/design/QuoIXKDl0dYw4m8vPCAWTa/Ladeena-Website?node-id=957-34549), [Arabic desktop](https://www.figma.com/design/QuoIXKDl0dYw4m8vPCAWTa/Ladeena-Website?node-id=1062-36167) and [Arabic mobile](https://www.figma.com/design/QuoIXKDl0dYw4m8vPCAWTa/Ladeena-Website?node-id=1062-41279) | `app/[locale]/blogs`: featured article, topic filter and article cards |
| [Desktop article](https://www.figma.com/design/QuoIXKDl0dYw4m8vPCAWTa/Ladeena-Website?node-id=831-35810), [mobile](https://www.figma.com/design/QuoIXKDl0dYw4m8vPCAWTa/Ladeena-Website?node-id=957-34677), [Arabic desktop](https://www.figma.com/design/QuoIXKDl0dYw4m8vPCAWTa/Ladeena-Website?node-id=1062-36543) and [Arabic mobile](https://www.figma.com/design/QuoIXKDl0dYw4m8vPCAWTa/Ladeena-Website?node-id=1062-41570) | `app/[locale]/blogs/[slug]`: article header, body sections and related blogs |
| [Your Way](https://www.figma.com/design/QuoIXKDl0dYw4m8vPCAWTa/Ladeena-Website?node-id=831-34765) | `app/[locale]/your-way`: hero, routine rail and filtered products |
| [Our Story](https://www.figma.com/design/QuoIXKDl0dYw4m8vPCAWTa/Ladeena-Website?node-id=831-34892) | `app/[locale]/story`: brand story, values, mission and vision cards, products, scents and FAQs |
| [Help pages](https://www.figma.com/design/QuoIXKDl0dYw4m8vPCAWTa/Ladeena-Website?node-id=831-36201) | `app/[locale]/(help)`: shipping, privacy, FAQs, contact and store location, sharing one tabbed layout |
| [Scent quiz](https://www.figma.com/design/QuoIXKDl0dYw4m8vPCAWTa/Ladeena-Website?node-id=1222-34209), [mobile](https://www.figma.com/design/QuoIXKDl0dYw4m8vPCAWTa/Ladeena-Website?node-id=1255-39007), [Arabic desktop](https://www.figma.com/design/QuoIXKDl0dYw4m8vPCAWTa/Ladeena-Website?node-id=1257-45925) and [Arabic mobile](https://www.figma.com/design/QuoIXKDl0dYw4m8vPCAWTa/Ladeena-Website?node-id=1257-49156) | `app/[locale]/scent-quiz`: two questions, a loading ribbon and six results |
| [Create with Ladeena](https://www.figma.com/design/QuoIXKDl0dYw4m8vPCAWTa/Ladeena-Website?node-id=1289-63739), [mobile](https://www.figma.com/design/QuoIXKDl0dYw4m8vPCAWTa/Ladeena-Website?node-id=1289-64205), [Arabic desktop](https://www.figma.com/design/QuoIXKDl0dYw4m8vPCAWTa/Ladeena-Website?node-id=1289-76476) and [Arabic mobile](https://www.figma.com/design/QuoIXKDl0dYw4m8vPCAWTa/Ladeena-Website?node-id=1289-76083) | `app/[locale]/create`, sharing `components/sections/enquiry` with the corporate and partnership pages |
| [Offer popup](https://www.figma.com/design/QuoIXKDl0dYw4m8vPCAWTa/Ladeena-Website?node-id=948-31276) and [mobile](https://www.figma.com/design/QuoIXKDl0dYw4m8vPCAWTa/Ladeena-Website?node-id=948-31312) | `OfferPopup` on the homepage: opens after three seconds, once per browser session |
| [Desktop footer](https://www.figma.com/design/QuoIXKDl0dYw4m8vPCAWTa/Ladeena-Website?node-id=831-34755) and [mobile](https://www.figma.com/design/QuoIXKDl0dYw4m8vPCAWTa/Ladeena-Website?node-id=957-33748) | Shared footer, 2026 copyright in both layouts |

## Checks

```sh
npx playwright install chromium --only-shell
npm run lint
npm run typecheck
npm test
npm run build
```

Playwright starts the app on port 3147. Set `PLAYWRIGHT_BASE_URL` to test another running instance. See [AGENTS.md](AGENTS.md) for viewport rules and the required Malaz session log.
