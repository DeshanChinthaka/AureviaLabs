import {
  AppWindow,
  MousePointer2,
  PenTool,
  ReceiptText,
  ShieldCheck,
  Smartphone,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  slug: string;
  title: string;
  line: string;
  icon: LucideIcon;
  details: string[];
};

export const services: Service[] = [
  {
    slug: "web-applications",
    title: "Web applications",
    line: "Custom systems for students, stock, orders and staff, built to grow with you.",
    icon: AppWindow,
    details: [
      "Dashboards and admin panels shaped around how you work",
      "Role based logins for owners, managers and staff",
      "Reports you can export to Excel or PDF",
    ],
  },
  {
    slug: "mobile-apps",
    title: "Mobile apps",
    line: "Android and iOS apps your customers and your team will enjoy using.",
    icon: Smartphone,
    details: [
      "One codebase for Android and iOS",
      "Push notifications and offline friendly screens",
      "Help publishing to the Play Store and App Store",
    ],
  },
  {
    slug: "pos-systems",
    title: "POS systems",
    line: "Fast billing, stock tracking and daily reports for shops, bakeries and restaurants.",
    icon: ReceiptText,
    details: [
      "Fast touch billing with receipt printing",
      "Live stock with low stock alerts",
      "Daily, weekly and monthly sales reports",
    ],
  },
  {
    slug: "website-design",
    title: "Website design",
    line: "Modern business websites that look premium and load fast on any phone.",
    icon: PenTool,
    details: [
      "Custom design, not a template",
      "Fast on phones, friendly to Google",
      "Easy to update content",
    ],
  },
  {
    slug: "prototype-websites",
    title: "Prototype websites",
    line: "Clickable prototypes to test an idea with real users before full development.",
    icon: MousePointer2,
    details: [
      "Clickable screens in days, not months",
      "Show investors or customers before you build",
      "A clear plan and estimate for the full build",
    ],
  },
  {
    slug: "qa-testing",
    title: "QA and testing",
    line: "Manual and automated testing so your software ships without surprises.",
    icon: ShieldCheck,
    details: [
      "Test plans and manual testing on real devices",
      "Automated tests that run before every release",
      "Bug reports your developers can act on",
    ],
  },
];
