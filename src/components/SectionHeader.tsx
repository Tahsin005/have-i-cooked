import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion, motionInitialStyle } from '@/hooks/useGSAP';

gsap.registerPlugin(ScrollTrigger);

interface SectionHeaderProps {
  title: string;
  titleHighlight?: string;
  subtitle: string;
  label?: string;
  className?: string;
}

const SectionHeader = ({ title, titleHighlight, subtitle, label, className = '' }: SectionHeaderProps) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        containerRef.current,
        { y: 14, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 88%',
            toggleActions: 'play none none none',
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className={`mb-12 text-left border-b border-white/[0.08] pb-6 ${className}`}
      style={motionInitialStyle()}
    >
      {label && <div className="section-label mb-2">{label}</div>}
      <h2 className="section-title mb-2.5">
        <span className="text-foreground">{title}</span>
        {titleHighlight && (
          <>
            {' '}
            <span className="text-accent-3">{titleHighlight}</span>
          </>
        )}
      </h2>
      <p className="section-subtitle">{subtitle}</p>
    </div>
  );
};

export default SectionHeader;
