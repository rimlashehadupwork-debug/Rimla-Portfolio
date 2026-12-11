"use client";

import {
  Activity,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Check,
  CheckCircle2,
  Code2,
  Coffee,
  Command,
  CornerDownLeft,
  Download,
  ExternalLink,
  Lightbulb,
  Layers3,
  Mail,
  MapPin,
  MousePointer2,
  Phone,
  QrCode,
  Search,
  ShoppingCart,
  Send,
  Smartphone,
  Sparkles,
  Terminal,
  X,
  Volume2,
  VolumeX,
} from "lucide-react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import {
  projectFeatureOptions,
  projectTimelineOptions,
  projectTypeOptions,
  type ProjectBlueprint,
  type ProjectFeature,
  type ProjectTimeline,
  type ProjectType,
} from "@/lib/project-scope";

type ProjectCategory = "AI & ML" | "Web" | "Mobile";

type Project = {
  id: string;
  name: string;
  title: string;
  category: ProjectCategory[];
  description: string;
  caseStudy: string;
  technologies: string[];
  visual: "neuro" | "bizflow" | "educhain" | "cafe" | "closet";
  accent: "primary" | "secondary" | "tertiary";
};

const projects: Project[] = [
  {
    id: "neuronexus",
    name: "NeuroNexus",
    title: "Multimodal Neuro-Screening & Primary Care Triage",
    category: ["AI & ML"],
    description:
      "A multimodal screening engine that fuses 16 kHz voice biomarkers and cognitive triage models, validated at 0.921 ROC-AUC.",
    caseStudy:
      "NeuroNexus combines voice analysis with cognitive screening to support an explainable, low-latency primary-care triage workflow. Its model pipeline extracts acoustic biomarkers and surfaces a clear triage signal for clinical review.",
    technologies: ["Python", "Streamlit", "Scikit-learn", "Audio ML"],
    visual: "neuro",
    accent: "primary",
  },
  {
    id: "bizflow",
    name: "BizFlow AI",
    title: "Automated E-Commerce & Business Generator",
    category: ["AI & ML", "Web"],
    description:
      "A multi-tenant e-commerce builder for generating storefronts, product copy, and automated customer support with OpenAI.",
    caseStudy:
      "BizFlow AI brings storefront creation and day-to-day business automation together. Store owners can shape a storefront, generate product content, and provide faster customer support through an AI assistant.",
    technologies: ["PHP", "Laravel", "MySQL", "OpenAI API"],
    visual: "bizflow",
    accent: "secondary",
  },
  {
    id: "educhain",
    name: "EduChain",
    title: "Blockchain Academic Credential Verification",
    category: ["Web"],
    description:
      "Tamper-evident academic verification for 266+ HEC institutions using SHA-256 credential records and QR badges.",
    caseStudy:
      "EduChain makes academic credentials easier to verify while keeping the record tamper-evident. SHA-256 hashes, QR-based verification, and a REST API support institutions and graduates through the verification flow.",
    technologies: ["Laravel 12", "SHA-256", "REST API", "PHPUnit"],
    visual: "educhain",
    accent: "tertiary",
  },
  {
    id: "cafe-finder",
    name: "Cafe Finder",
    title: "Cross-Platform Mobile Discovery App",
    category: ["Mobile"],
    description:
      "A mobile discovery experience for finding nearby cafes with live GPS maps and Firebase cloud sync.",
    caseStudy:
      "Cafe Finder helps people discover a nearby place to work or meet. The mobile concept combines location-aware discovery with a responsive map experience and cloud-synced cafe details.",
    technologies: ["React Native", "Expo", "TypeScript", "Firebase"],
    visual: "cafe",
    accent: "primary",
  },
  {
    id: "mycloset-salon",
    name: "MyCloset & Elegant Salon",
    title: "Fashion Discovery & Salon Experience",
    category: ["Web", "Mobile"],
    description:
      "A pair of customer-facing experiences for browsing personal style inspiration and discovering salon services.",
    caseStudy:
      "MyCloset and Elegant Salon bring two style-focused concepts together: a curated fashion discovery experience and a polished salon services journey. Both prioritize clear browsing, friendly interfaces, and a smooth mobile experience.",
    technologies: ["React", "TypeScript", "Responsive UI", "UX"],
    visual: "closet",
    accent: "secondary",
  },
];

const categories = ["All", "AI & ML", "Web", "Mobile"] as const;
type ProjectFilter = (typeof categories)[number];

const metricCards = [
  { value: "0.921 ROC-AUC", label: "ML validation score", color: "text-primary" },
  { value: "266 Institutions", label: "HEC network supported", color: "text-on-surface" },
  { value: "96 Tests", label: "Automated tests", color: "text-tertiary" },
  { value: "5+", label: "Full-stack & AI apps", color: "text-on-surface" },
];

const skills = [
  { title: "Languages", values: ["Python", "PHP", "TypeScript", "SQL"] },
  {
    title: "Frameworks",
    values: ["Laravel 12", "React", "React Native", "Expo"],
  },
  {
    title: "AI / ML",
    values: ["OpenAI API", "Streamlit", "Scikit-learn"],
  },
  { title: "Databases", values: ["MySQL", "Firebase", "SHA-256"] },
];

const stableNumber = (value: number) => Number(value.toFixed(3));

const neuralNodes = Array.from({ length: 42 }, (_, index) => {
  const phi = Math.acos(1 - (2 * (index + 0.5)) / 42);
  const theta = Math.PI * (1 + Math.sqrt(5)) * index;
  return {
    x: stableNumber(180 + 96 * Math.sin(phi) * Math.cos(theta)),
    y: stableNumber(138 + 78 * Math.sin(phi) * Math.sin(theta)),
    z: stableNumber(Math.cos(phi)),
    color: index % 3 === 0 ? "#8B5CF6" : index % 5 === 0 ? "#10B981" : "#06B6D4",
  };
});

const neuralEdges = neuralNodes.flatMap((node, index) =>
  neuralNodes.slice(index + 1).flatMap((nextNode, offset) => {
    const distance = Math.hypot(node.x - nextNode.x, node.y - nextNode.y);
    return distance < 39
      ? [
          {
            from: index,
            to: index + offset + 1,
            opacity: stableNumber(0.34 * (1 - distance / 48)),
          },
        ]
      : [];
  }),
);

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
      <div className="flex flex-col gap-2">
        <span className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-primary">
          {eyebrow}
        </span>
        <h2 className="font-display text-3xl font-semibold tracking-tight text-on-surface md:text-4xl">
          {title}
        </h2>
      </div>
      {description ? (
        <p className="max-w-md text-[15px] leading-6 text-on-surface-variant">
          {description}
        </p>
      ) : null}
    </div>
  );
}

function ResumeButton({ className = "" }: { className?: string }) {
  const [downloading, setDownloading] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    },
    [],
  );

  function showDownloadState() {
    setDownloading(true);
    if (timer.current !== null) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setDownloading(false), 1100);
  }

  return (
    <motion.a
      href="/Rimla_Shehad_Resume.pdf"
      download="Rimla_Shehad_Resume.pdf"
      onClick={showDownloadState}
      whileTap={{ scale: 0.97 }}
      className={`inline-flex items-center justify-center gap-2 rounded-md border border-outline-variant bg-surface-container/75 px-4 py-3 text-sm font-semibold text-on-surface transition-colors hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${className}`}
      aria-label="Download Resume (PDF)"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={downloading ? "downloaded" : "download"}
          initial={{ opacity: 0, y: 4, rotate: -10 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          exit={{ opacity: 0, y: -4, rotate: 10 }}
          transition={{ duration: 0.16 }}
          className="inline-flex"
          aria-hidden="true"
        >
          {downloading ? <Check size={17} /> : <Download size={17} />}
        </motion.span>
      </AnimatePresence>
      <span>{downloading ? "Resume downloading" : "Download Resume (PDF)"}</span>
    </motion.a>
  );
}

function NeuralCore() {
  const reducedMotion = useReducedMotion();
  return (
    <div className="glass-card overflow-hidden rounded-xl border border-outline-variant bg-surface-container/75 p-5 backdrop-blur-md sm:p-6">
      <div className="flex items-center justify-between gap-3 border-b border-outline-variant pb-3">
        <div className="flex items-center gap-2 text-sm font-medium text-on-surface">
          <Layers3 size={17} className="text-primary" aria-hidden="true" />
          <span className="font-mono text-xs">3D Neural Core · Interactive</span>
        </div>
        <span className="font-mono text-[10px] text-on-secondary-container sm:text-xs">
          Drag or move cursor
        </span>
      </div>
      <motion.div
        className="relative flex h-72 items-center justify-center sm:h-80"
        whileHover={reducedMotion ? undefined : { scale: 1.015 }}
        transition={{ duration: 0.3 }}
      >
        <div className="pointer-events-none absolute h-44 w-44 rounded-full border border-primary/15 sm:h-52 sm:w-52" />
        <div className="pointer-events-none absolute h-56 w-56 rounded-full border border-secondary/15 sm:h-64 sm:w-64" />
        <motion.svg
          viewBox="0 0 360 276"
          role="img"
          aria-label="Animated network of AI neural nodes"
          className="h-full w-full max-w-[460px] cursor-grab active:cursor-grabbing"
          drag={!reducedMotion}
          dragConstraints={{ left: -12, right: 12, top: -12, bottom: 12 }}
          dragElastic={0.35}
        >
          <defs>
            <radialGradient id="neural-glow">
              <stop offset="0%" stopColor="#06B6D4" stopOpacity=".17" />
              <stop offset="100%" stopColor="#06B6D4" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="180" cy="138" r="118" fill="url(#neural-glow)" />
          <motion.g
            style={{ transformOrigin: "180px 138px" }}
            animate={reducedMotion ? undefined : { rotate: [0, 3, 0, -3, 0] }}
            transition={{
              duration: 18,
              ease: "easeInOut",
              repeat: Infinity,
            }}
          >
            {neuralEdges.map((edge) => (
              <line
                key={`${edge.from}-${edge.to}`}
                x1={neuralNodes[edge.from].x}
                y1={neuralNodes[edge.from].y}
                x2={neuralNodes[edge.to].x}
                y2={neuralNodes[edge.to].y}
                stroke="#06B6D4"
                strokeOpacity={edge.opacity}
                strokeWidth="1"
              />
            ))}
            {neuralNodes.map((node, index) => (
              <circle
                key={index}
                cx={node.x}
                cy={node.y}
                r={2.2 + (node.z + 1) * 0.6}
                fill={node.color}
                opacity={0.48 + (node.z + 1) * 0.25}
              />
            ))}
          </motion.g>
        </motion.svg>
        <span className="pointer-events-none absolute left-1 top-5 rounded-full border border-primary/50 bg-primary-container px-3 py-1.5 font-mono text-xs text-on-primary-container sm:left-3">
          Python
        </span>
        <span className="pointer-events-none absolute right-1 top-5 rounded-full border border-secondary/50 bg-secondary-container px-3 py-1.5 font-mono text-xs text-on-secondary-container sm:right-3">
          AI
        </span>
        <span className="pointer-events-none absolute bottom-5 left-1 rounded-full border border-primary/40 bg-surface-container-high px-3 py-1.5 font-mono text-xs text-on-surface sm:left-3">
          React
        </span>
        <span className="pointer-events-none absolute bottom-5 right-1 rounded-full border border-tertiary/50 bg-tertiary-container px-3 py-1.5 font-mono text-xs text-on-tertiary-container sm:right-3">
          Blockchain
        </span>
      </motion.div>
    </div>
  );
}

function ProjectVisual({ project }: { project: Project }) {
  if (project.visual === "neuro") {
    return (
      <div className="iso-layer rounded-lg border border-outline-variant bg-surface-container-lowest p-4">
        <div className="mb-3 flex items-center justify-between font-mono text-[11px]">
          <span className="text-primary">3D Audio & Neuro-Scan</span>
          <span className="text-tertiary">0.921 ROC-AUC</span>
        </div>
        <div className="grid grid-cols-12 items-center gap-3">
          <div className="col-span-8 flex h-16 items-end gap-1 rounded border border-outline-variant bg-surface-container-low p-2">
            {[25, 60, 82, 45, 70, 32, 63, 40].map((height, index) => (
              <span
                key={index}
                className={`min-h-3 flex-1 rounded-sm ${
                  index % 3 === 1
                    ? "bg-secondary"
                    : index % 3 === 2
                      ? "bg-tertiary"
                      : "bg-primary"
                }`}
                style={{ height: `${height}%` }}
              />
            ))}
          </div>
          <div className="col-span-4 flex h-16 flex-col items-center justify-center rounded border border-outline-variant bg-secondary-container/60 text-on-secondary-container">
            <BrainCircuit size={25} aria-hidden="true" />
            <span className="font-mono text-[10px]">16 kHz</span>
          </div>
        </div>
      </div>
    );
  }

  if (project.visual === "bizflow") {
    return (
      <div className="iso-layer grid grid-cols-12 gap-3 rounded-lg border border-outline-variant bg-surface-container-lowest p-4">
        <div className="col-span-7 rounded border border-outline-variant bg-surface-container-low p-3">
          <span className="font-mono text-[11px] text-primary">Storefront Layer</span>
          <div className="mt-2 h-2 w-4/5 rounded bg-surface-container-highest" />
          <div className="mt-3 grid grid-cols-2 gap-2">
            <div className="h-9 rounded border border-outline-variant bg-surface-container" />
            <div className="h-9 rounded border border-outline-variant bg-surface-container" />
          </div>
        </div>
        <div className="col-span-5 flex flex-col justify-between rounded border border-secondary/60 bg-secondary-container/50 p-3">
          <span className="font-mono text-[11px] text-on-secondary-container">OpenAI Bot</span>
          <span className="font-mono text-[11px] text-tertiary">● Active</span>
        </div>
      </div>
    );
  }

  if (project.visual === "educhain") {
    return (
      <div className="iso-layer flex items-center justify-between gap-4 rounded-lg border border-outline-variant bg-surface-container-lowest p-4">
        <div className="min-w-0 space-y-1">
          <span className="block font-mono text-[11px] text-tertiary">
            Cryptographic Block #266
          </span>
          <span className="block truncate font-mono text-xs text-on-surface">
            SHA256: 8f4e9b21c74a19d0
          </span>
          <span className="block font-mono text-[11px] text-on-surface-variant">
            96 Automated Tests Passing
          </span>
        </div>
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded border border-primary bg-primary-container text-primary">
          <QrCode size={30} aria-hidden="true" />
        </div>
      </div>
    );
  }

  if (project.visual === "cafe") {
    return (
      <div className="flex items-center justify-center gap-6 rounded-lg border border-outline-variant bg-surface-container-lowest p-4">
        <div className="iso-phone flex w-28 flex-col gap-2 rounded-xl border border-primary/70 bg-surface-container-low p-3">
          <div className="flex items-center justify-between font-mono text-[10px] text-primary">
            <span>GPS</span>
            <MapPin size={14} />
          </div>
          <div className="flex h-12 items-center justify-center gap-2 rounded border border-outline-variant bg-surface-container">
            <MapPin size={18} className="text-primary" />
            <Coffee size={18} className="text-tertiary" />
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <span className="font-mono text-[10px] text-tertiary">3D MOBILE MOCKUP</span>
          <span className="font-display text-base font-semibold">Roast & Co.</span>
          <span className="font-mono text-[10px] text-on-surface-variant">0.4 km · Live Maps</span>
        </div>
      </div>
    );
  }

  return (
    <div className="iso-layer rounded-lg border border-outline-variant bg-surface-container-lowest p-4">
      <div className="mb-3 flex items-center justify-between font-mono text-[11px]">
        <span className="text-secondary">STYLE / DISCOVER</span>
        <span className="text-on-surface-variant">MY CLOSET</span>
      </div>
      <div className="grid grid-cols-4 gap-2">
        {["bg-primary/25", "bg-secondary/30", "bg-tertiary/25", "bg-primary/15"].map(
          (color, index) => (
            <div
              key={index}
              className={`flex h-12 items-center justify-center rounded border border-outline-variant ${color}`}
            >
              <Sparkles size={14} className="text-on-surface/75" />
            </div>
          ),
        )}
      </div>
    </div>
  );
}

function ProjectDrawer({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          key="case-study-backdrop"
          className="fixed inset-0 z-50 flex justify-end bg-surface-container-lowest/80 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
            className="glass-card h-full w-full max-w-xl overflow-y-auto border-l border-outline-variant bg-surface-container p-6 shadow-2xl sm:p-9"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 280 }}
          >
            <div className="flex items-start justify-between gap-6">
              <div className="space-y-3">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-primary">
                  Case study · {project.category.join(" / ")}
                </span>
                <h2
                  id="case-study-title"
                  className="font-display text-3xl font-semibold tracking-tight text-on-surface"
                >
                  {project.name}
                </h2>
                <p className="text-lg leading-7 text-on-surface-variant">
                  {project.title}
                </p>
              </div>
              <button
                ref={closeButton}
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-outline-variant bg-surface-container-low text-on-surface-variant transition-colors hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <X size={19} />
              </button>
            </div>

            <div className="my-8">
              <ProjectVisual project={project} />
            </div>

            <div className="space-y-7">
              <div>
                <h3 className="mb-2 font-display text-lg font-semibold text-on-surface">
                  Overview
                </h3>
                <p className="text-[15px] leading-7 text-on-surface-variant">
                  {project.caseStudy}
                </p>
              </div>
              <div>
                <h3 className="mb-3 font-display text-lg font-semibold text-on-surface">
                  Built with
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span key={technology} className="tech-chip">
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
              <div className="rounded-lg border border-outline-variant bg-surface-container-low p-4">
                <div className="mb-2 flex items-center gap-2 font-mono text-xs text-primary">
                  <Activity size={15} aria-hidden="true" />
                  ENGINEERING NOTE
                </div>
                <p className="text-sm leading-6 text-on-surface-variant">
                  {project.id === "neuronexus"
                    ? "Validated at 0.921 ROC-AUC with voice biomarkers sampled at 16 kHz."
                    : project.id === "educhain"
                      ? "Designed to support 266+ institutions with 96 automated tests."
                      : "Built with a focus on practical workflows, maintainable components, and a responsive experience."}
                </p>
              </div>
              <div className="flex flex-col gap-3 border-t border-outline-variant pt-6 sm:flex-row">
                <a
                  href="https://neuronexus18.streamlit.app"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-primary px-4 py-3 text-sm font-semibold text-on-primary transition-colors hover:bg-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  {project.id === "neuronexus"
                    ? "Open Live Demo"
                    : "Featured Live Demo · NeuroNexus"}
                  <ExternalLink size={16} aria-hidden="true" />
                </a>
                <a
                  href="https://github.com/Rimcool/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-md border border-outline-variant bg-surface-container-high px-4 py-3 text-sm font-semibold text-on-surface transition-colors hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <Code2 size={16} aria-hidden="true" />
                  GitHub
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.aside>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function ProjectCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: (project: Project) => void;
}) {
  const reducedMotion = useReducedMotion();
  const accentBorder = {
    primary: "hover:border-primary",
    secondary: "hover:border-secondary",
    tertiary: "hover:border-tertiary",
  }[project.accent];

  return (
    <motion.button
      type="button"
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: reducedMotion ? 0 : 0.24 }}
      onClick={() => onOpen(project)}
      className={`tilt-card glass-card group flex h-full w-full flex-col justify-between gap-6 rounded-lg border border-outline-variant bg-surface-container/75 p-5 text-left backdrop-blur-md transition-colors ${accentBorder} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:p-6`}
      aria-label={`Open ${project.name} case study`}
    >
      <div className="flex flex-col gap-5">
        <ProjectVisual project={project} />
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap gap-2">
            {project.category.map((category) => (
              <span
                key={category}
                className={`rounded-full border px-2.5 py-1 font-mono text-[10px] ${
                  category === "AI & ML"
                    ? "border-secondary/50 bg-secondary-container/70 text-on-secondary-container"
                    : category === "Mobile"
                      ? "border-tertiary/50 bg-tertiary-container/70 text-on-tertiary-container"
                      : "border-primary/40 bg-primary-container/60 text-on-primary-container"
                }`}
              >
                {category}
              </span>
            ))}
          </div>
          <h3 className="font-display text-xl font-semibold leading-7 text-on-surface transition-colors group-hover:text-primary">
            {project.name}
            <span className="block text-base font-medium text-on-surface">
              {project.title}
            </span>
          </h3>
          <p className="text-sm leading-6 text-on-surface-variant">
            {project.description}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <span key={technology} className="tech-chip">
              {technology}
            </span>
          ))}
        </div>
      </div>
      <span className="flex items-center justify-between border-t border-outline-variant pt-4 font-mono text-xs text-on-surface-variant transition-colors group-hover:text-primary">
        <span>Open case study</span>
        <ArrowUpRight size={17} aria-hidden="true" />
      </span>
    </motion.button>
  );
}

const projectTypeCards: {
  type: ProjectType;
  description: string;
  icon: ReactNode;
}[] = [
  {
    type: projectTypeOptions[0],
    description: "Intelligent products, copilots, and machine learning tools.",
    icon: <BrainCircuit size={22} />,
  },
  {
    type: projectTypeOptions[1],
    description: "A polished web product, dashboard, or internal platform.",
    icon: <Layers3 size={22} />,
  },
  {
    type: projectTypeOptions[2],
    description: "One smooth mobile experience for iOS and Android.",
    icon: <Smartphone size={22} />,
  },
  {
    type: projectTypeOptions[3],
    description: "Sales flows, booking, payments, and business automation.",
    icon: <ShoppingCart size={22} />,
  },
  {
    type: projectTypeOptions[4],
    description: "Something different? Let’s shape the right solution.",
    icon: <Lightbulb size={22} />,
  },
];

type WizardStep = 1 | 2 | 3;

type BlueprintPreviewProps = Omit<
  ProjectBlueprint,
  "projectType" | "timeline"
> & {
  projectType: ProjectType | null;
  timeline: ProjectTimeline | null;
};

function BlueprintPreview({
  projectType,
  features,
  timeline,
  name,
  email,
  vision,
}: BlueprintPreviewProps) {
  return (
    <aside className="self-start xl:col-span-5 xl:sticky xl:top-28">
      <motion.div
        layout
        className="glass-card overflow-hidden rounded-xl border border-primary/40 bg-surface-container/85 shadow-[0_0_34px_-18px_rgba(6,182,212,0.65)] backdrop-blur-md"
        aria-label="Live project blueprint preview"
      >
        <div className="flex items-start justify-between gap-4 border-b border-outline-variant p-5 sm:p-6">
          <div>
            <span className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-primary">
              Live summary preview
            </span>
            <h3 className="mt-1 font-display text-xl font-semibold text-on-surface">
              Project Blueprint
            </h3>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full border border-tertiary/40 bg-tertiary-container/60 px-2.5 py-1 font-mono text-[10px] text-on-tertiary-container">
            <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-tertiary" />
            DRAFT
          </span>
        </div>

        <div className="flex flex-col gap-5 p-5 sm:p-6">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-wider text-on-surface-variant">
              We’re building
            </span>
            <motion.p
              key={projectType ?? "empty-project"}
              initial={{ opacity: 0.5, x: 5 }}
              animate={{ opacity: 1, x: 0 }}
              className="mt-1 font-display text-lg font-semibold text-on-surface"
            >
              {projectType ?? "Choose a project type"}
            </motion.p>
          </div>

          <div>
            <span className="font-mono text-[10px] uppercase tracking-wider text-on-surface-variant">
              Must-have features
            </span>
            <div className="mt-2 flex min-h-8 flex-wrap gap-2">
              {features.length > 0 ? (
                features.map((feature) => (
                  <motion.span
                    layout
                    key={feature}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="rounded-full border border-primary/50 bg-primary-container/70 px-2.5 py-1 font-mono text-[10px] text-on-primary-container"
                  >
                    {feature}
                  </motion.span>
                ))
              ) : (
                <span className="text-sm text-on-surface-variant">
                  Your feature list will show up here.
                </span>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-md border border-outline-variant bg-surface-container-low p-3">
              <span className="block font-mono text-[10px] uppercase tracking-wider text-on-surface-variant">
                Timeline
              </span>
              <span className="mt-1 block text-sm font-medium text-on-surface">
                {timeline ?? "To be decided"}
              </span>
            </div>
            <div className="rounded-md border border-outline-variant bg-surface-container-low p-3">
              <span className="block font-mono text-[10px] uppercase tracking-wider text-on-surface-variant">
                Prepared for
              </span>
              <span className="mt-1 block truncate text-sm font-medium text-on-surface">
                {name || "Your name"}
              </span>
            </div>
          </div>

          <div className="rounded-md border border-outline-variant bg-surface-container-low p-3">
            <span className="block font-mono text-[10px] uppercase tracking-wider text-on-surface-variant">
              Your vision
            </span>
            <p className="mt-1 min-h-12 whitespace-pre-wrap break-words text-sm leading-6 text-on-surface">
              {vision || "A few words about what you’d love to build…"}
            </p>
            {email ? (
              <p className="mt-2 truncate border-t border-outline-variant pt-2 font-mono text-[10px] text-on-surface-variant">
                Reply to: {email}
              </p>
            ) : null}
          </div>

          <div className="flex items-center gap-2 border-t border-outline-variant pt-4 text-xs leading-5 text-on-surface-variant">
            <Mail size={15} className="shrink-0 text-primary" aria-hidden="true" />
            Your blueprint will be sent securely to Rimla’s inbox.
          </div>
        </div>
      </motion.div>
    </aside>
  );
}

function ProjectScopeWizard() {
  const [step, setStep] = useState<WizardStep>(1);
  const [projectType, setProjectType] = useState<ProjectType | null>(null);
  const [features, setFeatures] = useState<ProjectFeature[]>([]);
  const [timeline, setTimeline] = useState<ProjectTimeline | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [vision, setVision] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [submissionError, setSubmissionError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function toggleFeature(feature: ProjectFeature) {
    setFeatures((selected) =>
      selected.includes(feature)
        ? selected.filter((item) => item !== feature)
        : [...selected, feature],
    );
    setSubmissionError("");
  }

  async function submitBlueprint(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmissionError("");
    if (!projectType || !timeline) {
      setSubmissionError("Choose a timeline before sending your blueprint.");
      return;
    }

    const blueprint: ProjectBlueprint = {
      projectType,
      features,
      timeline,
      name,
      email,
      vision,
    };

    setIsSending(true);
    try {
      const response = await fetch("/api/send-project", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(blueprint),
      });
      const result = (await response.json().catch(() => null)) as
        | { error?: unknown }
        | null;
      if (!response.ok) {
        const message =
          typeof result?.error === "string"
            ? result.error
            : "We couldn’t send your blueprint. Please try again.";
        throw new Error(message);
      }
      setSubmitted(true);
    } catch (error) {
      setSubmissionError(
        error instanceof Error
          ? error.message
          : "We couldn’t send your blueprint. Please try again or email Rimla directly.",
      );
    } finally {
      setIsSending(false);
    }
  }

  function startOver() {
    setStep(1);
    setProjectType(null);
    setFeatures([]);
    setTimeline(null);
    setName("");
    setEmail("");
    setVision("");
    setSubmissionError("");
    setSubmitted(false);
  }

  return (
    <div className="grid grid-cols-1 items-start gap-6 lg:gap-8 xl:grid-cols-12">
      <div className="glass-card rounded-xl border border-outline-variant bg-surface-container/75 p-5 backdrop-blur-md sm:p-7 xl:col-span-7">
        <AnimatePresence mode="wait" initial={false}>
          {submitted ? (
            <motion.div
              key="blueprint-success"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="relative flex min-h-[440px] flex-col items-center justify-center overflow-hidden px-3 py-10 text-center"
              role="status"
            >
              {[...Array(12)].map((_, index) => (
                <motion.span
                  key={index}
                  aria-hidden="true"
                  className={`absolute h-2 w-2 rounded-full ${
                    index % 3 === 0
                      ? "bg-primary"
                      : index % 3 === 1
                        ? "bg-secondary"
                        : "bg-tertiary"
                  }`}
                  style={{
                    left: `${8 + ((index * 37) % 84)}%`,
                    top: `${12 + ((index * 23) % 76)}%`,
                  }}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{
                    opacity: [0, 1, 0],
                    scale: [0.4, 1, 0.7],
                    y: [0, index % 2 === 0 ? -34 : 34],
                  }}
                  transition={{
                    duration: 1.4,
                    delay: index * 0.035,
                    repeat: Infinity,
                    repeatDelay: 0.5,
                  }}
                />
              ))}
              <motion.div
                initial={{ scale: 0.65, rotate: -12 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 220, damping: 12 }}
                className="cyan-glow mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-primary/60 bg-primary-container text-primary"
              >
                <CheckCircle2 size={34} aria-hidden="true" />
              </motion.div>
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-tertiary">
                Blueprint delivered
              </span>
              <h3 className="mt-3 max-w-md font-display text-3xl font-semibold text-on-surface">
                Your idea is officially in motion!
              </h3>
              <p className="mt-3 max-w-md text-sm leading-6 text-on-surface-variant">
                Thanks, {name}. Your project blueprint has been sent to Rimla.
                Expect a reply at <span className="text-on-surface">{email}</span>.
              </p>
              <button
                type="button"
                onClick={startOver}
                className="primary-button mt-7"
              >
                Build Another Blueprint
                <Sparkles size={16} aria-hidden="true" />
              </button>
            </motion.div>
          ) : (
            <motion.div
              key={`wizard-step-${step}`}
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -14 }}
              transition={{ duration: 0.2 }}
            >
              <div className="mb-7">
                <div className="mb-3 flex items-center justify-between gap-4">
                  <span className="font-mono text-xs text-on-surface-variant">
                    STEP {step} OF 3
                  </span>
                  <span className="font-mono text-xs text-primary">
                    {step === 1
                      ? "Pick a direction"
                      : step === 2
                        ? "Dream big"
                        : "Almost there"}
                  </span>
                </div>
                <div
                  className="grid grid-cols-3 gap-2"
                  aria-label={`Step ${step} of 3`}
                >
                  {[1, 2, 3].map((stepNumber) => (
                    <span
                      key={stepNumber}
                      className={`h-1 rounded-full transition-colors ${
                        stepNumber <= step
                          ? "bg-primary shadow-[0_0_10px_rgba(6,182,212,0.7)]"
                          : "bg-surface-container-highest"
                      }`}
                    />
                  ))}
                </div>
                <h3 className="mt-5 font-display text-2xl font-semibold text-on-surface">
                  {step === 1
                    ? "What are we building?"
                    : step === 2
                      ? "Pick your must-have features"
                      : "Timeline & your details"}
                </h3>
                <p className="mt-1 text-sm leading-6 text-on-surface-variant">
                  {step === 1
                    ? "Choose the closest fit. We can refine the details together."
                    : step === 2
                      ? "Select everything that would make your idea click."
                      : "Set a comfortable pace and tell me a little about your vision."}
                </p>
              </div>

              <form onSubmit={submitBlueprint} aria-busy={isSending}>
                {step === 1 ? (
                  <fieldset>
                    <legend className="sr-only">Choose a project type</legend>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {projectTypeCards.map((option, index) => {
                        const selected = projectType === option.type;
                        return (
                          <motion.button
                            key={option.type}
                            type="button"
                            onClick={() => {
                              setProjectType(option.type);
                              setSubmissionError("");
                            }}
                            whileTap={{ scale: 0.98 }}
                            aria-pressed={selected}
                            className={`group flex min-h-28 items-start gap-3 rounded-lg border p-4 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                              selected
                                ? "border-primary bg-primary-container/45 shadow-[0_0_22px_-12px_rgba(6,182,212,0.85)]"
                                : "border-outline-variant bg-surface-container-low hover:border-primary/50"
                            } ${index === 4 ? "sm:col-span-2" : ""}`}
                          >
                            <span
                              className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-md border transition-colors ${
                                selected
                                  ? "border-primary/60 bg-primary-container text-primary"
                                  : "border-outline-variant bg-surface-container-high text-on-surface-variant group-hover:text-primary"
                              }`}
                              aria-hidden="true"
                            >
                              {option.icon}
                            </span>
                            <span className="flex-1">
                              <span className="block text-sm font-semibold text-on-surface">
                                {option.type}
                              </span>
                              <span className="mt-1 block text-xs leading-5 text-on-surface-variant">
                                {option.description}
                              </span>
                            </span>
                            {selected ? (
                              <Check
                                size={16}
                                className="shrink-0 text-primary"
                                aria-hidden="true"
                              />
                            ) : null}
                          </motion.button>
                        );
                      })}
                    </div>
                  </fieldset>
                ) : null}

                {step === 2 ? (
                  <fieldset>
                    <legend className="sr-only">Select project features</legend>
                    <div className="flex flex-wrap gap-3">
                      {projectFeatureOptions.map((feature) => {
                        const selected = features.includes(feature);
                        return (
                          <motion.button
                            key={feature}
                            type="button"
                            onClick={() => toggleFeature(feature)}
                            whileTap={{ scale: 0.96 }}
                            aria-pressed={selected}
                            className={`rounded-full border px-4 py-2.5 text-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                              selected
                                ? "border-primary bg-primary-container text-on-primary-container shadow-[0_0_18px_-8px_rgba(6,182,212,0.9)]"
                                : "border-outline-variant bg-surface-container-low text-on-surface-variant hover:border-primary/55 hover:text-on-surface"
                            }`}
                          >
                            <span className="inline-flex items-center gap-2">
                              {selected ? (
                                <Check size={14} aria-hidden="true" />
                              ) : (
                                <span
                                  className="h-1.5 w-1.5 rounded-full bg-outline"
                                  aria-hidden="true"
                                />
                              )}
                              {feature}
                            </span>
                          </motion.button>
                        );
                      })}
                    </div>
                    <p className="mt-5 font-mono text-xs text-on-surface-variant">
                      {features.length} feature{features.length === 1 ? "" : "s"}{" "}
                      selected
                    </p>
                  </fieldset>
                ) : null}

                {step === 3 ? (
                  <div className="flex flex-col gap-5">
                    <fieldset>
                      <legend className="mb-2 font-mono text-xs text-on-surface-variant">
                        What’s your timeline?
                      </legend>
                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                        {projectTimelineOptions.map((option) => (
                          <button
                            key={option}
                            type="button"
                            onClick={() => {
                              setTimeline(option);
                              setSubmissionError("");
                            }}
                            aria-pressed={timeline === option}
                            className={`rounded-md border px-3 py-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                              timeline === option
                                ? "border-tertiary bg-tertiary-container text-on-tertiary-container"
                                : "border-outline-variant bg-surface-container-low text-on-surface-variant hover:border-tertiary/60"
                            }`}
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    </fieldset>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <label className="flex flex-col gap-2">
                        <span className="font-mono text-xs text-on-surface-variant">
                          Your name
                        </span>
                        <input
                          type="text"
                          name="name"
                          autoComplete="name"
                          value={name}
                          onChange={(event) => setName(event.target.value)}
                          maxLength={100}
                          required
                          placeholder="Your full name"
                          className="form-field"
                        />
                      </label>
                      <label className="flex flex-col gap-2">
                        <span className="font-mono text-xs text-on-surface-variant">
                          Email address
                        </span>
                        <input
                          type="email"
                          name="email"
                          autoComplete="email"
                          value={email}
                          onChange={(event) => setEmail(event.target.value)}
                          maxLength={254}
                          required
                          placeholder="you@company.com"
                          className="form-field"
                        />
                      </label>
                    </div>
                    <label className="flex flex-col gap-2">
                      <span className="font-mono text-xs text-on-surface-variant">
                        Tell me about your vision
                      </span>
                      <textarea
                        name="vision"
                        value={vision}
                        onChange={(event) => setVision(event.target.value)}
                        maxLength={3000}
                        rows={4}
                        required
                        placeholder="What are you hoping this project will do?"
                        className="form-field resize-y"
                      />
                      <span className="self-end font-mono text-[10px] text-on-surface-variant">
                        {vision.length}/3,000
                      </span>
                    </label>
                  </div>
                ) : null}

                {submissionError ? (
                  <p
                    className="mt-4 rounded-md border border-error/40 bg-error/10 px-3 py-2 text-sm text-error"
                    role="alert"
                  >
                    {submissionError}
                  </p>
                ) : null}

                <div className="mt-7 flex items-center justify-between gap-3 border-t border-outline-variant pt-5">
                  {step > 1 ? (
                    <button
                      type="button"
                      disabled={isSending}
                      onClick={() => {
                        setSubmissionError("");
                        setStep((current) => (current - 1) as WizardStep);
                      }}
                      className="inline-flex items-center gap-2 rounded-md border border-outline-variant bg-surface-container-low px-4 py-3 text-sm font-medium text-on-surface-variant transition-colors hover:border-primary hover:text-on-surface disabled:opacity-50"
                    >
                      <ArrowLeft size={16} aria-hidden="true" />
                      Back
                    </button>
                  ) : (
                    <span />
                  )}
                  {step < 3 ? (
                    <button
                      type="button"
                      disabled={isSending || (step === 1 && !projectType)}
                      onClick={() => {
                        setSubmissionError("");
                        setStep((current) => (current + 1) as WizardStep);
                      }}
                      className="primary-button disabled:cursor-not-allowed disabled:opacity-45"
                    >
                      {step === 1 ? "Choose Features" : "Add Your Details"}
                      <ArrowRight size={16} aria-hidden="true" />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={isSending}
                      className="primary-button disabled:cursor-wait disabled:opacity-65"
                    >
                      {isSending ? "Sending Blueprint…" : "Send Project Blueprint"}
                      {isSending ? (
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-on-primary/30 border-t-on-primary" />
                      ) : (
                        <Send size={16} aria-hidden="true" />
                      )}
                    </button>
                  )}
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <BlueprintPreview
        projectType={projectType}
        features={features}
        timeline={timeline}
        name={name}
        email={email}
        vision={vision}
      />
    </div>
  );
}

function IconTile({
  icon,
  className,
}: {
  icon: ReactNode;
  className: string;
}) {
  return (
    <div
      className={`flex h-10 w-10 items-center justify-center rounded-md border ${className}`}
      aria-hidden="true"
    >
      {icon}
    </div>
  );
}

function useMicroInteractions() {
  const [soundEnabled, setSoundEnabled] = useState(false);
  const audioContext = useRef<AudioContext | null>(null);

  const toggleSound = useCallback(() => {
    if (
      !soundEnabled &&
      typeof window !== "undefined" &&
      "AudioContext" in window
    ) {
      audioContext.current ??= new window.AudioContext();
    }
    setSoundEnabled((enabled) => !enabled);
  }, [soundEnabled]);

  const playFeedback = useCallback(() => {
    if (typeof navigator !== "undefined" && "vibrate" in navigator) {
      navigator.vibrate(8);
    }

    const context = audioContext.current;
    if (!soundEnabled || !context || context.state !== "running") return;

    const oscillator = context.createOscillator();
    const volume = context.createGain();
    const start = context.currentTime;
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(740, start);
    oscillator.frequency.exponentialRampToValueAtTime(520, start + 0.06);
    volume.gain.setValueAtTime(0.018, start);
    volume.gain.exponentialRampToValueAtTime(0.001, start + 0.06);
    oscillator.connect(volume);
    volume.connect(context.destination);
    oscillator.start(start);
    oscillator.stop(start + 0.065);
  }, [soundEnabled]);

  useEffect(
    () => () => {
      if (audioContext.current) void audioContext.current.close();
    },
    [],
  );

  return { soundEnabled, toggleSound, playFeedback };
}

function MagneticCursor() {
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [interactive, setInteractive] = useState(false);
  const [pressed, setPressed] = useState(false);
  const x = useMotionValue(-40);
  const y = useMotionValue(-40);
  const springX = useSpring(x, { stiffness: 520, damping: 38, mass: 0.2 });
  const springY = useSpring(y, { stiffness: 520, damping: 38, mass: 0.2 });

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      x.set(event.clientX);
      y.set(event.clientY);
      setVisible(true);
      setInteractive(
        event.target instanceof Element &&
          Boolean(event.target.closest("a, button, [role='button']")),
      );
    };
    const onPointerOut = (event: PointerEvent) => {
      if (event.relatedTarget === null) setVisible(false);
    };
    const onPointerDown = () => setPressed(true);
    const onPointerUp = () => setPressed(false);
    const onWindowBlur = () => {
      setVisible(false);
      setPressed(false);
    };

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerout", onPointerOut);
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("blur", onWindowBlur);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerout", onPointerOut);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("blur", onWindowBlur);
    };
  }, [x, y]);

  if (reducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[100] hidden -translate-x-1/2 -translate-y-1/2 md:block"
      style={{ left: springX, top: springY }}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ opacity: { duration: 0.18 } }}
    >
      <motion.span
        className="flex h-8 w-8 items-center justify-center rounded-full border border-primary/70 bg-primary/10 shadow-[0_0_22px_rgba(6,182,212,0.28)] backdrop-blur-sm"
        animate={{
          scale: pressed ? 0.76 : interactive ? 1.45 : 1,
          borderColor: interactive ? "rgba(103,232,249,0.95)" : "rgba(6,182,212,0.7)",
        }}
        transition={{ type: "spring", stiffness: 420, damping: 24 }}
      >
        <MousePointer2 size={12} className="text-primary" />
      </motion.span>
    </motion.div>
  );
}

function MagneticLink({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className: string;
}) {
  const reducedMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 190, damping: 16, mass: 0.35 });
  const springY = useSpring(y, { stiffness: 190, damping: 16, mass: 0.35 });

  function moveTowardPointer(event: React.PointerEvent<HTMLAnchorElement>) {
    if (reducedMotion || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - bounds.left - bounds.width / 2) * 0.12);
    y.set((event.clientY - bounds.top - bounds.height / 2) * 0.12);
  }

  return (
    <motion.a
      href={href}
      className={className}
      style={{ x: springX, y: springY }}
      onPointerMove={moveTowardPointer}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
      whileTap={{ scale: 0.97 }}
    >
      {children}
    </motion.a>
  );
}

const commandOptions = [
  {
    id: "projects",
    label: "Jump to Projects",
    description: "Explore the case studies and builds",
    icon: <Layers3 size={17} />,
  },
  {
    id: "builder-lab",
    label: "Open Builder Lab",
    description: "Peek at the stacks behind the ideas",
    icon: <Terminal size={17} />,
  },
  {
    id: "copy-email",
    label: "Copy my email",
    description: "rimlashehad@gmail.com",
    icon: <Mail size={17} />,
  },
  {
    id: "resume",
    label: "Download my resume",
    description: "PDF · Full Stack & AI Developer",
    icon: <Download size={17} />,
  },
  {
    id: "collaborate",
    label: "Hire / Collaborate",
    description: "Switch on project-scoping mode",
    icon: <Sparkles size={17} />,
  },
] as const;

function CommandPalette({
  isOpen,
  onOpen,
  onClose,
  onCollaborate,
  onFeedback,
}: {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  onCollaborate: () => void;
  onFeedback: () => void;
}) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [status, setStatus] = useState("");
  const searchInput = useRef<HTMLInputElement>(null);
  const downloadLink = useRef<HTMLAnchorElement>(null);
  const reducedMotion = useReducedMotion();

  const closePalette = useCallback(() => {
    setQuery("");
    setActiveIndex(0);
    setStatus("");
    onClose();
  }, [onClose]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        (event.metaKey || event.ctrlKey) &&
        event.key.toLowerCase() === "k"
      ) {
        event.preventDefault();
        if (isOpen) closePalette();
        else onOpen();
      } else if (event.key === "Escape" && isOpen) {
        closePalette();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, closePalette, onOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    searchInput.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  function jumpTo(sectionId: string) {
    onFeedback();
    closePalette();
    window.requestAnimationFrame(() => {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "start",
      });
    });
  }

  async function copyEmail() {
    onFeedback();
    try {
      await navigator.clipboard.writeText("rimlashehad@gmail.com");
      setStatus("Email copied — ready to start a conversation.");
    } catch {
      setStatus(
        "Clipboard access is unavailable. Email rimlashehad@gmail.com directly.",
      );
    }
  }

  const visibleCommands = commandOptions.filter((command) =>
    `${command.label} ${command.description}`
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );

  function selectCommand(commandId: (typeof commandOptions)[number]["id"]) {
    if (commandId === "projects") {
      jumpTo("projects");
    } else if (commandId === "builder-lab") {
      jumpTo("builder-lab");
    } else if (commandId === "copy-email") {
      void copyEmail();
    } else if (commandId === "resume") {
      downloadLink.current?.click();
    } else {
      onFeedback();
      closePalette();
      onCollaborate();
    }
  }

  function handlePaletteKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowDown" && visibleCommands.length > 0) {
      event.preventDefault();
      searchInput.current?.focus();
      setActiveIndex((index) => (index + 1) % visibleCommands.length);
    } else if (event.key === "ArrowUp" && visibleCommands.length > 0) {
      event.preventDefault();
      searchInput.current?.focus();
      setActiveIndex(
        (index) => (index - 1 + visibleCommands.length) % visibleCommands.length,
      );
    } else if (
      event.key === "Enter" &&
      event.target instanceof HTMLInputElement &&
      visibleCommands[activeIndex]
    ) {
      event.preventDefault();
      selectCommand(visibleCommands[activeIndex].id);
    }
  }

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          key="command-palette-backdrop"
          className="fixed inset-0 z-[90] flex items-start justify-center bg-surface-container-lowest/75 px-4 pt-[12vh] backdrop-blur-md sm:pt-[16vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closePalette();
          }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="command-palette-title"
            onKeyDown={handlePaletteKeyDown}
            className="glass-card w-full max-w-xl overflow-hidden rounded-xl border border-primary/40 bg-surface-container shadow-[0_24px_100px_rgba(0,0,0,0.65)]"
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.99 }}
            transition={{ type: "spring", damping: 26, stiffness: 300 }}
          >
            <label className="flex items-center gap-3 border-b border-outline-variant px-5 py-4">
              <Search size={19} className="shrink-0 text-primary" aria-hidden="true" />
              <span id="command-palette-title" className="sr-only">
                Command palette
              </span>
              <input
                ref={searchInput}
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setActiveIndex(0);
                  setStatus("");
                }}
                placeholder="Where would you like to go?"
                aria-label="Search commands"
                className="min-w-0 flex-1 bg-transparent text-sm text-on-surface outline-none placeholder:text-on-surface-variant"
              />
              <kbd className="rounded border border-outline-variant bg-surface-container-low px-2 py-1 font-mono text-[10px] text-on-surface-variant">
                ESC
              </kbd>
            </label>

            <p className="px-5 pb-2 pt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-on-surface-variant">
              Quick actions
            </p>
            <div role="listbox" aria-label="Commands" className="px-2 pb-2">
              {visibleCommands.map((command, index) => {
                const content = (
                  <>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-outline-variant bg-surface-container-high text-primary">
                      {command.icon}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-medium text-on-surface">
                        {command.label}
                      </span>
                      <span className="mt-0.5 block truncate text-xs text-on-surface-variant">
                        {command.description}
                      </span>
                    </span>
                    {index === activeIndex ? (
                      <CornerDownLeft
                        size={15}
                        className="shrink-0 text-primary"
                        aria-hidden="true"
                      />
                    ) : null}
                  </>
                );
                const itemClassName = `flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left transition-colors ${
                  activeIndex === index
                    ? "bg-primary-container/60 text-on-primary-container"
                    : "text-on-surface-variant hover:bg-surface-container-high"
                }`;

                if (command.id === "resume") {
                  return (
                    <a
                      key={command.id}
                      ref={downloadLink}
                      href="/Rimla_Shehad_Resume.pdf"
                      download="Rimla_Shehad_Resume.pdf"
                      role="option"
                      aria-selected={activeIndex === index}
                      onMouseEnter={() => setActiveIndex(index)}
                      onClick={() => {
                        onFeedback();
                        window.setTimeout(closePalette, 120);
                      }}
                      className={itemClassName}
                    >
                      {content}
                    </a>
                  );
                }

                return (
                  <button
                    key={command.id}
                    type="button"
                    role="option"
                    aria-selected={activeIndex === index}
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => selectCommand(command.id)}
                    className={itemClassName}
                  >
                    {content}
                  </button>
                );
              })}
              {visibleCommands.length === 0 ? (
                <p className="px-3 py-7 text-center text-sm text-on-surface-variant">
                  No matching commands. Try “projects” or “email”.
                </p>
              ) : null}
            </div>
            <div className="flex min-h-10 items-center justify-between gap-3 border-t border-outline-variant px-5 py-3">
              <p className="text-xs text-tertiary" role="status">
                {status || "A little shortcut for the curious."}
              </p>
              <span className="hidden items-center gap-3 font-mono text-[10px] text-on-surface-variant sm:inline-flex">
                <span>↑↓ navigate</span>
                <span>↵ select</span>
              </span>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

const builderStacks = [
  {
    id: "python",
    label: "Python / AI",
    icon: <BrainCircuit size={17} />,
    command: "python triage_pipeline.py --mode explainable",
    code: [
      "audio = capture.sample_rate(16_000)",
      "signals = extract_biomarkers(audio)",
      "triage = model.predict(signals)",
      "",
      'print(f"ROC-AUC: {triage.roc_auc:.3f}")',
    ],
    output: "Pipeline ready · Validation score 0.921 ROC-AUC",
    architecture: ["Voice signals", "ML model", "Triage insight"],
  },
  {
    id: "laravel",
    label: "Laravel",
    icon: <Layers3 size={17} />,
    command: "php artisan test --parallel",
    code: [
      "Route::post('/credentials/verify',",
      "    VerifyCredentialController::class);",
      "",
      "$credential = Credential::findOrFail($id);",
      "return $credential->verifyHash();",
    ],
    output: "Application ready · 96 automated tests passing",
    architecture: ["REST API", "Domain logic", "Verified record"],
  },
  {
    id: "react-native",
    label: "React Native",
    icon: <Smartphone size={17} />,
    command: "npx expo start --clear",
    code: [
      "const permission = await",
      "  Location.requestForegroundPermissionsAsync();",
      "",
      "const nearby = await cafes.findNearest(coords);",
      "setResults(nearby);",
    ],
    output: "Mobile preview ready · iOS + Android · Live location",
    architecture: ["Expo app", "Location + API", "Synced results"],
  },
];

function BuilderLab({ onFeedback }: { onFeedback: () => void }) {
  const [selectedStack, setSelectedStack] = useState(builderStacks[0].id);
  const stack =
    builderStacks.find((option) => option.id === selectedStack) ??
    builderStacks[0];

  return (
    <section id="builder-lab" className="section-shell">
      <SectionHeading
        eyebrow="Builder lab · Interactive"
        title="From Idea to Architecture"
        description="Pick a toolkit to peek inside the way I break a real-world idea into a practical build."
      />
      <div className="glass-card grid grid-cols-1 overflow-hidden rounded-xl border border-outline-variant bg-surface-container/75 backdrop-blur-md lg:grid-cols-[230px_minmax(0,1fr)]">
        <div className="border-b border-outline-variant bg-surface-container-low/70 p-4 lg:border-b-0 lg:border-r">
          <span className="px-2 font-mono text-[10px] uppercase tracking-[0.16em] text-on-surface-variant">
            Choose a stack
          </span>
          <div
            className="mt-3 flex gap-2 overflow-x-auto lg:flex-col"
            role="tablist"
            aria-label="Choose a technology stack"
          >
            {builderStacks.map((option) => {
              const active = option.id === selectedStack;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  id={`builder-tab-${option.id}`}
                  aria-selected={active}
                  aria-controls="builder-preview"
                  onClick={() => {
                    setSelectedStack(option.id);
                    onFeedback();
                  }}
                  className={`inline-flex shrink-0 items-center gap-3 rounded-md border px-3 py-3 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary lg:w-full ${
                    active
                      ? "border-primary/50 bg-primary-container/50 text-on-primary-container"
                      : "border-transparent text-on-surface-variant hover:border-outline-variant hover:bg-surface-container-high"
                  }`}
                >
                  <span className={active ? "text-primary" : ""} aria-hidden="true">
                    {option.icon}
                  </span>
                  {option.label}
                </button>
              );
            })}
          </div>
          <div className="mt-5 hidden rounded-md border border-outline-variant bg-surface-container p-3 lg:block">
            <span className="font-mono text-[10px] text-tertiary">
              IDEA → BUILD → SHIP
            </span>
            <p className="mt-2 text-xs leading-5 text-on-surface-variant">
              Start with the people and problem. Choose the simplest tools that
              can make the solution useful.
            </p>
          </div>
        </div>

        <div className="min-w-0 p-4 sm:p-6">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={stack.id}
              id="builder-preview"
              role="tabpanel"
              aria-labelledby={`builder-tab-${stack.id}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-sm font-semibold text-on-surface">
                  <span className="text-primary" aria-hidden="true">
                    {stack.icon}
                  </span>
                  {stack.label}
                </div>
                <span className="font-mono text-[10px] text-on-surface-variant">
                  LIVE PREVIEW · {stack.id.toUpperCase()}
                </span>
              </div>
              <div className="overflow-hidden rounded-lg border border-outline-variant bg-surface-container-lowest">
                <div className="flex items-center gap-1.5 border-b border-outline-variant bg-surface-container-low px-4 py-3">
                  <span className="h-2 w-2 rounded-full bg-error/80" />
                  <span className="h-2 w-2 rounded-full bg-tertiary/80" />
                  <span className="h-2 w-2 rounded-full bg-primary/80" />
                  <span className="ml-3 truncate font-mono text-[10px] text-on-surface-variant">
                    rimla@builder-lab:~ $ {stack.command}
                  </span>
                </div>
                <pre className="overflow-x-auto p-4 font-mono text-xs leading-6 text-on-primary-container sm:p-5 sm:text-sm">
                  <code>{stack.code.join("\n")}</code>
                </pre>
                <div className="flex items-start gap-2 border-t border-outline-variant bg-surface-container-low/70 px-4 py-3 font-mono text-[10px] leading-5 text-tertiary sm:text-xs">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-tertiary" />
                  {stack.output}
                </div>
              </div>
              <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
                {stack.architecture.map((layer, index) => (
                  <div
                    key={layer}
                    className="flex items-center gap-2 rounded-md border border-outline-variant bg-surface-container-low px-3 py-2.5"
                  >
                    <span className="font-mono text-[10px] text-primary">
                      0{index + 1}
                    </span>
                    <span className="text-xs text-on-surface">{layer}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function WhyIBuild({ onFeedback }: { onFeedback: () => void }) {
  const [creatorMode, setCreatorMode] = useState(false);

  return (
    <section id="why-i-build" className="section-shell">
      <div className="mb-9 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-primary">
            Why I Build
          </span>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-on-surface md:text-4xl">
            Two ways to get to know me
          </h2>
        </div>
        <div className="flex items-center gap-3 rounded-lg border border-outline-variant bg-surface-container/75 p-2">
          <span
            className={`px-2 text-xs font-medium ${
              creatorMode ? "text-on-surface-variant" : "text-primary"
            }`}
          >
            Recruiter
          </span>
          <button
            type="button"
            role="switch"
            aria-checked={creatorMode}
            aria-label="Toggle between Recruiter Mode and Creator Mode"
            onClick={() => {
              setCreatorMode((mode) => !mode);
              onFeedback();
            }}
            className={`relative h-7 w-12 rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
              creatorMode
                ? "border-secondary bg-secondary-container"
                : "border-primary/60 bg-primary-container"
            }`}
          >
            <motion.span
              className="absolute left-1 top-1 h-5 w-5 rounded-full bg-on-surface shadow"
              animate={{ x: creatorMode ? 20 : 0 }}
              transition={{ type: "spring", stiffness: 400, damping: 24 }}
            />
          </button>
          <span
            className={`px-2 text-xs font-medium ${
              creatorMode ? "text-secondary" : "text-on-surface-variant"
            }`}
          >
            Creator
          </span>
        </div>
      </div>

      <div className="glass-card min-h-[260px] overflow-hidden rounded-xl border border-outline-variant bg-surface-container/75 p-5 backdrop-blur-md sm:p-8">
        <AnimatePresence mode="wait" initial={false}>
          {creatorMode ? (
            <motion.div
              key="creator-story"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.2 }}
              className="grid gap-6 md:grid-cols-[auto_1fr] md:items-start"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-lg border border-secondary/50 bg-secondary-container text-secondary">
                <Sparkles size={22} aria-hidden="true" />
              </span>
              <div>
                <p className="max-w-3xl font-display text-xl font-medium leading-8 text-on-surface sm:text-2xl sm:leading-9">
                  I love taking an idea from a rough sketch to something people
                  can actually use. The best part is listening closely, figuring
                  out what would make someone’s day easier, then building,
                  testing, and refining it until it feels just right.
                </p>
                <p className="mt-4 max-w-2xl text-sm leading-6 text-on-surface-variant">
                  I build for the whole journey — from the first curious
                  question, through the messy middle, to a thoughtful launch.
                </p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="recruiter-story"
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 12 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 gap-3 sm:grid-cols-2"
            >
              {[
                {
                  metric: "0.921 ROC-AUC",
                  detail: "NeuroNexus multimodal ML validation",
                  color: "text-primary",
                },
                {
                  metric: "96 tests",
                  detail: "Automated EduChain test suite",
                  color: "text-tertiary",
                },
                {
                  metric: "Sparkles Digital",
                  detail: "Software Developer Intern · Jul–Aug 2024",
                  color: "text-on-surface",
                },
                {
                  metric: "TechWiz · 4-day sprint",
                  detail: "Built and pitched a full-stack solution",
                  color: "text-secondary",
                },
              ].map((item) => (
                <div
                  key={item.metric}
                  className="rounded-lg border border-outline-variant bg-surface-container-low p-4"
                >
                  <span
                    className={`block font-mono text-base font-semibold ${item.color}`}
                  >
                    {item.metric}
                  </span>
                  <span className="mt-1 block text-sm text-on-surface-variant">
                    {item.detail}
                  </span>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

export default function Portfolio() {
  const [filter, setFilter] = useState<ProjectFilter>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);
  const [collaborateMode, setCollaborateMode] = useState(false);
  const closeProject = useCallback(() => setSelectedProject(null), []);
  const openPalette = useCallback(() => setIsPaletteOpen(true), []);
  const closePalette = useCallback(() => setIsPaletteOpen(false), []);
  const reducedMotion = useReducedMotion();
  const { soundEnabled, toggleSound, playFeedback } = useMicroInteractions();
  const startCollaborating = useCallback(() => {
    setCollaborateMode(true);
    window.requestAnimationFrame(() => {
      document.getElementById("inquiry")?.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "start",
      });
    });
  }, [reducedMotion]);
  const visibleProjects =
    filter === "All"
      ? projects
      : projects.filter((project) => project.category.includes(filter));

  return (
    <div className="min-h-screen">
      <MagneticCursor />
      <header className="sticky top-0 z-40 border-b border-outline-variant bg-surface/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:h-20 sm:px-6">
          <a
            href="#top"
            className="font-display text-2xl font-bold tracking-tight text-on-surface"
            aria-label="Rimla Shehad home"
          >
            RS<span className="text-primary">.</span>
          </a>
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 md:flex"
          >
            {[
              ["Projects", "#projects"],
              ["Services", "#services"],
              ["Skills", "#skills"],
              ["Experience", "#experience"],
            ].map(([label, href]) => (
              <a key={href} href={href} className="nav-link">
                {label}
              </a>
            ))}
          </nav>
          <div
            role="status"
            aria-label="Currently available for freelance builds and developer roles"
            className="hidden max-w-[190px] items-center gap-2 xl:flex"
          >
            <span className="pulse-dot h-2 w-2 shrink-0 rounded-full bg-tertiary" />
            <span className="text-[10px] leading-4 text-on-surface-variant">
              Currently available for freelance builds & dev roles
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <ResumeButton className="px-3 py-2.5" />
            <button
              type="button"
              onClick={() => {
                playFeedback();
                openPalette();
              }}
              aria-label="Open command palette (Command or Control plus K)"
              title="Open command palette · Ctrl+K / ⌘K"
              className="inline-flex h-11 items-center gap-2 rounded-md border border-outline-variant bg-surface-container/75 px-3 text-on-surface-variant transition-colors hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Command size={17} aria-hidden="true" />
              <kbd className="hidden font-mono text-[10px] sm:inline">⌘ K</kbd>
            </button>
            <button
              type="button"
              onClick={() => {
                toggleSound();
                playFeedback();
              }}
              aria-label={soundEnabled ? "Turn interface sound off" : "Turn interface sound on"}
              aria-pressed={soundEnabled}
              title={soundEnabled ? "Turn interface sound off" : "Turn interface sound on"}
              className="hidden h-11 w-11 items-center justify-center rounded-md border border-outline-variant bg-surface-container/75 text-on-surface-variant transition-colors hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary xl:inline-flex"
            >
              {soundEnabled ? (
                <Volume2 size={17} aria-hidden="true" />
              ) : (
                <VolumeX size={17} aria-hidden="true" />
              )}
            </button>
            <MagneticLink
              href="#inquiry"
              className="primary-button nav-project-cta hidden sm:inline-flex"
            >
              Start a Project
              <ArrowRight size={16} aria-hidden="true" />
            </MagneticLink>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="mx-auto max-w-6xl px-5 pb-12 pt-12 sm:px-6 sm:pb-16 sm:pt-20">
          <div className="grid grid-cols-1 items-center gap-9 lg:grid-cols-12 lg:gap-8">
            <div className="flex flex-col items-start gap-6 lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-tertiary/60 bg-tertiary-container px-3 py-1.5 font-mono text-xs text-on-tertiary-container">
                <span className="pulse-dot h-2 w-2 rounded-full bg-tertiary" />
                Available for Freelance & Roles
              </span>
              <div className="flex flex-col gap-4">
                <h1 className="max-w-2xl font-display text-4xl font-bold leading-[1.13] tracking-[-0.04em] text-on-surface text-balance sm:text-5xl lg:text-[54px]">
                  Building Intelligent Full-Stack & AI Applications
                </h1>
                <p className="max-w-xl text-base leading-7 text-on-surface-variant sm:text-lg sm:leading-7">
                  Rimla Shehad — Full Stack & AI Software Developer in Karachi,
                  Pakistan. Crafting scalable web platforms, cross-platform
                  mobile apps, and ML systems with Python, Laravel, React Native,
                  and OpenAI API.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <MagneticLink href="#inquiry" className="primary-button">
                  Share Your Project Idea
                  <ArrowRight size={17} aria-hidden="true" />
                </MagneticLink>
                <ResumeButton />
              </div>
            </div>
            <div className="lg:col-span-6">
              <NeuralCore />
            </div>
          </div>
        </section>

        <section
          aria-label="Engineering impact metrics"
          className="mx-auto max-w-6xl px-5 pb-16 sm:px-6"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {metricCards.map((metric, index) => (
              <motion.div
                key={metric.value}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ delay: index * 0.06, duration: 0.35 }}
                className="glass-card flex flex-col gap-1 rounded-lg border border-outline-variant bg-surface-container/75 p-5 backdrop-blur-md transition-transform hover:-translate-y-1 hover:border-primary sm:p-6"
              >
                <span
                  className={`font-mono text-2xl font-bold tabular-nums ${metric.color}`}
                >
                  {metric.value}
                </span>
                <span className="text-sm text-on-surface-variant">
                  {metric.label}
                </span>
              </motion.div>
            ))}
          </div>
        </section>

        <BuilderLab onFeedback={playFeedback} />

        <WhyIBuild onFeedback={playFeedback} />

        <section id="projects" className="section-shell">
          <SectionHeading
            eyebrow="Featured builds"
            title="Interactive Project Showcase"
            description="Filter the work by discipline, then open a case study for the engineering details."
          />
          <div
            className="mb-7 flex flex-wrap gap-2"
            role="group"
            aria-label="Filter projects by category"
          >
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setFilter(category);
                  playFeedback();
                }}
                aria-pressed={filter === category}
                className={`rounded-full border px-4 py-2 font-mono text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  filter === category
                    ? "border-primary bg-primary-container text-on-primary-container"
                    : "border-outline-variant bg-surface-container-low text-on-surface-variant hover:border-primary/60 hover:text-on-surface"
                }`}
              >
                {category}
                {category === "All" ? ` (${projects.length})` : ""}
              </button>
            ))}
          </div>
          <motion.div layout className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onOpen={setSelectedProject}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        </section>

        <section id="services" className="section-shell">
          <SectionHeading
            eyebrow="Capabilities"
            title="What I Build & Tech Stack"
          />
          <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-3">
            {[
              {
                title: "Web Apps",
                description:
                  "Full-stack Laravel & React applications with REST APIs, auth, and automated testing.",
                icon: <Terminal size={20} />,
                color: "border-primary bg-primary-container text-primary",
              },
              {
                title: "AI Systems",
                description:
                  "OpenAI integrations, Python ML pipelines, and Streamlit clinical and business tools.",
                icon: <BrainCircuit size={20} />,
                color:
                  "border-secondary bg-secondary-container text-on-secondary-container",
              },
              {
                title: "Mobile Apps",
                description:
                  "Cross-platform React Native & Expo apps with TypeScript, GPS maps, and Firebase.",
                icon: <Smartphone size={20} />,
                color: "border-tertiary bg-tertiary-container text-tertiary",
              },
            ].map((service) => (
              <article
                key={service.title}
                className="glass-card flex flex-col gap-4 rounded-lg border border-outline-variant bg-surface-container/75 p-6 backdrop-blur-md transition-colors hover:border-primary"
              >
                <IconTile icon={service.icon} className={service.color} />
                <h3 className="font-display text-xl font-semibold text-on-surface">
                  {service.title}
                </h3>
                <p className="text-sm leading-6 text-on-surface-variant">
                  {service.description}
                </p>
              </article>
            ))}
          </div>
          <div
            id="skills"
            className="grid scroll-mt-24 grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {skills.map((group) => (
              <div
                key={group.title}
                className="glass-card flex flex-col gap-4 rounded-lg border border-outline-variant bg-surface-container/75 p-5 backdrop-blur-md"
              >
                <h3 className="font-display text-base font-semibold text-on-surface">
                  {group.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.values.map((skill) => (
                    <span key={skill} className="tech-chip">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="experience" className="section-shell">
          <SectionHeading
            eyebrow="Timeline"
            title="Experience & Certifications"
          />
          <div className="relative ml-2 flex max-w-3xl flex-col gap-8 border-l border-outline-variant pl-7 sm:gap-10">
            {[
              {
                date: "Jul – Aug 2024",
                title: "Software Developer Intern at Sparkles Digital",
                detail:
                  "Built production web modules, database integrations, and responsive UI components in an agile engineering team.",
                color: "border-primary",
              },
              {
                date: "May 2024",
                title: "TechWiz Coding Competition Participant",
                detail:
                  "Engineered and pitched a complete full-stack software solution under timed competitive milestones.",
                color: "border-secondary",
              },
              {
                date: "Certifications",
                title: "Aptech Computer Education Certifications",
                detail:
                  "Certified in full-stack web engineering, SQL database architecture, and modern application development.",
                color: "border-tertiary",
              },
            ].map((item) => (
              <article key={item.title} className="relative flex flex-col gap-2">
                <span
                  className={`absolute -left-[35px] top-1 h-4 w-4 rounded-full border-2 ${item.color} bg-surface`}
                  aria-hidden="true"
                />
                <span className="font-mono text-xs text-primary">{item.date}</span>
                <h3 className="font-display text-lg font-semibold text-on-surface">
                  {item.title}
                </h3>
                <p className="text-sm leading-6 text-on-surface-variant">
                  {item.detail}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section id="inquiry" className="section-shell border-b-0">
          <AnimatePresence>
            {collaborateMode ? (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-primary/40 bg-primary-container/50 px-4 py-3"
                role="status"
              >
                <span className="flex items-center gap-2 text-sm text-on-primary-container">
                  <Sparkles size={16} className="text-primary" aria-hidden="true" />
                  Collaborate mode is on — let’s shape your idea into a build.
                </span>
                <button
                  type="button"
                  onClick={() => setCollaborateMode(false)}
                  className="text-xs text-on-surface-variant underline decoration-outline underline-offset-4 hover:text-on-surface"
                >
                  Dismiss
                </button>
              </motion.div>
            ) : null}
          </AnimatePresence>
          <SectionHeading
            eyebrow="Project Scope Wizard"
            title="Got an Idea? Let’s Build It"
            description="A few quick choices turn your idea into a project blueprint. Refine the scope together after you send it."
          />
          <ProjectScopeWizard />
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-sm text-on-surface-variant">
            <a
              href="mailto:rimlashehad@gmail.com"
              className="inline-flex items-center gap-2 transition-colors hover:text-primary"
            >
              <Mail size={16} className="text-primary" aria-hidden="true" />
              Prefer email? rimlashehad@gmail.com
            </a>
            <a
              href="tel:+923304164162"
              className="inline-flex items-center gap-2 transition-colors hover:text-primary"
            >
              <Phone size={16} className="text-primary" aria-hidden="true" />
              +92 330 416 4162
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-outline-variant bg-surface-container-lowest">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-5 py-7 sm:px-6 md:flex-row">
          <p className="font-mono text-xs text-on-surface-variant">
            © 2026 Rimla Shehad · Karachi, Pakistan
          </p>
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center justify-center gap-5"
          >
            {[
              ["Projects", "#projects"],
              ["Services", "#services"],
              ["Skills", "#skills"],
              ["Experience", "#experience"],
            ].map(([label, href]) => (
              <a key={href} href={href} className="nav-link text-xs">
                {label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/Rimcool/"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-on-surface-variant transition-colors hover:text-primary"
            >
              <Code2 size={19} />
            </a>
            <a
              href="https://linkedin.com/in/rimlashehad"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-on-surface-variant transition-colors hover:text-primary"
            >
              <Code2 size={19} />
            </a>
            <a
              href="#top"
              aria-label="Back to top"
              className="text-on-surface-variant transition-colors hover:text-primary"
            >
              <ArrowDown size={18} className="rotate-180" />
            </a>
          </div>
        </div>
      </footer>

      <ProjectDrawer
        project={selectedProject}
        onClose={closeProject}
      />
      <CommandPalette
        isOpen={isPaletteOpen}
        onOpen={openPalette}
        onClose={closePalette}
        onCollaborate={startCollaborating}
        onFeedback={playFeedback}
      />
    </div>
  );
}
