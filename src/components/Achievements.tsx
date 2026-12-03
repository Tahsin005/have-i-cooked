import { useState, useEffect, useRef } from "react";
import {
  Trophy,
  Star,
  Target,
  Code,
  Medal,
  Zap,
  Eye,
  Download,
  ExternalLink,
  ShieldCheck,
  Award,
} from "lucide-react";
import { TiltCard } from "./TiltCard";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion, motionInitialStyle } from "@/hooks/useGSAP";
import SectionHeader from "./SectionHeader";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import racdoxCertificate from "@/assets/RACDOX_Hackathon_Certificate.png";

gsap.registerPlugin(ScrollTrigger);

interface CertificateInfo {
  url: string;
  fileName: string;
  label: string;
  type?: "pdf" | "image";
  credentialBadge?: string;
  postUrl?: string;
  postLabel?: string;
}

interface AchievementItem {
  title: string;
  subtitle?: string;
  icon: JSX.Element;
  certificate?: CertificateInfo;
}

const Achievements = () => {
  const gridRef = useRef<HTMLDivElement>(null);
  const [selectedCert, setSelectedCert] = useState<AchievementItem | null>(null);

  const featuredCredentials: AchievementItem[] = [
    {
      title: "ICPC Dhaka Regional 2025 Finalist",
      subtitle: "Onsite Contestant • Asia Dhaka",
      icon: <Trophy size={22} className="text-yellow-400" />,
      certificate: {
        url: encodeURI("/2026-ICPC Asia Dhaka RC-MEDAL.pdf"),
        fileName: "ICPC_Dhaka_Regional_2025_Certificate.pdf",
        label: "Official ICPC Regional Certificate • 2025",
        type: "pdf",
        credentialBadge: "Official ICPC Credential",
      },
    },
    {
      title: "ICPC Dhaka Regional 2024 Finalist",
      subtitle: "Honorable Mention • Asia Dhaka",
      icon: <Medal size={22} className="text-yellow-400" />,
      certificate: {
        url: encodeURI("/2025-ICPC Asia Dhaka 2024-HONORABLE.pdf"),
        fileName: "ICPC_Dhaka_Regional_2024_Certificate.pdf",
        label: "Official ICPC Regional Certificate • 2024",
        type: "pdf",
        credentialBadge: "Official ICPC Credential",
      },
    },
    {
      title: "Racdox Hackathon Runner-up",
      subtitle: "Top 10 Finalist • 300+ Candidates",
      icon: <Award size={22} className="text-primary" />,
      certificate: {
        url: racdoxCertificate,
        fileName: "RACDOX_Hackathon_Certificate.png",
        label: "Official Racdox Hackathon 2024 Certificate",
        type: "image",
        credentialBadge: "Hackathon Top 10",
        postUrl: "https://www.facebook.com/photo/?fbid=1532180672267976&set=pb.100064281720173.-2207520000",
        postLabel: "Official Post",
      },
    },
  ];

  const competitiveStats = [
    {
      metric: "2,500+",
      label: "Problems Solved",
      detail: "Across Codeforces, CodeChef & OJ platforms",
      icon: <Target size={18} className="text-primary" />,
    },
    {
      metric: "Pupil",
      label: "Codeforces",
      detail: "Competitive algorithm & DS contests",
      icon: <Star size={18} className="text-blue-400" />,
    },
    {
      metric: "3-Star",
      label: "CodeChef",
      detail: "Rated division problem solver",
      icon: <Zap size={18} className="text-orange-400" />,
    },
    {
      metric: "Problem Setter",
      label: "Intra-University IUPC",
      detail: "Authored contest problems & test cases",
      icon: <Code size={18} className="text-accent-2" />,
    },
  ];

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      if (!gridRef.current) return;

      const items = gridRef.current.querySelectorAll(".achievement-item");
      gsap.fromTo(
        items,
        { y: 14, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.4,
          stagger: 0.05,
          ease: "power2.out",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 88%",
            toggleActions: "play none none none",
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="section-shell relative overflow-hidden border-none" id="achievements">
      <div className="max-w-6xl mx-auto relative z-10">
        <SectionHeader
          title="Key"
          titleHighlight="Achievements"
          subtitle="Verified contest credentials and competitive programming milestones."
        />

        <div ref={gridRef} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredCredentials.map((achievement) => (
              <button
                key={achievement.title}
                type="button"
                onClick={() => achievement.certificate && setSelectedCert(achievement)}
                className="achievement-item glass-card glass-hover p-6 rounded-2xl flex flex-col justify-between text-left group cursor-pointer"
                style={motionInitialStyle()}
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-5">
                    <div className="card-icon-box">
                      {achievement.icon}
                    </div>
                    <span className="font-mono text-[11px] text-primary bg-primary/10 border border-primary/20 px-2.5 py-1 rounded-full inline-flex items-center gap-1.5 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      <Eye size={12} />
                      Certificate
                    </span>
                  </div>
                  <h3 className="card-title text-foreground group-hover:text-primary transition-colors mb-1.5">
                    {achievement.title}
                  </h3>
                  {achievement.subtitle && (
                    <p className="font-body text-sm text-muted-foreground">
                      {achievement.subtitle}
                    </p>
                  )}
                </div>
              </button>
            ))}
          </div>

          <div className="achievement-item glass-card rounded-2xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08]" style={motionInitialStyle()}>
            {competitiveStats.map((stat) => (
              <div key={stat.label} className="p-6 flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center shrink-0 mt-0.5">
                  {stat.icon}
                </div>
                <div>
                  <div className="font-display text-xl font-bold text-foreground leading-tight">
                    {stat.metric}
                  </div>
                  <div className="font-display text-xs font-semibold text-foreground/85 mt-0.5">
                    {stat.label}
                  </div>
                  <p className="font-body text-xs text-muted-foreground mt-1">
                    {stat.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>


      <Dialog
        open={!!selectedCert}
        onOpenChange={(open) => !open && setSelectedCert(null)}
      >
        <DialogContent className="max-w-5xl w-[95vw] h-[88vh] flex flex-col p-0 dialog-glass">
          {selectedCert?.certificate && (
            <>

              <div className="px-6 py-4 bg-background/95 border-b border-white/10 shrink-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pr-14">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <ShieldCheck size={15} className="text-primary" />
                    <span className="eyebrow-label text-primary font-semibold">
                      {selectedCert.certificate.credentialBadge || "Verified Credential"}
                    </span>
                    <span className="text-white/30">•</span>
                    <span className="font-mono text-[11px] text-muted-foreground">
                      Mohammad Tahsin Ferdous
                    </span>
                  </div>
                  <DialogTitle className="font-display text-lg sm:text-xl font-bold tracking-tight text-foreground">
                    {selectedCert.title}
                  </DialogTitle>
                  <DialogDescription className="text-xs text-muted-foreground font-body mt-0.5">
                    {selectedCert.subtitle ? `${selectedCert.subtitle} • ` : ""}Official achievement certificate.
                  </DialogDescription>
                </div>

                <div className="flex items-center gap-2.5 shrink-0 flex-wrap">
                  {selectedCert.certificate.postUrl && (
                    <a
                      href={selectedCert.certificate.postUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary !text-xs !px-4 !py-1.5"
                    >
                      <ExternalLink size={13} />
                      <span>{selectedCert.certificate.postLabel || "Official Post"}</span>
                    </a>
                  )}
                  <a
                    href={selectedCert.certificate.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary !text-xs !px-4 !py-1.5"
                  >
                    <ExternalLink size={13} />
                    <span>Open in Tab</span>
                  </a>
                  <a
                    href={selectedCert.certificate.url}
                    download={selectedCert.certificate.fileName}
                    className="btn-primary !text-xs !px-4 !py-1.5"
                  >
                    <Download size={13} />
                    <span>Download</span>
                  </a>
                </div>
              </div>


              <div className="flex-1 w-full min-h-0 relative bg-background p-2 sm:p-4">
                <div className="w-full h-full rounded-xl overflow-hidden border border-white/10 shadow-[inset_0_2px_8px_rgba(0,0,0,0.8)] bg-black/70 flex items-center justify-center relative">
                  {selectedCert.certificate.type === "image" ? (
                    <div className="w-full h-full flex items-center justify-center p-2 sm:p-4 overflow-auto">
                      <img
                        src={selectedCert.certificate.url}
                        alt={selectedCert.title}
                        className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
                      />
                    </div>
                  ) : (
                    <object
                      data={`${selectedCert.certificate.url}#toolbar=0&navpanes=0&view=Fit`}
                      type="application/pdf"
                      className="w-full h-full rounded-xl"
                    >
                      <iframe
                        src={`${selectedCert.certificate.url}#toolbar=0&navpanes=0&view=Fit`}
                        title={selectedCert.title}
                        className="w-full h-full rounded-xl border-0"
                      >
                        <div className="p-8 text-center flex flex-col items-center justify-center h-full gap-4">
                          <p className="text-muted-foreground font-body text-sm">
                            PDF preview is not supported directly in this browser.
                          </p>
                          <a
                            href={selectedCert.certificate.url}
                            download={selectedCert.certificate.fileName}
                            className="btn-primary"
                          >
                            <Download size={16} />
                            <span>Download Certificate PDF</span>
                          </a>
                        </div>
                      </iframe>
                    </object>
                  )}
                </div>
              </div>


              <div className="px-6 py-3 bg-background/95 border-t border-white/10 shrink-0 flex flex-wrap items-center justify-between text-xs text-muted-foreground font-body gap-2">
                <span>{selectedCert.certificate.label}</span>
                <div className="flex items-center gap-2">
                  {selectedCert.certificate.postUrl && (
                    <a
                      href={selectedCert.certificate.postUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline font-medium"
                    >
                      View Facebook post →
                    </a>
                  )}
                  <span>Having trouble viewing?</span>
                  <a
                    href={selectedCert.certificate.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline font-medium"
                  >
                    Open directly
                  </a>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Achievements;
