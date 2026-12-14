// All site copy lives here. Edit this file to update the website.

export const site = {
  name: "Sokrat Lapa",
  role: "Senior Front-End Engineer",
  location: "Albania · Greece",
  email: "lapa.sokrat@hotmail.com",
  phone: "+355 67 58 85 088",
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

// TODO: fill in the [placeholders].
export const projects = [
  { name: "EuroTrader", domain: "Trading", description: "[What the platform does and your role in it.]", tech: "[Stack]" },
  { name: "PlexyTrade", domain: "Trading", description: "[What the platform does and your role in it.]", tech: "[Stack]" },
  { name: "TradeSmart", domain: "Trading", description: "[What the platform does and your role in it.]", tech: "[Stack]" },
  { name: "Vivere", domain: "Events", description: "Event ticketing with responsive interfaces and secure payment flows that lifted checkout completion.", tech: "Angular" },
  { name: "DigiDoc", domain: "Healthcare", description: "Medical appointments with real-time scheduling and patient data management, plus a CRM for staff.", tech: "React Native · Angular" },
  { name: "WTM", domain: "Events", description: "A scalable event planning mobile app serving 500+ daily active users, built for stability and smooth flows.", tech: "[Stack]" },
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

export const stack = [
  { group: "Frameworks", items: ["React", "Next.js", "Angular", "Vue.js", "React Native", "Node.js"] },
  { group: "Languages & state", items: ["TypeScript", "JavaScript", "Redux Toolkit", "NgRx", "Pinia", "Vuex", "Context API"] },
  { group: "UI & styling", items: ["Tailwind", "Sass", "Material UI", "Angular Material", "Vuetify", "Storybook"] },
  { group: "Tooling & quality", items: ["Vite", "Jest", "React Hook Form", "FormKit", "Axios", "Git", "Jira"] },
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
