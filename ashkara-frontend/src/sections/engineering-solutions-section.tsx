import {
  ArrowRight,
  BrainCircuit,
  CircuitBoard,
  FileText,
  Github,
  Globe2,
  GraduationCap,
  Layers3,
  Presentation,
  RadioTower,
  Rocket,
  type LucideIcon,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Container } from "../components/container";
import { Section } from "../components/section";
import { TechLogo } from "../components/ui/tech-logo";
import { GlowButton } from "../components/ui/glow-button";
import { SectionHeading } from "../components/ui/section-heading";
import { cn } from "../utils/cn";

type SolutionTone = "cyan" | "violet" | "blue" | "emerald" | "amber" | "rose";

type Solution = {
  title: string;
  description: string;
  technologies: string[];
  icon: LucideIcon;
  supportIcon: LucideIcon;
  tone: SolutionTone;
  image: string;
  href: string;
};

const solutions: Solution[] = [
  {
    title: "Final Year Project Development",
    description: "End-to-end BTech and MTech project builds with working source code, clean UI, and viva-ready architecture.",
    technologies: ["React", "Python", "IoT", "Cloud"],
    icon: GraduationCap,
    supportIcon: Layers3,
    tone: "cyan",
    image: "/images/solutions/final-year-project.webp",
    href: "/?category=All#project-vault",
  },
  {
    title: "AI & Machine Learning Solutions",
    description: "Intelligent systems for prediction, automation, computer vision, data analysis, and practical model workflows.",
    technologies: ["Python", "TensorFlow", "OpenCV", "NLP"],
    icon: BrainCircuit,
    supportIcon: CircuitBoard,
    tone: "violet",
    image: "/images/solutions/ai-machine-learning.webp",
    href: "/?category=Artificial+Intelligence#project-vault",
  },
  {
    title: "Full Stack Web Applications",
    description: "Production-ready web apps built with React, Node.js, and MongoDB—complete with authentication, APIs, and hosting.",
    technologies: ["React", "Node", "MongoDB", "Tailwind"],
    icon: Globe2,
    supportIcon: Rocket,
    tone: "blue",
    image: "/images/solutions/full-stack.webp",
    href: "/?category=MERN+Stack#project-vault",
  },
  {
    title: "IoT & Embedded Systems",
    description: "Sensor-driven hardware concepts with dashboards, automation logic, embedded controllers, and connected workflows.",
    technologies: ["ESP32", "Arduino", "MQTT", "Sensors"],
    icon: RadioTower,
    supportIcon: CircuitBoard,
    tone: "emerald",
    image: "/images/solutions/iot-embedded.webp",
    href: "/?category=Internet+of+Things#project-vault",
  },
  {
    title: "Documentation & Presentation Support",
    description: "IEEE-format project reports, system architecture diagrams, and slide decks tailored for your final review.",
    technologies: ["Reports", "Diagrams", "Slides", "Research"],
    icon: FileText,
    supportIcon: Presentation,
    tone: "amber",
    image: "/images/solutions/documentation.webp",
    href: "/contact",
  },
  {
    title: "GitHub & Deployment Guidance",
    description: "Clean GitHub repository setup, environment configuration, and live deployment on Vercel or Render.",
    technologies: ["GitHub", "Vercel", "CI/CD", "Readme"],
    icon: Github,
    supportIcon: Rocket,
    tone: "rose",
    image: "/images/solutions/github-deployment.webp",
    href: "/contact",
  },
];

const toneStyles: Record<
  SolutionTone,
  {
    glow: string;
    icon: string;
    surface: string;
    line: string;
    gradient: string;
  }
> = {
  cyan: {
    glow: "group-hover:shadow-[0_0_48px_rgb(55_230_255_/_0.22)]",
    icon: "border-neon-cyan/30 bg-neon-cyan/10 text-neon-cyan",
    surface: "from-neon-cyan/22 via-neon-blue/10 to-transparent",
    line: "from-transparent via-neon-cyan to-transparent",
    gradient: "from-neon-cyan via-neon-blue to-neon-violet",
  },
  violet: {
    glow: "group-hover:shadow-[0_0_48px_rgb(139_92_246_/_0.24)]",
    icon: "border-neon-violet/30 bg-neon-violet/10 text-neon-violet",
    surface: "from-neon-violet/24 via-neon-blue/10 to-transparent",
    line: "from-transparent via-neon-violet to-transparent",
    gradient: "from-neon-violet via-neon-blue to-neon-cyan",
  },
  blue: {
    glow: "group-hover:shadow-[0_0_48px_rgb(0_163_255_/_0.24)]",
    icon: "border-neon-blue/30 bg-neon-blue/10 text-neon-blue",
    surface: "from-neon-blue/24 via-neon-cyan/10 to-transparent",
    line: "from-transparent via-neon-blue to-transparent",
    gradient: "from-neon-blue via-neon-cyan to-neon-violet",
  },
  emerald: {
    glow: "group-hover:shadow-[0_0_48px_rgb(16_185_129_/_0.2)]",
    icon: "border-emerald-300/30 bg-emerald-300/10 text-emerald-200",
    surface: "from-emerald-300/20 via-neon-cyan/10 to-transparent",
    line: "from-transparent via-emerald-300 to-transparent",
    gradient: "from-emerald-200 via-neon-cyan to-neon-blue",
  },
  amber: {
    glow: "group-hover:shadow-[0_0_48px_rgb(251_191_36_/_0.18)]",
    icon: "border-amber-200/30 bg-amber-200/10 text-amber-100",
    surface: "from-amber-200/18 via-neon-blue/8 to-transparent",
    line: "from-transparent via-amber-200 to-transparent",
    gradient: "from-amber-100 via-neon-cyan to-neon-blue",
  },
  rose: {
    glow: "group-hover:shadow-[0_0_48px_rgb(244_114_182_/_0.18)]",
    icon: "border-rose-200/30 bg-rose-200/10 text-rose-100",
    surface: "from-rose-200/18 via-neon-violet/12 to-transparent",
    line: "from-transparent via-rose-200 to-transparent",
    gradient: "from-rose-100 via-neon-violet to-neon-cyan",
  },
};

const sectionVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.12,
    },
  },
};

const panelVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

function SolutionsBackground() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[#FFFFFF]" />
      <motion.div
        animate={shouldReduceMotion ? undefined : { backgroundPosition: ["0px 0px", "48px 48px"] }}
        className="absolute inset-0 opacity-[0.35] [background-image:linear-gradient(rgb(0_0_0_/_0.04)_1px,transparent_1px),linear-gradient(90deg,rgb(0_0_0_/_0.04)_1px,transparent_1px)] [background-size:48px_48px]"
        transition={{ duration: 28, ease: "linear", repeat: Infinity }}
      />
      <div className="absolute left-[-16rem] top-24 h-[36rem] w-[36rem] rounded-full bg-[#E52421]/5 blur-3xl" />
      <div className="absolute bottom-[-18rem] right-[-10rem] h-[42rem] w-[42rem] rounded-full bg-[#F25C54]/5 blur-3xl" />
    </div>
  );
}

function SolutionBanner({ solution }: { solution: Solution }) {
  const tone = toneStyles[solution.tone];

  return (
    <div className="relative h-48 overflow-hidden rounded-md border border-white/10 bg-ink-950/58 shadow-inner">
      <div className={cn("absolute inset-0 bg-gradient-to-br opacity-40 z-10", tone.surface)} />
      <img
        alt={`${solution.title} banner`}
        className="absolute inset-0 h-full w-full object-cover transition duration-slow ease-premium group-hover:scale-105 transition duration-base ease-premium"
        loading="lazy"
        src={solution.image}
      />
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-ink-950 via-transparent to-transparent opacity-60" />
    </div>
  );
}

function SolutionPanel({ solution, index }: { solution: Solution; index: number }) {
  const shouldReduceMotion = useReducedMotion();
  const tone = toneStyles[solution.tone];

  return (
    <motion.article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-lg border border-black/10 bg-white p-3 shadow-sm outline-none transition duration-base ease-premium hover:-translate-y-2 hover:border-[#E52421]/35 hover:shadow-md focus-within:border-[#E52421]/45",
      )}
      initial="hidden"
      transition={{ duration: shouldReduceMotion ? 0 : 0.55, delay: shouldReduceMotion ? 0 : index * 0.04, ease: [0.22, 1, 0.36, 1] }}
      variants={panelVariants}
      viewport={{ amount: 0.22, once: true }}
      whileInView="visible"
    >
      <span className="pointer-events-none absolute inset-0 rounded-lg opacity-0 transition duration-slow ease-premium group-hover:opacity-100 transition duration-base ease-premium">
        <span className={cn("absolute inset-x-6 top-0 h-px bg-gradient-to-r", tone.line)} />
        <span className={cn("absolute inset-x-6 bottom-0 h-px bg-gradient-to-r", tone.line)} />
      </span>
      <SolutionBanner solution={solution} />
      <div className="flex flex-1 flex-col p-3 pt-5">
        <h3 className="text-xl font-bold leading-tight text-[#111111]">{solution.title}</h3>
        <p className="mt-2.5 text-sm leading-6 text-[#525252]">{solution.description}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {solution.technologies.map((technology) => (
            <div key={technology} className="inline-flex items-center gap-1.5 rounded-md bg-[#F5F5F5] px-2.5 py-1 border border-black/10">
              <TechLogo technology={technology} showLabel={true} iconClassName="size-3.5 shrink-0" className="text-[11px] font-medium text-[#262626]" />
            </div>
          ))}
        </div>
        <GlowButton
          href={solution.href}
          variant="outline"
          className="mt-6 h-10 w-fit !border-[#E52421]/30 !bg-[#E52421]/5 !text-[#E52421] hover:!bg-[#E52421] hover:!text-white"
          icon={ArrowRight}
          iconPosition="right"
        >
          Learn More
        </GlowButton>
      </div>
    </motion.article>
  );
}

export function EngineeringSolutionsSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <Section
      aria-labelledby="engineering-solutions-title"
      className="scroll-mt-20 overflow-hidden py-24 sm:py-30"
      id="engineering-solutions"
    >
      <SolutionsBackground />
      <Container>
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto max-w-3xl text-center"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <SectionHeading
            title="Engineering Solutions"
            subtitle="Premium Build Support"
            gradient="violet"
            align="center"
          >
            Modern engineering solutions designed to help students build professional academic and portfolio projects using current technologies.
          </SectionHeading>
        </motion.div>

        <motion.div
          className="mt-14 grid items-stretch gap-5 md:grid-cols-2 xl:grid-cols-3"
          initial="hidden"
          variants={sectionVariants}
          viewport={{ amount: 0.12, once: true }}
          whileInView="visible"
        >
          {solutions.map((solution, index) => (
            <SolutionPanel index={index} key={solution.title} solution={solution} />
          ))}
        </motion.div>
      </Container>
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-[linear-gradient(90deg,transparent,#37e6ff,#8b5cf6,transparent)] shadow-glow" />
    </Section>
  );
}
