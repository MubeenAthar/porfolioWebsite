export const SITE_CONFIG = {
  name: "Portfolio",
  description: "Personal portfolio website",
  url: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  author: {
    name: "Your Name",
    email: "hello@example.com",
  },
} as const;

export const NAV_LINKS = [
  { title: "Home", href: "/" },
  { title: "About", href: "#about" },
  { title: "Projects", href: "#projects" },
  { title: "Contact", href: "#contact" },
] as const;

export const ANIMATION = {
  duration: {
    fast: 0.2,
    default: 0.4,
    slow: 0.6,
  },
  ease: [0.22, 1, 0.36, 1] as const,
} as const;
