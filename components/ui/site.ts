/* ==================================================================
   SITE (shared content for the whole site)
   ------------------------------------------------------------------
   The one place for the practice's name, contact details, hours and
   links. The navbar, footer, assistant, WhatsApp hand-off, contact
   page and metadata all read from here.

   TO CONFIRM before launch (search the code for CONFIRM):
     - WhatsApp number (onestweb's own number is used for the demo)
     - opening hours (typical practice hours are used for the demo)
     - email address, dentist's full name and qualifications
     - which treatments the practice offers (lib/content.ts)

   Sections in this file:
     1. BUSINESS
     2. LINKS
   ================================================================== */

/* ==================================================================
   1. BUSINESS
   ================================================================== */

export const SITE = {
  name: "Dr BA Motema Inc",
  short: "Motema",
  tagline: "Dental appointments that fit around your day.",
  description: "Dr BA Motema Inc, 10 Constantia Street, Reitzpark, Welkom. Dental appointments that fit around your day. See the weekly hours, the treatments and how to request a time.",
  url: "https://motema.onestweb.co.za", // CONFIRM the final domain
  verified: false, // demo: keeps search engines out until the practice approves
  street: "10 Constantia Street",
  streetLine2: "Reitzpark",
  town: "Welkom",
  province: "Free State",
  postal: "9459", // CONFIRM
  addressLine: "10 Constantia Street, Reitzpark",
  maps: "https://www.google.com/maps/search/?api=1&query=10+Constantia+Street,+Reitzpark,+Welkom",
  mapEmbed: "https://www.google.com/maps?q=10+Constantia+Street,+Reitzpark,+Welkom&output=embed",
  landmark: "On Constantia Street in Reitzpark", // CONFIRM
  phone: { display: "057 000 0000", tel: "+27570000000" }, // CONFIRM: number not yet found; placeholder that dials nobody
  email: "hello@drmotema.co.za", // CONFIRM: demo address
  whatsapp: {
    number: "27672993797", // DEMO: onestweb's own number, so no message reaches the practice. CONFIRM the practice's before launch (the practice's WhatsApp number is not known yet)
    message: "Hi Dr BA Motema Inc, I have a question.",
  },
  /** Open until 8 PM and on weekends (Google listing); exact weekend times are demo values. CONFIRM */
  hours: [
    {days: "Mon-Fri", open: "08:00", close: "20:00"},
    {days: "Sat", open: "09:00", close: "17:00"},
    {days: "Sun", open: "10:00", close: "14:00"},
  ] as { days: string; open?: string; close?: string; closed?: boolean }[],
  holidays: "Please call to check public holiday hours.", // CONFIRM
  dentist: {
    name: "Dr BA Motema", // CONFIRM full name
    title: "Dentist", // CONFIRM: add the exact qualification and HPCSA registration
  },
  credit: { label: "Website by onestweb", href: "https://onestweb.co.za" },
};

/* ==================================================================
   2. LINKS
   ================================================================== */

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Treatments", href: "/treatments" },
] as const;

/** The one main action, in the navbar, the phone menu and the pages. */
export const CTA = { label: "Book Appointment", href: "/#book" } as const;

export const FOOTER_LINKS: { label: string; href: string }[] = [
  ...NAV_LINKS,
  { label: "Opening hours", href: "/#hours" },
  { label: "Find us", href: "/#find-us" },
  CTA,
  { label: "Privacy", href: "/privacy" },
];

export const whatsappHref = (text: string = SITE.whatsapp.message) =>
  `https://wa.me/${SITE.whatsapp.number}?text=${encodeURIComponent(text)}`;
