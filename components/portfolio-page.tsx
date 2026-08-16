"use client";

import { useEffect, useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  Briefcase,
  Code2,
  Download,
  Mail,
  MapPin,
  Monitor,
  Send,
  Sparkles,
  Star,
} from "lucide-react";

import { Button, buttonVariants } from "@/components/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/card";
import { Container } from "@/components/container";
import { Section } from "@/components/section";
import { SectionTitle } from "@/components/section-title";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  blogPosts,
  certificates,
  contactDetails,
  education,
 
  heroContent,
  projects,
  services,
  skills,

} from "@/data";

const categories = ["All", "Web", "Mobile", "Design"] as const;

type Category = (typeof categories)[number];

export function PortfolioPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [isCursorVisible, setIsCursorVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [formStatus, setFormStatus] = useState("");

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 1200);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleMove = (event: MouseEvent) => {
      setCursorPosition({ x: event.clientX, y: event.clientY });
      setIsCursorVisible(true);
    };

    const handleLeave = () => setIsCursorVisible(false);

    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormStatus(`Thanks ${formData.name || "there"}! Your message is ready to send.`);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {isLoading ? (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-background">
          <div className="flex flex-col items-center gap-4">
            <div className="h-12 w-12 animate-spin rounded-full border-2 border-primary border-t-transparent" />
            <p className="text-body-sm text-muted-foreground">Loading portfolio...</p>
          </div>
        </div>
      ) : null}

      <div
        className="pointer-events-none fixed left-0 top-0 z-[55] hidden h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/70 bg-primary/10 md:block"
        style={{
          transform: `translate(${cursorPosition.x}px, ${cursorPosition.y}px)`,
          opacity: isCursorVisible ? 1 : 0,
        }}
      />

      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/90 backdrop-blur">
        <Container className="flex items-center justify-between py-4">
          <a href="#hero" className="text-body font-semibold tracking-tight">
            {heroContent.name}
          </a>
          <nav className="hidden items-center gap-6 text-body-sm md:flex">
            <a href="#about" className="text-muted-foreground hover:text-foreground">
              About
            </a>
            <a href="#projects" className="text-muted-foreground hover:text-foreground">
              Projects
            </a>
            <a href="#contact" className="text-muted-foreground hover:text-foreground">
              Contact
            </a>
          </nav>
          <ThemeToggle />
        </Container>
      </header>

      <main>
        <Section id="hero" spacing="xl" className="overflow-hidden">
          <Container className="grid gap-10 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/50 px-3 py-1 text-body-sm text-muted-foreground">
                <Sparkles className="size-4" />
                {heroContent.role}
              </div>
              <div className="space-y-4">
                <h1 className="max-w-2xl text-display leading-tight">
                  I build thoughtful digital products that feel simple, fast, and human.
                </h1>
                <p className="max-w-xl text-body-lg text-muted-foreground">
                  {heroContent.summary}
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a href="#projects" className={buttonVariants({ size: "lg", variant: "gradient" })}>
                  View Projects <ArrowRight className="size-4" />
                </a>
                <a href={heroContent.resumeUrl} download className={buttonVariants({ size: "lg", variant: "outline" })}>
                  <Download className="size-4" /> Download Resume
                </a>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-body-sm text-muted-foreground">
                {heroContent.socialLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 rounded-full border border-border px-3 py-2 hover:bg-muted"
                    >
                      <Icon className="size-4" />
                      {link.label}
                    </a>
                  );
                })}
              </div>
            </div>

            <Card variant="elevated" padding="lg" className="h-full">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>GitHub Stats</CardTitle>
                  <BadgeCheck className="size-5 text-primary" />
                </div>
                <CardDescription>Quick snapshots of my recent work.</CardDescription>
              </CardHeader>
              <CardContent className="grid gap-4 sm:grid-cols-2">
                {heroContent.stats.map((stat) => (
                  <div key={stat.label} className="rounded-xl border border-border bg-background/70 p-4">
                    <p className="text-h3 font-semibold">{stat.value}</p>
                    <p className="mt-1 text-body-sm text-muted-foreground">{stat.label}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </Container>
        </Section>

        <Section id="about" spacing="lg" surface="muted">
          <Container className="grid gap-8 py-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div className="space-y-4">
              <SectionTitle title="About Me" subtitle="A simple overview of how I think and work." />
              <p className="text-body-lg text-muted-foreground">
                I enjoy turning ideas into clear, useful interfaces. My work usually sits at the crossing point of design, development, and product thinking.
              </p>
              <p className="text-body text-muted-foreground">
                I care about readable code, thoughtful interaction, and making sure the final product is easy for people to understand and use.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <Card variant="default" padding="default">
                <CardTitle>What I do</CardTitle>
                <CardDescription>Design systems, frontend interfaces, and product-ready experiences.</CardDescription>
              </Card>
              <Card variant="default" padding="default">
                <CardTitle>How I work</CardTitle>
                <CardDescription>Clear communication, testable code, and steady iteration.</CardDescription>
              </Card>
            </div>
          </Container>
        </Section>

        <Section id="skills" spacing="lg">
          <Container className="py-16">
            <SectionTitle title="Skills" subtitle="Core tools and technologies I work with." className="mb-8" />
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {skills.map((skill) => (
                <Card key={skill.name} variant="outline" padding="default">
                  <CardHeader>
                    <CardTitle>{skill.name}</CardTitle>
                    <CardDescription>{skill.level}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-2 rounded-full bg-muted">
                      <div className="h-2 rounded-full bg-primary" style={{ width: skill.level === "Advanced" ? "90%" : skill.level === "Intermediate" ? "70%" : "60%" }} />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </Container>
        </Section>

        <Section id="projects" spacing="lg" surface="muted">
          <Container className="py-16">
            <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <SectionTitle title="Projects" subtitle="A few examples of products I have helped shape." />
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={activeCategory === category ? "default" : "outline"}
                    size="sm"
                    onClick={() => setActiveCategory(category)}
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </div>
            <div className="grid gap-6 lg:grid-cols-2">
              {filteredProjects.map((project) => (
                <Card key={project.title} variant="elevated" padding="default">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>{project.title}</CardTitle>
                      <span className="rounded-full border border-border bg-background px-2 py-1 text-caption text-muted-foreground">
                        {project.category}
                      </span>
                    </div>
                    <CardDescription>{project.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                      {project.stack.map((item) => (
                        <span key={item} className="rounded-full bg-muted px-3 py-1 text-caption">
                          {item}
                        </span>
                      ))}
                    </div>
                    <a href={project.link} target="_blank" rel="noreferrer" className={buttonVariants({ variant: "ghost" })}>
                      View project <ArrowRight className="size-4" />
                    </a>
                  </CardContent>
                </Card>
              ))}
            </div>
          </Container>
        </Section>

        <Section spacing="lg">
          <Container className="grid gap-8 py-16 lg:grid-cols-2">
           <div>
              <SectionTitle title="Experience" subtitle="Recent roles and responsibilities." className="mb-6" />
              <div className="space-y-4">
                 {/*{experience.map((item) => (
                  <Card key={item.role} variant="outline" padding="default">
                    <CardHeader>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <CardTitle>{item.role}</CardTitle>
                        <span className="text-body-sm text-muted-foreground">{item.period}</span>
                      </div>
                      <CardDescription>{item.company}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-body-sm text-muted-foreground">{item.description}</p>
                    </CardContent>
                  </Card>
                ))}*/}
              </div>
            </div>
            <div>
              <SectionTitle title="Education" subtitle="Learning path and background." className="mb-6" />
              <div className="space-y-4">
                {education.map((item) => (
                  <Card key={item.school} variant="outline" padding="default">
                    <CardHeader>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <CardTitle>{item.school}</CardTitle>
                        <span className="text-body-sm text-muted-foreground">{item.period}</span>
                      </div>
                      <CardDescription>{item.degree}</CardDescription>
                    </CardHeader>
                  </Card>
                ))}
              </div>
            </div>
          </Container>
        </Section>

        <Section spacing="lg" surface="muted">
          <Container className="grid gap-8 py-16 lg:grid-cols-2">
            <div>
              <SectionTitle title="Certificates" subtitle="Recognitions and learning milestones." className="mb-6" />
              <div className="space-y-4">
                {certificates.map((item) => (
                  <Card key={item.name} variant="outline" padding="default">
                    <CardContent className="flex items-start gap-3">
                      <BadgeCheck className="mt-1 size-5 text-primary" />
                      <div>
                        <p className="font-medium">{item.name}</p>
                        <p className="text-body-sm text-muted-foreground">{item.issuer}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
            <div>
              <SectionTitle title="Services" subtitle="Support for product teams and founders." className="mb-6" />
              <div className="space-y-4">
                {services.map((service) => (
                  <Card key={service.title} variant="default" padding="default">
                    <CardHeader>
                      <CardTitle>{service.title}</CardTitle>
                      <CardDescription>{service.description}</CardDescription>
                    </CardHeader>
                  </Card>
                ))}
              </div>
            </div>
          </Container>
        </Section>

        <Section spacing="lg">
          <Container className="grid gap-8 py-16 lg:grid-cols-[1fr_0.9fr]">
           <div>
              <SectionTitle title="Testimonials" subtitle="A few words from people I have worked with." className="mb-6" />
              <div className="space-y-4">
              {/*{testimonials.map((item) => (
                  <Card key={item.name} variant="outline" padding="default">
                    <CardContent className="space-y-3">
                      <div className="flex items-center gap-1 text-warning">
                        {Array.from({ length: 5 }).map((_, index) => (
                          <Star key={index} className="size-4 fill-current" />
                        ))}
                      </div>
                      <p className="text-body-sm text-muted-foreground">“{item.quote}”</p>
                    <p className="font-medium">{item.name}</p>
                    </CardContent>
                  </Card>
                ))}*/}
              </div>
            </div>
            <div>
              <SectionTitle title="From the blog" subtitle="Short notes on design, code, and product thinking." className="mb-6" />
              <div className="space-y-4">
                {blogPosts.map((post) => (
                  <Card key={post.title} variant="default" padding="default">
                    <CardHeader>
                      <CardTitle>{post.title}</CardTitle>
                      <CardDescription>{post.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <a href={post.link} className={buttonVariants({ variant: "ghost", size: "sm" })}>
                        Read more
                      </a>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </Container>
        </Section>

        <Section id="contact" spacing="lg" surface="muted">
          <Container className="py-16">
            <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
              <Card variant="elevated" padding="lg">
                <CardHeader>
                  <CardTitle>Let’s connect</CardTitle>
                  <CardDescription>Open to freelance work, thoughtful product teams, and long-term collaborations.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-3 text-body-sm text-muted-foreground">
                    <Mail className="size-4 text-primary" />
                    <a href={`mailto:${contactDetails.email}`} className="hover:text-foreground">
                      {contactDetails.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-3 text-body-sm text-muted-foreground">
                    <MapPin className="size-4 text-primary" />
                    <span>{contactDetails.location}</span>
                  </div>
                  <div className="flex items-center gap-3 text-body-sm text-muted-foreground">
                    <Monitor className="size-4 text-primary" />
                    <span>{contactDetails.availability}</span>
                  </div>
                  <div className="flex flex-wrap gap-2 pt-2">
                    <a href="https://github.com" target="_blank" rel="noreferrer" className="rounded-full border border-border p-2 hover:bg-muted">
                      <Code2 className="size-4" />
                    </a>
                    <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="rounded-full border border-border p-2 hover:bg-muted">
                      <Briefcase className="size-4" />
                    </a>
                    <a href="https://instagram.com" target="_blank" rel="noreferrer" className="rounded-full border border-border p-2 hover:bg-muted">
                      <BookOpen className="size-4" />
                    </a>
                  </div>
                </CardContent>
              </Card>

              <Card variant="default" padding="lg">
                <CardHeader>
                  <CardTitle>Send a message</CardTitle>
                  <CardDescription>Drop a quick note and I will get back to you soon.</CardDescription>
                </CardHeader>
                <CardContent>
                  <form className="space-y-4" onSubmit={handleSubmit}>
                    <div className="grid gap-4 md:grid-cols-2">
                      <label className="space-y-2 text-body-sm">
                        <span>Name</span>
                        <input
                          value={formData.name}
                          onChange={(event) => setFormData((current) => ({ ...current, name: event.target.value }))}
                          className="w-full rounded-lg border border-border bg-background px-3 py-2"
                          placeholder="Your name"
                        />
                      </label>
                      <label className="space-y-2 text-body-sm">
                        <span>Email</span>
                        <input
                          value={formData.email}
                          onChange={(event) => setFormData((current) => ({ ...current, email: event.target.value }))}
                          className="w-full rounded-lg border border-border bg-background px-3 py-2"
                          placeholder="your@email.com"
                        />
                      </label>
                    </div>
                    <label className="space-y-2 text-body-sm">
                      <span>Message</span>
                      <textarea
                        value={formData.message}
                        onChange={(event) => setFormData((current) => ({ ...current, message: event.target.value }))}
                        className="min-h-28 w-full rounded-lg border border-border bg-background px-3 py-2"
                        placeholder="Tell me about your project"
                      />
                    </label>
                    <div className="flex flex-wrap items-center gap-3">
                      <Button type="submit" size="lg">
                        Send Message <Send className="size-4" />
                      </Button>
                      <span className="text-body-sm text-muted-foreground">{formStatus}</span>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </div>
          </Container>
        </Section>
      </main>

      <footer className="border-t border-border/60 bg-background">
        <Container className="flex flex-col gap-3 py-6 text-body-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>© 2026 {heroContent.name}. Built with simple React and Next.js.</p>
          <div className="flex flex-wrap gap-4">
            <a href="#hero" className="hover:text-foreground">
              Back to top
            </a>
            <a href="mailto:hello@example.com" className="hover:text-foreground">
              hello@example.com
            </a>
          </div>
        </Container>
      </footer>
    </div>
  );
}
