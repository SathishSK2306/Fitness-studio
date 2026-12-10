import { SITE_URL } from "../../site.config.js";
import {
  Dumbbell, Flame, Target, TrendingUp, Apple, Users, HeartPulse, Weight,
} from "lucide-react";

/* =========================================================
   Muscle Markz Fitness Studio — VELACHERY (main branch, shown at "/")
   Source: Google Business Profile. Lines marked CONFIRM need checking
   with the client before launch.
   ========================================================= */

export const BRANCH = {
  key: "velachery",
  name: "Muscle Markz Fitness Studio",
  area: "Velachery",
  areaLong: "Velachery 100 Feet Road",
  href: import.meta.env.DEV ? "/" : `${SITE_URL}/`,
  phoneDisplay: "086100 56003",
  phoneHref: "tel:+918610056003",
  whatsapp: "918610056003", // CONFIRM: is this number on WhatsApp?
  instagram: "", // CONFIRM: add Instagram link, e.g. "https://www.instagram.com/musclemarkz/"
  instagramHandle: "",
  address: "109, Velachery Bypass Rd (100 Feet Road), Velachery, Chennai, Tamil Nadu 600042",
  addressShort: "109, Velachery Bypass Rd (100 Ft Rd)",
  mapsLink: "https://maps.google.com/?q=Muscle+Markz+Fitness+Studio,+109+Velachery+Bypass+Rd,+Velachery,+Chennai+600042",
  mapsEmbed:
    "https://maps.google.com/maps?q=Muscle%20Markz%20Fitness%20Studio%2C%20109%20Velachery%20Bypass%20Rd%2C%20Velachery%2C%20Chennai%20600042&z=16&output=embed",
  googleReviews: "https://www.google.com/maps/search/?api=1&query=Muscle+Markz+Fitness+Studio+Velachery",
  rating: 4.8,
  reviews: 122,
  opens: "6:00 AM",
  hoursNote: "Call us to confirm today's timings", // CONFIRM: full opening hours
};

export const waLink = (text) =>
  `https://wa.me/${BRANCH.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "services", label: "Training" },
  { id: "why", label: "Why Us" },
  { id: "gallery", label: "Gallery" },
  { id: "reviews", label: "Reviews" },
  { id: "contact", label: "Contact" },
];

// Stock photos for now. Swap for real studio photos: put them in public/images/velachery/
// and use paths like "/images/velachery/hero.jpg".
const u = (id, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=72`;

export const IMAGES = {
  hero: u("1534438327276-14e5300c3a48", 1920),
  aboutMain: u("1540497077202-7c8a3999166f"),
  aboutSmall: u("1583454110551-21f2fa2afe61", 600),
  why: u("1517836357463-d25dfeac3438", 1920),
  gallery: [
    { src: u("1571019614242-c5c5dee9f50b", 800), alt: "Athlete training", cls: "g-tall" },
    { src: u("1581009146145-b5ef050c2e1e", 800), alt: "Dumbbell workout" },
    { src: u("1599058917212-d750089bc07e", 800), alt: "Kettlebell training" },
    { src: u("1534438327276-14e5300c3a48", 1200), alt: "Gym equipment", cls: "g-wide" },
  ],
};

// CONFIRM: adjust to the programs the Velachery branch actually runs.
export const SERVICES = [
  { icon: Dumbbell, title: "Strength Training", text: "Progressive lifting programs that build real, lasting power." },
  { icon: TrendingUp, title: "Muscle Gain", text: "Hypertrophy-focused plans to add quality size, the right way." },
  { icon: Flame, title: "Fat Loss", text: "Training and conditioning built to burn fat and keep it off." },
  { icon: Target, title: "Personal Training", text: "One-on-one coaching with a plan built only for you." },
  { icon: Apple, title: "Diet Guidance", text: "Simple nutrition plans that match your goal and lifestyle." },
  { icon: Weight, title: "Weight Training", text: "Free weights and machines for beginners to advanced lifters." },
  { icon: HeartPulse, title: "Cardio & Conditioning", text: "Build stamina, heart health and everyday energy." },
  { icon: Users, title: "Women's Fitness", text: "A safe, women-owned space with coaching that respects your goals." },
];

export const WHY = [
  { title: "Discipline First", text: "We don't just build muscle. We build the habit of showing up, every single day." },
  { title: "Coaches Who Care", text: "Trainers who track your progress and push you to the next level." },
  { title: "Women-Owned Studio", text: "Founded and run by women, with a culture of respect for every member." },
  { title: "Everyone Belongs", text: "An LGBTQ+ friendly gym where you can train without judgement." },
];

// Real Google reviews only. Add more as { text, by } objects.
export const REVIEWS = [
  {
    text: "It's not a place to grow muscle… it's a place to grow discipline. Vathiyare, parunga — innum 6 months la nalla weight gain panni kamikuren! Maja master neenga. Maja gym pa, solradhuku vaarthaiye illa!",
    by: "Google Review",
  },
];

export const MARQUEE = ["DISCIPLINE", "STRENGTH", "MUSCLE GAIN", "FAT LOSS", "PERSONAL TRAINING", "DIET PLANS", "VELACHERY"];

export const GOALS = ["Weight gain", "Muscle building", "Fat loss", "Strength training", "Personal training", "General fitness"];
