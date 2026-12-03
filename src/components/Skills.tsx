import GitHubCalendar from "react-github-calendar";
import { Code2, Server, Layout, Database, Wrench } from "lucide-react";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion, motionInitialStyle } from "@/hooks/useGSAP";
import SectionHeader from "./SectionHeader";

gsap.registerPlugin(ScrollTrigger);

const Skills = () => {
  const categoriesGridRef = useRef<HTMLDivElement>(null);
  const calendarRef = useRef<HTMLDivElement>(null);

  const categories = [
    {
      title: "Languages",
      icon: <Code2 className="text-primary" size={20} />,
      skills: ["Python", "JavaScript", "Go", "C++", "Java", "C", "TypeScript"],
    },
    {
      title: "Backend",
      icon: <Server className="text-primary" size={20} />,
      skills: ["Django", "DRF", "Node.js", "Express.js", "Gin", "Gorm", "RabbitMQ", "gRPC"],
    },
    {
      title: "Frontend",
      icon: <Layout className="text-primary" size={20} />,
      skills: ["React", "Next.js", "Tailwind CSS", "HTML5/CSS3", "Redux"],
    },
    {
      title: "Databases",
      icon: <Database className="text-primary" size={20} />,
      skills: ["PostgreSQL", "MongoDB", "Redis"],
    },
    {
      title: "DevOps & Tools",
      icon: <Wrench className="text-primary" size={20} />,
      skills: ["Docker", "CI/CD", "Nginx", "AWS", "Linux", "Git", "GitHub"],
    },
  ];

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      if (categoriesGridRef.current) {
        const cards = categoriesGridRef.current.querySelectorAll('.skill-category-card');
        gsap.fromTo(
          cards,
          { y: 14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.4,
            stagger: 0.05,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: categoriesGridRef.current,
              start: 'top 88%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      if (calendarRef.current) {
        gsap.fromTo(
          calendarRef.current,
          { y: 14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: calendarRef.current,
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
    <section className="section-shell relative overflow-hidden border-none" id="skills">
      <div className="max-w-6xl mx-auto relative z-10">
        <SectionHeader
          title="Skills &"
          titleHighlight="Tech Stack"
          subtitle="Languages, frameworks, datastores, and infrastructure I use in production."
        />

        <div ref={categoriesGridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {categories.map((category) => (
            <div key={category.title} className="skill-category-card" style={motionInitialStyle()}>
              <div className="glass-card p-6 rounded-2xl h-full">
                <div className="flex items-center mb-5">
                  <div className="card-icon-box mr-3.5">
                    {category.icon}
                  </div>
                  <h3 className="card-title text-foreground/95">{category.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span key={skill} className="tech-tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div ref={calendarRef} style={motionInitialStyle()}>
          <div className="glass-card p-6 md:p-8 rounded-2xl relative overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
              <h3 className="card-title text-foreground/95">
                GitHub Contributions
              </h3>
              <a
                href="https://github.com/tahsin005"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-muted-foreground hover:text-primary transition-colors"
              >
                @tahsin005
              </a>
            </div>
            <div className="flex justify-center overflow-x-auto pb-2 relative z-10">
              <GitHubCalendar
                username="tahsin005"
                colorScheme="dark"
                fontSize={12}
                blockSize={13}
                blockMargin={4}
                theme={{
                  dark: ["#16132b", "#3b1d6a", "#5b21b6", "#7c3aed", "#a855f7"],
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;