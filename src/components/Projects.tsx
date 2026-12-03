import { ExternalLink, Github } from 'lucide-react';
import { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion, motionInitialStyle } from '@/hooks/useGSAP';
import SectionHeader from './SectionHeader';
import affpilot1 from '@/assets/project-ss/affpilot-1.png'
import affpilot2 from '@/assets/project-ss/affpilot-2.png'
import country1 from '@/assets/project-ss/country-1.png'
import country2 from '@/assets/project-ss/country-2.png'
import nike1 from '@/assets/project-ss/nike-1.png'
import nike2 from '@/assets/project-ss/nike-2.png'
import socially1 from '@/assets/project-ss/socially-1.png'
import socially2 from '@/assets/project-ss/socially-2.png'
import ibuiltthis1 from '@/assets/project-ss/ibuiltthis-1.png'
import ibuiltthis2 from '@/assets/project-ss/ibuiltthis-2.png'
import ibuiltthis3 from '@/assets/project-ss/ibuiltthis-3.png'
import jat1 from '@/assets/project-ss/jat-1.png'
import jat2 from '@/assets/project-ss/jat-2.png'
import jat3 from '@/assets/project-ss/jat-3.png'
import rtwd from '@/assets/project-ss/rtwd.png'
import storeit1 from '@/assets/project-ss/storeit-1.png'
import storeit2 from '@/assets/project-ss/storeit-2.png'
import northwind from '@/assets/project-ss/northwind.png'
import northwind1 from '@/assets/project-ss/northwind1.png'
import northwind2 from '@/assets/project-ss/northwind2.png'
import northwind3 from '@/assets/project-ss/northwind3.png'
import northwind4 from '@/assets/project-ss/northwind4.png'
import northwind5 from '@/assets/project-ss/northwind5.png'
import northwind6 from '@/assets/project-ss/northwind6.png'
import ecommerceMicroservices from '@/assets/project-ss/ecommicroservices.jpg'
import ragSearchEngine from '@/assets/project-ss/rag.png'

gsap.registerPlugin(ScrollTrigger);

interface ProjectImageSliderProps {
  images: string[];
  projectName: string;
}

const ProjectImageSlider = ({ images, projectName }: ProjectImageSliderProps) => {
  const [current, setCurrent] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % images.length);
  }, [images.length]);

  useEffect(() => {
    if (isHovered || images.length <= 1) return;
    const interval = setInterval(next, 3500);
    return () => clearInterval(interval);
  }, [isHovered, next, images.length]);

  return (
    <div
      className="relative w-full overflow-hidden"
      style={{ height: '180px' }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className="flex h-full transition-transform duration-500 ease-in-out"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {images.map((img, i) => (
          <div key={i} className="min-w-full h-full flex-shrink-0">
            <img
              src={img}
              alt={`${projectName} screenshot ${i + 1}`}
              className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>
        ))}
      </div>

      <div
        className="absolute inset-x-0 bottom-0 h-10 pointer-events-none"
        style={{
          background: 'linear-gradient(to top, hsl(var(--card, 246 45% 12%)) 0%, transparent 100%)',
        }}
      />

      {images.length > 1 && (
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className="rounded-full transition-all duration-300 cursor-pointer border-0 p-0"
              style={{
                width: i === current ? '20px' : '6px',
                height: '6px',
                background: i === current ? 'hsl(var(--primary))' : 'rgba(255,255,255,0.45)',
              }}
              aria-label={`Go to screenshot ${i + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

type ProjectCategory = "All" | "Full Stack" | "Backend & AI" | "Frontend";

const PROJECTS = [
  {
    name: "AffPilot",
    category: "Backend & AI" as const,
    tech: ["Python", "Django", "React", "PostgreSQL", "RabbitMQ"],
    description:
      "AI content automation SaaS serving 1,000+ users. Built Shopify/CMS publishing integrations, RabbitMQ async pipelines, and a centralized payment layer across products.",
    link: "https://affpilot.com/",
    images: [affpilot1, affpilot2]
  },
  {
    name: "E-Commerce Microservices",
    category: "Backend & AI" as const,
    tech: ["Node.js", "Express", "gRPC", "RabbitMQ", "Redis", "Docker"],
    description:
      "Multi-service backend separating users, catalog, cart, orders, and payments behind an API gateway, using gRPC for sync RPCs, RabbitMQ for async events, and Redis caching.",
    source: "https://github.com/Tahsin005/ecommerce-microservices",
    images: [ecommerceMicroservices]
  },
  {
    name: "RAG Search Engine",
    category: "Backend & AI" as const,
    tech: ["Python", "Sentence Transformers", "Google GenAI", "NLTK", "NumPy"],
    description:
      "Hybrid retrieval engine combining BM25/TF-IDF keyword scoring with dense embeddings via Reciprocal Rank Fusion, plus CLIP multimodal lookup and cited Gemini answers.",
    source: "https://github.com/Tahsin005/rag-search-engine",
    images: [ragSearchEngine]
  },
  {
    name: "Socially",
    category: "Full Stack" as const,
    tech: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "TanStack Query"],
    description:
      "Social feed and DM app built on Next.js 16 and PostgreSQL with cursor-paginated feeds, read receipts, polls, @mentions, reactions, and Clerk auth.",
    link: "https://socially-orcin.vercel.app/",
    source: "https://github.com/Tahsin005/Socially",
    images: [socially1, socially2]
  },
  {
    name: "Job Application Tracker",
    category: "Full Stack" as const,
    tech: ["Next.js", "MongoDB", "Redis", "Tailwind CSS", "reCAPTCHA"],
    description:
      "Kanban job pipeline app with drag-and-drop stages, ATS keyword scoring, AI cover-letter drafts, interview logs, and Redis-backed rate limiting.",
    link: "https://job-application-tracker-site.vercel.app",
    source: "https://github.com/Tahsin005/job-application-tracker",
    images: [jat1, jat2, jat3]
  },
  {
    name: "Northwind",
    category: "Full Stack" as const,
    tech: ["React", "Express", "PostgreSQL", "Polar", "Stream"],
    description:
      "Full-stack storefront with role-based admin inventory, Polar checkout, and embedded Stream chat/video customer support.",
    link: "https://northwind-kappa.vercel.app/",
    source: "https://github.com/Tahsin005/northwind",
    images: [northwind, northwind1, northwind2, northwind3, northwind4, northwind5, northwind6]
  },
  {
    name: "iBuiltThis",
    category: "Full Stack" as const,
    tech: ["Next.js", "PostgreSQL", "Drizzle", "Clerk", "Tailwind CSS"],
    description:
      "Product launch board for indie builders to publish tools, collect community upvotes, and track launch feedback.",
    link: "https://ibuiltthis-three.vercel.app/",
    source: "https://github.com/Tahsin005/ibuiltthis",
    images: [ibuiltthis1, ibuiltthis2, ibuiltthis3]
  },
  {
    name: "StoreIt",
    category: "Full Stack" as const,
    tech: ["Next.js", "Appwrite", "TypeScript", "React Dropzone", "shadcn/ui"],
    description:
      "Cloud file manager with email OTP auth, chunked drag-and-drop uploads, quota tracking, and shareable public links via Appwrite.",
    link: "https://storeit-jet.vercel.app/",
    source: "https://github.com/Tahsin005/store-it",
    images: [storeit1, storeit2]
  },
  {
    name: "Realtime Weather Dashboard",
    category: "Frontend" as const,
    tech: ["React", "TypeScript", "TanStack Query", "Zod", "Leaflet"],
    description:
      "Weather and air-quality dashboard with Zod-validated OpenWeatherMap responses, TanStack Query caching, and interactive Leaflet map layers.",
    link: "https://realtime-weather-dashboard-delta.vercel.app/",
    source: "https://github.com/Tahsin005/realtime-weather-dashboard",
    images: [rtwd]
  },
  {
    name: "World Atlas",
    category: "Frontend" as const,
    tech: ["React", "Tailwind CSS", "REST Countries API"],
    description:
      "Country explorer displaying currency, population, border links, and regional filters backed by the REST Countries API.",
    link: "https://wrldatlas.vercel.app/",
    source: "https://github.com/Tahsin005/world-atlas",
    images: [country1, country2]
  },
  {
    name: "Nike Landing Page",
    category: "Frontend" as const,
    tech: ["React", "Tailwind CSS"],
    description:
      "Responsive storefront landing page built to practice component composition and utility-first CSS layouts.",
    link: "https://nike-mocha-delta.vercel.app/",
    source: "https://github.com/Tahsin005/Nike-Landing-Page",
    images: [nike1, nike2]
  },
];

const FUN_PROJECTS = [
  {
    name: "Leet-Daemon",
    description: "Distributed online judge running untrusted code inside Docker workers with strict CPU, memory, and network limits via gRPC + BullMQ.",
    source: "https://github.com/Tahsin005/leet-daemon",
    tech: ["Node.js", "TypeScript", "Docker", "gRPC", "Redis", "MongoDB"]
  },
  {
    name: "Somewhat Simple AI Agent",
    description: "CLI coding agent using Gemini 2.5 Flash tool-calling to inspect files, locate bugs, and apply edits.",
    source: "https://github.com/Tahsin005/somewhat-simple-ai-agent",
    tech: ["Python", "Google GenAI SDK", "Gemini API"]
  },
  {
    name: "Database Backup Tool",
    description: "Go CLI for automated PostgreSQL backups, restores, and retention checks.",
    source: "https://github.com/Tahsin005/database-backup-tool",
    tech: ["Go", "CLI"]
  },
  {
    name: "Intersteller Omarchy Theme",
    description: "Dark space palette and config theme for Hyprland, Neovim, and Omarchy desktops.",
    source: "https://github.com/Tahsin005/intersteller-omarchy-theme",
    tech: ["Hyprland", "CSS", "Neovim"]
  },
  {
    name: "Matrix Image Rotator",
    description: "Image rotation utility implementing 2D pixel matrix transforms in Go.",
    source: "https://github.com/Tahsin005/matrix-image-rotator",
    tech: ["Go", "Algorithms"]
  },
  {
    name: "Termnote",
    description: "Terminal markdown note-taking CLI written in Go.",
    source: "https://github.com/Tahsin005/termnote",
    tech: ["Go", "CLI", "Markdown"]
  },
  {
    name: "Deen Daily",
    description: "React Native app for location-based prayer times, Qibla direction, and fasting schedules.",
    source: "https://github.com/Tahsin005/deen-daily",
    tech: ["React Native", "Expo"]
  },
  {
    name: "MiniGit VCS",
    description: "Toy Git implementation in JavaScript supporting init, add, commit, log, and diff.",
    source: "https://github.com/Tahsin005/minigit-vcs",
    tech: ["JavaScript", "CLI"]
  },
  {
    name: "Cyberdeck",
    description: "Turns an Android phone into a configurable shortcut macro pad for Linux Wayland desktops.",
    source: "https://github.com/Tahsin005/cyberdeck",
    tech: ["Android", "Linux", "Bash", "Waybar"]
  },
  {
    name: "Monochrome Emojis",
    description: "Next.js endpoint serving monochrome SVG/Lucide badges for GitHub READMEs.",
    source: "https://github.com/Tahsin005/monochrome-emojis",
    link: "https://monochrome-emojis.vercel.app/",
    tech: ["Next.js", "API", "SVG"]
  },
];

const OPEN_SOURCE_PROJECTS = [
  {
    name: "Folderly",
    description: "NPM CLI utility that sorts cluttered directories into categorized folders by extension.",
    source: "https://github.com/Tahsin005/folderly",
    tech: ["Node.js", "JavaScript", "CLI"]
  },
  {
    name: "Node Snap",
    description: "CLI scanner to recursively locate and purge stale node_modules directories.",
    source: "https://github.com/Tahsin005/node-snap",
    tech: ["NPM", "CLI"]
  },
  {
    name: "Codeforces Stats Card",
    description: "Contributor to an SVG stats-card generator for embedding Codeforces ratings in GitHub profiles.",
    source: "https://github.com/Andrew-Velox/codeforces-stats",
    tech: ["Next.js", "Codeforces"]
  }
];

const CATEGORIES: ProjectCategory[] = ["All", "Backend & AI", "Full Stack", "Frontend"];

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>("All");
  const mainGridRef = useRef<HTMLDivElement>(null);
  const funGridRef = useRef<HTMLDivElement>(null);
  const openSourceGridRef = useRef<HTMLDivElement>(null);

  const visibleProjects = useMemo(() => {
    if (selectedCategory === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      if (mainGridRef.current) {
        const cards = mainGridRef.current.querySelectorAll('.project-card');
        gsap.fromTo(
          cards,
          { y: 14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.4,
            stagger: 0.04,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: mainGridRef.current,
              start: 'top 88%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      if (funGridRef.current) {
        const funCards = funGridRef.current.querySelectorAll('.fun-card');
        gsap.fromTo(
          funCards,
          { y: 14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.4,
            stagger: 0.03,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: funGridRef.current,
              start: 'top 88%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      if (openSourceGridRef.current) {
        const osCards = openSourceGridRef.current.querySelectorAll('.os-card');
        gsap.fromTo(
          osCards,
          { y: 14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.4,
            stagger: 0.04,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: openSourceGridRef.current,
              start: 'top 88%',
              toggleActions: 'play none none none',
            },
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="section-shell relative overflow-hidden border-none" id="projects">
      <div className="max-w-6xl mx-auto relative z-10">
        <SectionHeader
          title="Featured"
          titleHighlight="Projects"
          subtitle="Production applications, distributed backend architectures, and developer tools."
        />

        <div className="flex flex-wrap items-center gap-2 mb-8">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            const count =
              category === "All"
                ? PROJECTS.length
                : PROJECTS.filter((p) => p.category === category).length;

            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-1.5 rounded-full font-display text-xs font-medium transition-colors border ${
                  active
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-white/[0.03] text-muted-foreground border-white/10 hover:text-foreground hover:border-white/20"
                }`}
              >
                {category} <span className="font-mono opacity-75 ml-1">{count}</span>
              </button>
            );
          })}
        </div>

        <div ref={mainGridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleProjects.map((project) => (
            <div
              key={project.name}
              className="project-card"
            >
              <div className="glass-card glass-hover flex flex-col group rounded-2xl h-full overflow-hidden border border-white/10">
                <ProjectImageSlider images={project.images} projectName={project.name} />

                <div className="flex flex-col flex-1 p-6">
                  <div className="flex justify-between items-start mb-2.5">
                    <h3 className="card-title leading-[1.3] group-hover:text-primary transition-colors">
                      {project.name}
                    </h3>
                    <div className="flex gap-2 shrink-0 ml-2">
                      {project.source && (
                        <a
                          href={project.source}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-icon"
                          title="View Source Code"
                        >
                          <Github size={17} />
                        </a>
                      )}
                      {project.link && (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-icon"
                          title="Live Demo"
                        >
                          <ExternalLink size={17} />
                        </a>
                      )}
                    </div>
                  </div>

                  <p className="font-body text-sm font-normal leading-relaxed text-muted-foreground mb-5 flex-1">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mt-auto">
                    {project.tech.map((tech) => (
                      <span key={tech} className="tech-tag !text-[11px] !px-2.5 !py-0.5">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24">
          <div className="mb-8 border-b border-white/[0.08] pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <p className="font-body text-sm text-muted-foreground">
              Smaller utilities, Go CLIs, and architecture sandboxes.
            </p>
          </div>

          <div ref={funGridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-20">
            {FUN_PROJECTS.map((project) => (
              <div key={project.name} className="fun-card" style={motionInitialStyle()}>
                <div className="glass-card glass-hover p-5 rounded-2xl h-full flex flex-col group border border-white/10">
                  <div className="flex justify-between items-start mb-3">
                    <h4 className="font-display text-base font-semibold tracking-tight text-foreground group-hover:text-primary transition-colors">
                      {project.name}
                    </h4>
                    <div className="flex gap-1.5 shrink-0 ml-2">
                      {project.source && (
                        <a
                          href={project.source}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-icon !w-8 !h-8"
                          title="View Source Code"
                        >
                          <Github size={15} />
                        </a>
                      )}
                      {project.link && (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-icon !w-8 !h-8"
                          title="Live Demo"
                        >
                          <ExternalLink size={15} />
                        </a>
                      )}
                    </div>
                  </div>
                  <p className="font-body text-sm leading-relaxed text-muted-foreground mb-4 flex-1">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((tech) => (
                      <span key={tech} className="tech-tag !text-[11px] !px-2.5 !py-0.5">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mb-8 border-b border-white/[0.08] pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <h3 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-foreground">
                Open Source
              </h3>
            </div>
            <p className="font-body text-sm text-muted-foreground">
              Published npm utilities and community contributions.
            </p>
          </div>

          <div ref={openSourceGridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {OPEN_SOURCE_PROJECTS.map((project) => (
              <div key={project.name} className="os-card" style={motionInitialStyle()}>
                <div className="glass-card glass-hover p-5 rounded-2xl h-full flex flex-col group border border-white/10">
                  <div className="flex justify-between items-start mb-3">
                    <h4 className="font-display text-base font-semibold tracking-tight text-foreground group-hover:text-primary transition-colors">
                      {project.name}
                    </h4>
                    <div className="flex gap-1.5 shrink-0 ml-2">
                      {project.source && (
                        <a
                          href={project.source}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-icon !w-8 !h-8"
                          title="View Source Code"
                        >
                          <Github size={15} />
                        </a>
                      )}
                    </div>
                  </div>
                  <p className="font-body text-sm leading-relaxed text-muted-foreground mb-4 flex-1">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((tech) => (
                      <span key={tech} className="tech-tag !text-[11px] !px-2.5 !py-0.5">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
