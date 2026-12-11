import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useTranslations } from "@/lib/translations";
import { SectionHeading } from "@/components/sections/SectionHeading";

type Project = {
  key: "agenticomni" | "agenticap" | "autobidder" | "imagesHub" | "lianhuanAI" | "faceSwap";
  icon: string;
  image: string;
  accent: string;
  repo: string;
  tags: string[];
  lang: string;
  langColor: string;
};

const FEATURED: Project[] = [
  {
    key: "agenticomni",
    icon: "📚",
    image: "/projects/agenticomni.webp",
    accent: "#568f91",
    repo: "agenticomni",
    tags: ["FastAPI", "RAG", "pgvector", "Document AI"],
    lang: "Python",
    langColor: "#3572A5",
  },
  {
    key: "agenticap",
    icon: "🧾",
    image: "/projects/agenticap.webp",
    accent: "#5278bf",
    repo: "agenticap",
    tags: ["FastAPI", "OCR", "RAG", "pgvector"],
    lang: "Python",
    langColor: "#3572A5",
  },
  {
    key: "lianhuanAI",
    icon: "🎨",
    image: "/projects/lianhuan-ai.webp",
    accent: "#b27158",
    repo: "LianHuanAI",
    tags: ["Python", "AI Images", "ComfyUI", "Storytelling"],
    lang: "Python",
    langColor: "#3572A5",
  },
  {
    key: "imagesHub",
    icon: "🖼️",
    image: "/projects/images-hub.webp",
    accent: "#7049dc",
    repo: "images-hub",
    tags: ["Next.js", "AI Chat", "Image Search", "Cloudflare R2"],
    lang: "TypeScript",
    langColor: "#3178C6",
  },
];

const OTHERS: Project[] = [
  {
    key: "autobidder",
    icon: "🤖",
    image: "/projects/autobidder.webp",
    accent: "#bf8650",
    repo: "AutoBidder",
    tags: ["TypeScript", "AI Agent", "Automation", "RAG"],
    lang: "TypeScript",
    langColor: "#3178C6",
  },
  {
    key: "faceSwap",
    icon: "🎭",
    image: "/projects/face-swap.webp",
    accent: "#cc668a",
    repo: "face-swap-poc",
    tags: ["Next.js 15", "React 19", "Supabase", "Payments"],
    lang: "JavaScript",
    langColor: "#F7DF1E",
  },
];

function StarBadge({ repo }: { repo: string }) {
  return (
    <img
      src={`https://img.shields.io/github/stars/williamjxj/${repo}?style=flat&label=stars&color=8B5CF6`}
      alt="GitHub stars"
      loading="lazy"
    />
  );
}

function ForkBadge({ repo }: { repo: string }) {
  return (
    <img
      src={`https://img.shields.io/github/forks/williamjxj/${repo}?style=flat&label=forks&color=3ECF8E`}
      alt="GitHub forks"
      loading="lazy"
    />
  );
}

export default function Projects() {
  const { language } = useLanguage();
  const t = useTranslations(language);

  const titleOf = (p: Project) => t.projects[p.key].title;
  const descOf = (p: Project) => t.projects[p.key].description;

  const renderCard = (p: Project, large: boolean) => (
    <a
      href={`https://github.com/williamjxj/${p.repo}`}
      target="_blank"
      rel="noreferrer"
      className="project-card group flex h-full flex-col overflow-hidden rounded-3xl border border-border/90 transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/40 hover:shadow-2xl hover:shadow-violet-950/30"
    >
      <div className="relative isolate aspect-[2/1] overflow-hidden sm:aspect-[2.2/1]">
        <img
          src={p.image}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 transition-opacity duration-300 group-hover:opacity-90"
          style={{
            backgroundImage: `linear-gradient(180deg, ${p.accent}55 0%, transparent 52%), linear-gradient(0deg, rgba(7, 12, 23, 0.66), transparent 68%)`,
          }}
        />
        <span className="absolute left-4 top-4 rounded-full border border-white/25 bg-slate-950/35 px-3 py-1.5 font-mono text-[9px] tracking-[0.16em] text-white/90 backdrop-blur-md">
          {language === "zh" ? "项目预览" : "PROJECT PREVIEW"}
        </span>
        <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-slate-950/35 text-white backdrop-blur-md transition group-hover:bg-white/20">
          <Github size={16} />
        </span>
        <span className="absolute bottom-4 left-4 flex items-center gap-2 text-xs text-white/85">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-lg backdrop-blur-md">
            {p.icon}
          </span>
          <span className="font-mono text-[10px] tracking-wide">github.com / {p.repo}</span>
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="mb-2 flex items-start justify-between gap-3">
          <h3 className={`font-bold text-foreground transition group-hover:text-accent ${large ? "text-lg" : "text-base"}`}>
            {titleOf(p)}
          </h3>
          <ArrowUpRight
            size={17}
            className="mt-0.5 shrink-0 text-muted-foreground transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
          />
        </div>
        <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
          {descOf(p)}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {p.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-border bg-muted/60 px-2.5 py-1 font-mono text-[11px] text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border pt-4">
          <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ background: p.langColor }}
            />
            {p.lang}
          </span>
          <StarBadge repo={p.repo} />
          <ForkBadge repo={p.repo} />
          <span className="ml-auto text-xs font-medium text-accent opacity-70 transition group-hover:opacity-100">
            GitHub
          </span>
        </div>
      </div>
    </a>
  );

  return (
    <section id="projects" className="editorial-section relative py-24 sm:py-32">
      <div className="container">
        <SectionHeading title={t.projects.title} subtitle={t.projects.subtitle} />

        <div className="grid gap-6 md:grid-cols-2">
          {FEATURED.map((p, i) => (
            <motion.div
              key={p.repo}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: (i % 2) * 0.1 }}
            >
              {renderCard(p, true)}
            </motion.div>
          ))}
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {OTHERS.map((p, i) => (
            <motion.div
              key={p.repo}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              {renderCard(p, false)}
            </motion.div>
          ))}
        </div>

        <p className="mt-12 text-center">
          <a
            href="https://github.com/williamjxj?tab=repositories"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-accent transition hover:text-accent/80"
          >
            {t.projects.viewAll}
          </a>
        </p>
      </div>
    </section>
  );
}
