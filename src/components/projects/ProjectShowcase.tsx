"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Lock,
  Terminal,
  Wrench,
  X,
} from "lucide-react";
import { PROJECTS, type Project } from "@/data/portfolio";
import { playSwitch, playTick } from "@/lib/sfx";

const CATEGORY_LABELS: Record<Project["category"], string> = {
  data: "DATA & DSS",
  web: "WEB SYSTEM",
  mobile: "MOBILE & BOT",
};

export function ProjectShowcase() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!activeProject) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        playSwitch();
        setActiveProject(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeProject]);

  const handleOpen = (project: Project) => {
    playSwitch();
    setActiveProject(project);
  };

  const handleClose = () => {
    playSwitch();
    setActiveProject(null);
  };

  const activeImg = activeProject?.images[0];
  const showFallback = !activeImg || Boolean(activeImg && failedImages[activeImg]);

  return (
    <section
      id="proyek"
      data-bp-tag="SEC.01 // PROJECT_SHOWCASE"
      className="relative mx-auto w-full max-w-6xl px-5 py-24 sm:px-8"
    >
      <div className="mb-14 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
            01 // SELECTED WORKS
          </p>
          <h2 className="mt-2 font-display text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
            Sistem yang Sudah Dibangun
          </h2>
        </div>
        <p className="max-w-sm text-sm text-[var(--muted)]">
          Klik kartu proyek untuk membuka spesifikasi arsitektur, alur{" "}
          <span className="text-[var(--ink)] font-medium">
            Masalah → Solusi → Output
          </span>
          , serta konteks implementasi.
        </p>
      </div>

      <div className="relative flex flex-col gap-8 pb-8">
        {PROJECTS.map((project, idx) => (
          <article
            key={project.id}
            data-bp-container=""
            style={{ top: `${76 + idx * 18}px` }}
            className="sticky"
          >
            <button
              type="button"
              onPointerEnter={() => playTick()}
              onClick={() => handleOpen(project)}
              className="group relative w-full rounded-2xl border border-[var(--border)] bg-[#131619] p-6 sm:p-9 text-left transition-[transform,border-color] duration-200 hover:-translate-y-1 hover:border-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] shadow-[0_-8px_30px_rgba(0,0,0,0.45)] cursor-pointer"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
                <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
                  <span className="rounded bg-[var(--bg)] px-2 py-0.5 font-bold text-[var(--accent)] border border-[var(--border)]">
                    #{project.index}
                  </span>
                  <span className="text-[var(--muted)]">
                    {CATEGORY_LABELS[project.category]}
                  </span>
                  <span className="text-[var(--border)]">/</span>
                  <span className="text-[var(--ink)]/90">{project.company}</span>
                </div>

                <div className="flex items-center gap-2 font-mono text-xs">
                  {project.featured ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent)]/40 bg-[var(--accent)]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[var(--accent)]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                      FEATURED
                    </span>
                  ) : null}
                  <span className="text-[var(--muted)]">{project.period}</span>
                </div>
              </div>

              <div className="mt-6 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-[var(--muted)]">
                    {project.role}
                  </p>
                  <h3 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-[var(--ink)] transition-colors group-hover:text-[var(--accent)] sm:text-4xl md:text-5xl">
                    {project.title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-[var(--muted)]">
                    {project.summary}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-[var(--border)] bg-[var(--bg)]/80 px-2.5 py-1 font-mono text-xs text-[var(--ink)]/85 transition-colors group-hover:border-[var(--accent)]/35"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2 self-start md:self-end font-mono text-xs font-semibold uppercase tracking-wider text-[var(--muted)] group-hover:text-[var(--accent)]">
                  <span>Studi Kasus</span>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-[var(--accent)]">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </button>
          </article>
        ))}
      </div>

      {/* Slide-over Case Study Drawer */}
      <AnimatePresence>
        {activeProject ? (
          <div
            className="fixed inset-0 z-50 flex justify-end"
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={handleClose}
              className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            />

            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 340, damping: 34 }}
              className="relative z-10 flex h-full w-full max-w-2xl flex-col overflow-y-auto border-l border-[var(--border)] bg-[#0E1113] shadow-2xl"
            >
              <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[var(--border)] bg-[#0E1113]/90 px-6 py-4 backdrop-blur-md">
                <div className="flex items-center gap-2 font-mono text-xs">
                  <span className="text-[var(--accent)] font-bold">
                    CASE//{activeProject.index}
                  </span>
                  <span className="text-[var(--muted)]">·</span>
                  <span className="text-[var(--muted)]">
                    {activeProject.company}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Tutup studi kasus"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--ink)] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="p-6 sm:p-8 space-y-7">
                <div>
                  <h3
                    id="case-study-title"
                    className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--ink)]"
                  >
                    {activeProject.title}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base leading-relaxed text-[var(--muted)]">
                    {activeProject.summary}
                  </p>
                </div>

                {/* Preview Image with Clean Schematic Fallback */}
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
                  {!showFallback && activeImg ? (
                    <Image
                      src={activeImg}
                      alt={activeProject.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 672px"
                      className="object-cover"
                      onError={() =>
                        setFailedImages((prev) => ({
                          ...prev,
                          [activeImg]: true,
                        }))
                      }
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[radial-gradient(circle_at_top,#1a2228,#0e1113)] p-6 text-center">
                      <Terminal className="h-8 w-8 text-[var(--accent)]" />
                      <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent)]">
                        SYSTEM SCHEMATIC // {activeProject.index}
                      </p>
                      <p className="font-display text-xl font-bold text-[var(--ink)]">
                        {activeProject.title}
                      </p>
                      <p className="font-mono text-[11px] text-[var(--muted)]">
                        {activeProject.tags.join(" · ")}
                      </p>
                    </div>
                  )}
                </div>

                {/* NDA / Private Note Badge */}
                {activeProject.privateNote ? (
                  <div className="flex items-start gap-3 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs text-amber-200">
                    <Lock className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                    <div>
                      <p className="font-mono font-semibold uppercase tracking-wider text-amber-300">
                        CONFIDENTIAL / NDA NOTICE
                      </p>
                      <p className="mt-0.5 text-amber-200/90">
                        {activeProject.privateNote}
                      </p>
                    </div>
                  </div>
                ) : null}

                {/* Aside Metadata Grid */}
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {activeProject.aside.map((meta) => (
                    <div
                      key={meta.k}
                      className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3"
                    >
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--muted)]">
                        {meta.k}
                      </p>
                      <p
                        className={`mt-1 text-xs sm:text-sm font-semibold ${
                          meta.accent
                            ? "text-[var(--accent)]"
                            : "text-[var(--ink)]"
                        }`}
                      >
                        {meta.v}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Masalah -> Solusi -> Output */}
                <div className="space-y-4">
                  <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
                    <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-rose-400">
                      <Cpu className="h-4 w-4" />
                      <span>01 · Masalah</span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink)]/90">
                      {activeProject.problem}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
                    <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                      <Wrench className="h-4 w-4" />
                      <span>02 · Solusi Arsitektur</span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink)]/90">
                      {activeProject.solution}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[var(--accent)]/35 bg-[var(--accent)]/8 p-5">
                    <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                      <CheckCircle2 className="h-4 w-4" />
                      <span>03 · Output & Dampak</span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink)]">
                      {activeProject.output}
                    </p>
                  </div>
                </div>

                {/* Tech Tags */}
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-[var(--muted)] mb-2.5">
                    Teknologi & Instrumen
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {activeProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-1 font-mono text-xs text-[var(--ink)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.aside>
          </div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
