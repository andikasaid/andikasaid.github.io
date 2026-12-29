"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Lock, X } from "lucide-react";
import { PROJECTS, type Project } from "@/data/portfolio";
import { playSwitch, playTick } from "@/lib/sfx";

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
  const showFallback =
    !activeImg || Boolean(activeImg && failedImages[activeImg]);

  return (
    <section
      id="proyek"
      data-bp-tag="PROYEK"
      className="relative mx-auto w-full max-w-6xl px-5 py-24 sm:px-8"
    >
      {/* Asymmetric Editorial Section Header + Hairline Divider */}
      <div className="border-b border-[#23282D] pb-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8B949E]">
          STUDI KASUS &amp; IMPLEMENTASI
        </p>
        <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="font-display text-4xl font-extrabold leading-[0.9] tracking-tight text-[#ECEEEB] sm:text-5xl">
            Proyek
          </h2>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8B949E]">
            {PROJECTS.length} SISTEM TERDOKUMENTASI
          </p>
        </div>
      </div>

      {/* Crisp Ledger Rows */}
      <div className="divide-y divide-[#23282D] border-b border-[#23282D]">
        {PROJECTS.map((project) => (
          <article key={project.id} data-bp-container="">
            <button
              type="button"
              onPointerEnter={() => playTick()}
              onClick={() => handleOpen(project)}
              className="group grid w-full grid-cols-1 gap-4 bg-[#0B0D0E] py-8 text-left transition-colors hover:bg-[#131619] sm:px-4 lg:grid-cols-12 lg:items-start lg:gap-6 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)]"
            >
              {/* Col 1: Index & Period */}
              <div className="flex items-center justify-between lg:col-span-2 lg:flex-col lg:items-start lg:gap-1.5">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                  {project.index}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8B949E]">
                  {project.period}
                </span>
              </div>

              {/* Col 2: Title, Company, Role */}
              <div className="lg:col-span-4">
                <h3 className="font-display text-2xl font-bold leading-[1.05] tracking-tight text-[#ECEEEB] transition-colors group-hover:text-[var(--accent)] sm:text-3xl">
                  {project.title}
                </h3>
                <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#8B949E]">
                  {project.company}
                </p>
              </div>

              {/* Col 3: Summary & Tech Stack */}
              <div className="lg:col-span-5">
                <p className="text-sm leading-relaxed text-[#8B949E]">
                  {project.summary}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-[#23282D] bg-[#131619] px-2 py-0.5 font-mono text-[11px] text-[#ECEEEB]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Col 4: Action Arrow */}
              <div className="hidden lg:col-span-1 lg:flex lg:justify-end">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded border border-[#23282D] bg-[#131619] text-[#8B949E] transition-colors group-hover:border-[var(--accent)] group-hover:text-[var(--accent)]">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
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
              transition={{ duration: 0.18 }}
              onClick={handleClose}
              className="fixed inset-0 bg-black/80"
            />

            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.24, ease: "easeOut" }}
              className="relative z-10 flex h-full w-full max-w-2xl flex-col overflow-y-auto border-l border-[#23282D] bg-[#0B0D0E]"
            >
              <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[#23282D] bg-[#0B0D0E] px-6 py-4">
                <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#8B949E]">
                  <span className="text-[var(--accent)]">
                    {activeProject.index}
                  </span>
                  <span>/</span>
                  <span>{activeProject.company}</span>
                </div>
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Tutup detail proyek"
                  className="inline-flex h-8 w-8 items-center justify-center rounded border border-[#23282D] bg-[#131619] text-[#8B949E] transition-colors hover:border-[var(--accent)] hover:text-[#ECEEEB] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-6 p-6 sm:p-8">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8B949E]">
                    {activeProject.role} · {activeProject.period}
                  </p>
                  <h3
                    id="case-study-title"
                    className="mt-2 font-display text-3xl font-extrabold leading-[0.95] tracking-tight text-[#ECEEEB] sm:text-4xl"
                  >
                    {activeProject.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#8B949E]">
                    {activeProject.summary}
                  </p>
                </div>

                {/* Preview Image */}
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg border border-[#23282D] bg-[#131619]">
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
                    <div className="flex h-full w-full flex-col items-start justify-end p-6">
                      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8B949E]">
                        DOKUMENTASI VISUAL TIDAK PUBLIK
                      </p>
                      <p className="mt-1 font-display text-xl font-bold text-[#ECEEEB]">
                        {activeProject.title}
                      </p>
                    </div>
                  )}
                </div>

                {/* Metadata Grid */}
                <div className="grid grid-cols-2 border-t border-l border-[#23282D] sm:grid-cols-4">
                  {activeProject.aside.map((meta) => (
                    <div
                      key={meta.k}
                      className="border-r border-b border-[#23282D] bg-[#131619] p-3.5"
                    >
                      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8B949E]">
                        {meta.k}
                      </p>
                      <p
                        className={`mt-1 text-xs font-semibold ${
                          meta.accent
                            ? "text-[var(--accent)]"
                            : "text-[#ECEEEB]"
                        }`}
                      >
                        {meta.v}
                      </p>
                    </div>
                  ))}
                </div>

                {/* NDA Note */}
                {activeProject.privateNote ? (
                  <div className="flex items-center gap-3 rounded-md border border-[#23282D] bg-[#131619] px-4 py-3">
                    <Lock className="h-3.5 w-3.5 shrink-0 text-[#8B949E]" />
                    <p className="font-mono text-xs text-[#8B949E]">
                      {activeProject.privateNote}
                    </p>
                  </div>
                ) : null}

                {/* Masalah / Solusi / Output */}
                <div className="divide-y divide-[#23282D] rounded-lg border border-[#23282D] bg-[#131619]">
                  <div className="p-5">
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8B949E]">
                      01 / MASALAH
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#ECEEEB]">
                      {activeProject.problem}
                    </p>
                  </div>

                  <div className="p-5">
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8B949E]">
                      02 / SOLUSI
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#ECEEEB]">
                      {activeProject.solution}
                    </p>
                  </div>

                  <div className="p-5">
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
                      03 / OUTPUT
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#ECEEEB]">
                      {activeProject.output}
                    </p>
                  </div>
                </div>

                {/* Tags */}
                <div>
                  <p className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#8B949E]">
                    STACK
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {activeProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-[#23282D] bg-[#131619] px-2.5 py-1 font-mono text-xs text-[#ECEEEB]"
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
