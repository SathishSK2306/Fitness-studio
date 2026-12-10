import { MADIPAKKAM_URL } from "../../site.config.js";
import { Dumbbell, Flame, Target, TrendingUp, HeartHandshake, HeartPulse } from "lucide-react";

/* =========================================================
   Muscle Markz Fitness Studio — MADIPAKKAM (its own website: madipakkam.musclemarkz.com)

   ⚠ PLACEHOLDER DETAILS. The client has not shared this branch's
   Google listing yet. Replace every line marked TODO before launch
   (also update the address/phone in madipakkam/index.html).
   ========================================================= */

export const BRANCH = {
  key: "madipakkam",
  name: "Muscle Markz Fitness Studio",
  area: "Madipakkam",
  areaLong: "Madipakkam, Chennai",
  href: import.meta.env.DEV ? "/madipakkam/" : `${MADIPAKKAM_URL}/`, // own website
  phoneDisplay: "086100 56003", // TODO: Madipakkam phone (currently Velachery's number)
  phoneHref: "tel:+918610056003", // TODO
  whatsapp: "918610056003", // TODO
  instagram: "", // TODO: Instagram link, if any
  instagramHandle: "",
  address: "Madipakkam, Chennai, Tamil Nadu 600091", // TODO: full street address
  addressShort: "Madipakkam, Chennai 600091", // TODO
  mapsLink: "https://maps.google.com/?q=Muscle+Markz+Fitness+Studio+Madipakkam+Chennai", // TODO: share link from Google Maps
  mapsEmbed:
    "https://maps.google.com/maps?q=Muscle%20Markz%20Fitness%20Studio%20Madipakkam%20Chennai&z=15&output=embed",
  googleReviews: "https://www.google.com/maps/search/?api=1&query=Muscle+Markz+Fitness+Studio+Madipakkam",
  rating: null, // TODO: e.g. 4.9 — hidden while null
  reviews: null, // TODO: e.g. 85
  opens: "6:00 AM", // TODO: confirm
  hoursNote: "Call us to confirm today's timings",
};

export const waLink = (text) =>
  `https://wa.me/${BRANCH.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const NAV_LINKS = [
  { id: "studio", label: "Studio" },
  { id: "programs", label: "Programs" },
  { id: "start", label: "Get Started" },
  { id: "gallery", label: "Gallery" },
  { id: "contact", label: "Contact" },
];

// Stock photos for now. Swap for real studio photos in public/images/madipakkam/.
const u = (id, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=72`;

export const IMAGES = {
  hero: u("1571902943202-507ec2618e8f", 1200),
  heroSmall: u("1517963879433-6ad2b056d712", 600),
  programFeature: u("1593079831268-3381b0db4a77", 1000),
  gallery: [
    { src: u("1574680096145-d05b474e2155", 900), alt: "Member training with dumbbells" },
    { src: u("1605296867304-46d5465a13f1", 900), alt: "Gym floor" },
    { src: u("1576678927484-cc907957088c", 900), alt: "Weights rack" },
    { src: u("1549060279-7e168fcee0c2", 900), alt: "Boxing conditioning" },
    { src: u("1593079831268-3381b0db4a77", 900), alt: "Strength training" },
    { src: u("1526506118085-60ce8714f8c5", 900), alt: "Workout session" },
  ],
};

// TODO: confirm the programs this branch runs.
export const PROGRAMS = [
  { icon: Dumbbell, title: "Strength & Muscle", text: "Structured lifting plans with progressive overload. Coaches correct your form rep by rep, so you build size and strength without injuries.", tags: ["Beginner friendly", "Free weights", "Machines"] },
  { icon: Flame, title: "Fat Loss", text: "Weight training plus conditioning circuits, paired with a simple diet plan you can actually follow at home.", tags: ["Conditioning", "Diet plan"] },
  { icon: Target, title: "Personal Training", text: "One coach, one plan, one goal: yours. Weekly check-ins, progress tracking and full accountability.", tags: ["1-on-1", "Progress tracking"] },
  { icon: TrendingUp, title: "Weight Gain", text: "For the naturally lean. A calorie-smart diet and heavy compound lifts to put on healthy weight.", tags: ["Diet plan", "Compound lifts"] },
  { icon: HeartHandshake, title: "Women's Training", text: "A women-owned brand with a respectful, comfortable space to train for strength, tone and confidence.", tags: ["Safe space", "Guided"] },
  { icon: HeartPulse, title: "Cardio & Stamina", text: "Build the engine: treadmill, cycle and HIIT finishers to improve endurance and heart health.", tags: ["HIIT", "Endurance"] },
];

export const STEPS = [
  { title: "Walk in", text: "Visit the studio, meet the coaches and see the equipment. No pressure." },
  { title: "Get your plan", text: "We check where you are today and set a training and diet plan for your goal." },
  { title: "Show up", text: "Train with a coach in your corner. We track your progress month by month." },
];

// Real Google reviews only. Leave empty to hide the section.
export const REVIEWS = [];

export const TICKER = ["STRENGTH", "FAT LOSS", "WEIGHT GAIN", "PERSONAL TRAINING", "DIET PLANS", "MADIPAKKAM"];

export const GOALS = ["Weight gain", "Muscle building", "Fat loss", "Strength training", "Personal training", "General fitness"];
