import React, { useState, useRef, useEffect, useCallback } from "react";
import {
  MessageSquare,
  X,
  ChevronDown,
  RotateCcw,
  User,
  Briefcase,
  Rocket,
  Wrench,
  CreditCard,
  Database,
  Trophy,
  Target,
  Users,
  Dices,
} from "lucide-react";

// ─── Q&A Knowledge Base ─────────────────────────────────────────────────────
interface QA {
  id: string;
  question: string;
  answer: string;
  category: string;
  followUps?: string[]; // IDs of suggested follow-up questions
}

const QA_MAP: Record<string, QA> = {
  // ── about ──────────────────────────────────────────────────────────────────
  about_yourself: {
    id: "about_yourself",
    question: "Tell me about yourself",
    answer:
      "I'm **MD. Tahsin Ferdous**, a software engineer based in Dhaka. Most of my work is on the backend with **Python, Django & DRF**, alongside **Go**, **Node.js**, and **React/Next.js** on the frontend. I've worked on production SaaS billing, async job pipelines, and microservices.",
    category: "About",
    followUps: ["about_dev_type", "about_stack", "exp_affpilot"],
  },
  about_dev_type: {
    id: "about_dev_type",
    question: "What kind of developer are you?",
    answer:
      "I'm a **Full Stack Developer** with a **backend focus**. I spend most of my time designing REST/gRPC APIs, database schemas, and async worker systems, and I build React/Next.js interfaces when shipping full products.",
    category: "About",
    followUps: ["about_stack", "backend_django", "career_role"],
  },
  about_stack: {
    id: "about_stack",
    question: "What technologies do you use?",
    answer:
      "My day-to-day stack:\n\n• **Backend:** Python, Django, DRF, Go, Node.js, Express\n• **Frontend:** React, Next.js, TypeScript, Tailwind CSS\n• **Data & Queues:** PostgreSQL, MongoDB, Redis, RabbitMQ\n• **Infra:** Docker, Nginx, Linux, Git\n\nI've also integrated gRPC, Stripe, SSLCOMMERZ, and Shopify APIs.",
    category: "About",
    followUps: ["backend_django", "db_which", "api_third_party"],
  },

  // ── experience ──────────────────────────────────────────────────────────────
  exp_affpilot: {
    id: "exp_affpilot",
    question: "Tell me about AffPilot",
    answer:
      "At **AffPilot**, I worked as a **Jr. Software Engineer** on SaaS products serving **1,000+ active users**. I built CMS publishing integrations, a centralized payment layer, RabbitMQ background workflows, rate limiting/reCAPTCHA security, and Dockerized deployments.",
    category: "Experience",
    followUps: ["exp_contribution", "exp_challenges", "payments_gateways"],
  },
  exp_contribution: {
    id: "exp_contribution",
    question: "Biggest contribution at AffPilot?",
    answer:
      "Moving long-running content generation and publishing tasks onto **RabbitMQ background workers**, and building a **centralized payment system** shared across multiple AffPilot products.",
    category: "Experience",
    followUps: ["backend_rabbitmq", "payments_gateways", "exp_challenges"],
  },
  exp_challenges: {
    id: "exp_challenges",
    question: "What challenges did you solve?",
    answer:
      "Main engineering problems I worked on:\n\n• Offloading slow tasks to **async RabbitMQ queues**\n• Handling **idempotent webhooks** across multiple payment gateways\n• Maintaining reliability with third-party CMS APIs (Shopify, WordPress)\n• Adding rate limiting and abuse protection in production",
    category: "Experience",
    followUps: ["backend_rabbitmq", "payments_security", "api_third_party"],
  },

  // ── projects ────────────────────────────────────────────────────────────────
  proj_proud: {
    id: "proj_proud",
    question: "Most proud project?",
    answer:
      "**AffPilot** in production, and **E-Commerce Microservices** for systems design. AffPilot taught me how real billing, queues, and third-party APIs behave under live users.",
    category: "Projects",
    followUps: ["exp_affpilot", "proj_northwind", "proj_microservices"],
  },
  proj_northwind: {
    id: "proj_northwind",
    question: "Tell me about Northwind",
    answer:
      "**Northwind** is a full-stack e-commerce app built with **React, Express, and PostgreSQL**. It includes role-based admin inventory, **Polar** checkout, **Stream** chat/video support, ImageKit uploads, and Sentry monitoring.",
    category: "Projects",
    followUps: ["proj_microservices", "payments_gateways", "about_stack"],
  },
  proj_microservices: {
    id: "proj_microservices",
    question: "Tell me about your microservices project",
    answer:
      "It's a **Node.js microservices** e-commerce backend splitting users, products, carts, orders, and payments behind an API gateway. Services talk over **gRPC** for sync calls and **RabbitMQ** for async events, with **Redis** caching.",
    category: "Projects",
    followUps: ["proj_why_microservices", "backend_rabbitmq", "backend_redis"],
  },
  proj_why_microservices: {
    id: "proj_why_microservices",
    question: "Why build microservices?",
    answer:
      "To get hands-on practice with service boundaries, gRPC contracts, async event propagation, and cache invalidation rather than just reading about them.",
    category: "Projects",
    followUps: ["backend_rabbitmq", "backend_redis", "learn_currently"],
  },

  // ── backend ─────────────────────────────────────────────────────────────────
  backend_django: {
    id: "backend_django",
    question: "Why do you prefer Django?",
    answer:
      "Django + DRF gives me solid ORM migrations, auth, admin tooling, and clean serializer validation out of the box, which lets me ship reliable APIs fast without reinventing boilerplate.",
    category: "Backend",
    followUps: ["backend_node", "api_rest", "about_stack"],
  },
  backend_node: {
    id: "backend_node",
    question: "When would you choose Node.js?",
    answer:
      "I pick **Node.js** when sharing TypeScript types with a Next.js/React frontend, building lightweight real-time WebSocket/gRPC services, or writing quick CLI tools.",
    category: "Backend",
    followUps: ["backend_django", "proj_microservices", "about_stack"],
  },
  backend_rabbitmq: {
    id: "backend_rabbitmq",
    question: "Why use RabbitMQ?",
    answer:
      "**RabbitMQ** decouples slow work (emails, webhooks, content jobs) from the HTTP request cycle so API endpoints stay fast and retries can be handled cleanly.",
    category: "Backend",
    followUps: ["backend_redis", "backend_docker", "exp_contribution"],
  },
  backend_redis: {
    id: "backend_redis",
    question: "Why Redis?",
    answer:
      "I use **Redis** for hot-read caching, rate limiting, session state, and backing job queues like BullMQ.",
    category: "Backend",
    followUps: ["db_which", "backend_rabbitmq", "backend_docker"],
  },
  backend_docker: {
    id: "backend_docker",
    question: "Have you worked with Docker?",
    answer:
      "Yes. I containerize services with Docker and Docker Compose so local dev, worker queues, and production deployments run with identical dependencies.",
    category: "Backend",
    followUps: ["backend_rabbitmq", "exp_affpilot", "learn_currently"],
  },

  // ── payments ────────────────────────────────────────────────────────────────
  payments_gateways: {
    id: "payments_gateways",
    question: "Which payment gateways?",
    answer:
      "I've integrated **Stripe** for international billing and **SSLCOMMERZ** for local Bangladeshi payments, plus **Polar** in personal projects.",
    category: "Payments",
    followUps: ["payments_security", "api_third_party", "exp_contribution"],
  },
  payments_security: {
    id: "payments_security",
    question: "How do you handle payment security?",
    answer:
      "Signature verification on webhooks, **idempotency keys** to prevent duplicate charges on retries, and keeping all price/entitlement checks server-side.",
    category: "Payments",
    followUps: ["payments_gateways", "exp_challenges", "api_rest"],
  },

  // ── apis ────────────────────────────────────────────────────────────────────
  api_third_party: {
    id: "api_third_party",
    question: "Third-party API experience?",
    answer:
      "I've worked with **Shopify**, **WordPress**, **Blogger**, **Stripe**, **SSLCOMMERZ**, **Stream SDK**, **ImageKit**, **Polar**, and **Google reCAPTCHA**.",
    category: "APIs",
    followUps: ["api_rest", "payments_gateways", "about_stack"],
  },
  api_rest: {
    id: "api_rest",
    question: "Do you design REST APIs?",
    answer:
      "Yes. I focus on predictable resource endpoints, strict request validation, proper HTTP status codes, pagination, and clear error payloads.",
    category: "APIs",
    followUps: ["backend_django", "db_which", "api_third_party"],
  },

  // ── databases ───────────────────────────────────────────────────────────────
  db_which: {
    id: "db_which",
    question: "Which databases do you use?",
    answer:
      "**PostgreSQL** is my default for relational data and transactions; **MongoDB** when documents are genuinely flexible; **Redis** for caching and queues.",
    category: "Databases",
    followUps: ["backend_redis", "api_rest", "about_stack"],
  },

  // ── competitive programming ─────────────────────────────────────────────────
  cp_achievements: {
    id: "cp_achievements",
    question: "Competitive programming achievements?",
    answer:
      "• **2× ICPC Dhaka Regional Onsite Contestant** (2024 & 2025)\n• **2,000+ problems solved** across online judges\n• **Codeforces Pupil** & **CodeChef 3-Star**\n• Problem setter for our intra-university programming contest",
    category: "Competitive Programming",
    followUps: ["cp_how_helped", "work_debug", "career_strength"],
  },
  cp_how_helped: {
    id: "cp_how_helped",
    question: "How did CP help you as an engineer?",
    answer:
      "It made me comfortable reading tricky edge cases, reasoning about time/memory complexity, and debugging under pressure.",
    category: "Competitive Programming",
    followUps: ["cp_achievements", "work_debug", "career_strength"],
  },

  // ── learning ────────────────────────────────────────────────────────────────
  learn_currently: {
    id: "learn_currently",
    question: "What are you currently learning?",
    answer:
      "Deeper **distributed systems** patterns, **Go** backend services, cloud infrastructure (AWS), and CI/CD automation.",
    category: "Learning",
    followUps: ["learn_how", "backend_docker", "career_5years"],
  },
  learn_how: {
    id: "learn_how",
    question: "How do you learn new technologies?",
    answer:
      "Read the official docs, build a small focused tool (like my Go CLIs or MiniGit), and then apply it in a larger project.",
    category: "Learning",
    followUps: ["learn_currently", "proj_microservices", "career_5years"],
  },

  // ── working style ───────────────────────────────────────────────────────────
  work_team: {
    id: "work_team",
    question: "Do you enjoy teamwork?",
    answer:
      "Yes. Clear PRs, direct code reviews, and pairing on tricky backend/frontend integration bugs make shipping much faster.",
    category: "Working Style",
    followUps: ["work_debug", "work_clean_code", "career_role"],
  },
  work_debug: {
    id: "work_debug",
    question: "How do you debug hard problems?",
    answer:
      "Reproduce it deterministically first, narrow down the failing boundary (DB query, queue payload, or API contract), check logs/state, and verify the fix with a regression case.",
    category: "Working Style",
    followUps: ["work_clean_code", "cp_how_helped", "work_team"],
  },
  work_clean_code: {
    id: "work_clean_code",
    question: "How do you write maintainable code?",
    answer:
      "Keep modules small and focused, avoid premature abstraction, use clear naming, and separate I/O boundaries from core business logic.",
    category: "Working Style",
    followUps: ["work_debug", "api_rest", "career_hire"],
  },

  // ── career ──────────────────────────────────────────────────────────────────
  career_role: {
    id: "career_role",
    question: "What role are you looking for?",
    answer:
      "A **Backend or Full Stack Software Engineer** role working on production APIs, distributed systems, or SaaS products.",
    category: "Career",
    followUps: ["career_hire", "career_5years", "about_yourself"],
  },
  career_hire: {
    id: "career_hire",
    question: "Why should I hire you?",
    answer:
      "I've already shipped real production backend systems (queues, payments, third-party integrations) at AffPilot, have a strong algorithmic foundation from 2× ICPC Regionals, and ramp up quickly on new stacks.",
    category: "Career",
    followUps: ["career_strength", "exp_affpilot", "career_5years"],
  },
  career_5years: {
    id: "career_5years",
    question: "Where do you see yourself in 5 years?",
    answer:
      "Leading backend architecture on high-throughput systems as a **Senior Engineer**, mentoring junior devs, and owning reliability end-to-end.",
    category: "Career",
    followUps: ["learn_currently", "career_role", "career_strength"],
  },
  career_strength: {
    id: "career_strength",
    question: "What's your biggest strength?",
    answer:
      "Breaking down unfamiliar systems quickly and sticking with hard bugs until the root cause is clear.",
    category: "Career",
    followUps: ["cp_achievements", "career_hire", "work_debug"],
  },

  // ── personal ────────────────────────────────────────────────────────────────
  personal_lang: {
    id: "personal_lang",
    question: "Favorite programming language?",
    answer:
      "**Python** for shipping backend products quickly, and **Go** when I want small, fast binaries and clean concurrency.",
    category: "Personal",
    followUps: ["backend_django", "about_stack", "personal_back_vs_front"],
  },
  personal_back_vs_front: {
    id: "personal_back_vs_front",
    question: "Backend or Frontend?",
    answer:
      "**Backend** first. I enjoy APIs, databases, and queues most, though I'm comfortable building React/Next.js frontends too.",
    category: "Personal",
    followUps: ["backend_django", "about_stack", "career_role"],
  },
};

const TOPICS: { label: string; icon: React.ElementType; questionIds: string[] }[] = [
  {
    label: "About Me",
    icon: User,
    questionIds: ["about_yourself", "about_dev_type", "about_stack"],
  },
  {
    label: "Experience",
    icon: Briefcase,
    questionIds: ["exp_affpilot", "exp_contribution", "exp_challenges"],
  },
  {
    label: "Projects",
    icon: Rocket,
    questionIds: ["proj_proud", "proj_northwind", "proj_microservices"],
  },
  {
    label: "Backend & Tools",
    icon: Wrench,
    questionIds: ["backend_django", "backend_rabbitmq", "backend_redis", "backend_docker"],
  },
  {
    label: "APIs & Payments",
    icon: CreditCard,
    questionIds: ["payments_gateways", "payments_security", "api_third_party", "api_rest"],
  },
  {
    label: "Databases",
    icon: Database,
    questionIds: ["db_which"],
  },
  {
    label: "Competitive Programming",
    icon: Trophy,
    questionIds: ["cp_achievements", "cp_how_helped"],
  },
  {
    label: "Career & Goals",
    icon: Target,
    questionIds: ["career_hire", "career_role", "career_5years", "career_strength"],
  },
  {
    label: "Working Style",
    icon: Users,
    questionIds: ["work_team", "work_debug", "work_clean_code"],
  },
  {
    label: "Personal",
    icon: Dices,
    questionIds: ["personal_lang", "personal_back_vs_front", "learn_currently"],
  },
];

interface Message {
  id: string;
  role: "user" | "bot";
  text: string;
}

type ViewState =
  | { type: "topics" }
  | { type: "questions"; topicIndex: number }
  | { type: "followups"; questionId: string };

function renderMarkdown(text: string): string {
  return text
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/\n\n/g, "<br/><br/>")
    .replace(/\n/g, "<br/>");
}

function BotAvatar() {
  return (
    <div
      className="w-7 h-7 rounded-full flex items-center justify-center font-display text-primary-foreground font-bold text-xs shrink-0 mt-0.5 bg-gradient-to-br from-primary to-accent-3 border border-primary/50 shadow-[0_0_10px_hsl(var(--primary)/0.4)]"
    >
      T
    </div>
  );
}

function ChatMessage({ msg }: { msg: Message }) {
  const isUser = msg.role === "user";
  return (
    <div className={`flex gap-2 ${isUser ? "flex-row-reverse" : "flex-row"}`}>
      {!isUser && <BotAvatar />}
      <div
        className={`max-w-[80%] px-3.5 py-2.5 rounded-2xl font-body text-[13px] leading-relaxed shadow-md ${
          isUser 
            ? "rounded-tr-sm text-primary-foreground bg-gradient-to-r from-primary to-accent-3 border border-primary/40 shadow-[0_2px_12px_hsl(var(--primary)/0.3)]" 
            : "rounded-tl-sm text-foreground/95 bg-card/90 border border-white/15 shadow-[0_2px_8px_rgba(0,0,0,0.4)]"
        }`}
        dangerouslySetInnerHTML={{ __html: renderMarkdown(msg.text) }}
      />
    </div>
  );
}

function TypingIndicator() {
  return (
    <div className="flex gap-2 items-end">
      <BotAvatar />
      <div
        className="px-4 py-3 rounded-2xl rounded-tl-sm flex items-center gap-1 bg-card/90 border border-white/15 shadow-[0_2px_8px_rgba(0,0,0,0.4)]"
      >
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="w-1.5 h-1.5 rounded-full bg-muted-foreground inline-block animate-bounce"
            style={{ animationDelay: `${i * 150}ms`, animationDuration: "0.8s" }}
          />
        ))}
      </div>
    </div>
  );
}

function OptionButton({
  label,
  onClick,
  icon: Icon,
}: {
  label: string;
  onClick: () => void;
  icon?: React.ElementType;
}) {
  return (
    <button
      onClick={onClick}
      className="w-full text-left font-body text-[12.5px] px-3.5 py-2.5 rounded-xl flex items-center gap-2.5
        text-foreground/90 transition-all duration-300
        bg-card/80 border border-white/15 hover:bg-secondary/80 hover:border-primary/50 hover:text-foreground
        hover:shadow-[0_4px_16px_hsl(var(--primary)/0.2)] active:scale-[0.98] shadow-sm"
    >
      {Icon && <Icon className="w-4 h-4 shrink-0 text-primary" />}
      <span className="leading-tight">{label}</span>
    </button>
  );
}

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "bot",
      text: "Hi, I'm **TahBot**. Pick a topic below to ask about Tahsin's experience, stack, or projects.",
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [view, setView] = useState<ViewState>({ type: "topics" });
  const [hasNotification, setHasNotification] = useState(true);

  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = useCallback(() => {
    const el = scrollContainerRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, []);

  useEffect(() => {
    if (isOpen) scrollToBottom();
  }, [messages, isTyping, isOpen, scrollToBottom]);

  useEffect(() => {
    if (isOpen) setHasNotification(false);
  }, [isOpen]);

  const handleSelectQuestion = useCallback((qa: QA) => {
    const userMsg: Message = {
      id: `u-${Date.now()}`,
      role: "user",
      text: qa.question,
    };
    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);
    setView({ type: "topics" }); // hide options while typing

    setTimeout(() => {
      const botMsg: Message = {
        id: `b-${Date.now()}`,
        role: "bot",
        text: qa.answer,
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
      if (qa.followUps && qa.followUps.length > 0) {
        setView({ type: "followups", questionId: qa.id });
      } else {
        setView({ type: "topics" });
      }
    }, 600 + Math.random() * 500);
  }, []);

  const handleReset = () => {
    setMessages([
      {
        id: "reset",
        role: "bot",
        text: "Back to the start! 🔄 Pick a topic below.",
      },
    ]);
    setView({ type: "topics" });
  };

  const renderActionPanel = () => {
    if (isTyping) return null;

    if (view.type === "topics") {
      return (
        <div className="space-y-2">
          <p className="eyebrow-label text-muted-foreground px-0.5">
            Choose a topic
          </p>
          <div className="grid grid-cols-2 gap-1.5">
            {TOPICS.map((topic, i) => (
              <OptionButton
                key={i}
                label={topic.label}
                icon={topic.icon}
                onClick={() => setView({ type: "questions", topicIndex: i })}
              />
            ))}
          </div>
        </div>
      );
    }

    if (view.type === "questions") {
      const topic = TOPICS[view.topicIndex];
      const Icon = topic.icon;
      return (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <p className="flex items-center gap-1.5 eyebrow-label text-muted-foreground px-0.5">
              <Icon className="w-3.5 h-3.5 text-primary" /> {topic.label}
            </p>
            <button
              onClick={() => setView({ type: "topics" })}
              className="font-body text-xs text-muted-foreground hover:text-foreground hover:underline transition-colors"
            >
              ← All topics
            </button>
          </div>
          <div className="flex flex-col gap-1.5">
            {topic.questionIds.map((qid) => {
              const qa = QA_MAP[qid];
              if (!qa) return null;
              return (
                <OptionButton
                  key={qid}
                  label={qa.question}
                  onClick={() => handleSelectQuestion(qa)}
                />
              );
            })}
          </div>
        </div>
      );
    }

    if (view.type === "followups") {
      const currentQA = QA_MAP[view.questionId];
      const followUpQAs = (currentQA?.followUps ?? [])
        .map((id) => QA_MAP[id])
        .filter(Boolean) as QA[];

      return (
        <div className="space-y-2">
          <p className="eyebrow-label text-muted-foreground px-0.5">
            You might also ask…
          </p>
          <div className="flex flex-col gap-1.5">
            {followUpQAs.map((qa) => (
              <OptionButton
                key={qa.id}
                label={qa.question}
                onClick={() => handleSelectQuestion(qa)}
              />
            ))}
          </div>
          <button
            onClick={() => setView({ type: "topics" })}
            className="w-full font-body text-xs text-muted-foreground hover:text-foreground transition-colors py-1 flex items-center justify-center gap-1"
          >
            <RotateCcw className="w-3 h-3" /> Browse all topics
          </button>
        </div>
      );
    }

    return null;
  };

  return (
    <>
      <button
        id="chatbot-toggle"
        onClick={() => setIsOpen((o) => !o)}
        aria-label="Open chatbot"
        className={`
          fixed bottom-6 right-6 z-40
          w-14 h-14 rounded-full
          flex items-center justify-center
          transition-all duration-500 ease-out backdrop-blur-xl
          bg-card/95 border border-white/20
          hover:border-primary/50 hover:shadow-[0_0_20px_hsl(var(--primary)/0.4)]
          ${isOpen ? "scale-90 rotate-12" : "scale-100 rotate-0 hover:scale-105"}
          shadow-[0_8px_32px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.2)]
        `}
      >
        {isOpen ? (
          <X className="w-6 h-6 text-foreground" strokeWidth={2.5} />
        ) : (
          <MessageSquare className="w-6 h-6 text-foreground" strokeWidth={2.5} />
        )}
        {hasNotification && !isOpen && (
          <>
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emerald-400 border-2 border-transparent animate-ping" />
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emerald-400 border-2 border-transparent" />
          </>
        )}
      </button>

      <div
        className={`
          fixed bottom-24 right-6 z-40
          w-[360px] sm:w-[400px]
          flex flex-col
          rounded-2xl overflow-hidden
          transition-all duration-500 ease-out backdrop-blur-2xl
          bg-background/95 border border-white/15
          shadow-[0_24px_64px_rgba(0,0,0,0.8),0_0_0_1px_rgba(255,255,255,0.08),inset_0_1px_1px_rgba(255,255,255,0.15)]
          ${
            isOpen
              ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
              : "opacity-0 translate-y-8 scale-95 pointer-events-none"
          }
        `}
        style={{
          maxHeight: "580px",
        }}
      >
        <div
          className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10 shrink-0 bg-background/95 shadow-[inset_0_1px_1px_rgba(255,255,255,0.08)]"
        >
          <div className="relative">
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center font-display text-primary-foreground font-bold text-sm bg-gradient-to-br from-primary to-accent-3 border border-primary/40 shadow-[0_0_10px_hsl(var(--primary)/0.4)]"
            >
              T
            </div>
            <span
              className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-transparent"
            />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-display text-sm font-semibold text-foreground leading-tight">TahBot</p>
            <p className="font-body text-[11px] text-muted-foreground leading-tight flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
              Q&amp;A Assistant
            </p>
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={handleReset}
              title="Restart"
              className="w-7 h-7 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-white/10 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setIsOpen(false)}
              className="w-7 h-7 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-white/10 transition-colors"
            >
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div
          ref={scrollContainerRef}
          className="overflow-y-auto px-4 py-3.5 space-y-3 bg-background/60"
          style={{ maxHeight: "240px", minHeight: "100px" }}
          id="chatbot-messages"
        >
          {messages.map((msg) => (
            <ChatMessage key={msg.id} msg={msg} />
          ))}
          {isTyping && <TypingIndicator />}
        </div>

        {!isTyping && (
          <div
            className="px-4 py-3 overflow-y-auto border-t border-white/10 bg-background/95"
            style={{
              maxHeight: "260px",
            }}
          >
            {renderActionPanel()}
          </div>
        )}
      </div>
    </>
  );
};

export default Chatbot;
