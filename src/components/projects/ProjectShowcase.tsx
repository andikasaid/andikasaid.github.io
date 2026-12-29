"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "motion/react";
import { ArrowUpRight, Lock, X } from "lucide-react";
import { PROJECTS, type Project } from "@/data/portfolio";
import { playSwitch, playTick } from "@/lib/sfx";

export function ProjectShowcase() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [hoveredProject, setHoveredProject] = useState<Project | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  // Cursor-tracked floating preview coordinates (GPU spring transform)
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const smoothX = useSpring(cursorX, { stiffness: 320, damping: 28, mass: 0.5 });
  const smoothY = useSpring(cursorY, { stiffness: 320, damping: 28, mass: 0.5 });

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
    setHoveredProject(null);
    setActiveProject(project);
  };

  const handleClose = () => {
    playSwitch();
    setActiveProject(null);
  };

  const handlePointerMoveList = (e: React.PointerEvent<HTMLDivElement>) => {
    cursorX.set(e.clientX + 24);
    cursorY.set(e.clientY - 110);
  };

  const activeImg = activeProject?.images[0];
  const showFallback =
    !activeImg || Boolean(activeImg && failedImages[activeImg]);

  const hoveredImg = hoveredProject?.images[0];
  const hoveredFallback =
    !hoveredImg || Boolean(hoveredImg && failedImages[hoveredImg]);

  return (
    <section
      id="proyek"
      data-bp-tag="PROYEK"
      className="relative mx-auto w-full max-w-6xl px-5 py-24 sm:px-8"
    >
      {/* Asymmetric Editorial Section Header + Animated Hairline */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative pb-6"
      >
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8B949E]">
          STUDI KASUS &amp; IMPLEMENTASI
        </p>
        <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="font-display text-4xl font-extrabold leading-[0.9] tracking-tight text-[#ECEEEB] sm:text-5xl">
            Proyek
          </h2>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8B949E]">
            ARSIP SISTEM TERPILIH
          </p>
        </div>
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="absolute right-0 bottom-0 left-0 h-px origin-left bg-[#23282D]"
        />
      </motion.div>

      {/* Interactive Ledger Rows + Floating Preview Trigger */}
      <div
        onPointerMove={handlePointerMoveList}
        onPointerLeave={() => setHoveredProject(null)}
        className="divide-y divide-[#23282D] border-b border-[#23282D]"
      >
        {PROJECTS.map((project, idx) => {
          const isHovered = hoveredProject?.id === project.id;
          return (
            <motion.article
              key={project.id}
              data-bp-container=""
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.45,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative"
            >
              {/* Animated Surgical Left Indicator Bar */}
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute top-0 bottom-0 left-0 w-[2px] origin-top bg-[var(--accent)] transition-transform duration-200 ${
                  isHovered ? "scale-y-100" : "scale-y-0"
                }`}
              />

              <button
                type="button"
                onPointerEnter={(e) => {
                  playTick();
                  if (e.pointerType === "mouse") {
                    cursorX.set(e.clientX + 24);
                    cursorY.set(e.clientY - 110);
                    setHoveredProject(project);
                  }
                }}
                onClick={() => handleOpen(project)}
                className="group grid w-full grid-cols-1 gap-4 bg-[#0B0D0E] py-8 text-left transition-colors duration-200 hover:bg-[#131619] sm:px-5 lg:grid-cols-12 lg:items-start lg:gap-6 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)]"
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

                {/* Col 2: Title, Company */}
                <div className="lg:col-span-4">
                  <h3 className="font-display text-2xl font-bold leading-[1.05] tracking-tight text-[#ECEEEB] transition-[transform,color] duration-200 group-hover:translate-x-1.5 group-hover:text-[var(--accent)] sm:text-3xl will-change-transform">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#8B949E]">
                    {project.company}
                  </p>
                </div>

                {/* Col 3: Summary & Tech Stack */}
                <div className="lg:col-span-5">
                  <p className="text-sm leading-relaxed text-[#8B949E] transition-colors duration-200 group-hover:text-[#ECEEEB]/85">
                    {project.summary}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-[#23282D] bg-[#131619] px-2 py-0.5 font-mono text-[11px] text-[#ECEEEB] transition-colors duration-200 group-hover:border-[var(--accent)]/40"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Col 4: Kinetic Arrow */}
                <div className="hidden lg:col-span-1 lg:flex lg:justify-end">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded border border-[#23282D] bg-[#131619] text-[#8B949E] transition-all duration-200 group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-[#0B0D0E]">
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </button>
            </motion.article>
          );
        })}
      </div>

      {/* Desktop Floating Cursor-Tracked Project Preview Window */}
      <AnimatePresence>
        {hoveredProject && !activeProject ? (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            style={{ x: smoothX, y: smoothY }}
            className="pointer-events-none fixed top-0 left-0 z-30 hidden w-72 overflow-hidden rounded-lg border border-[#23282D] bg-[#131619] shadow-2xl lg:block will-change-transform"
          >
            <div className="flex items-center justify-between border-b border-[#23282D] bg-[#0B0D0E] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em]">
              <span className="text-[var(--accent)]">
                {`${hoveredProject.index} / PREVIEW`}
              </span>
              <span className="text-[#8B949E]">{hoveredProject.role}</span>
            </div>
            <div className="relative aspect-[16/10] w-full bg-[#0B0D0E]">
              {!hoveredFallback && hoveredImg ? (
                <Image
                  src={hoveredImg}
                  alt={hoveredProject.title}
                  fill
                  sizes="288px"
                  className="object-cover"
                  onError={() =>
                    setFailedImages((prev) => ({
                      ...prev,
                      [hoveredImg]: true,
                    }))
                  }
                />
              ) : (
                <div className="flex h-full w-full flex-col justify-end p-4">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8B949E]">
                    {hoveredProject.company}
                  </span>
                  <span className="mt-1 font-display text-base font-bold text-[#ECEEEB]">
                    {hoveredProject.title}
                  </span>
                </div>
              )}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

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
              className="fixed inset-0 bg-black/80"
            />

            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 360, damping: 34 }}
              className="relative z-10 flex h-full w-full max-w-2xl flex-col overflow-y-auto border-l border-[#23282D] bg-[#0B0D0E]"
            >
              <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[#23282D] bg-[#0B0D0E]/95 px-6 py-4 backdrop-blur-md">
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

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.08 }}
                className="space-y-6 p-6 sm:p-8"
              >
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
              </motion.div>
            </motion.aside>
          </div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
