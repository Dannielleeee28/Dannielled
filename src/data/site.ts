/** SITE-WIDE CONTENT: menu and social links (used in more than one place). */
import type { Link, Social } from "../types";

export const navLinks: Link[] = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export const socials: Social[] = [
  { name: "GitHub", href: "https://github.com/Dannielleeee28" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/danniellemarvicbanaban/" },
  { name: "Instagram", href: "https://www.instagram.com/danniellemarvic28/" },
];

export const SITE = {
  name: "Dannielled",
  tagline: "Pixels with purpose",
  author: "Dannielle Marvic H. Banaban",
  url: "", // TODO: your live address, e.g. "https://example.com" (turns on canonical + share image)
  description: "Dannielled — Freelance portfolio by Dannielle Marvic H. Banaban. Pixels with Purpose.",
  shareImage: "/images/Dannielled-Home-Hero.webp",
  email: "officialdannielle@gmail.com",
  footerText: "Freelance web developer crafting clean, fast, and purposeful digital experiences built with modern code.",
};
