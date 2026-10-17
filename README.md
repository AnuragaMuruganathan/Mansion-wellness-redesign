# Mansion Wellness Centre: Next.js site

A rebuild of https://mansionwellness.com that keeps the original look: the same images, the original fonts (HK Grotesk and Source Serif) and the same colours.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Where things live

- `src/content/site.ts`: menu, contact details, external links (spa booking, retreat form, socials)
- `src/content/pages.ts`: the text and images for every inner page. Each page is a hero plus a list of blocks (`split`, `tiles`, `venues`, `priceList`, `pricing`, ...).
- `src/app/page.tsx`: the homepage
- `src/components/Blocks.tsx`: the components that draw each block
- `src/app/globals.css`: brand colours and spacing
- `public/images/`: all images, downloaded from the original site
- `src/fonts/`: the original HK Grotesk font files

To edit a page, change its entry in `pages.ts`. To add a page, add a new entry with a new `slug`.

## Not connected yet

- **Newsletter sign-up** shows a thank-you message but doesn't save the email anywhere yet. It needs a mailing-list service (for example Mailchimp).
- **Contact form** opens the visitor's email app with the message already addressed to info@mansionwellness.com.
