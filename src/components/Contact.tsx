import React, { useRef, useState, useEffect } from "react";
import emailjs from "@emailjs/browser";
import { toast } from "sonner";
import { Mail, MapPin, Send, Loader2, Linkedin, Github, BookOpen } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion, motionInitialStyle } from "@/hooks/useGSAP";
import SectionHeader from "./SectionHeader";

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);

  const leftColRef = useRef<HTMLDivElement>(null);
  const formCardRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    emailjs
      .send(
        import.meta.env.VITE_SERVICE_ID,
        import.meta.env.VITE_TEMPLATE_ID,
        {
          from_name: form.name,
          reply_to: form.email,
          to_name: "MD. Tahsin Ferdous",
          to_email: "tahsin.ferdous3546@gmail.com",
          message: form.message,
        },
        import.meta.env.VITE_EMAILJS_KEY
      )
      .then(
        () => {
          toast.success("Message sent successfully!");
          setForm({ name: "", email: "", message: "" });
          setLoading(false);
        },
        (error) => {
          console.error(error);
          toast.error("Failed to send message. Please try again.");
          setLoading(false);
        }
      );
  };

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      if (leftColRef.current) {
        const leftCards = leftColRef.current.querySelectorAll('.contact-left-card');
        gsap.fromTo(
          leftCards,
          { y: 14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.4,
            stagger: 0.08,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: leftColRef.current,
              start: 'top 88%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      if (formCardRef.current) {
        gsap.fromTo(
          formCardRef.current,
          { y: 14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: formCardRef.current,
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
    <section ref={sectionRef} className="section-shell relative overflow-hidden border-none" id="contact">
      <div className="max-w-6xl mx-auto relative z-10">
        <SectionHeader
          title="Get In"
          titleHighlight="Touch"
          subtitle="Have a project, role, or technical question? Send a message."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          <div ref={leftColRef} className="space-y-6 h-full flex flex-col">
            <div className="contact-left-card flex-1 glass-card p-8 rounded-2xl border border-white/10" style={motionInitialStyle()}>
              <h3 className="card-title text-xl md:text-2xl mb-7">
                Contact Information
              </h3>
              <div className="space-y-7">
                <div className="flex items-start">
                  <div className="card-icon-box mr-4">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="eyebrow-label text-muted-foreground mb-1">Email</p>
                    <a href="mailto:tahsin.ferdous3546@gmail.com" className="font-body text-sm md:text-base leading-relaxed text-foreground/90 hover:text-primary transition-colors font-medium">
                      tahsin.ferdous3546@gmail.com
                    </a>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="card-icon-box mr-4">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="eyebrow-label text-muted-foreground mb-1">Location</p>
                    <p className="font-body text-sm md:text-base leading-relaxed text-foreground/90 font-medium">Dhaka, Bangladesh (UTC+6)</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="contact-left-card flex-1 glass-card p-8 rounded-2xl border border-white/10" style={motionInitialStyle()}>
              <h3 className="card-title text-xl md:text-2xl mb-6">
                Social Links
              </h3>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://github.com/tahsin005"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary !px-5 !py-2.5"
                >
                  <Github size={17} />
                  <span>GitHub</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/md-tahsin-ferdous/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary !px-5 !py-2.5"
                >
                  <Linkedin size={17} />
                  <span>LinkedIn</span>
                </a>
                <a
                  href="https://purpleonion.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary !px-5 !py-2.5"
                >
                  <BookOpen size={17} />
                  <span>Blog</span>
                </a>
              </div>
            </div>
          </div>

          <div ref={formCardRef} className="h-full glass-card rounded-2xl overflow-hidden flex flex-col border border-white/10" style={motionInitialStyle()}>
            <form ref={formRef} onSubmit={handleSubmit} className="p-8 space-y-5 flex-1 flex flex-col">
              <div className="space-y-5 flex-1">
                <div className="form-field">
                  <label htmlFor="name" className="text-foreground/85 block mb-2 font-body text-xs tracking-wide font-medium">
                    Name
                  </label>
                  <input
                    name="name"
                    type="text"
                    id="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="w-full h-11 bg-white/5 border border-white/10 rounded-lg px-3.5 font-body text-sm text-foreground focus:outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/20 placeholder:text-muted-foreground/60 transition-all"
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="email" className="text-foreground/85 block mb-2 font-body text-xs tracking-wide font-medium">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="your.email@example.com"
                    className="w-full h-11 bg-white/5 border border-white/10 rounded-lg px-3.5 font-body text-sm text-foreground focus:outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/20 placeholder:text-muted-foreground/60 transition-all"
                  />
                </div>
                <div className="form-field flex-1 flex flex-col">
                  <label htmlFor="message" className="text-foreground/85 block mb-2 font-body text-xs tracking-wide font-medium">
                    Message
                  </label>
                  <textarea
                    name="message"
                    id="message"
                    required
                    rows={6}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Your message..."
                    className="w-full flex-1 bg-white/5 border border-white/10 rounded-lg px-3.5 py-3 font-body text-sm text-foreground focus:outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/20 placeholder:text-muted-foreground/60 resize-none transition-all"
                  ></textarea>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="submit-btn btn-primary w-full h-11 group/btn"
              >
                {loading ? (
                  <Loader2 className="animate-spin" size={18} />
                ) : (
                  <Send className="group-hover/btn:translate-x-0.5 transition-transform duration-200" size={18} />
                )}
                <span>{loading ? "Sending..." : "Send Message"}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
