# Hearthlight

A complete starter website for an education nonprofit: marketing pages, a donation
flow, volunteer and contact intake, and an email list — all working, all editable
without touching layout code.

**Hearthlight is a fictional organisation.** The name, the story, the staff, the
partners and every number on the site are sample content written to show the design
in a realistic light. Replace them before you launch.

```
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

Stack: Next.js 15 (App Router), React 19, TypeScript, CSS Modules. No UI framework,
no animation library, no runtime CSS-in-JS — the whole site ships ~113 kB of first-load
JS and nothing blocks the first paint.

---

## What's in here

| Route | What it is |
| --- | --- |
| `/` | Hero, partner marquee, manifesto, how-it-works, programs, impact numbers, testimonials, donate band |
| `/about` | Origin story, values, published numbers, spending breakdown, timeline, FAQ accordion |
| `/programs` | One alternating section per program, with jump links |
| `/get-involved` | Volunteer commitments, alternative roles, working application form |
| `/donate` | Working donation form (presets, custom amount, monthly/one-time), where-money-goes chart |
| `/contact` | Working contact form, contact details, opening hours, map |
| `/api/subscribe`, `/api/donate`, `/api/volunteer`, `/api/contact` | Server routes; validate, rate-limit, and persist |

Also included: `sitemap.xml`, `robots.txt`, a favicon, an OG social image, `NGO`
JSON-LD structured data, a styled 404, and a skip link.

---

## Editing the content

Almost all copy lives in **`lib/content.ts`** — org name, address, registration
number, the mission line, impact stats, program descriptions, testimonials,
donor tiers, the FAQ, and the spending split. Change it there and every page follows.

Images are in **`public/images/`** and are original AI-generated photographs, so
there is no licensing problem with using them. Swap in real photos of your own
people as soon as you have them — that is the single biggest upgrade you can make.

Then adjust:

- `app/layout.tsx` — titles, description, canonical URL, OG image, structured data.
  Change the domain from `hearthlight.org` to yours.
- `app/globals.css` — the colour tokens at the top. Changing `--clay`, `--marigold`
  and `--sage` re-themes the whole site.
- `app/sitemap.ts`, `app/robots.ts` — the same domain.

---

## Taking real donations

`app/api/donate/route.ts` currently records a **pledge** in a JSONL file and returns
a reference number. No card details are collected and no money moves. To take real
payments with Stripe:

1. `npm install stripe`
2. Create a Checkout Session in `app/api/donate/route.ts` instead of saving:

   ```ts
   const session = await stripe.checkout.sessions.create({
     mode: frequency === 'monthly' ? 'subscription' : 'payment',
     line_items: [{
       price_data: {
         currency: 'eur',
         unit_amount: Math.round(amount * 100),
         product_data: { name: `${org.name} — ${frequency} gift` },
         ...(frequency === 'monthly' ? { recurring: { interval: 'month' } } : {}),
       },
       quantity: 1,
     }],
     customer_email: email,
     success_url: `${origin}/donate?thanks=1`,
     cancel_url: `${origin}/donate`,
   });
   return NextResponse.json({ url: session.url });
   ```

3. In `components/DonationForm.tsx`, redirect on success instead of showing the
   thank-you state.
4. Add `app/api/stripe/webhook/route.ts`, verify the signature, and save the
   *confirmed* gift to your database. Never treat the browser's word as payment.

Use the Stripe **test-mode** keys and card `4242 4242 4242 4242` until you are sure.

## Storing submissions

Submissions currently append to `data/<collection>/YYYY-MM-DD.jsonl` via
`lib/store.ts`. That is deliberate: it means the forms genuinely work the moment you
`npm run dev`, with no database signup. `data/` is gitignored.

It is **not** production-ready:

- On Vercel and other serverless hosts the filesystem is ephemeral or read-only.
- JSONL is not a queryable store for volunteer applications and donor records.

Swap the `save()` function in `lib/store.ts` for your database (Postgres, Supabase,
Airtable, a Google Sheet) and export the JSONL files before you migrate. Every
route already returns proper status codes, and each one is rate-limited in-memory,
so nothing else needs to change.

## Before you launch

- [ ] Replace all `[placeholder]` values in `lib/content.ts` and every number on the site with your real ones
- [ ] Set the real domain in `app/layout.tsx`, `app/sitemap.ts`, `app/robots.ts`
- [ ] Swap in real photos of your real people
- [ ] Connect Stripe (or your donation processor) and test in test mode
- [ ] Move submissions to a real database
- [ ] Wire the newsletter form to your email provider (Mailchimp, Buttondown, Resend)
- [ ] Check your legal requirements: privacy policy, cookie notice, accessibility statement, charity registration number
- [ ] Run Lighthouse and axe DevTools against the deployed site
- [ ] Have a lawyer or accountant look at your donation copy before you claim anything is tax-deductible

## Accessibility notes

Built to WCAG 2.2 AA as a baseline: semantic landmarks, one `h1` per page, visible
focus rings, colour-adjusted text on the dark band, labelled form fields, live-region
announcements for form errors, `aria-expanded` on the menu, and full
`prefers-reduced-motion` support (the reveal animations, count-ups and the hero
underline all switch off). Images have descriptive alt text.

## License

The code is yours to use and modify. The photography is original AI-generated
content and carries no third-party rights. Replace the name, story and numbers
before using this for a real organisation.
