/* ==================================================================
   SAMPLES (reviews, team, before and after)
   ------------------------------------------------------------------
   Everything in this file is made up for the pitch, and the page marks
   each entry "Sample". Swap it for the practice's own before launch:
     - REVIEWS  real reviews, used with the patient's permission
     - TEAM     real names, roles and portraits (now Pexels stock photos)
     - CASES    real before-and-after photos, with written consent (now
                photos from published dental cases, CC BY 4.0, cropped
                to 1280 x 688)
   ================================================================== */

import { SITE } from "@/components/ui/site";

export type Case = { id: "clean" | "white" | "chip" | "gap"; name: string; text: string; before: string; after: string; credit: { by: string; href: string } };

export const CASES: Case[] = [
  { id: "white", name: "Teeth whitening", text: "The shade of natural teeth is lightened. Results differ from person to person.", before: "Upper front teeth with a yellow shade", after: "The same teeth in a lighter shade", credit: { by: "Mehra et al., Cureus", href: "https://doi.org/10.7759/cureus.119724" } },
  { id: "gap", name: "Missing teeth", text: "A bridge fills the gaps, held by the teeth on either side of them.", before: "Gaps on both sides of the two front teeth", after: "The same smile with the gaps filled by a bridge", credit: { by: "Rathod et al., Cureus", href: "https://doi.org/10.7759/cureus.114175" } },
  { id: "chip", name: "Chipped tooth", text: "Tooth-coloured filling material rebuilds the part that broke off.", before: "A front tooth with its lower edge broken off", after: "The same tooth rebuilt to match its neighbour", credit: { by: "Liu et al., Clinical Case Reports", href: "https://doi.org/10.1002/ccr3.73783" } },
  { id: "clean", name: "Tartar and gum care", text: "Hardened tartar is cleaned off and the swollen gums are treated.", before: "Teeth with brown tartar and swollen gums", after: "The same mouth, with clean teeth and healed gums", credit: { by: "Ghodpage et al., Cureus", href: "https://doi.org/10.7759/cureus.119182" } },
];

export type Review = { name: string; about: string; text: string };

export const REVIEWS: Review[] = [
  { name: "Tumelo P.", about: "After work", text: "I asked for a time after work and got a call back with what was open." },
  { name: "Riana F.", about: "Filling", text: "Straight answers. What it is, what it costs, how many visits to plan for." },
  { name: "Kagiso B.", about: "Check-up", text: "The X-ray was on the screen and I could see what the dentist was pointing at." },
  { name: "Mamello T.", about: "Brought a parent", text: "My mother had many questions. All of them were answered, and nobody rushed her." },
];

export type Person = { name: string; role: string; text: string; photo: string; pos: string };

export const TEAM: Person[] = [
  { name: SITE.dentist.name, role: "Dentist and owner", text: "Examines you and plans the visits with you.", photo: "/samples/dentist.webp", pos: "50% 12%" },
  { name: "Nthabiseng L.", role: "Oral hygienist", text: "Cleaning, gum care and advice for home.", photo: "/samples/hygienist.webp", pos: "50% 12%" },
  { name: "Teboho M.", role: "Dental assistant", text: "Works beside the dentist at the chair.", photo: "/samples/assistant.webp", pos: "50% 20%" },
];
