import { randomUUID } from "node:crypto";

export const sections = [
  { id: "about", label: "À propos" },
  { id: "skills", label: "Compétences" },
  { id: "works", label: "Expériences" },
  { id: "contact", label: "Contact" },
];

export const site = {
  fullname: "Cédric Ngouné",
  firstname: "Cédric",
  job: "Développeur full-stack",
  intro: "Hey, je suis Cédric",
  email: "ngouneced@gmail.com",
  phone: "07 62 19 60 04",
  location: "Le Vésinet (78), Île-de-France",
  availability: "",

  photo: "/me.jpeg",
  initial: "CN",

  cv: "/cv.pdf",

  headline: "Ingénieur développeur web",

  figures: [
    { value: "05", legend: "années d’expérience" },
    { value: "04", legend: "plateformes livrées" },
    { value: "15+", legend: "technologies maîtrisées" },
    { value: "02", legend: "semaines par cycle de livraison" },
  ],

  tagline: [
    { text: "Ingénieur développeur web, je construis des" },
    { text: "API solides", accent: true },
    { text: "et des" },
    { text: "interfaces web modernes", accent: true },
    { text: "avec une sensibilité sur l'expérience utilisateur." },
  ],

  currentJob: {
    year: "2024",
    description: "Développeur full-stack, CDI",
    school: "ELPEV Group",
  },

  about: [
    "Ingénieur développeur web et passionné de nouvelles technologies, j'accorde une grande importance à la qualité d'un projet tant sur l'aspect UX, que sur l'aspect fonctionnel et technique.",
  ],

  projects: [
    {
      id: randomUUID(),
      name: "CDI",
      client: "Nanotera",
      initials: "EG",
      /** Logo : apps/v2/public/logos/elpev-group.svg (ou .png / .webp) */
      logo: "elpev-group",
      period: "Depuis sept. 2024",
      role: "Développeur full-stack, CDI",
      summary:
        "Développement des nouvelles fonctionnalités : administration, configuration, gestion des commandes et paiement.",
      highlights: [
        "Migration d’une API GraphQL vers des services REST plus stables et plus simples à maintenir",
        "Architecture trois tiers, séparation nette entre présentation, métier et données",
        "Mise en production à chaque fin de sprint, avec démonstration",
      ],
      stack: [
        "React",
        "TypeScript",
        "NestJS",
        "Symfony",
        "PostgreSQL",
        "RabbitMQ",
        "Kubernetes",
      ],
    },
    {
      id: randomUUID(),
      name: "Consultant",
      client: "Reforest’Action",
      initials: "RA",
      /** Logo : apps/v2/public/logos/reforest-action.svg (ou .png / .webp) */
      logo: "reforest-action",
      period: "Mai – sept. 2024",
      role: "Développeur full-stack",
      summary:
        "Reprise d’un back-office difficile à utiliser et instable, refondu vers une interface plus directe pour les équipes internes.",
      highlights: [
        "Développement des fonctionnalités côté front, sur une base Vue.js",
        "Reprise de la conception du code et de sa documentation",
        "Mise en place des tests et de l’outillage de développement",
      ],
      stack: [
        "Vue.js",
        "Vite",
        "Vitest",
        "Node.js",
        "Prisma",
        "MongoDB",
        "Scaleway",
      ],
    },
    {
      id: randomUUID(),
      name: "Consultant",
      client: "Hermès",
      initials: "HM",
      logo: "hermes",
      period: "Mai 2023 – fév. 2024",
      role: "Développeur full-stack",
      summary:
        "Construction d’une plateforme de gestion de commandes partie de zéro, dans un système d’information existant et fortement cloisonné.",
      highlights: [
        "Création du back office'",
        "Création des APIs + système évenementiel entre les micros services, ",
        "Corrections de bugs, démos",
      ],
      stack: [
        "React",
        "TypeScript",
        "Jest",
        "Event driven",
        "MongoDB",
        "MySQL",
        "AWS",
      ],
    },
    {
      id: randomUUID(),
      name: "Consultant",
      client: "PMU",
      initials: "PM",
      /** Logo : apps/v2/public/logos/pmu.svg (ou .png / .webp) */
      logo: "pmu",
      period: "Avril 2022 – avril 2023",
      role: "Développeur front-end React",
      summary:
        "Migration et refonte graphique d’un module de la plateforme, sur un produit à fort trafic où chaque régression se voit immédiatement.",
      highlights: [
        "Migration du module vers React et TypeScript",
        "Correction des anomalies remontées en production",
        "Ateliers techniques et démonstrations auprès des équipes produit",
      ],
      stack: [
        "React",
        "TypeScript",
        "Jest",
        "Symfony",
        "MySQL",
        "Docker",
        "AWS",
      ],
    },
  ],

  /* --- Portfolio v2 (design éditorial noir et blanc) --- */
  heroTitle: ["Développeur", "web digital"],
  /** Petites phrases qui défilent sous le nom, dans l'en-tête */
  tips: [
    "Coder, c'est changer le monde.",
    "C'est en marchant qu'on trouve des marchés (^^)",
    "Ça marche sur ma machine. Promis.",
    "Un bug corrigé en cache toujours un autre.",
    "Le café est une dépendance de production.",
    "Le cloud, c'est l'ordinateur de quelqu'un d'autre.",
    "Le meilleur code est celui qu'on n'écrit pas.",
    "Ctrl+S avant tout, même dans la vie.",
    "Un site rapide, c'est un client qui reste.",
    "Commencer petit, livrer souvent.",
  ],
  heroTagline: {
    start: "Je crée des sites web",
    emphasis: "qui vous ressemblent.",
  },
  manifesto:
    "J’aime créer des sites qui révèlent le potentiel de votre activité, tout en restant fidèles à ce dont vous avez vraiment besoin. J’écoute, je propose, puis je construis pour durer.",
  aboutIntro: {
    greeting: ["Hey, je suis", "Cédric."],
    /** Le mot `emphasis` est entouré d'un trait dessiné à la main */
    text: {
      start:
        "Tout a commencé en 2018, avec ma toute première application mise en ligne. Depuis, j’ai travaillé pour des marques comme Hermès ou le PMU, et aujourd’hui chez Nanotera. Ce que j’en retiens : un bon site, c’est un site qui sert",
      emphasis: "vraiment",
      end: "ceux qui l’utilisent.",
    },
    servicesTitle: ["Les services", "que je propose"],
    servicesIntro: "",
  },
  services: [
    {
      id: "creation",
      title: "Création de site",
      text: "Un site vitrine ou une boutique, de la maquette à la mise en ligne.",
    },
    {
      id: "refonte",
      title: "Refonte",
      text: "Un site daté remis au goût du jour, plus rapide et lisible sur mobile.",
    },
    {
      id: "maintenance",
      title: "Maintenance",
      text: "Mises à jour, sauvegardes et petites modifications au fil de l’eau.",
    },
    {
      id: "bugs",
      title: "Correction de bugs",
      text: "Un formulaire qui n’envoie plus, une page cassée : je trouve et je répare.",
    },
    {
      id: "fonctionnalites",
      title: "Nouvelles fonctionnalités",
      text: "Réservation, paiement, espace client : votre site grandit avec vous.",
    },
  ],
  marqueeTechs: [
    "React",
    "Next.js",
    "Node.js",
    "NestJS",
    "Symfony",
    "TypeScript",
  ],
  typedPrefix: "Je crée",
  typedPhrases: [
    "des sites web qui vous ressemblent.",
    "des interfaces modernes.",
    "des sites pour les artisans.",
    "des sites pour les professionnels.",
  ],
  approach: ["Écouter", "Proposer", "Construire", "Durer"],

  career: {
    quote: "« Merci aux équipes avec qui j’ai construit, livré et appris. »",
    intro:
      "Des missions menées de bout en bout, pour des marques exigeantes et des produits utilisés chaque jour par des milliers de personnes.",
  },

  whoAmI: {
    lead: "Je suis Cédric Ngouné, développeur full-stack. Je crée des expériences web pour les agences, les startups et les artisans.",
    paragraphs: [
      "Ce que j’aime, c’est créer des sites qui révèlent tout le potentiel de votre activité, tout en restant fidèles à ce dont vous avez vraiment besoin.",
      "Je commence par vous écouter, je vous propose des idées claires, puis je construis quelque chose de beau, simple à utiliser et fait pour durer.",
    ],
  },

  companies: [
    "ELPEV Group",
    "Hermès",
    "PMU",
    "Reforest’Action",
    "Nanotera",
    "GoMind",
  ],

  clientWorks: [
    {
      name: "Maquis 18",
      category: "Restaurant",
      status: "Projet démo",
      description:
        "Le site d’un restaurant guinéen à Paris : la carte, la formule du midi et la réservation de table en quelques secondes.",
      url: "https://maquis18-mauve.vercel.app/",
      image: "/projects/maquis-18.webp",
    },
    {
      name: "Pharmacie du Centre",
      category: "Pharmacie",
      status: "Client",
      description:
        "Le site vitrine d’une pharmacie de quartier : informations pratiques, services et contact.",
      url: "https://pharmacieducentre.netlify.app/",
      image: "/projects/pharmacie-du-centre.webp",
    },
    {
      name: "Les Parfums Nesuz",
      category: "Boutique en ligne",
      status: "Maintenance",
      description:
        "La boutique en ligne d’une maison de parfums parisienne : remise en service après une panne, sécurisation du site et suivi des mises à jour.",
      url: "https://www.lesparfumsnesuz.com/",
      image: "/projects/les-parfums-nesuz.webp",
    },
  ],

  contact: {
    text: "Vous avez une idée, une activité à faire connaître ou un site qui mérite une nouvelle vie ? Racontez-moi votre projet : on en discute simplement, et je vous réponds sous 24 heures.",
    cta: "Parlons de votre projet",
  },

  stacks: [
    { name: "Node.js", initials: "JS", category: "Back-end" },
    { name: "NestJS", initials: "NS", category: "Back-end" },
    { name: "Symfony", initials: "SF", category: "Back-end" },
    { name: "PostgreSQL", initials: "PG", category: "Données" },
    { name: "MongoDB", initials: "MG", category: "Données" },
    { name: "Prisma", initials: "PR", category: "Données" },
    { name: "RabbitMQ", initials: "MQ", category: "Messagerie" },
    { name: "React", initials: "RC", category: "Front-end" },
    { name: "TypeScript", initials: "TS", category: "Front-end" },
    { name: "React Query", initials: "RQ", category: "Front-end" },
    { name: "Storybook", initials: "SB", category: "Front-end" },
    { name: "Docker", initials: "DK", category: "Infra" },
    { name: "GitLab CI", initials: "CI", category: "Infra" },
  ],

  schools: [
    {
      year: "2019 – 2020",
      description: "Mastère expert développement web",
      school: "Ynov Campus, Paris",
    },
    {
      year: "2018 – 2019",
      description: "Master 1 management des systèmes d’information",
      school: "3IL Academy, Limoges",
    },
    {
      year: "2017 – 2018",
      description: "Licence conception des systèmes d’information",
      school: "IUC, Douala",
    },
  ],

  certifications: ["Microservices"],
  languages: ["Français, langue maternelle", "Anglais, parlé et écrit"],

  links: {
    github: "https://github.com/cedricngoune",
    linkedin: "https://www.linkedin.com/in/c%C3%A9dric-ngoun%C3%A9-4105bb172/",
  },
};
