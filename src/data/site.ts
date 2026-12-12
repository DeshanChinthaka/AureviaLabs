/**
 * Company wide settings. Rename the company, change the tagline or swap
 * contact details here; no component code needs to change.
 */
export const site = {
  name: "Aurevia Labs",
  wordmark: "AUREVIA",
  tagline: "Software, crafted and tested.",
  pitch:
    "We design, build and test web apps, POS systems and websites for growing businesses in Sri Lanka.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://aurevialabs.vercel.app",
  location: "Sri Lanka, working with clients anywhere",

  // Placeholders until a real domain and number exist
  email: "hello@aurevialabs.example",
  whatsapp: {
    display: "+94 7X XXX XXXX",
    link: "https://wa.me/94700000000",
  },

  socials: {
    github: "https://github.com/",
    linkedin: "https://www.linkedin.com/",
  },

  logo: {
    full: "/brand/logo.svg",
    mark: "/brand/logo-mark.svg",
    og: "/brand/og-image.png",
  },

  nav: [
    { label: "Work", href: "/#work" },
    { label: "Services", href: "/#services" },
    { label: "Build yours", href: "/#build" },
    { label: "Process", href: "/#process" },
    { label: "Team", href: "/#team" },
    { label: "Contact", href: "/#contact" },
  ],

  footerLinks: [
    { label: "Work", href: "/#work" },
    { label: "Services", href: "/#services" },
    { label: "Team", href: "/#team" },
    { label: "Contact", href: "/#contact" },
  ],

  hero: {
    eyebrow: "Software studio · Sri Lanka",
    stages: [
      { label: "Design", line: "Every project starts as a clear plan and a clickable prototype." },
      { label: "Build", line: "Modern, clean code with weekly updates you can follow along." },
      { label: "Test", line: "Manual and automated testing before anything goes live." },
    ],
    badge: "DESIGNED · BUILT · TESTED · ",
  },

  process: [
    { title: "Discover", line: "We learn your business and write down exactly what it needs." },
    { title: "Design", line: "Screens and a clickable prototype you can try before we code." },
    { title: "Build", line: "Modern code, weekly updates, a live preview link to follow along." },
    {
      title: "Test",
      line: "Manual and automated tests on every feature and every device.",
      highlight: true,
    },
    { title: "Launch", line: "We deploy, train your staff and stay on for support." },
  ],

  /** The three facts under the "Design that moves" wave */
  facts: [
    { title: "Clean, modern code", line: "Built to last" },
    { title: "Manual and automated QA", line: "Every release" },
    { title: "Sri Lanka", line: "Working with clients anywhere" },
  ],
} as const;

export type Site = typeof site;
