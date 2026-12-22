# Dr BA Motema Inc (demo site)

Concept website for Dr BA Motema Inc, 10 Constantia Street, Reitzpark. Built by onestweb for a pitch.

Next.js (App Router, static export), Tailwind 4, GSAP and Lenis.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in out/
```

There is no CRM: the request form and the assistant hand off to WhatsApp. Typed chat questions are answered by the shared chat Worker (`onestweb/chat-worker`, this practice's file in `knowledge/`); `components/ask/answers.ts` holds the fixed safety answers and the backup.

## Pages

- `/` Home: Hero, Practice, Why, Services, BeforeAfter, FirstVisit, Reviews, EveningBooking, DayDial, OnYourWay, QuickFire, BookingBand
- `/about` About Us: SkyHero, Approach, Dentist, Team, BookingBand
- `/treatments` Treatments: SkyHero, TreatmentBoard, BeforeAfter, QuickFire, BookingBand
- `/privacy` Privacy notice for the form and the assistant

"Book Appointment" is a button, not a page. It opens the request form at `/#book`.

## Where to change things

- `components/ui/site.ts`: name, address, phone, hours, menu and footer links
- `lib/content.ts`: treatments, visit steps and questions
- `lib/samples.ts`: sample reviews, team and before-and-after entries (sections in `components/samples/`)

## Confirm before launch (search the code for `CONFIRM`)

- Phone and WhatsApp number: 057 000 0000 is a placeholder that dials nobody
- Email address, opening hours and public holidays
- Dentist's full name, qualifications, HPCSA registration and a real portrait
- Which treatments are offered, medical aids and ways to pay
- Real photos (the current ones are stock photos)
- Real reviews, team members and before-and-after photos, each with written permission, in place of
  the samples in `lib/samples.ts` and `public/samples`. Then remove the "Sample" words beside them.
- Final domain, then set `verified` to true in `site.ts` to allow search engines

## Content rules

The reviews, team profiles and before-and-after pictures are samples made for the pitch, and each one
says so. Keep that mark until the real ones are in.
Don't add prices, qualifications, treatment times or promises (pain-free, best,
affordable, same-day, no waiting, all medical aids) unless the practice has confirmed them.
Appointments are requests until reception confirms a time.

## Sample pictures

The portraits in `public/samples` are free Pexels stock photos (3714743, 19963164, 5355862). The before-and-after
photos there show real treatments from published dental cases, not patients of this practice. They were cropped and
lined up, nothing else was changed. All four are under the CC BY 4.0 licence, so keep the credit line on the page:

- `clean`: Ghodpage et al., Cureus, https://doi.org/10.7759/cureus.119182
- `white`: Mehra et al., Cureus, https://doi.org/10.7759/cureus.119724
- `chip`: Liu et al., Clinical Case Reports, https://doi.org/10.1002/ccr3.73783
- `gap`: Rathod et al., Cureus, https://doi.org/10.7759/cureus.114175
