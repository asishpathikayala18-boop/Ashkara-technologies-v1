import { Code2, Cpu, Database, Globe, Layers, Shield, Smartphone, Sparkles } from "lucide-react";
import type { FilterCategory } from "../../data/categories";
import type { TechnologyType } from "../../data/technologies";

interface ProjectBannerProps {
  title: string;
  category: FilterCategory;
  technologyLogos: TechnologyType[];
  variant?: "card" | "modal";
  className?: string;
}

const categoryConfig: Record<
  string,
  {
    icon: typeof Code2;
    accent: string;
    tag: string;
  }
> = {
  "Artificial Intelligence": {
    icon: Sparkles,
    accent: "from-[#E52421]/10 via-[#F5F5F5] to-[#FFFFFF]",
    tag: "AI & GEN-AI",
  },
  "Machine Learning": {
    icon: Cpu,
    accent: "from-[#F25C54]/10 via-[#F5F5F5] to-[#FFFFFF]",
    tag: "ML & MODELS",
  },
  "Data Science": {
    icon: Database,
    accent: "from-[#E52421]/10 via-[#F5F5F5] to-[#FFFFFF]",
    tag: "ANALYTICS",
  },
  "MERN Stack": {
    icon: Globe,
    accent: "from-[#E52421]/10 via-[#F5F5F5] to-[#FFFFFF]",
    tag: "FULL STACK",
  },
  "Android Development": {
    icon: Smartphone,
    accent: "from-[#F25C54]/10 via-[#F5F5F5] to-[#FFFFFF]",
    tag: "MOBILE APP",
  },
  "Cloud Computing": {
    icon: Layers,
    accent: "from-[#E52421]/10 via-[#F5F5F5] to-[#FFFFFF]",
    tag: "CLOUD & DEVOPS",
  },
  "Cyber Security": {
    icon: Shield,
    accent: "from-[#E52421]/12 via-[#F5F5F5] to-[#FFFFFF]",
    tag: "SECURITY",
  },
  "Internet of Things": {
    icon: Cpu,
    accent: "from-[#F25C54]/10 via-[#F5F5F5] to-[#FFFFFF]",
    tag: "IOT & EDGE",
  },
};

export function ProjectBanner({
  title,
  category,
  technologyLogos,
  variant = "card",
  className = "",
}: ProjectBannerProps) {
  const cfg = categoryConfig[category] ?? {
    icon: Code2,
    accent: "from-[#E52421]/10 via-[#F5F5F5] to-[#FFFFFF]",
    tag: "IT PROJECT",
  };
  const Icon = cfg.icon;
  const isModal = variant === "modal";

  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-[#F7F7F7] border-b border-black/10 select-none ${className}`}
    >
      {/* Subtle architectural gradient */}
      <div className={`absolute inset-0 bg-gradient-to-br ${cfg.accent}`} />

      {/* Crisp dot-matrix grid */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(0,0,0,0.12) 1px, transparent 0)",
          backgroundSize: "18px 18px",
        }}
      />

      {/* Red accent glow orb */}
      <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[#E52421]/15 blur-3xl" />

      {/* Top bar */}
      <div className="relative z-10 flex items-center justify-between px-5 pt-4">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E52421]/30 bg-[#E52421]/10 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-[#E52421] uppercase">
          <Icon className="size-3" aria-hidden="true" />
          {cfg.tag}
        </span>

        {/* Window dots */}
        <div className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-[#E52421]" />
          <span className="size-2 rounded-full bg-black/20" />
          <span className="size-2 rounded-full bg-black/20" />
        </div>
      </div>

      {/* Center bespoke typography / stack motif */}
      {!isModal && (
        <div className="relative z-10 flex h-[calc(100%-3rem)] flex-col justify-end px-5 pb-4">
          <div className="mb-2 flex flex-wrap gap-1.5">
            {technologyLogos.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="rounded bg-white px-2 py-0.5 text-[10px] font-semibold text-[#262626] border border-black/10 shadow-xs"
              >
                {tech}
              </span>
            ))}
          </div>
          <p className="line-clamp-2 text-base font-bold tracking-tight text-[#111111] leading-snug">
            {title}
          </p>
        </div>
      )}
    </div>
  );
}
