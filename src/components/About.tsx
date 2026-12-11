import { Briefcase, FileText, ArrowUpRight, Activity as ActivityIcon, Cuboid as Cube, Music } from 'lucide-react';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion, motionInitialStyle } from '@/hooks/useGSAP';
import SectionHeader from './SectionHeader';

gsap.registerPlugin(ScrollTrigger);

const EXPERIENCE = [
  {
    company: "AffPilot",
    role: "Jr. Software Engineer",
    period: "Apr 2025 — Feb 2026",
    highlights: [
      "Built RabbitMQ-backed async workflow automation and background processing for SaaS pipelines serving 1,000+ active users.",
      "Architected a centralized multi-product payment system integrating Stripe and SSLCOMMERZ with idempotent webhook handling.",
      "Implemented third-party CMS publishing integrations (Shopify, WordPress, Blogger), rate limiting, reCAPTCHA, and Dockerized deployments.",
    ],
    tech: ["Python", "Django", "Go", "React", "PostgreSQL", "Docker", "Redis", "RabbitMQ"],
  },
  {
    company: "Lexaeon",
    role: "Python Developer Intern",
    period: "Oct 2024 — Nov 2024",
    highlights: [
      "Developed RESTful endpoints and database schemas using Django, Django REST Framework, and PostgreSQL.",
      "Collaborated on backend validation, serialization, and API documentation for internal product modules.",
    ],
    tech: ["Python", "Django", "DRF", "PostgreSQL"],
  },
];

const About = () => {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      if (!gridRef.current) return;

      const cards = gridRef.current.querySelectorAll('.about-card');
      cards.forEach((card, i) => {
        gsap.fromTo(
          card,
          { y: 14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            delay: i * 0.06,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 88%',
              toggleActions: 'play none none none',
            },
          }
        );
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="section-shell relative overflow-hidden" id="about">
      <div className="max-w-6xl mx-auto relative z-10">
        <SectionHeader
          title="Background &"
          titleHighlight="Experience"
          subtitle="Production backend engineering, SaaS integrations, and what I work on outside the terminal."
        />

        <div ref={gridRef} className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-8 items-start">

          <div className="space-y-6">
            <div className="about-card glass-card p-7 rounded-2xl" style={motionInitialStyle()}>
              <div className="mb-5 flex items-center gap-3.5">
                <div className="card-icon-box">
                  <Briefcase size={20} strokeWidth={1.8} />
                </div>
                <h3 className="card-title text-foreground/95">Who I am</h3>
              </div>
              <div className="font-body text-[15px] leading-[1.75] text-muted-foreground space-y-3.5">
                <p>
                  I&apos;m <span className="text-foreground font-semibold">MD. Tahsin Ferdous</span>, a software engineer based in Dhaka focused on backend architecture, reliable APIs, and distributed systems.
                </p>
                <p>
                  Most of my production work uses <span className="text-foreground/90 font-medium">Python (Django/DRF)</span>, <span className="text-foreground/90 font-medium">Go</span>, and <span className="text-foreground/90 font-medium">Node.js</span> alongside <span className="text-foreground/90 font-medium">PostgreSQL</span>, <span className="text-foreground/90 font-medium">Redis</span>, and <span className="text-foreground/90 font-medium">RabbitMQ</span>, paired with <span className="text-foreground/90 font-medium">React &amp; Next.js</span> on the frontend.
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-white/[0.08]">
                <p className="eyebrow-label text-muted-foreground mb-3">Outside Code</p>
                <div className="flex flex-wrap gap-3 font-body text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.08]">
                    <Cube className="text-primary" size={15} />
                    Speedcubing
                  </span>
                  <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.08]">
                    <ActivityIcon className="text-primary" size={15} />
                    Football
                  </span>
                  <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.08]">
                    <Music className="text-primary" size={15} />
                    Beatboxing
                  </span>
                </div>
              </div>
            </div>

            <div className="about-card glass-card p-6 rounded-2xl border-white/[0.08] hover:border-white/[0.16] flex flex-col sm:flex-row sm:items-center justify-between gap-4" style={motionInitialStyle()}>
              <div className="flex items-start gap-3.5">
                <div className="card-icon-box">
                  <FileText size={19} strokeWidth={1.8} />
                </div>
                <div>
                  <h3 className="font-display text-base font-semibold text-foreground">Resume</h3>
                  <p className="font-body text-xs text-muted-foreground mt-0.5">
                    Full work history, projects, and education.
                  </p>
                </div>
              </div>
              <a
                href="https://drive.google.com/file/d/1v5OKvPZwllgYbNnGKYQsa92aj30r-hnD/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary shrink-0 !px-5 !py-2 !text-xs"
              >
                <span>View PDF</span>
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>


          <div className="about-card glass-card p-7 md:p-8 rounded-2xl" style={motionInitialStyle()}>
            <p className="eyebrow-label text-muted-foreground mb-6">Work History</p>
            <div className="relative space-y-8 before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-px before:bg-white/10">
              {EXPERIENCE.map((job) => (
                <div key={job.company} className="relative pl-7">
                  <span className="absolute left-0 top-1.5 w-[15px] h-[15px] rounded-full bg-background border-2 border-primary" />
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                    <h3 className="card-title text-foreground">{job.company}</h3>
                    <span className="font-mono text-xs text-muted-foreground">{job.period}</span>
                  </div>
                  <p className="font-body text-sm font-medium text-accent-3 mb-3">{job.role}</p>
                  <ul className="space-y-2 mb-4">
                    {job.highlights.map((item, idx) => (
                      <li key={idx} className="font-body text-sm text-muted-foreground leading-relaxed flex items-start gap-2.5">
                        <span className="text-primary mt-1.5 w-1 h-1 rounded-full bg-primary shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-1.5">
                    {job.tech.map((tech) => (
                      <span key={tech} className="tech-tag !px-2.5 !py-0.5">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
