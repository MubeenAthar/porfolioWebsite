import { BookOpen, Briefcase, Code2 } from "lucide-react";

export const heroContent = {
  name: "Mubeen Athar",
  role: "Software Engineer",
  summary:
    "I create polished web experiences with a clean user experience, thoughtful UI, and maintainable code.",
  resumeUrl: "C:\Users\Lenovo\Desktop\Portfolio website\public\mubeen athar resume",
  stats: [
    { label: "Projects shipped", value: "16" },
    { label: "Years building", value: "4" },
    { label: "Open-source contributions", value: "20" },
  ],
  socialLinks: [
    { label: "GitHub", href: "https://github.com", icon: Code2 },
    { label: "LinkedIn", href: "https://linkedin.com", icon: Briefcase },
    { label: "Blog", href: "https://example.com", icon: BookOpen },
  ],
};

export const skills = [
  { name: "React & Next.js", level: "Advanced" },
  { name: "TypeScript", level: "Advanced" },
  { name: "UI Design", level: "Intermediate" },
  { name: "Tailwind CSS", level: "Advanced" },
  { name: "Accessibility", level: "Intermediate" },
  { name: "Performance", level: "Intermediate" },
];

export const projects = [
  {
    title: "TeachXchange",
    description: "A platoform where you can teach and learn from others in a collaborative environment.",
    category: "Web",
    link: "https://teach-xchange-m2qc.vercel.app/",
    stack: ["React.js", "Tailwind", "mongoDB", "Node.js", "Express.js"],
  },
];

/*export const experience = [
  {
    role: "Senior Frontend Developer",
    company: "North Studio",
    period: "2022 - Present",
    description: "Led UI implementation and design system work for client products.",
  },
  {
    role: "Frontend Engineer",
    company: "Bright Labs",
    period: "2019 - 2022",
    description: "Built accessible web products and improved the developer experience.",
  },
];*/

export const education = [
  {
    school: "University of Central Punjab",
    degree: "Bachelor in Software Engineering",
    period: "2022 - 2026",
  },
];

export const certificates = [
  { name: "Object Oriented Programming", issuer: "ProPofs" },
  { name: "c++", issuer: "LinkedIn" },
  { name: "HTML/CSS", issuer: "LinkedIn" },
  { name: "JavaScript", issuer: "LinkedIn" },
];

export const services = [
  {
    title: "Frontend Development",
    description: "Build clean, responsive interfaces with maintainable React code.",
  },
  {
    title: "Design Systems",
    description: "Create reusable components and practical design foundations.",
  },
  {
    title: "Product UI Support",
    description: "Improve current products with thoughtful polish and usability.",
  },
];

/*export const testimonials = [
  {
    name: "Mina Chen",
    quote: "Clear communication, fast handoff, and a product that felt much stronger after launch.",
  },
  {
    name: "David Ortiz",
    quote: "The new experience felt simple, polished, and much easier for our customers to use.",
  },
];*/

export const blogPosts = [
  {
    title: "Why readable components matter",
    description: "A simple look at keeping UI code approachable for the whole team.",
    link: "https://example.com",
  },
  {
    title: "Designing for slower connections",
    description: "Practical steps for making experiences feel lighter and faster.",
    link: "https://example.com",
  },
];

export const contactDetails = {
  email: "Mubeenatharsalem@gmail.com",
  location: "Based in Lahore, Pakistan",
  availability: "Available for select freelance projects",
};
