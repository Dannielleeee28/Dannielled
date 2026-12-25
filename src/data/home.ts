/** HOME PAGE CONTENT: edit cards and lists here, not in components. */
import type { Project, TechGroup, Service } from "../types";

export const projects: Project[] = [
  {
    url: "https://just-in-time.officialdannielle.workers.dev/",
    image: "images/Dannielled-Projects-Just-In-Time.webp",
    title: "Just In Time",
    category: "Event Management",
    description: "A modern event management website designed to showcase planning, coordination, and celebration services.",
  },
  {
    url: "https://kyoto-tranquil-stays.dannielle-3df.workers.dev/",
    image: "images/Dannielled-Projects-Kyoto-Tranquil-Stays.webp",
    title: "Kyoto Tranquil Stays",
    category: "Hospitality",
    description: "A hospitality website showcasing peaceful accommodations inspired by Kyoto's traditional charm.",
  },
  {
    url: "https://maryland-tavern.dannielle-3df.workers.dev/",
    image: "images/Dannielled-Projects-Maryland-Tavern.webp",
    title: "Maryland Tavern",
    category: "Restaurant",
    description: "A welcoming restaurant website highlighting its dining experience, menu, and atmosphere.",
  },
  {
    url: "/",
    image: "images/Dannielled-Projects-Dannielled.webp",
    title: "Dannielled",
    category: "Portfolio",
    description: "Freelance web developer crafting clean, fast, and purposeful digital experiences.",
  },
];

export const techStack: TechGroup[] = [
  {
    category: "Frontend",
    items: ["HTML5", "CSS3", "JavaScript", "TypeScript", "Tailwind CSS"],
  },
  {
    category: "Frameworks & CMS",
    items: ["Astro", "WordPress", "YOOtheme"],
  },
  {
    category: "E-commerce",
    items: ["WooCommerce", "Shopify Liquid"],
  },
  {
    category: "Development Tools",
    items: ["Git", "GitHub", "VS Code", "Figma"],
  },
  {
    category: "Deployment & Hosting",
    items: ["Vercel", "Netlify", "Cloudflare Pages", "GitHub Pages", "cPanel"],
  },
];

export const services: Service[] = [
  {
    title: "Custom Web Development",
    description:
      "Websites built from scratch, with only the code they need.",
    bullets: [
      "Astro & Tailwind CSS",
      "Clean, scalable code",
      "CMS or static setup",
    ],
  },
  {
    title: "Responsive UI & Landing Pages",
    description:
      "Pages laid out so visitors quickly find what you offer and how to reach you.",
    bullets: [
      "Mobile-first layouts across every screen",
      "Consistent brand styling",
      "Clear hierarchy focused on conversions",
    ],
  },
  {
    title: "Speed & Website Refresh",
    description:
      "Already have a site that feels slow or dated? I clean it up while keeping your brand.",
    bullets: [
      "Performance & Core Web Vitals optimization",
      "On-page SEO structure & clean metadata",
      "Redesigns that preserve your existing brand",
    ],
  },
];


export const hero = {
  eyebrow: "Dannielle Marvic Hernandez Banaban, freelance web developer",
  title: "I build websites that are fast and easy to use.",
  text: "I help small businesses and creators get online with sites built in Astro, WordPress and YOOtheme.",
  primary: { label: "See my work", href: "#projects" },
  secondary: { label: "Get in touch", href: "#contact" },
  image: "/images/Dannielled-Home-Hero.webp",
  alt: "Dannielle",
};

export const about = {
  image: "/images/Dannielled-About-Image.jpg",
  alt: "Portrait of Dannielle",
  paragraphs: [
    "Hi, I'm Dannielle. I like taking an idea and turning it into a website that does its job well.",
    "I care about pages that load quickly, read clearly on any screen and are simple to update after I hand them over.",
  ],
};





export const contactForm = {
  formId: "xdezyklb",
  name: { label: "Name", placeholder: "Your name" },
  email: { label: "Email", placeholder: "you@example.com" },
  serviceLabel: "What do you need help with?",
  services: ["Custom Web Development", "Responsive UI & Landing Page", "Speed & Website Refresh", "Other"],
  message: { label: "Project Details", placeholder: "Tell me a bit about your project, goals, and timeline..." },
  button: "Send Message",
};

export const contact = { intro: "Have a project or a site that needs work? Tell me about it. I reply within 24 hours." };
