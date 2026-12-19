# Ngwasheng Dental (demo site)

Concept website for Ngwasheng Dental, 11 Mooi Street, Welkom Central.
Built by onestweb for a pitch: every unconfirmed detail uses a sensible demo value and is
marked `CONFIRM` in the code.

Next.js 16 (App Router, static export) + Tailwind 4 + GSAP + Lenis.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in out/
```

**Deploy:** import the repo into Vercel (framework: Next.js, no settings needed). It is a
static export, so `out/` can also be zipped into `public_html` like the other onestweb sites.

No backend, no CRM: the enquiry form and the assistant hand off to WhatsApp.

## Pages

- `/` Home: hero (giant wordmark + floating photo cards, after Spectrum.Life and Superpower on supahero.io), the practice, why patients choose
  us, care and services, meet the dentist, first visit (pinned sideways scroll), patient
  reviews (real Google rating and review), FAQ, location, booking band.
- `/treatments`: general, preventive, restorative, cosmetic, additional, how treatment works,
  treatment FAQ, booking band.
- `/contact`: request form (#book), direct contact, find us, hours, new patients, FAQ, band.
- `/privacy`: POPIA notice for the form and assistant.

## Design direction

- Idea: patients' one consistent praise is "explains everything and gives a chance for
  questions". The site explains, from the hero on. The phone number is everywhere, because
  Google doesn't list it.
- Brand source: logo tooth outline #1D5C63 → `--brand`; sage diagonal #5E9C82 → `--accent`;
  deep teal #12363A (dark sections), teal-mist #E8F1F0 (`--surface`).
- Type: Albert Sans 600 headings (the steady letters beside the tooth-N), Public Sans body.
- Shape: soft rectangles (14px controls, 20px cards, 16px media), never pills.
- Buttons: soft rectangle with a separate square arrow box; the arrow slides through on hover.
- Headings: one chosen word in sage, words wipe in from the left like writing on a board.
- Navbar: slim strip with the phone number and "open now", then a clean bar with a sage dot
  under the current link; hides on scroll down. Phone: full-screen teal overlay, links rise
  line by line.
- Hero: two supahero.io references mixed. Spectrum.Life: the name as a giant full-width
  wordmark (tooth for the N). Superpower: a centred headline with tilted photo cards floating
  around it, each captioned with a treatment and its time, so the cards "explain". Cards sit
  at different 3D depths, drift with the pointer and spread apart on scroll (GSAP); on phones
  they become a swipeable row. Light teal-mist ground with a solid white navbar.
- Sections: image-led, no icons. Practice: statement + staggered photo trio. Why: wide photo
  with reason cards overlapping it. Services: photo cards with sliding explanation panels.
  First visit: pinned sideways strip of photo cards. Photos open left to right like a page.
- Footer: teal-mist, the wordmark across the full width.
- 404: "Let us explain: this page doesn't exist."
- Assistant: "Ask us anything" launcher (instant answers from the site's facts + WhatsApp).

## Demo content to confirm (search `CONFIRM`)

- Phone number (from AfricanAdvice), WhatsApp number, email, opening hours
- Dentist's full name, qualification, focus areas and a real portrait
- Treatment list (lib/content.ts), payment methods and medical aids
- Google rating, review count and the review quote
- Photos: Pexels (free licence) stand-ins until the practice sends its own
- Final domain (site.ts `url`) and `verified` (turns on indexing)

## Checks (design-taste-frontend + impeccable audit, 18 Dec 2026)

- `lint.mjs`: 0 FAIL, 0 WARN. Marked exceptions (`taste-skill-ignore`): neutral scrims under
  text on photos, and shadows on real overlays (chat dialog, its menu, the floating launcher).
- `inspect.mjs` at 1440 / 768 / 390: home and contact pass. Left as warnings on purpose:
  no video (no honest clip of the practice exists yet), font-size count (three-page clinic
  site), card rows on phones for the treatment lists, one photo on privacy and 404, and the
  fixed navbar passing over a heading mid-scroll.
- Functional audit (`../audit.py`), desktop 1280 and phone 390, all pages: every photo loads,
  nothing stays invisible after scrolling, no sideways scroll, tap targets 40px+, every
  internal link resolves, FAQ opens, phone menu opens and navigates, the assistant answers and
  refuses to guess, the form validates and hands off to WhatsApp, no console errors.
