import { site } from "./site";

/**
 * Version anglaise du contenu (portfolio v2, /en).
 * Même forme que `site` : seuls les textes affichés sont traduits, le reste est repris tel quel.
 */
const projectsEn = [
  {
    period: "Since Sept. 2024",
    role: "Full-stack developer, permanent",
    summary:
      "Building new features: administration, configuration, order management and payment.",
  },
  {
    period: "May – Sept. 2024",
    role: "Full-stack developer",
    summary:
      "Took over a hard-to-use, unstable back office and rebuilt it into a more direct interface for internal teams.",
  },
  {
    period: "May 2023 – Feb. 2024",
    role: "Full-stack developer",
    summary:
      "Built an order management platform from scratch, inside an existing and highly siloed information system.",
  },
  {
    period: "April 2022 – April 2023",
    role: "React front-end developer",
    summary:
      "Migration and visual redesign of a platform module, on a high-traffic product where every regression shows immediately.",
  },
];

export const siteEn: typeof site = {
  ...site,
  job: "Full-stack developer",
  intro: "Hey, I’m Cédric",
  projects: site.projects.map((project, index) => ({
    ...project,
    ...projectsEn[index],
  })),

  heroTitle: ["Digital web", "developer"],
  tips: [
    "Coding is changing the world.",
    "Walk the walk, ship the code (^^)",
    "It works on my machine. Promise.",
    "Every bug fixed hides another one.",
    "Coffee is a production dependency.",
    "The cloud is just someone else’s computer.",
    "The best code is the code you don’t write.",
    "Ctrl+S first, even in life.",
    "A fast site is a client who stays.",
    "Start small, ship often.",
  ],
  heroTagline: { start: "I build websites", emphasis: "that feel like you." },
  manifesto:
    "I love building websites that reveal the potential of your business, while staying true to what you really need. I listen, I suggest, then I build to last.",
  aboutIntro: {
    greeting: ["Hey, I’m", "Cédric."],
    text: {
      start:
        "It all started in 2018, with my very first app going live. Since then, I’ve worked for brands like Hermès and PMU, and today at Nanotera. What I’ve learned: a good website is one that",
      emphasis: "really",
      end: "serves the people who use it.",
    },
    servicesTitle: ["The services", "I offer"],
    servicesIntro: "",
  },
  services: [
    {
      id: "creation",
      title: "Website creation",
      text: "A showcase site or an online shop, from mockup to launch.",
    },
    {
      id: "refonte",
      title: "Redesign",
      text: "An outdated site brought up to date, faster and easy to read on mobile.",
    },
    {
      id: "maintenance",
      title: "Maintenance",
      text: "Updates, backups and small changes as you go.",
    },
    {
      id: "bugs",
      title: "Bug fixing",
      text: "A form that no longer sends, a broken page: I find it and fix it.",
    },
    {
      id: "fonctionnalites",
      title: "New features",
      text: "Booking, payments, customer area: your site grows with you.",
    },
  ],

  clientWorks: [
    {
      ...site.clientWorks[0],
      category: "Restaurant",
      status: "Demo project",
      description:
        "The website of a Guinean restaurant in Paris: the menu, the lunch deal and table booking in a few seconds.",
    },
    {
      ...site.clientWorks[1],
      category: "Pharmacy",
      status: "Client",
      description:
        "The showcase website of a neighbourhood pharmacy: practical information, services and contact.",
    },
    {
      ...site.clientWorks[2],
      category: "Online shop",
      status: "Maintenance",
      description:
        "The online shop of a Parisian perfume house: brought back online after an outage, secured, with ongoing updates.",
    },
  ],

  contact: {
    text: "Have an idea, a business to promote or a website that deserves a new life? Tell me about your project: we’ll talk it through simply, and I’ll reply within 24 hours.",
    cta: "Let’s talk about your project",
  },
};
