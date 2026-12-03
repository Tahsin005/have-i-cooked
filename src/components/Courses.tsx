import { useState, useEffect, useRef } from "react";
import {
  CheckCircle2,
  Calendar,
  Award,
  Eye,
  Download,
  ExternalLink,
  Sparkles,
  Youtube,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { TiltCard } from "./TiltCard";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion, motionInitialStyle } from "@/hooks/useGSAP";
import SectionHeader from "./SectionHeader";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import phitronCertificate from "@/assets/phitron-certificate.pdf";

gsap.registerPlugin(ScrollTrigger);

const Courses = () => {
  const gridRef = useRef<HTMLDivElement>(null);
  const [isPdfOpen, setIsPdfOpen] = useState(false);

  const courseData = {
    name: "CS Fundamentals with Phitron",
    institution: "Phitron • Programming Hero",
    period: "Spring 2023",
    batch: "Batch 3",
    status: "Completed",
    learnings: [
      "Data Structures, Algorithms, and Problem Solving",
      "Object-Oriented Programming and Database Management Systems",
      "Python, C/C++, Django, and Software Engineering principles",
    ],
    highlight:
      "Transitioned from foundational learning to Codeforces Pupil and CodeChef 3-Star Coder in 2.5 months of rigorous problem-solving practice.",
  };

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      if (!gridRef.current) return;

      const cards = gridRef.current.querySelectorAll(".course-card");
      cards.forEach((card, i) => {
        gsap.fromTo(
          card,
          {
            x: i % 2 === 0 ? -40 : 40,
            y: 30,
            opacity: 0,
            scale: 0.94,
          },
          {
            x: 0,
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.9,
            delay: i * 0.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 88%",
              toggleActions: "play none none none",
            },
          }
        );

        // Learning items stagger
        const items = card.querySelectorAll(".learning-item");
        if (items.length > 0) {
          gsap.fromTo(
            items,
            { x: -20, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 0.5,
              stagger: 0.1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: card,
                start: "top 80%",
                toggleActions: "play none none none",
              },
            }
          );
        }
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="section-shell relative overflow-hidden border-none" id="courses">
      <div className="max-w-6xl mx-auto relative z-10">
        <SectionHeader
          title="Courses &"
          titleHighlight="Certifications"
          subtitle="Continuous learning, professional development, and featured milestones."
        />

        <div
          ref={gridRef}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch"
        >

          <div className="course-card h-full" style={motionInitialStyle()}>
            <TiltCard className="h-full">
              <div className="glass-card glass-hover p-6 md:p-8 rounded-2xl h-full border border-white/10 relative overflow-hidden group flex flex-col justify-between">
                <div className="relative z-10 space-y-6">

                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="card-icon-box">
                        <Award size={22} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                          <span className="eyebrow-label text-primary">
                            {courseData.institution}
                          </span>
                          <span className="text-white/30">•</span>
                          <span className="font-mono text-[11px] font-medium bg-white/5 text-foreground/80 px-2.5 py-0.5 rounded-full border border-white/10">
                            {courseData.batch}
                          </span>
                        </div>
                        <h3 className="card-title md:text-2xl font-bold">
                          {courseData.name}
                        </h3>
                      </div>
                    </div>

                    <div className="flex items-center font-mono text-[11px] font-medium text-foreground/80 bg-white/5 px-3.5 py-1.5 rounded-full w-fit border border-white/10 flex-shrink-0 shadow-sm">
                      <Calendar size={13} className="mr-1.5 text-primary" />
                      {courseData.period}
                    </div>
                  </div>

                  <div className="space-y-3 pt-1">
                    <h4 className="eyebrow-label text-muted-foreground">
                      Core Curriculum & Competencies
                    </h4>
                    <div className="space-y-3 font-body text-sm">
                      {courseData.learnings.map((item, i) => (
                        <div
                          key={i}
                          className="learning-item flex items-start text-foreground/80 group-hover:text-foreground/95 transition-colors duration-300"
                          style={motionInitialStyle()}
                        >
                          <CheckCircle2
                            size={16}
                            className="text-primary mt-0.5 mr-3 flex-shrink-0"
                          />
                          <span className="leading-relaxed">
                            {item}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 group-hover:border-primary/30 transition-colors flex items-start gap-3">
                    <div className="p-1.5 rounded-lg bg-primary/10 text-primary border border-primary/20 flex-shrink-0 mt-0.5">
                      <Zap size={15} />
                    </div>
                    <p className="font-body text-sm leading-relaxed text-foreground/80">
                      <span className="font-display font-semibold text-foreground mr-1.5">
                        Key Milestone:
                      </span>
                      {courseData.highlight}
                    </p>
                  </div>
                </div>

                <div className="relative z-10 pt-6 border-t border-white/5 mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setIsPdfOpen(true)}
                    className="btn-primary"
                  >
                    <Eye size={15} />
                    <span>View Certificate</span>
                  </button>

                  <a
                    href={phitronCertificate}
                    download="Mohammad_Tahsin_Ferdous_Phitron_Certificate.pdf"
                    className="btn-secondary"
                  >
                    <Download size={14} />
                    <span>Download PDF</span>
                  </a>

                  <div className="ml-auto hidden sm:inline-flex items-center gap-1.5 font-display text-[11px] font-medium tracking-wide bg-emerald-400/10 text-emerald-400 px-3 py-1 rounded-full border border-emerald-400/20">
                    <ShieldCheck size={13} />
                    <span>Verified Credential</span>
                  </div>
                </div>
              </div>
            </TiltCard>
          </div>

          <div className="course-card h-full" style={motionInitialStyle()}>
            <TiltCard className="h-full">
              <div className="glass-card glass-hover p-6 md:p-8 rounded-2xl h-full border border-white/10 relative overflow-hidden group flex flex-col justify-between">
                <div className="relative z-10 space-y-4">

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="card-icon-box">
                        <Youtube size={20} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                          <span className="eyebrow-label text-primary">
                            PhiCast
                          </span>
                          <span className="text-white/30">•</span>
                          <span className="font-mono text-[11px] font-medium bg-white/5 text-foreground/80 px-2.5 py-0.5 rounded-full border border-white/10">
                            Episode 09
                          </span>
                        </div>
                        <h3 className="card-title font-bold">
                          কোডফোর্সে পিউপিল কোডার হওয়া কি সহজ? 🤔
                        </h3>
                      </div>
                    </div>

                    <span className="eyebrow-label text-primary bg-primary/10 border border-primary/20 px-3 py-1 rounded-full flex items-center gap-1.5 flex-shrink-0">
                      <Sparkles size={12} />
                      Featured Story
                    </span>
                  </div>


                  <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-black/40 group-hover:border-primary/40 transition-colors">
                    <iframe
                      src="https://www.youtube.com/embed/Vt_WnXsNwOw?si=AR1yPu9ShLBV3wkS"
                      title="PhiCast - Ep.09 featuring Mohammad Tahsin Ferdous"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                      className="w-full h-full border-0"
                    />
                  </div>


                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-body">
                      <span className="text-muted-foreground text-[10px] uppercase tracking-wider font-semibold font-display">
                        Host:
                      </span>
                      <a
                        href="https://www.linkedin.com/in/abdurrakib0/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-foreground/90 hover:text-primary transition-colors font-medium inline-flex items-center gap-1"
                      >
                        Abdur Rakib (COO, Programming Hero)
                        <ExternalLink size={11} className="opacity-70" />
                      </a>
                    </div>

                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-body">
                      <span className="text-muted-foreground text-[10px] uppercase tracking-wider font-semibold font-display">
                        Guest:
                      </span>
                      <span className="text-foreground/90 font-medium">
                        Mohammad Tahsin Ferdous (Batch 3)
                      </span>
                    </div>
                  </div>


                  <p className="font-body text-sm leading-relaxed text-muted-foreground group-hover:text-foreground/85 transition-colors line-clamp-3">
                    Featured on Phitron's official podcast sharing the journey from starting with computer science fundamentals to building competitive problem-solving discipline—reaching Codeforces Pupil and CodeChef 3-Star coder in 2.5 months.
                  </p>
                </div>


                <div className="relative z-10 pt-6 border-t border-white/5 mt-6 flex flex-wrap items-center justify-between gap-3">
                  <span className="font-body text-xs font-medium text-muted-foreground bg-white/5 px-3 py-1 rounded-full border border-white/10">
                    PhiCast Podcast Series
                  </span>
                  <a
                    href="https://www.youtube.com/watch?v=Vt_WnXsNwOw"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary !px-5 !py-2.5 group/yt"
                  >
                    <Youtube size={15} className="text-primary group-hover/yt:scale-110 transition-transform" />
                    <span>Watch on YouTube</span>
                    <ExternalLink
                      size={13}
                      className="opacity-70 group-hover/yt:translate-x-0.5 group-hover/yt:-translate-y-0.5 transition-transform"
                    />
                  </a>
                </div>
              </div>
            </TiltCard>
          </div>
        </div>
      </div>


      <Dialog open={isPdfOpen} onOpenChange={setIsPdfOpen}>
        <DialogContent className="max-w-5xl w-[95vw] h-[88vh] flex flex-col p-0 dialog-glass">

          <div className="px-6 py-4 bg-background/95 border-b border-white/10 shrink-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pr-14">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <ShieldCheck size={15} className="text-emerald-400" />
                <span className="eyebrow-label text-emerald-400 font-semibold">
                  Verified Credential
                </span>
                <span className="text-white/30">•</span>
                <span className="font-mono text-[11px] text-muted-foreground">
                  Phitron Batch 3
                </span>
              </div>
              <DialogTitle className="font-display text-lg sm:text-xl font-bold tracking-tight text-foreground">
                Certificate of Completion — CS Fundamentals
              </DialogTitle>
              <DialogDescription className="text-xs text-muted-foreground font-body mt-0.5">
                Issued to Mohammad Tahsin Ferdous for completing Computer Science Fundamentals.
              </DialogDescription>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <a
                href={phitronCertificate}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary !text-xs !px-4 !py-1.5"
              >
                <ExternalLink size={13} />
                <span>Open in Tab</span>
              </a>
              <a
                href={phitronCertificate}
                download="Mohammad_Tahsin_Ferdous_Phitron_Certificate.pdf"
                className="btn-primary !text-xs !px-4 !py-1.5"
              >
                <Download size={13} />
                <span>Download</span>
              </a>
            </div>
          </div>


          <div className="flex-1 w-full min-h-0 relative bg-background p-2 sm:p-4">
            <div className="w-full h-full rounded-xl overflow-hidden border border-white/10 shadow-[inset_0_2px_8px_rgba(0,0,0,0.8)] bg-black/70 relative">
              <object
                data={`${phitronCertificate}#toolbar=0&navpanes=0&view=Fit`}
                type="application/pdf"
                className="w-full h-full rounded-xl"
              >
                <iframe
                  src={`${phitronCertificate}#toolbar=0&navpanes=0&view=Fit`}
                  title="Phitron Certificate Preview"
                  className="w-full h-full rounded-xl border-0"
                >
                  <div className="p-8 text-center flex flex-col items-center justify-center h-full gap-4">
                    <p className="text-muted-foreground font-body text-sm">
                      PDF preview is not supported directly in this browser.
                    </p>
                    <a
                      href={phitronCertificate}
                      download="Mohammad_Tahsin_Ferdous_Phitron_Certificate.pdf"
                      className="btn-primary"
                    >
                      <Download size={16} />
                      <span>Download Certificate PDF</span>
                    </a>
                  </div>
                </iframe>
              </object>
            </div>
          </div>


          <div className="px-6 py-3 bg-background/95 border-t border-white/10 shrink-0 flex flex-wrap items-center justify-between text-xs text-muted-foreground font-body gap-2">
            <span>Course: CS Fundamentals with Phitron</span>
            <div className="flex items-center gap-1.5">
              <span>Having trouble viewing?</span>
              <a
                href={phitronCertificate}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline font-medium"
              >
                Open PDF directly
              </a>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Courses;
