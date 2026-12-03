import { useState, useEffect, useRef } from "react";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Blogs from "@/components/Blogs";
import Courses from "@/components/Courses";
import Achievements from "@/components/Achievements";
import ScrollToTop from "@/components/ScrollToTop";
import AmbientBackground from "@/components/AmbientBackground";
import Chatbot from "@/components/Chatbot";
import CustomCursor from "@/components/CustomCursor";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion, motionInitialStyle } from "@/hooks/useGSAP";

gsap.registerPlugin(ScrollTrigger);

const Index = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      if (footerRef.current) {
        const footerText = footerRef.current.querySelectorAll('p');
        gsap.fromTo(
          footerText,
          { y: 12, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            stagger: 0.08,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: footerRef.current,
              start: 'top 94%',
              toggleActions: 'play none none none',
            },
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="min-h-screen bg-transparent relative">
      <AmbientBackground />
      <CustomCursor />
      <Navigation isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
      <main className="relative z-10">
        <div id="hero">
          <Hero />
        </div>
        <div id="about">
          <About />
        </div>
        <div id="projects">
          <Projects />
        </div>
        <div id="skills">
          <Skills />
        </div>
        <div id="courses">
          <Courses />
        </div>
        <div id="achievements">
          <Achievements />
        </div>
        <div id="blogs">
          <Blogs />
        </div>
        <div id="contact">
          <Contact />
        </div>
      </main>
      <footer ref={footerRef} className="pt-12 pb-36 md:pb-40 relative z-10 border-t border-white/5">
        <div className="max-w-6xl mx-auto px-4 md:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <p className="font-body text-sm text-muted-foreground" style={motionInitialStyle()}>
            Built by <span className="text-foreground font-medium">MD. Tahsin Ferdous</span> · Dhaka, Bangladesh
          </p>
          <p className="font-mono text-xs text-muted-foreground/75" style={motionInitialStyle()}>
            © {new Date().getFullYear()}
          </p>
        </div>
      </footer>
      <ScrollToTop />
      <Chatbot />
    </div>
  );
};
export default Index;
