# Dr BA Motema Inc (demo site)

Concept website for Dr BA Motema Inc, 10 Constantia Street, Reitzpark. Built by onestweb for a pitch.
A small banner on every page says it is a demo with sample details.

Next.js (App Router, static export), Tailwind 4, GSAP and Lenis.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in out/
```

There is no backend: the request form and the assistant hand off to WhatsApp.

## Pages

- `/` Home: Hero, Practice, Why, Services, FirstVisit, EveningBooking, DayDial, OnYourWay, QuickFire, BookingBand
- `/about` About Us: SkyHero, Approach, Dentist, BookingBand
- `/treatments` Treatments: SkyHero, TreatmentBoard, QuickFire, BookingBand
- `/privacy` Privacy notice for the form and the assistant

"Book Appointment" is a button, not a page. It opens the request form at `/#book`.

## Where to change things

- `components/ui/site.ts`: name, address, phone, hours, menu and footer links
- `lib/content.ts`: treatments, visit steps and questions
- `components/ui/demo/DemoBar.tsx`: the demo banner

## Confirm before launch (search the code for `CONFIRM`)

- Phone and WhatsApp number: 057 000 0000 is a placeholder that dials nobody
- Email address, opening hours and public holidays
- Dentist's full name, qualifications, HPCSA registration and a real portrait
- Which treatments are offered, medical aids and ways to pay
- Real photos (the current ones are stock photos)
- Final domain, then set `verified` to true in `site.ts` to allow search engines
- Remove the demo banner

## Content rules

Don't add reviews, prices, qualifications, treatment times or promises (pain-free, best,
affordable, same-day, no waiting, all medical aids) unless the practice has confirmed them.
Appointments are requests until reception confirms a time.
