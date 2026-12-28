import { useState } from "react";
import { cn } from "../../utils/cn";
import { Code2, Cpu, Database, FileText, GitBranch, Globe, Layers, Server, Terminal } from "lucide-react";

const logoAliases: Record<string, string> = {
  android: "android",
  arduino: "arduino",
  aws: "aws",
  cpp: "cpp-svgrepo-com",
  "c++": "cpp-svgrepo-com",
  firebase: "firebase",
  flutter: "flutter",
  github: "github",
  html: "html5",
  html5: "html5",
  java: "java",
  javascript: "java-script",
  js: "java-script",
  mongodb: "mongodb",
  mongo: "mongodb",
  node: "nodejs",
  "node.js": "nodejs",
  nodejs: "nodejs",
  numpy: "numpy",
  pandas: "pandas",
  react: "react",
  tailwind: "tailwindcss",
  "tailwind css": "tailwindcss",
  tailwindcss: "tailwindcss",
  typescript: "typescript",
  ts: "typescript",
  python: "python",
  "react native": "react",
  mysql: "mysql",
  sql: "mysql",
};

function normalizeTechnologyName(technology: string) {
  return technology.trim().toLowerCase().replace(/\s+/g, " ");
}

function getFallbackIcon(technology: string) {
  const t = normalizeTechnologyName(technology);
  if (t.includes("sql") || t.includes("db") || t.includes("mongo") || t.includes("data")) return Database;
  if (t.includes("esp") || t.includes("iot") || t.includes("mqtt") || t.includes("sensor") || t.includes("hardware")) return Cpu;
  if (t.includes("report") || t.includes("doc") || t.includes("slide") || t.includes("readme") || t.includes("research")) return FileText;
  if (t.includes("git") || t.includes("ci/cd") || t.includes("vercel")) return GitBranch;
  if (t.includes("node") || t.includes("express") || t.includes("spring") || t.includes("django") || t.includes("flask") || t.includes("fastapi") || t.includes("api")) return Server;
  if (t.includes("python") || t.includes("c++") || t.includes("cpp")) return Terminal;
  if (t.includes("diagram") || t.includes("ui") || t.includes("css")) return Layers;
  if (t.includes("web") || t.includes("cloud")) return Globe;
  return Code2;
}

type TechLogoProps = {
  technology: string;
  className?: string;
  iconClassName?: string;
  labelClassName?: string;
  showLabel?: boolean;
};

export function TechLogo({
  technology,
  className,
  iconClassName,
  labelClassName,
  showLabel = true,
}: TechLogoProps) {
  const [hasError, setHasError] = useState(false);

  const normalized = normalizeTechnologyName(technology);
  const logoName = logoAliases[normalized];
  const logoSrc = logoName ? `/logos/${logoName}.svg` : undefined;
  const FallbackIcon = getFallbackIcon(technology);

  return (
    <div
      className={cn(
        "group relative inline-flex items-center justify-center gap-2 rounded-lg border border-white/10 bg-[#0B1120] px-3 py-2 transition-all duration-300 hover:border-white/20 hover:bg-white/5 hover:shadow-glass",
        className
      )}
      title={technology}
      aria-label={`${technology} technology`}
      role="img"
    >
      {logoSrc && !hasError ? (
        <img
          src={logoSrc}
          alt={technology}
          loading="lazy"
          onError={() => setHasError(true)}
          className={cn(
            "size-5 object-contain transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-glass",
            iconClassName
          )}
        />
      ) : (
        <FallbackIcon className={cn("size-5 text-neon-cyan transition-transform duration-300 group-hover:scale-110", iconClassName)} aria-hidden="true" />
      )}
      
      {showLabel && (
        <span className={cn("text-sm font-medium text-white/80 group-hover:text-white transition-colors truncate", labelClassName)}>
          {technology}
        </span>
      )}
    </div>
  );
}
