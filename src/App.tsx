
import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Video,
  Sparkles,
  Send,
  Mail,
  Instagram,
  Youtube,
  Film,
  Camera,
  MapPin,
  Clock,
  Filter,
  Search,
  Sun,
  Moon,
  X,
  ExternalLink,
} from "lucide-react";

import { Button } from "./components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./components/ui/card";
import { Badge } from "./components/ui/badge";
import { Input } from "./components/ui/input";
import { Separator } from "./components/ui/separator";

type Project = {
  id: string;
  artist?: string;
  title?: string;
  tags: string[];
  cover: string;
  videoUrl: string;
  year?: number;
};

const SITE = {
  name: "Domamanic",
  role: "Music Video Director • Editor • VFX",
  tagline: "High-energy visuals. VFX-forward. Built for music culture.",
  location: "London • Available worldwide",
  email: "domamanic@gmail.com",
  instagram: "https://instagram.com/domamanic",
  youtube: "https://youtube.com/@yourchannel",
};

const ALL_TAGS = [
  "VFX",
  "Narrative",
  "Performance",
  "FPV",
  "Studio",
  "Location",
  "CGI",
  "Low-light",
];

const PROJECTS: Project[] = [
  {
    id: "yt1",
    artist: "",
    title: "",
    tags: ["VFX", "Performance", "Location"],
    cover: "https://img.youtube.com/vi/-A6E3cIogjc/hqdefault.jpg",
    videoUrl: "https://www.youtube.com/embed/-A6E3cIogjc",
  },
  {
    id: "yt2",
    artist: "",
    title: "",
    tags: ["Narrative", "Low-light"],
    cover: "https://img.youtube.com/vi/cj3QFfCuGnw/hqdefault.jpg",
    videoUrl: "https://www.youtube.com/embed/cj3QFfCuGnw",
  },
  {
    id: "yt3",
    artist: "",
    title: "",
    tags: ["VFX", "CGI", "Studio"],
    cover: "https://img.youtube.com/vi/wG5Fi_7pD-8/hqdefault.jpg",
    videoUrl: "https://www.youtube.com/embed/wG5Fi_7pD-8",
  },
  {
    id: "yt4",
    artist: "",
    title: "",
    tags: ["FPV", "Performance"],
    cover: "https://img.youtube.com/vi/MxM6YxaMKDM/hqdefault.jpg",
    videoUrl: "https://www.youtube.com/embed/MxM6YxaMKDM",
  },
  {
    id: "yt5",
    artist: "",
    title: "",
    tags: ["VFX", "Location"],
    cover: "https://img.youtube.com/vi/YdHqBPSpq2U/hqdefault.jpg",
    videoUrl: "https://www.youtube.com/embed/YdHqBPSpq2U",
  },
  {
    id: "yt6",
    artist: "",
    title: "",
    tags: ["Narrative", "Studio"],
    cover: "https://img.youtube.com/vi/517gk7dnFhs/hqdefault.jpg",
    videoUrl: "https://www.youtube.com/embed/517gk7dnFhs",
  },
  {
    id: "yt7",
    artist: "",
    title: "",
    tags: ["Low-light", "Performance"],
    cover: "https://img.youtube.com/vi/ljgYluUiZls/hqdefault.jpg",
    videoUrl: "https://www.youtube.com/embed/ljgYluUiZls",
  },
  {
    id: "yt8",
    artist: "",
    title: "",
    tags: ["VFX", "Narrative"],
    cover: "https://img.youtube.com/vi/W4EzkbMc5_M/hqdefault.jpg",
    videoUrl: "https://www.youtube.com/embed/W4EzkbMc5_M",
  },
];

function classNames(...cls: (string|false|undefined)[]) {
  return cls.filter(Boolean).join(" ");
}

function useTheme() {
  const [theme, setTheme] = useState<"dark"|"light">("dark");
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const initial = (saved as "dark"|"light") || "dark";
    setTheme(initial);
    document.documentElement.classList.toggle("dark", initial === "dark");
  }, []);
  useEffect(() => {
    localStorage.setItem("theme", theme);
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);
  return { theme, setTheme };
}

function filterProjects(projects: Project[], query: string, activeTags: string[], sort: "new"|"old") {
  let out = [...projects];
  if (query) {
    const q = query.toLowerCase();
    out = out.filter(
      (p) =>
        (p.artist || "").toLowerCase().includes(q) ||
        (p.title || "").toLowerCase().includes(q) ||
        p.tags.join(" ").toLowerCase().includes(q)
    );
  }
  if (activeTags.length) {
    out = out.filter((p) => activeTags.every((t) => p.tags.includes(t)));
  }
  out.sort((a, b) => {
    const ay = typeof a.year === "number" ? a.year : 0;
    const by = typeof b.year === "number" ? b.year : 0;
    return sort === "new" ? by - ay : ay - by;
  });
  return out;
}

export default function App() {
  const { theme, setTheme } = useTheme();
  const [query, setQuery] = useState("");
  const [activeTags, setActiveTags] = useState<string[]>([]);
  const [sort, setSort] = useState<"new"|"old">("new");
  const [active, setActive] = useState<Project | null>(null);

  const filtered = useMemo(
    () => filterProjects(PROJECTS, query, activeTags, sort),
    [query, activeTags, sort]
  );

  function toggleTag(tag: string) {
    setActiveTags((t) =>
      t.includes(tag) ? t.filter((x) => x !== tag) : [...t, tag]
    );
  }

  return (
    <div className="min-h-screen bg-white text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100">
      {/* Header / Nav */}
      <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-neutral-950/60 border-b border-neutral-200 dark:border-neutral-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="#top" className="font-semibold tracking-tight text-xl">
            {SITE.name}
          </a>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a className="hover:opacity-80" href="#work">Work</a>
            <a className="hover:opacity-80" href="#services">Services</a>
            <a className="hover:opacity-80" href="#about">About</a>
            <a className="hover:opacity-80" href="#contact">Contact</a>
          </nav>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" aria-label="Toggle theme" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
              {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
            <a href={SITE.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
              <Button variant="ghost" size="icon"><Instagram className="h-5 w-5" /></Button>
            </a>
            <a href={SITE.youtube} target="_blank" rel="noreferrer" aria-label="YouTube">
              <Button variant="ghost" size="icon"><Youtube className="h-5 w-5" /></Button>
            </a>
            <a href={`mailto:${SITE.email}`} aria-label="Email">
              <Button className="hidden sm:inline-flex"><Mail className="h-4 w-4 mr-2"/>Contact</Button>
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-neutral-50 dark:to-neutral-900/30 pointer-events-none" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <div className="flex items-center gap-3 mb-4">
              <Badge variant="secondary" className="rounded-full px-3 py-1"><Sparkles className="h-3.5 w-3.5 mr-1"/>Available for Q4 2025</Badge>
              <span className="text-sm text-neutral-600 dark:text-neutral-400">{SITE.location}</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.05]">
              {SITE.name}
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-violet-500 to-sky-500">{" "}— {SITE.role}</span>
            </h1>
            <p className="mt-5 text-lg sm:text-xl text-neutral-700 dark:text-neutral-300 max-w-2xl">
              {SITE.tagline}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#work"><Button><Video className="h-4 w-4 mr-2"/>Watch the work</Button></a>
              <a href={`mailto:${SITE.email}`}><Button variant="outline"><Send className="h-4 w-4 mr-2"/>Book a shoot</Button></a>
            </div>
            <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs text-neutral-600 dark:text-neutral-400">
              <div className="flex items-center gap-2"><Camera className="h-4 w-4"/> Direction</div>
              <div className="flex items-center gap-2"><Film className="h-4 w-4"/> Edit</div>
              <div className="flex items-center gap-2"><Sparkles className="h-4 w-4"/> VFX / CGI</div>
              <div className="flex items-center gap-2"><MapPin className="h-4 w-4"/> London-based</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Work */}
      <section id="work" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">Selected Work</h2>
            <p className="text-neutral-600 dark:text-neutral-400 mt-1">A tight cut of recent projects. Filter by tag or search artists/tracks.</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant={sort === "new" ? "default" : "outline"} onClick={() => setSort("new")}>Newest</Button>
            <Button variant={sort === "old" ? "default" : "outline"} onClick={() => setSort("old")}>Oldest</Button>
          </div>
        </div>

        <div className="mt-6 grid gap-3 sm:gap-4 md:grid-cols-[1fr_auto]">
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-500"/>
              <Input
                className="pl-9 w-64"
                placeholder="Search artists, tracks, tags…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <Separator orientation="vertical" className="h-8 hidden md:block"/>
            <div className="flex items-center gap-2 text-sm">
              <Filter className="h-4 w-4"/>
              <span className="text-neutral-600 dark:text-neutral-400">Tags:</span>
              <div className="flex flex-wrap gap-2">
                {ALL_TAGS.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => toggleTag(tag)}
                    className={classNames(
                      "px-3 py-1 rounded-full border text-xs transition",
                      activeTags.includes(tag)
                        ? "bg-neutral-900 text-white border-neutral-900 dark:bg-white dark:text-neutral-900 dark:border-white"
                        : "border-neutral-300 dark:border-neutral-700 hover:bg-neutral-50 dark:hover:bg-neutral-900"
                    )}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Grid */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((p) => (
            <motion.button
              key={p.id}
              onClick={() => setActive(p)}
              whileHover={{ y: -4 }}
              className="text-left"
            >
              <Card className="overflow-hidden rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                <div className="aspect-video overflow-hidden">
                  <img
                    src={p.cover}
                    alt={`${p.artist} — ${p.title}`}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">
                    {(p.artist || p.title) ? (
                      <>
                        {p.artist && <span className="font-semibold">{p.artist}</span>}
                        {(p.artist && p.title) && <span className="text-neutral-500 dark:text-neutral-400"> — </span>}
                        {p.title && <span className="text-neutral-500 dark:text-neutral-400">{p.title}</span>}
                      </>
                    ) : (
                      <span>New Project</span>
                    )}
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0 pb-4">
                  <div className="flex items-center justify-between text-xs text-neutral-600 dark:text-neutral-400">
                    <div className="flex gap-2 flex-wrap">
                      {p.tags.slice(0, 3).map((t) => (
                        <Badge key={t} variant="outline" className="rounded-full">{t}</Badge>
                      ))}
                    </div>
                    {p.year ? <span>{p.year}</span> : null}
                  </div>
                </CardContent>
              </Card>
            </motion.button>
          ))}
        </div>

        {/* Lightbox modal */}
        {active && (
          <div className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setActive(null)}>
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative w-full max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="absolute -top-10 right-0 text-white/80 hover:text-white inline-flex items-center gap-2"
                onClick={() => setActive(null)}
              >
                <X className="h-5 w-5"/> Close
              </button>
              <div className="aspect-video rounded-xl overflow-hidden bg-black">
                <iframe
                  src={active.videoUrl}
                  title={`${active.artist} — ${active.title}`}
                  className="h-full w-full"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <div className="mt-3 flex items-center justify-between text-white/90">
                <div className="text-sm">
                  <div className="font-medium">{(active.artist || active.title) ? (<>{active.artist}{active.artist && active.title ? ' — ' : ''}{active.title}</>) : 'Video'}</div>
                  <div className="text-white/70">{active.tags.join(" • ")}{active.year ? ` • ${active.year}` : ""}</div>
                </div>
                <a href={active.videoUrl} target="_blank" rel="noreferrer">
                  <Button variant="secondary"><ExternalLink className="h-4 w-4 mr-2"/>Open in new tab</Button>
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </section>

      {/* Services */}
      <section id="services" className="bg-neutral-50 dark:bg-neutral-900/40 border-y border-neutral-200 dark:border-neutral-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">Services</h2>
          <p className="text-neutral-600 dark:text-neutral-400 mt-1 max-w-2xl">
            End-to-end or à la carte. From creative to delivery, with a VFX-first mindset where it matters.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Direction",
                desc: "Concept, treatment, crew, and set leadership from pitch to wrap.",
              },
              {
                title: "Edit",
                desc: "Rhythmic cuts, narrative flow, and sound-led pacing for music-first visuals.",
              },
              {
                title: "VFX / CGI",
                desc: "Compositing, motion graphics, stylised looks, clean-ups, and heavy FX.",
              },
              {
                title: "FPV / Drone",
                desc: "Dynamic FPV sequences and aerials via trusted pilots.",
              },
            ].map((s) => (
              <Card key={s.title} className="rounded-2xl">
                <CardHeader>
                  <CardTitle className="text-lg">{s.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-neutral-600 dark:text-neutral-400">{s.desc}</CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">About</h2>
            <p className="mt-3 text-neutral-700 dark:text-neutral-300 leading-relaxed">
              I’m {SITE.name}, a London-based director/editor working under a VFX-forward philosophy.
              I build music videos that hit hard on first watch and reward replays with layered craft.
              I collaborate closely with artists and labels, from underground scenes to mainstream drops.
            </p>
            <p className="mt-3 text-neutral-700 dark:text-neutral-300 leading-relaxed">
              Recent focus: stylised composites, practical+digital blends, and tasteful AI-assisted workflows.
              Comfortable with fast turnarounds and ambitious briefs.
            </p>
            <div className="mt-6 flex flex-wrap gap-2 text-xs text-neutral-600 dark:text-neutral-400">
              {[
                "DaVinci Resolve",
                "After Effects",
                "Blender",
                "Cinema 4D",
                "Premiere",
                "Mocha",
                "FPV / Drones",
                "LED Volume / Studio",
              ].map((tool) => (
                <Badge key={tool} variant="outline" className="rounded-full">{tool}</Badge>
              ))}
            </div>
          </div>
          <div className="lg:col-span-1">
            <Card className="rounded-2xl">
              <CardHeader>
                <CardTitle className="text-lg">Fast facts</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-neutral-700 dark:text-neutral-300">
                <ul className="space-y-2">
                  <li className="flex items-center gap-2"><MapPin className="h-4 w-4"/> London, UK</li>
                  <li className="flex items-center gap-2"><Clock className="h-4 w-4"/> Typical turnaround: agile / brief-dependent</li>
                  <li className="flex items-center gap-2"><Sparkles className="h-4 w-4"/> VFX-first, story-always</li>
                </ul>
                <Separator className="my-4"/>
                <a href={`mailto:${SITE.email}`}>
                  <Button className="w-full"><Send className="h-4 w-4 mr-2"/> Start a project</Button>
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-neutral-50 dark:bg-neutral-900/40 border-y border-neutral-200 dark:border-neutral-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid md:grid-cols-2 gap-6 items-stretch">
            <Card className="rounded-2xl">
              <CardHeader>
                <CardTitle className="text-2xl">Let’s talk</CardTitle>
              </CardHeader>
              <CardContent className="text-neutral-700 dark:text-neutral-300">
                <p>For treatments, budgets, and availability, hit the email below. I usually reply same day.</p>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <a href={`mailto:${SITE.email}`}><Button><Mail className="h-4 w-4 mr-2"/> {SITE.email}</Button></a>
                  <a href={SITE.instagram} target="_blank" rel="noreferrer"><Button variant="outline"><Instagram className="h-4 w-4 mr-2"/> Instagram</Button></a>
                  <a href={SITE.youtube} target="_blank" rel="noreferrer"><Button variant="outline"><Youtube className="h-4 w-4 mr-2"/> YouTube</Button></a>
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-2xl">
              <CardHeader>
                <CardTitle className="text-2xl">Press kit</CardTitle>
              </CardHeader>
              <CardContent className="text-neutral-700 dark:text-neutral-300">
                <p>Need bios, stills, credits, or specs? Grab the one-pager and assets.</p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a href="#" onClick={(e) => e.preventDefault()}>
                    <Button disabled>
                      Download one-pager (PDF)
                    </Button>
                  </a>
                  <a href="#" onClick={(e) => e.preventDefault()}>
                    <Button variant="outline" disabled>
                      Drive folder
                    </Button>
                  </a>
                </div>
                <p className="mt-3 text-xs text-neutral-500">(Wire these to real files and I’ll enable the buttons.)</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-sm flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="text-neutral-600 dark:text-neutral-400">© {new Date().getFullYear()} {SITE.name}. All rights reserved.</div>
          <div className="flex items-center gap-3 text-neutral-600 dark:text-neutral-400">
            <a className="hover:opacity-80" href="#work">Work</a>
            <a className="hover:opacity-80" href="#services">Services</a>
            <a className="hover:opacity-80" href="#about">About</a>
            <a className="hover:opacity-80" href="#contact">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
