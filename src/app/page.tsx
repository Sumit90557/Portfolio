"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  Download,
  Terminal,
  Rocket,
  Brain,
  Layers,
  Sparkles,
  Star,
  BookOpen,
  Calendar,
  Moon,
  Sun,
  ChevronRight,
  ExternalLink,
  Menu,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

// -----------------------------------------------------------------------------
// Modern 3D + vibrant tweaks for Sumit's portfolio
// - Adds tilt-on-mouse, parallax scroll on hero, neon gradients & floating blobs
// - Single-file React component (TypeScript) that replaces the original
// - Keep shadcn/ui + framer-motion + lucide-react usage
// -----------------------------------------------------------------------------

function useThemeToggle() {
  const [dark, setDark] = useState<boolean>(() => {
    if (typeof window === "undefined") return true;
    return document.documentElement.classList.contains("dark");
  });
  useEffect(() => {
    const root = document.documentElement;
    if (dark) root.classList.add("dark");
    else root.classList.remove("dark");
  }, [dark]);
  return { dark, setDark };
}

const resumeURL = "https://drive.google.com/file/d/1IqkAkrI32nx_edcABvIf6Ds_fyhCg7tT/view?usp=sharing"; // TODO: add your resume link
const social = {
  github: "https://github.com/Sumit90557", // TODO
  linkedin: "https://www.linkedin.com/in/sumit-rajpoot-32369b255/", // TODO
  email: "sumitrajpoot38950@gmail.com", // TODO
};

// ----------------------------- small utilities --------------------------------
function useParallax(factor = 0.12) {
  const [y, setY] = useState(0);
  useEffect(() => {
    const onScroll = () => setY(window.scrollY * factor);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [factor]);
  return y;
}

function useTilt(active = true) {
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (!ref.current || !active) return;
    const el = ref.current;
    let rect: DOMRect | null = null;
    const onMove = (e: MouseEvent) => {
      rect = rect || el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const px = (x / rect.width - 0.5) * 2; // -1 .. 1
      const py = (y / rect.height - 0.5) * 2;
      const rY = px * 10; // rotate y
      const rX = -py * 8; // rotate x
      el.style.transform = `translateZ(16px) rotateX(${rX}deg) rotateY(${rY}deg) scale(1.02)`;
      el.style.transition = "transform 120ms ease-out";
      el.style.transformStyle = "preserve-3d";
    };
    const onLeave = () => {
      el.style.transform = "translateZ(0px) rotateX(0deg) rotateY(0deg) scale(1)";
      el.style.transition = "transform 400ms cubic-bezier(.2,.9,.2,1)";
    };
    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [active]);
  return ref;
}

// ----------------------------- Data -----------------------------------------
const TAGS = [
  "fullstack",
  "frontend",
  "backend",
  "ml",
  "systems",
  "physics",
  "open-source",
  "visualization",
] as const;

type Tag = typeof TAGS[number];

type Project = {
  title: string;
  subtitle?: string;
  description: string;
  tags: Tag[];
  stack: string[];
  year: string;
  highlight?: string;
  link?: string;
  repo?: string;
};

const projects: Project[] = [
  /* same sample projects — you can update these */
  {
    title: "Real‑Time Chat App",
    subtitle: "React + Tailwind + Firebase + Gemini API",
    description:
      "Light/dark theme, username input, optimistic UI, and AI‑powered summaries. Built for speed and clarity.",
    tags: ["fullstack", "frontend"],
    stack: ["React", "TypeScript", "Tailwind", "Firebase", "Gemini API"],
    year: "2025",
    highlight: "Shipped read‑receipts and offline queue",
    link: "#",
    repo: "#",
  },
  {
    title: "Event Management App",
    subtitle: "Express + EJS (no Mongo initially)",
    description:
      "Clean MVC with server‑side rendering, sessions, and modular routes. Later added MongoDB Atlas + Cloudinary.",
    tags: ["backend", "fullstack"],
    stack: ["Node", "Express", "EJS", "MongoDB", "Cloudinary"],
    year: "2024",
    highlight: "Zero‑downtime deploy on Render",
    link: "#",
    repo: "#",
  },
  {
  title: "Quantum Analog Computing & Many-Body Simulation",
  subtitle: "Under Dr. Utpal Roy",
  description:
    "Exploring quantum analog approaches and simulating Rb atom interactions for many-body physics.",
  tags: ["physics", "systems"],
  stack: ["Python", "Quantum Simulation", "Physics Modeling"],
  year: "2025",
  highlight: "Ongoing Research Project",
},

];

const SKILLS = [
  {
    title: "Languages",
    items: ["TypeScript", "JavaScript", "C++", "Python"],
    icon: <Terminal className="w-4 h-4" />,
  },
  {
    title: "Frameworks",
    items: ["React", "Node/Express", "EJS", "Tailwind"],
    icon: <Layers className="w-4 h-4" />,
  },
  {
    title: "Cloud & Tools",
    items: ["Firebase", "MongoDB Atlas", "Cloudinary", "Render"],
    icon: <Rocket className="w-4 h-4" />,
  },
  {
    title: "CS Topics",
    items: ["DSA", "Graphs", "DP", "Systems"],
    icon: <Brain className="w-4 h-4" />,
  },
];

const highlights = [
  { icon: <Star className="w-4 h-4" />, text: "500+ coding problems (LC/CF/GFG)" },
  { icon: <BookOpen className="w-4 h-4" />, text: "Physics‑leaning sci‑fi nerd (3BP, Sun Eater)" },
  { icon: <Sparkles className="w-4 h-4" />, text: "Clean UI + performance mindset" },
];

// ----------------------------- UI Helpers -----------------------------------
function SectionHeading({ label, kicker }: { label: string; kicker?: string }) {
  return (
    <div className="flex items-end justify-between mb-6">
      <div>
        {kicker && (
          <p className="text-xs uppercase tracking-wider text-pink-300/80 mb-1">{kicker}</p>
        )}
        <h2 className="text-2xl md:text-3xl font-semibold text-white">{label}</h2>
      </div>
    </div>
  );
}

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs bg-black/40 text-white/90 border border-gradient-to-br from-pink-500 to-cyan-400">
      {children}
    </span>
  );
}

// ----------------------------- Filters --------------------------------------
function useProjectFilter() {
  const [q, setQ] = useState("");
  const [tag, setTag] = useState<Tag | "all">("all");
  const filtered = useMemo(() => {
    const byTag = tag === "all" ? projects : projects.filter((p) => p.tags.includes(tag as Tag));
    if (!q.trim()) return byTag;
    const s = q.toLowerCase();
    return byTag.filter((p) =>
      p.title.toLowerCase().includes(s) ||
      p.description.toLowerCase().includes(s) ||
      p.stack.join(" ").toLowerCase().includes(s)
    );
  }, [q, tag]);
  return { q, setQ, tag, setTag, filtered };
}

// ----------------------------- Navbar ---------------------------------------
function Navbar({ dark, setDark }: { dark: boolean; setDark: (v: boolean) => void }) {
  const [open, setOpen] = useState(false);
  const links = [
    { id: "home", label: "Home" },
    { id: "projects", label: "Projects" },
    { id: "skills", label: "Skills" },
    { id: "timeline", label: "Journey" },
    { id: "reading", label: "Reading" },
    { id: "contact", label: "Contact" },
    { id: "courses", label: "Courses" },

  ];

  useEffect(() => {
    const onHash = () => setOpen(false);
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  return (
    <header className="fixed top-4 left-0 right-0 z-40 pointer-events-none">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <nav className="pointer-events-auto bg-gradient-to-r from-black/60 via-black/40 to-transparent backdrop-blur-md border border-transparent rounded-2xl p-2 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <a href="#home" className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-pink-600 via-indigo-700 to-teal-400 flex items-center justify-center shadow-2xl">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="text-sm font-semibold text-white">Sumit Rajpoot</div>
                <div className="text-xs text-pink-300">Engineering Physics • Aspiring SDE</div>
              </div>
            </a>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <div className="flex items-center gap-1 bg-black/30 px-3 py-1 rounded-full">
              {links.map((l) => (
                <a key={l.id} href={`#${l.id}`} className="group relative px-3 py-2 text-sm text-white/90 hover:text-white">
                  {l.label}
                  <span className="absolute left-3 right-3 bottom-0 h-[2px] bg-transparent group-hover:bg-gradient-to-r from-pink-500 to-cyan-300 transition-all rounded"></span>
                </a>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" onClick={() => setDark(!dark)} className="rounded-full">
                {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </Button>

              <Button asChild size="sm" className="rounded-full bg-gradient-to-br from-pink-600 to-teal-400 text-white">
                <a href={resumeURL} target="_blank" rel="noreferrer"><Download className="w-4 h-4 mr-2" />Resume</a>
              </Button>
            </div>
          </div>

          {/* Mobile */}
          <div className="md:hidden flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={() => setDark(!dark)} className="rounded-full">
              {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </Button>
            <button
              aria-label="Open menu"
              className="p-2 rounded-lg bg-black/20"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="w-5 h-5 text-pink-300" /> : <Menu className="w-5 h-5 text-pink-300" />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 6 }}
              exit={{ opacity: 0, y: -8 }}
              className="mt-2 md:hidden"
            >
              <div className="bg-black/70 border border-pink-900/30 rounded-xl p-4 backdrop-blur-md">
                <ul className="flex flex-col gap-3">
                  {links.map((l) => (
                    <li key={l.id}>
                      <a href={`#${l.id}`} className="block px-3 py-2 rounded-md text-white font-medium" onClick={() => setOpen(false)}>
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex items-center gap-3">
                  <a href={social.github} target="_blank" rel="noreferrer" className="p-2 rounded-md bg-black/20"> <Github className="w-5 h-5 text-pink-300" /> </a>
                  <a href={social.linkedin} target="_blank" rel="noreferrer" className="p-2 rounded-md bg-black/20"> <Linkedin className="w-5 h-5 text-pink-300" /> </a>
                  <a href={social.email} className="p-2 rounded-md bg-black/20"> <Mail className="w-5 h-5 text-pink-300" /> </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

// ----------------------------- Sections -------------------------------------
function FloatingBlobs() {
  return (
    <>
      <div className="pointer-events-none absolute -z-20 inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-24 w-96 h-96 rounded-full blur-3xl opacity-30 bg-gradient-to-br from-pink-500 to-indigo-600 transform rotate-12" />
        <div className="absolute right-[-8rem] top-40 w-80 h-80 rounded-full blur-2xl opacity-25 bg-gradient-to-br from-cyan-400 to-teal-500 transform -rotate-6" />
      </div>
    </>
  );
}
function Hero({ dark, setDark }: { dark: boolean; setDark: (v: boolean) => void }) {
  const parallax = useParallax(0.06);

  return (
    <section id="home" className="relative overflow-hidden pt-24">
      <FloatingBlobs />

      {/* deep gradient bg */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#04040a] via-[#0b0420] to-[#01040a]" />

      <div className="mt-6 grid md:grid-cols-2 gap-10 items-center">
        {/* Left side */}
        <div>
          <motion.h1
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-6xl font-bold tracking-tight text-white"
          >
            Sumit Rajpoot
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="mt-4 text-lg text-pink-200/90"
          >
            Engineering Physics @ IIT Patna → Aspiring Software Developer. 
            I build fast, friendly web apps.
          </motion.p>

          {/* Buttons */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button asChild className="rounded-full bg-gradient-to-br from-pink-600 to-teal-400 text-white shadow-2xl">
              <a href={resumeURL} target="_blank" rel="noreferrer">
                <Download className="w-4 h-4 mr-2" /> Download Resume
              </a>
            </Button>

            <Button variant="outline" asChild className="rounded-full border-pink-600 text-pink-200">
              <a href="#projects">
                <Rocket className="w-4 h-4 mr-2" /> See Projects
              </a>
            </Button>

            <div className="flex items-center gap-2 ml-1">
              <a
                href={social.github}
                target="_blank"
                className="p-2 rounded-full bg-black/30 hover:bg-black/40"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5 text-pink-300" />
              </a>
              <a
                href={social.linkedin}
                target="_blank"
                className="p-2 rounded-full bg-black/30 hover:bg-black/40"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5 text-pink-300" />
              </a>
              <a
                href={social.email}
                className="p-2 rounded-full bg-black/30 hover:bg-black/40"
                aria-label="Email"
              >
                <Mail className="w-5 h-5 text-pink-300" />
              </a>
            </div>
          </div>

          {/* Highlights */}
          <div className="mt-6 flex flex-wrap gap-2">
            {highlights.map((h, i) => (
              <Pill key={i}>
                {h.icon}
                <span className="ml-1 text-xs">{h.text}</span>
              </Pill>
            ))}
          </div>
        </div>

        {/* Right side → Profile Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1, y: -parallax }}
          transition={{ duration: 0.6 }}
          className="relative flex justify-center"
        >
          <div className="rounded-3xl overflow-hidden border-4 border-pink-600/40 shadow-2xl w-64 h-64 md:w-80 md:h-80">
            <img
              src="/sumit.png" // apni edited photo public folder me daal dena
              alt="Sumit Rajpoot"
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}



function Projects() {
  const { q, setQ, tag, setTag, filtered } = useProjectFilter();
  return (
    <section id="projects" className="scroll-mt-24 pt-8">
      <SectionHeading label="Projects" kicker="What I’ve built" />

      <div className="flex flex-wrap items-center gap-3 mb-6">
        <div className="flex-1 min-w-[220px]">
          <Input
            placeholder="Search by title, tech, or keywords…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="rounded-full bg-black/20 text-white placeholder:text-pink-300"
          />
        </div>
        <Tabs value={tag} onValueChange={(v) => setTag(v as Tag | "all")}> 
          <TabsList className="rounded-full bg-black/20 p-1">
            <TabsTrigger value="all" className="text-white/90">All</TabsTrigger>
            {TAGS.map((t) => (
              <TabsTrigger key={t} value={t} className="text-white/90">{t}</TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
        {filtered.map((p) => (
          <motion.div key={p.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            {/* perspective wrapper */}
            <div style={{ perspective: 1100 }}>
              <div className="group relative rounded-2xl transform-gpu hover:scale-[1.015] transition-transform duration-300" style={{ willChange: 'transform' }}>
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-pink-700/10 via-indigo-700/6 to-teal-400/6 blur-2xl opacity-40 transform-gpu scale-105" />
                <Card className="relative rounded-2xl transform hover:-translate-y-2 transition-shadow hover:shadow-2xl border border-pink-900/10 bg-gradient-to-br from-black/60 to-[#071022]">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center justify-between text-white">
                      <span>{p.title}</span>
                      {p.highlight && (
                        <Badge className="rounded-full bg-pink-800/60 text-white">{p.highlight}</Badge>
                      )}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3 text-sm text-pink-200">
                    {p.subtitle && <p className="text-pink-300/80">{p.subtitle}</p>}
                    <p className="text-sm">{p.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {p.stack.map((s) => (
                        <Badge key={s} variant="outline" className="rounded-full border-pink-700 text-white">{s}</Badge>
                      ))}
                    </div>
                    <div className="flex items-center justify-between pt-1">
                      <div className="text-xs text-pink-300">{p.year}</div>
                      <div className="flex items-center gap-2">
                        {p.link && (
                          <a href={p.link} className="text-sm inline-flex items-center hover:underline" target="_blank" rel="noreferrer">
                            Live <ExternalLink className="ml-1 w-3 h-3" />
                          </a>
                        )}
                        {p.repo && (
                          <a href={p.repo} className="text-sm inline-flex items-center hover:underline" target="_blank" rel="noreferrer">
                            Code <ChevronRight className="ml-1 w-3 h-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 pt-8">
      <SectionHeading label="Skills" kicker="Toolkit" />
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {SKILLS.map((s) => (
          <Card key={s.title} className="rounded-2xl border-pink-900/20 bg-black/60">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2 text-white">
                {s.icon} {s.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-pink-200">
              <ul className="list-disc list-inside space-y-1">
                {s.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

function Timeline() {
  return (
    <section id="timeline" className="scroll-mt-24 pt-8">
      <SectionHeading label="Journey" kicker="So far" />
      <div className="relative pl-6">
        <div className="absolute left-2 top-2 bottom-2 w-px bg-pink-900/40" />
        <ul className="space-y-6">
          {[ 
            { when: "2025", what: "Final‑year project: Quantum Analog Computing" },
            { when: "2024", what: "Deployed full‑stack app on Render + integrated MongoDB/Cloudinary" },
            { when: "2024", what: "500+ DSA problems — stronger graphs & DP" },
           { when: "2023", what: "Created a Python tool to auto-generate seating charts with sparse/dense strategy and produce Excel attendance sheets" },

          ].map((row) => (
            <li key={row.when} className="flex gap-3 items-start">
              <div className="mt-1 size-2 rounded-full bg-pink-600" />
              <div>
                <div className="text-sm text-pink-200 flex items-center gap-2"><Calendar className="w-3 h-3" /> {row.when}</div>
                <div className="text-base text-white">{row.what}</div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Reading() {
  return (
    <section id="reading" className="scroll-mt-24 pt-8">
      <SectionHeading label="Reading" kicker="Novels that shaped me" />
      <div className="grid md:grid-cols-3 gap-5">
        {[
          { t: "The Three-Body Problem", note: "Favorite — hard sci-fi, cosmic stakes" },
          { t: "The Expanse", note: "Epic space opera vibes" },
          { t: "Children of Time", note: "Mind-blowing evolution story" },
          { t: "Kafka on the Shore", note: "Surreal & thought-provoking" },
          { t: "Project Hail Mary", note: "Science + humor done right" },
          { t: "A Thousand Splendid Suns", note: "Heartbreaking and powerful" },
          { t: "Meditations", note: "Stoic wisdom, timeless lessons" },
        ].map((b) => (
          <Card
            key={b.t}
            className="rounded-2xl border-pink-900/20 bg-black/60"
          >
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2 text-white">
                <BookOpen className="w-4 h-4" /> {b.t}
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-pink-200">{b.note}</CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}


function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 pt-8">
      <SectionHeading label="Contact" kicker="Let’s build something" />
      <Card className="rounded-2xl border-pink-900/20 bg-black/60">
        <CardContent className="p-6 md:p-8 text-pink-200">
          <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6">
            <div className="grow">
              <p className="text-pink-200">
                Want a developer who ships clean, fast, and user‑friendly products? I’m open to
                full‑time SWE roles and serious side projects.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Button asChild size="lg" className="rounded-full bg-gradient-to-br from-pink-600 to-teal-400 text-white shadow-lg">
                <a href={social.email}><Mail className="w-4 h-4 mr-2" />Email me</a>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full border-pink-600 text-pink-200">
                <a href={social.linkedin} target="_blank" rel="noreferrer"><Linkedin className="w-4 h-4 mr-2" />LinkedIn</a>
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}


function Courses() {
  return (
    <section id="courses" className="scroll-mt-24 pt-8">
      <SectionHeading label="Courses" kicker="What I studied" />

      <div className="grid md:grid-cols-2 gap-5">
        {/* CS Courses */}
        <Card className="rounded-2xl border-pink-900/20 bg-black/60">
          <CardHeader className="pb-2">
            <CardTitle className="text-base text-white">Computer Science</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-pink-200">
            <ul className="list-disc list-inside space-y-1">
              <li>CS102 – Programming and Data Structures</li>
              <li>MA102 – Linear Algebra and ODEs</li>
              <li>MA201 – Complex Analysis and PDEs</li>
              <li>CS384 – Python Programming</li>
            </ul>
          </CardContent>
        </Card>

        {/* Physics Core */}
        <Card className="rounded-2xl border-pink-900/20 bg-black/60">
          <CardHeader className="pb-2">
            <CardTitle className="text-base text-white">Engineering Physics</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-pink-200">
            <ul className="list-disc list-inside space-y-1">
              <li>Numerical Techniques</li>
              <li>Computational Physics</li>
              <li>Statistical Physics</li>
              <li>Quantum Physics</li>
              <li>Semiconductor Devices & Applications</li>
              <li>Introduction to Nuclear and Particle Physics</li>
            </ul>
          </CardContent>
        </Card>
      </div>

      {/* Labs */}
      <div className="mt-6">
        <Card className="rounded-2xl border-pink-900/20 bg-black/60">
          <CardHeader className="pb-2">
            <CardTitle className="text-base text-white">Laboratories</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-pink-200">
            <ul className="list-disc list-inside space-y-1">
              <li>Vacuum Science and Techniques Lab</li>
              <li>Modern Optics Lab</li>
              <li>Semiconductor Devices Laboratory</li>
              <li>Advanced Physics Lab</li>
              <li>Quantum Techniques Lab</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}


// ----------------------------- Main export ----------------------------------
export default function ModernPortfolio() {
  const { dark, setDark } = useThemeToggle();

  // Keyboard shortcuts: gp → projects, gs → skills, gc → contact
  useEffect(() => {
    let seq: string[] = [];
    const go = (id: string) => document.querySelector(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    const onKey = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if (!/^[a-z]$/.test(k)) return;
      seq.push(k);
      if (seq.join("") === "gp") go("#projects");
      if (seq.join("") === "gs") go("#skills");
      if (seq.join("") === "gc") go("#contact");
      if (seq.length > 2) seq = [];
      setTimeout(() => (seq = []), 1200);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="min-h-screen bg-[#03040a] text-white selection:bg-pink-600 selection:text-white transition-colors">
      <Navbar dark={dark} setDark={setDark} />

      <div className="max-w-6xl mx-auto px-4 md:px-6 py-10 md:py-14">
        <Hero dark={dark} setDark={setDark} />

        <div className="h-12" />
        <Projects />
        <div className="h-12" />
        <Skills />
        <div className="h-12" />
         <Courses />
        <div className="h-12" />
        <Timeline />
        <div className="h-12" />
        <Reading />
        <div className="h-12" />
        <Contact />

        <footer className="mt-16 pb-6 text-sm text-pink-300 flex flex-col sm:flex-row items-center justify-between">
          <div className="flex items-center gap-2">
            <span>© {new Date().getFullYear()} Sumit Rajpoot</span>
          </div>
          <div className="flex items-center gap-2 mt-2 sm:mt-0">
            <a href="#home" className="hover:underline flex items-center text-pink-200"> Back to top <ChevronRight className="w-3 h-3 ml-1" /> </a>
          </div>
        </footer>
      </div>

      {/* Floating social bar */}
      <div className="fixed right-6 bottom-8 hidden md:flex flex-col gap-3 z-40">
        <a href={social.github} target="_blank" rel="noreferrer" className="p-3 rounded-full bg-black/60 border border-pink-900/30"> <Github className="w-5 h-5 text-pink-300" /> </a>
        <a href={social.linkedin} target="_blank" rel="noreferrer" className="p-3 rounded-full bg-black/60 border border-pink-900/30"> <Linkedin className="w-5 h-5 text-pink-300" /> </a>
        <a href={social.email} className="p-3 rounded-full bg-black/60 border border-pink-900/30"> <Mail className="w-5 h-5 text-pink-300" /> </a>
      </div>
    </div>
  );
}
