"use client";

import { useState, type ElementType } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Spotlight } from "@/components/aceternity/Spotlight";
import { AnimatedCard } from "@/components/aceternity/AnimatedCard";
import { SparklesCore } from "@/components/aceternity/SparklesCore";
import {
  ShieldCheck,
  Database,
  Layout,
  ExternalLink,
  FolderGit2,
  Mail,
  Sparkles,
  GraduationCap,
  Compass,
  FileCheck2,
  SearchCode,
} from "lucide-react";

type ProjectItem = {
  title: string;
  desc: string;
  details: string;
  tech: string[];
  repoUrl: string;
  icon: ElementType;
};

type FeatureItem = {
  title: string;
  desc: string;
  icon: ElementType;
  cardStyle: string;
  iconBoxStyle: string;
};

const projects: ProjectItem[] = [
  {
    title: "Sistem Autentikasi & Proteksi Halaman",
    desc: "Aplikasi fullstack Next.js 16 dengan fitur register, login, manajemen sesi terenkripsi, dan halaman profil mahasiswa terproteksi.",
    details:
      "Dibangun menggunakan Next.js 16 App Router, Prisma ORM, dan database MySQL. Mendukung validasi NIM mahasiswa, proteksi rute dashboard/profil menggunakan middleware proxy, serta hashing password yang aman.",
    tech: ["Next.js 16", "Prisma ORM", "MySQL", "TypeScript"],
    repoUrl: "https://github.com/2406033-Faisal/praktikum-web-2026-/tree/p-8",
    icon: ShieldCheck,
  },
  {
    title: "Aplikasi CRUD Data Mahasiswa",
    desc: "Sistem manajemen data akademik (Create, Read, Update, Delete) terintegrasi penuh dengan database MySQL.",
    details:
      "Memungkinkan pengelolaan data mahasiswa secara real-time melalui REST API Next.js, dilengkapi antarmuka responsif menggunakan Tailwind CSS dan validasi input sisi klien maupun server.",
    tech: ["Next.js", "MySQL", "REST API", "Tailwind CSS"],
    repoUrl: "https://github.com/2406033-Faisal/praktikum-web-2026-/tree/p-7",
    icon: Database,
  },
  {
    title: "Eksplorasi UI Modern & Animasi Interaktif",
    desc: "Antarmuka web bertema gelap dengan efek sorotan Spotlight, kartu animasi Motion, dan komponen aksesibel.",
    details:
      "Menggabungkan paradigma copy-paste component dari shadcn/ui dengan efek visual ala Aceternity UI serta pustaka animasi deklaratif Motion dan ikon vektor Lucide React.",
    tech: ["shadcn/ui", "Motion", "Lucide React", "Tailwind"],
    repoUrl: "https://github.com/2406033-Faisal",
    icon: Layout,
  },
];

const skills = [
  "Next.js 16",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Prisma ORM",
  "MySQL",
  "shadcn/ui",
  "Motion",
  "Git & GitHub",
];

const features: FeatureItem[] = [
  {
    title: "Fullstack Web Development",
    desc: "Membangun aplikasi web end-to-end menggunakan Next.js 16 App Router, TypeScript, dan sistem autentikasi terproteksi.",
    icon: Sparkles,
    cardStyle:
      "from-sky-950/70 via-slate-950 to-slate-950 border-sky-500/20 hover:border-sky-500/50",
    iconBoxStyle: "bg-sky-500/15 border-sky-500/30 text-sky-300",
  },
  {
    title: "Database & REST API Design",
    desc: "Perancangan skema database relasional MySQL menggunakan Prisma ORM serta integrasi REST API yang terstruktur.",
    icon: Compass,
    cardStyle:
      "from-rose-950/70 via-slate-950 to-slate-950 border-rose-500/20 hover:border-rose-500/50",
    iconBoxStyle: "bg-rose-500/15 border-rose-500/30 text-rose-300",
  },
  {
    title: "Modern & Interactive UI",
    desc: "Antarmuka responsif dan aksesibel dengan Tailwind CSS, komponen shadcn/ui, serta micro-interactions berbasis Motion.",
    icon: FileCheck2,
    cardStyle:
      "from-emerald-950/70 via-slate-950 to-slate-950 border-emerald-500/20 hover:border-emerald-500/50",
    iconBoxStyle: "bg-emerald-500/15 border-emerald-500/30 text-emerald-300",
  },
  {
    title: "Clean Architecture & Code Structure",
    desc: "Penerapan struktur folder modular, konvensi penamaan tipe TypeScript yang ketat, serta aturan komponen yang konsisten.",
    icon: SearchCode,
    cardStyle:
      "from-indigo-950/80 via-[#090d1e] to-[#060814] border-indigo-500/25 hover:border-indigo-400/50",
    iconBoxStyle: "bg-indigo-500/15 border-indigo-400/30 text-indigo-300",
  },
];

export default function HomePage() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 relative overflow-hidden selection:bg-sky-500/30">
      {/* Efek Spotlight ala Aceternity UI */}
      <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="#38bdf8" />

      {/* Efek Partikel Interaktif Mengikuti Mouse */}
      <div className="fixed inset-0 pointer-events-none z-[1]">
        <SparklesCore
          particleColor="#38bdf8"
          particleDensity={80}
          minSize={1.2}
          maxSize={2.8}
          speed={0.4}
        />
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-slate-950/70 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2 font-bold text-lg tracking-tight">
            <span>
              Faisal<span className="text-sky-400">.dev</span>
            </span>
          </a>

          <div className="flex items-center gap-3">
            <a
              href="https://github.com/2406033-Faisal"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                variant="outline"
                size="sm"
                className="border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-800 hover:text-white"
              >
                <FolderGit2 className="w-4 h-4 mr-2 text-sky-400" />
                GitHub Profil
              </Button>
            </a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-5xl mx-auto px-6 py-20 space-y-24">
        {/* Hero Section */}
        <section className="text-center max-w-2xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-medium">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Teknik Informatika • Institut Teknologi Garut</span>
          </div>

          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-b from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
            Halo, Saya Cecep Faisal Ahmad - Web Developer & Informatics Student
          </h1>

          <p className="text-slate-400 text-base md:text-lg leading-relaxed">
            Membangun aplikasi web fullstack yang cepat, aman, dan interaktif menggunakan
            ekosistem Next.js 16, Tailwind CSS, shadcn/ui, dan Motion.
          </p>

          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <a href="#proyek">
              <Button className="bg-sky-500 hover:bg-sky-600 text-slate-950 font-semibold">
                <Sparkles className="w-4 h-4 mr-2" />
                Lihat Karya Proyek
              </Button>
            </a>
            <a href="mailto:2406033@itg.ac.id">
              <Button
                variant="outline"
                className="border-slate-700 bg-slate-900/50 text-slate-200 hover:bg-slate-800"
              >
                <Mail className="w-4 h-4 mr-2" />
                Hubungi Saya
              </Button>
            </a>
          </div>
        </section>

        {/* Tech Stack Section */}
        <section className="space-y-4 text-center">
          <p className="text-xs uppercase tracking-widest text-slate-500 font-semibold">
            Teknologi yang Digunakan
          </p>
          <div className="flex flex-wrap justify-center gap-2 max-w-2xl mx-auto">
            {skills.map((skill) => (
              <Badge
                key={skill}
                variant="secondary"
                className="bg-slate-900/80 border border-slate-800 text-slate-300 px-3 py-1 text-xs hover:border-sky-500/40 transition-colors"
              >
                {skill}
              </Badge>
            ))}
          </div>
        </section>

        {/* Feature Cards Section (4 Kartu Fokus Keahlian) */}
        <section className="space-y-6">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-100 max-w-lg leading-snug">
            Fokus Keahlian &amp; Pengembangan Web
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feat, idx) => {
              const IconComp = feat.icon;
              return (
                <AnimatedCard key={feat.title} delay={idx * 0.1}>
                  <div
                    className={`relative overflow-hidden h-full min-h-[260px] rounded-2xl border bg-gradient-to-br p-6 flex flex-col justify-between transition-colors ${feat.cardStyle}`}
                  >
                    {/* Latar Grid Tipis */}
                    <div
                      className="pointer-events-none absolute inset-0 opacity-20"
                      style={{
                        backgroundImage:
                          "linear-gradient(to right, rgba(148,163,184,0.15) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.15) 1px, transparent 1px)",
                        backgroundSize: "36px 36px",
                      }}
                    />

                    {/* Garis-garis Aksen Warna */}
                    <span className="pointer-events-none absolute top-6 left-20 h-[2px] w-10 bg-sky-400/50 rounded-full" />
                    <span className="pointer-events-none absolute top-4 left-1/2 h-14 w-[2px] bg-gradient-to-b from-amber-400/60 via-rose-500/60 to-transparent rounded-full" />
                    <span className="pointer-events-none absolute bottom-28 left-12 h-[2px] w-12 bg-cyan-400/40 rounded-full" />

                    {/* Watermark Ikon Besar Transparan di Pojok Kanan Atas */}
                    <IconComp className="pointer-events-none absolute -right-4 -top-4 w-36 h-36 text-indigo-300/[0.06] stroke-[1.25]" />

                    {/* Kotak Ikon dengan Ring Luar Putus-putus */}
                    <div className="relative z-10 w-fit rounded-2xl border border-dashed border-indigo-400/25 p-1.5">
                      <div
                        className={`w-11 h-11 rounded-xl border flex items-center justify-center ${feat.iconBoxStyle}`}
                      >
                        <IconComp className="w-5 h-5" />
                      </div>
                    </div>

                    {/* Teks Judul & Deskripsi */}
                    <div className="relative z-10 space-y-2 pt-12">
                      <h3 className="text-base font-semibold text-slate-100">
                        {feat.title}
                      </h3>
                      <p className="text-sm text-slate-400 leading-relaxed">
                        {feat.desc}
                      </p>
                    </div>
                  </div>
                </AnimatedCard>
              );
            })}
          </div>
        </section>

        {/* Grid Proyek Unggulan */}
        <section id="proyek" className="space-y-6 scroll-mt-24">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-2xl font-bold text-slate-100">Proyek Unggulan</h2>
              <p className="text-sm text-slate-400">
                Kumpulan proyek pengembangan web selama praktikum semester 5
              </p>
            </div>
            <span className="text-xs text-slate-500">
              Klik Detail Proyek untuk melihat spesifikasi
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {projects.map((item, idx) => {
              const IconComponent = item.icon;
              return (
                <AnimatedCard key={item.title} delay={idx * 0.1}>
                  <Card className="bg-slate-900/70 border-slate-800 text-slate-100 h-full flex flex-col justify-between hover:border-sky-500/50 transition-colors">
                    <CardHeader>
                      <div className="w-10 h-10 rounded-lg bg-sky-500/10 border border-sky-500/20 flex items-center justify-center mb-3">
                        <IconComponent className="w-5 h-5 text-sky-400" />
                      </div>
                      <CardTitle className="text-lg">{item.title}</CardTitle>
                      <CardDescription className="text-slate-400 text-sm">
                        {item.desc}
                      </CardDescription>
                    </CardHeader>

                    <CardContent>
                      <div className="flex flex-wrap gap-1.5">
                        {item.tech.map((t) => (
                          <Badge
                            key={t}
                            variant="outline"
                            className="border-slate-700 text-slate-300 text-xs"
                          >
                            {t}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>

                    <CardFooter>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setSelectedProject(item)}
                        className="w-full justify-between text-sky-400 hover:text-sky-300 hover:bg-slate-800/60 cursor-pointer"
                      >
                        Detail Proyek
                        <ExternalLink className="w-4 h-4" />
                      </Button>
                    </CardFooter>
                  </Card>
                </AnimatedCard>
              );
            })}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-slate-800/80 py-8 text-center text-xs text-slate-500">
        <p>© 2026 Cecep Faisal Ahmad (2406033) • Dibangun dengan Next.js 16, shadcn/ui & Motion</p>
      </footer>

      {/* Modal Detail Proyek */}
      <Dialog
        open={!!selectedProject}
        onOpenChange={(open: boolean) => !open && setSelectedProject(null)}
      >
        <DialogContent className="bg-slate-900 border-slate-800 text-slate-100">
          {selectedProject && (
            <>
              <DialogHeader>
                <DialogTitle className="text-xl text-sky-400">
                  {selectedProject.title}
                </DialogTitle>
                <DialogDescription className="text-slate-300 pt-2 leading-relaxed">
                  {selectedProject.details}
                </DialogDescription>
              </DialogHeader>

              <div className="flex flex-wrap gap-1.5 py-2">
                {selectedProject.tech.map((t) => (
                  <Badge
                    key={t}
                    variant="outline"
                    className="border-slate-700 text-slate-300 text-xs"
                  >
                    {t}
                  </Badge>
                ))}
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <a
                  href={selectedProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button className="bg-sky-500 hover:bg-sky-600 text-slate-950 font-semibold">
                    <FolderGit2 className="w-4 h-4 mr-2" />
                    Buka di GitHub
                  </Button>
                </a>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}