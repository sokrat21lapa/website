import type { StaticImageData } from "next/image";
import plexytrade from "@/public/plexytrade.png";
import tradesmart from "@/public/tradesmart.png";
import vivere from "@/public/vivere.png";
import wtm from "@/public/wtm.png";
import digidoc from "@/public/digidoc.png";

// All site copy lives here. Edit this file to update the website.

export const site = {
  name: "Sokrat Lapa",
  role: "Senior Front-End Engineer",
  location: "Albania · Greece",
  email: "lapa.sokrat@hotmail.com",
  phone: "+355 67 58 85 088",
  linkedin: "https://www.linkedin.com/in/sokrat-lapa-3327a711b",
  github: "https://github.com/sokrat21lapa",
  /** File in /public. Replace the PDF there to update the CV. */
  cv: "/sokrat-lapa-cv.pdf",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  description:
    "Senior Front-End Engineer with 7+ years building fast, scalable web and mobile products in React, Next.js, Angular, Vue and React Native.",
};

export const stats = [
  { value: "7+", label: "years building web and mobile products" },
  { value: "−30%", label: "development time after a monorepo re-architecture" },
  { value: "−40%", label: "onboarding time for new developers" },
  { value: "+10%", label: "conversion rate from performance work" },
];

export const featured = {
  name: "KaKtu",
  meta: "Featured · Real estate · better.",
  description:
    "An interactive property search built around the map. Google Maps and Mapbox GL power dynamic exploration, while optimised API usage cut map service costs.",
  results: [
    { value: "+35%", label: "user session time" },
    { value: "Lower", label: "map service costs" },
  ],
  tech: ["Mapbox GL", "Google Maps"],
};

type Project = {
  name: string;
  domain: string;
  description: string;
  tech: string;
  /** Optional 16:9 thumbnail shown at the top of the card. */
  image?: {
    src: StaticImageData;
    alt: string;
    /** Set for mostly white screenshots so they get a stronger navy tint. */
    light?: boolean;
  };
};

export const projects: Project[] = [
  { name: "PlexyTrade", domain: "Trading", description: "A trading platform where I develop and maintain the website, client portal and back office.", tech: "Vue.js", image: { src: plexytrade, light: true, alt: "PlexyTrade homepage with market prices and a performance chart" } },
  { name: "TradeSmart", domain: "Trading", description: "An online trading platform. I build and maintain its public website, client portal and back office.", tech: "Vue.js", image: { src: tradesmart, alt: "TradeSmart homepage with its headline over a view of Earth at night" } },
  { name: "Vivere", domain: "Events", description: "Event ticketing with responsive interfaces and secure payment flows that lifted checkout completion.", tech: "Angular", image: { src: vivere, light: true, alt: "Vivere homepage with a featured comedy show and upcoming events" } },
  { name: "DigiDoc", domain: "Healthcare", description: "An online hospital: patients keep their full medical history and video-call doctors in the mobile app, while a CRM handles patients, doctors and sales.", tech: "React Native · Angular", image: { src: digidoc, light: true, alt: "Illustration of the DigiDoc CRM dashboard and a doctor video call in the mobile app" } },
  { name: "WTM", domain: "Events", description: "A scalable event planning mobile app that served 500+ daily active users, built for stability and smooth flows.", tech: "React Native", image: { src: wtm, alt: "WTM logo over a collage of its community event posters" } },
];

export const principles = [
  { title: "Performance first", body: "Lighthouse audits, lazy loading and lean bundles, measured against real UX and conversion numbers." },
  { title: "Framework-fluent", body: "React, Next.js, Angular, Vue or React Native: I get productive fast in any codebase." },
  { title: "Built to scale", body: "Monorepos, shared components and clear patterns that make the next feature cheaper than the last." },
  { title: "Team multiplier", body: "Documented workflows, structured onboarding and mentoring that turned interns into full-time engineers." },
];

export const jobs = [
  {
    company: "OneSoft (ZettaOnline)",
    role: "Senior Front-End Engineer",
    dates: "Dec 2023 — Present",
    points: [
      "Architected a monorepo with shared overlays, unifying multiple platforms and cutting development time by 30%.",
      "Led a large-scale refactor to reusable components and patterns, reducing overall code size by 28%.",
      "Designed workflows and a structured onboarding path that shortened onboarding by 40%.",
      "Drove Lighthouse-led performance work that raised UX scores and conversion by 10%.",
    ],
  },
  {
    company: "better.",
    role: "Front-End Engineer",
    dates: "Oct 2019 — Nov 2023",
    points: [
      "Delivered an internal loan management system for Intesa Sanpaolo Bank in Angular.",
      "Engineered KaKtu, a map-driven real estate platform that increased session time by 35%.",
      "Built features for medical appointments, event ticketing and event planning apps.",
      "Mentored interns, two of whom joined full-time.",
    ],
  },
];

export const dailyDrivers = ["React", "Next.js", "TypeScript", "Angular", "Vue"];

export type Ecosystem = "react" | "angular" | "vue";

/** `eco` sets the dot colour; leave it out for framework-agnostic tools. */
export const stack: { group: string; items: { name: string; eco?: Ecosystem }[] }[] = [
  {
    group: "Frameworks",
    items: [
      { name: "React", eco: "react" },
      { name: "Next.js", eco: "react" },
      { name: "Angular", eco: "angular" },
      { name: "Vue", eco: "vue" },
      { name: "React Native", eco: "react" },
      { name: "Node.js" },
    ],
  },
  {
    group: "Languages & core",
    items: [
      { name: "TypeScript" },
      { name: "JavaScript" },
      { name: "HTML" },
      { name: "CSS" },
      { name: "React Hooks", eco: "react" },
      { name: "Composition API", eco: "vue" },
    ],
  },
  {
    group: "State & data",
    items: [
      { name: "Redux Toolkit", eco: "react" },
      { name: "Context API", eco: "react" },
      { name: "NgRx", eco: "angular" },
      { name: "RxJS", eco: "angular" },
      { name: "Pinia", eco: "vue" },
      { name: "Vuex", eco: "vue" },
      { name: "Axios" },
    ],
  },
  {
    group: "Routing & maps",
    items: [
      { name: "React Router", eco: "react" },
      { name: "React Navigation", eco: "react" },
      { name: "Angular Router", eco: "angular" },
      { name: "Vue Router", eco: "vue" },
      { name: "Mapbox GL" },
      { name: "Google Maps" },
    ],
  },
  {
    group: "UI & styling",
    items: [
      { name: "Tailwind" },
      { name: "Sass" },
      { name: "MUI", eco: "react" },
      { name: "Angular Material", eco: "angular" },
      { name: "Vuetify", eco: "vue" },
      { name: "Storybook" },
    ],
  },
  {
    group: "Build, test & forms",
    items: [
      { name: "Vite" },
      { name: "Jest" },
      { name: "React Hook Form", eco: "react" },
      { name: "Reactive Forms", eco: "angular" },
      { name: "FormKit", eco: "vue" },
      { name: "Git" },
      { name: "Jira" },
    ],
  },
];

export const education = {
  degree: "Bachelor in Informatics",
  school: "Faculty of Natural Science, University of Tirana",
  years: "2016 – 2019",
};

export const languages = [
  { name: "Albanian", level: "Native" },
  { name: "English", level: "Professional" },
  { name: "Italian", level: "Limited" },
];
