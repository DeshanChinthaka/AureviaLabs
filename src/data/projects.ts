/**
 * All project content and colour worlds. Adding a project means adding one
 * object to this array; the slider and a detail page appear automatically.
 *
 * Screenshots: drop PNGs into /public/projects/<slug>/ (3 desktop at
 * 1440 × 900 and 1 mobile at 390 × 844) and list their paths below.
 * While a list is empty a styled placeholder screen is shown instead.
 */

export type ProjectStatus = "live" | "in-development";

export type Palette = {
  /** Short description of the colour world */
  name: string;
  /** Button and highlight colour */
  accent: string;
  /** Text colour that sits on top of the accent */
  onAccent: string;
  /** Soft glow behind the mockups */
  glow: string;
  /** Section background in each theme */
  bg: { dark: string; light: string };
  /** Accent used for text on a light background (needs more contrast) */
  accentTextLight: string;
};

export type Project = {
  slug: string;
  name: string;
  /** Giant gradient word behind the mockups in the slider */
  word: string;
  /** Top and bottom colours of that word */
  wordGradient: [string, string];
  /** Two small notifications that float over the mockups */
  notes: { text: string; color: string }[];
  summary: string;
  description: string;
  status: ProjectStatus;
  liveUrl?: string;
  palette: Palette;
  problem: string;
  solution: string;
  features: { title: string; body: string }[];
  /** Small floating UI fragments around the mockups */
  fragments: { label: string; value: string }[];
  screenshots: { desktop: string[]; mobile?: string };
};

export const projects: Project[] = [
  {
    slug: "tuition",
    word: "INSTITUTE",
    wordGradient: ["#6F7DFF", "#D4AF37"],
    notes: [
      { text: "Attendance marked · Grade 11", color: "#3CCF6E" },
      { text: "Fees received · Rs 6,500", color: "#D4AF37" },
    ],
    name: "Tuition Institute Management System",
    summary:
      "A web system that runs a tuition institute: students, classes, attendance and fee payments in one place.",
    description:
      "One place to enrol students, schedule classes, track attendance and collect fees, replacing paper registers and spreadsheets.",
    status: "live",
    liveUrl: undefined, // add the live URL when ready
    palette: {
      name: "Royal blue with gold",
      accent: "#D4AF37",
      onAccent: "#070B16",
      glow: "#1E3A8A",
      bg: { dark: "#1A2452", light: "#E9EDF8" },
      accentTextLight: "#1E3A8A",
    },
    problem:
      "Staff tracked hundreds of students across paper registers and spreadsheets. Fees were missed, timetables clashed and parents had no clear view of progress.",
    solution:
      "A web app with role based access for admins, teachers and staff, built around the daily flow of the institute.",
    features: [
      {
        title: "Student records",
        body: "Enrolment, class history and contact details in one profile.",
      },
      { title: "Attendance", body: "Mark a full class in seconds and spot absences early." },
      { title: "Fee tracking", body: "See who has paid, who is due and print receipts instantly." },
    ],
    fragments: [
      { label: "Students", value: "1,248" },
      { label: "Attendance today", value: "94%" },
      { label: "Fees collected", value: "Rs 412k" },
      { label: "Next class", value: "Physics · 4 PM" },
    ],
    screenshots: { desktop: ["/projects/tuition/desktop.webp"], mobile: "/projects/tuition/mobile.webp" },
  },
  {
    slug: "better-butter",
    word: "BUTTER",
    wordGradient: ["#F6D77A", "#C8961E"],
    notes: [
      { text: "Order #1042 · Rs 2,450", color: "#F2C14E" },
      { text: "Low stock · Butter croissant", color: "#E5484D" },
    ],
    name: "Better Butter Bakery",
    summary:
      "A POS system and modern website for a bakery in the Colombo area, with billing, stock and daily sales.",
    description:
      "A fast point of sale for the counter and a warm, appetising website that lets customers browse the menu and place orders.",
    status: "in-development",
    palette: {
      name: "Butter yellow with cream",
      accent: "#F2C14E",
      onAccent: "#1F1603",
      glow: "#F2C14E",
      bg: { dark: "#3A3317", light: "#FBF3DC" },
      accentTextLight: "#7A5A0C",
    },
    problem:
      "Busy mornings meant long queues, handwritten bills and no clear record of what sold out or went to waste.",
    solution:
      "A touch friendly POS with live stock, paired with a website that shows today's menu.",
    features: [
      { title: "Quick billing", body: "Large touch targets and favourites for the busiest items." },
      { title: "Live stock", body: "Know what is left on the shelf and what to bake tomorrow." },
      { title: "Online menu", body: "Customers browse the menu and place orders ahead." },
    ],
    fragments: [
      { label: "Order #2041", value: "Rs 1,850" },
      { label: "Butter cake", value: "12 left" },
      { label: "Today", value: "186 sales" },
      { label: "Paid", value: "Card · Cash" },
    ],
    screenshots: { desktop: ["/projects/better-butter/desktop.webp"], mobile: "/projects/better-butter/mobile.webp" },
  },
  {
    slug: "hot-box",
    word: "HOT BOX",
    wordGradient: ["#FFB347", "#E4572E"],
    notes: [
      { text: "New order · 2 × Chicken Hot Box", color: "#E4572E" },
      { text: "Out for delivery", color: "#3CCF6E" },
    ],
    name: "Hot Box",
    summary:
      "A restaurant website where customers order hot boxes online, connected to a POS for the kitchen and counter.",
    description:
      "A bold restaurant site where customers order online, linked to a kitchen friendly POS so every order lands in one queue.",
    status: "in-development",
    palette: {
      name: "Ember orange with charcoal",
      accent: "#E4572E",
      onAccent: "#140C0A",
      glow: "#E4572E",
      bg: { dark: "#4A221D", light: "#F7EEEA" },
      accentTextLight: "#A93A16",
    },
    problem:
      "Phone orders were written on paper, mixed up at the counter and impossible to track during the dinner rush.",
    solution:
      "Online ordering that feeds straight into the POS, with clear statuses for the kitchen and the customer.",
    features: [
      {
        title: "Online ordering",
        body: "Customers build their order and pay or choose cash on delivery.",
      },
      { title: "Kitchen queue", body: "Every order in one list, from the web or the counter." },
      { title: "Daily reports", body: "Sales, best sellers and peak hours at a glance." },
    ],
    fragments: [
      { label: "New order", value: "Table 7" },
      { label: "Kitchen", value: "4 in queue" },
      { label: "Spicy wings", value: "Best seller" },
      { label: "Delivery", value: "18 min" },
    ],
    screenshots: { desktop: ["/projects/hot-box/desktop.webp"], mobile: "/projects/hot-box/mobile.webp" },
  },
  {
    slug: "lucky-paw",
    word: "LUCKY PAW",
    wordGradient: ["#9BE7DA", "#2BB3A3"],
    notes: [
      { text: "Added to cart · Rope toy", color: "#2BB3A3" },
      { text: "Pet adoption day · Saturday", color: "#F2C14E" },
    ],
    name: "Lucky PAW",
    summary:
      "An online store for pet needs: toys, food and pet events, with a simple cart and order management.",
    description:
      "A friendly online store for pet owners to buy food and toys, and sign up for local pet events.",
    status: "in-development",
    palette: {
      name: "Teal with sand",
      accent: "#2BB3A3",
      onAccent: "#04201D",
      glow: "#2BB3A3",
      bg: { dark: "#0F3B38", light: "#F3EBDD" },
      accentTextLight: "#16695F",
    },
    problem:
      "Orders came in through social media messages, stock was tracked by memory and events were announced in scattered posts.",
    solution:
      "A proper store with a catalogue, cart and checkout, plus an events page with simple sign ups.",
    features: [
      {
        title: "Product catalogue",
        body: "Food, toys and accessories with filters by pet and size.",
      },
      { title: "Cart and checkout", body: "A short, clear checkout that works well on phones." },
      { title: "Pet events", body: "Upcoming events with sign ups and reminders." },
    ],
    fragments: [
      { label: "Cart", value: "3 items" },
      { label: "Dog food 5kg", value: "In stock" },
      { label: "Adoption day", value: "Sat · 10 AM" },
      { label: "Order", value: "Shipped" },
    ],
    screenshots: { desktop: ["/projects/lucky-paw/desktop.webp"], mobile: "/projects/lucky-paw/mobile.webp" },
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getNextProject(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
}
