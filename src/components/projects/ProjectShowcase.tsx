"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Layers,
  Lock,
  Maximize2,
  X,
} from "lucide-react";
import { PROJECTS, type Project } from "@/data/portfolio";
import { playSwitch, playTick } from "@/lib/sfx";

export function ProjectShowcase() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [modalProject, setModalProject] = useState<Project | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const dragStartXRef = useRef<number | null>(null);

  const total = PROJECTS.length;
  const prevIndex = (currentIndex - 1 + total) % total;
  const nextIndex = (currentIndex + 1) % total;
  const currentProject = PROJECTS[currentIndex];

  const goPrev = () => {
    playSwitch();
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  };

  const goNext = () => {
    playSwitch();
    setCurrentIndex((prev) => (prev + 1) % total);
  };

  useEffect(() => {
    if (!modalProject) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        playSwitch();
        setModalProject(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [modalProject]);

  const renderCardVisual = (project: Project, priority = false) => {
    const imgSrc = project.images[0];
    const failed = !imgSrc || Boolean(failedImages[imgSrc]);

    return (
      <div className="relative h-full w-full overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-[#1B2559] via-[#131C44] to-[#0A1026] shadow-[0_28px_70px_rgba(0,0,0,0.65)]">
        {!failed && imgSrc ? (
          <Image
            src={imgSrc}
            alt={project.title}
            fill
            priority={priority}
            sizes="(max-width: 768px) 90vw, 560px"
            className="object-cover"
            onError={() =>
              setFailedImages((prev) => ({
                ...prev,
                [imgSrc]: true,
              }))
            }
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <Layers className="h-14 w-14 text-blue-300/60" />
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-[#060B18]/95 via-[#060B18]/30 to-transparent" />

        <div className="absolute top-4 left-4 rounded-full border border-white/15 bg-black/50 px-3 py-1 font-mono text-[10px] font-semibold text-cyan-300 backdrop-blur-md">
          {project.index} · {project.period}
        </div>

        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-left">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-blue-200/80">
            {project.company}
          </p>
          <h3 className="mt-1 font-display text-xl sm:text-2xl font-extrabold text-white">
            {project.title}
          </h3>
        </div>
      </div>
    );
  };

  const modalImg = modalProject?.images[0];
  const modalFallback =
    !modalImg || Boolean(modalImg && failedImages[modalImg]);

  return (
    <section
      id="proyek"
      className="relative mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 md:py-28"
    >
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="font-display text-3xl font-extrabold tracking-tight text-[var(--ink)] sm:text-5xl">
          Proyek pilihan
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--muted)] sm:text-base">
          Sistem nyata dari magang manufaktur, kolaborasi industri, hingga
          aplikasi akademik. Geser atau klik kartu samping untuk berpindah
          proyek.
        </p>
      </motion.div>

      {/* =================================================================== */}
      {/* 3D FAN-DECK / COVERFLOW CAROUSEL (MATCHING 00:26 - 00:28)           */}
      {/* =================================================================== */}
      <div
        onPointerDown={(e) => {
          dragStartXRef.current = e.clientX;
        }}
        onPointerUp={(e) => {
          if (dragStartXRef.current === null) return;
          const delta = e.clientX - dragStartXRef.current;
          dragStartXRef.current = null;
          if (delta > 45) goPrev();
          else if (delta < -45) goNext();
        }}
        className="relative mx-auto mt-12 flex h-[250px] sm:h-[340px] w-full max-w-4xl items-center justify-center select-none touch-pan-y"
      >
        {/* Left Tilted Previous Card */}
        <motion.button
          key={`prev-${PROJECTS[prevIndex].id}`}
          type="button"
          onClick={goPrev}
          aria-label={`Proyek sebelumnya: ${PROJECTS[prevIndex].title}`}
          initial={{ opacity: 0 }}
          animate={{
            opacity: 0.65,
            x: "-44%",
            rotate: -7,
            scale: 0.84,
          }}
          transition={{ type: "spring", stiffness: 260, damping: 26 }}
          className="absolute z-10 aspect-[16/10] w-[72%] sm:w-[58%] cursor-pointer focus-visible:outline-none will-change-transform"
        >
          {renderCardVisual(PROJECTS[prevIndex])}
        </motion.button>

        {/* Right Tilted Next Card */}
        <motion.button
          key={`next-${PROJECTS[nextIndex].id}`}
          type="button"
          onClick={goNext}
          aria-label={`Proyek berikutnya: ${PROJECTS[nextIndex].title}`}
          initial={{ opacity: 0 }}
          animate={{
            opacity: 0.65,
            x: "44%",
            rotate: 7,
            scale: 0.84,
          }}
          transition={{ type: "spring", stiffness: 260, damping: 26 }}
          className="absolute z-10 aspect-[16/10] w-[72%] sm:w-[58%] cursor-pointer focus-visible:outline-none will-change-transform"
        >
          {renderCardVisual(PROJECTS[nextIndex])}
        </motion.button>

        {/* Center Active Front Card */}
        <motion.button
          key={`active-${currentProject.id}`}
          type="button"
          onPointerEnter={() => playTick()}
          onClick={() => {
            playSwitch();
            setModalProject(currentProject);
          }}
          initial={{ opacity: 0.7, scale: 0.92 }}
          animate={{ opacity: 1, x: "0%", rotate: 0, scale: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 28 }}
          className="relative z-20 aspect-[16/10] w-[84%] sm:w-[64%] cursor-pointer focus-visible:outline-none will-change-transform"
        >
          {renderCardVisual(currentProject, true)}
        </motion.button>
      </div>

      {/* Pagination Dots + Arrows */}
      <div className="mt-6 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={goPrev}
          aria-label="Sebelumnya"
          className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card)] text-[var(--muted)] transition-colors hover:border-blue-400/50 hover:text-[var(--ink)] cursor-pointer"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-1.5">
          {PROJECTS.map((proj, idx) => (
            <button
              key={proj.id}
              type="button"
              aria-label={`Pilih ${proj.title}`}
              onClick={() => {
                playSwitch();
                setCurrentIndex(idx);
              }}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                idx === currentIndex
                  ? "w-6 bg-white"
                  : "w-2 bg-slate-500/40 hover:bg-slate-400"
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => {
            playSwitch();
            setModalProject(currentProject);
          }}
          title="Buka detail penuh"
          aria-label="Buka detail penuh"
          className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card)] text-[var(--muted)] transition-colors hover:border-blue-400/50 hover:text-[var(--ink)] cursor-pointer"
        >
          <Maximize2 className="h-3.5 w-3.5" />
        </button>

        <button
          type="button"
          onClick={goNext}
          aria-label="Berikutnya"
          className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card)] text-[var(--muted)] transition-colors hover:border-blue-400/50 hover:text-[var(--ink)] cursor-pointer"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {/* Dynamic Project Summary & 4-Column Architecture Box (00:28) */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentProject.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.22 }}
          className="mx-auto mt-8 max-w-3xl text-center"
        >
          <h3 className="font-display text-2xl font-extrabold text-[var(--ink)] sm:text-3xl">
            {currentProject.title}
          </h3>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[var(--muted)] sm:text-base">
            {currentProject.summary}
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            {currentProject.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[var(--border)] bg-[var(--card)] px-3 py-1 font-mono text-[11px] text-[var(--muted)]"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* 4-Column Spec Box */}
          <div className="mt-6 grid grid-cols-2 gap-4 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 text-left sm:grid-cols-4">
            {currentProject.aside.map((meta) => (
              <div key={meta.k}>
                <p className="text-[11px] text-[var(--muted)]">{meta.k}</p>
                <p className="mt-1 text-xs sm:text-sm font-bold text-[var(--ink)]">
                  {meta.v}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-7">
            <button
              type="button"
              onPointerEnter={() => playTick()}
              onClick={() => {
                playSwitch();
                setModalProject(currentProject);
              }}
              className="inline-flex items-center gap-2 rounded-2xl bg-white px-6 py-3 text-xs font-bold text-slate-950 shadow-lg transition-transform hover:-translate-y-0.5 cursor-pointer"
            >
              <span>Lihat Studi Kasus</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Full Case Study Modal */}
      <AnimatePresence>
        {modalProject ? (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                playSwitch();
                setModalProject(null);
              }}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 14 }}
              transition={{ type: "spring", stiffness: 360, damping: 30 }}
              className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/12 bg-[#0B1325] p-6 text-slate-100 shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <p className="font-mono text-xs text-cyan-300">
                    {modalProject.index} · {modalProject.company} (
                    {modalProject.period})
                  </p>
                  <h3
                    id="project-modal-title"
                    className="mt-1 font-display text-2xl font-extrabold text-white sm:text-3xl"
                  >
                    {modalProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    playSwitch();
                    setModalProject(null);
                  }}
                  aria-label="Tutup modal proyek"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/5 text-slate-300 hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative mt-5 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#101A32]">
                {!modalFallback && modalImg ? (
                  <Image
                    src={modalImg}
                    alt={modalProject.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 640px"
                    className="object-cover"
                    onError={() =>
                      setFailedImages((prev) => ({
                        ...prev,
                        [modalImg]: true,
                      }))
                    }
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center">
                    <Layers className="h-12 w-12 text-blue-400/50" />
                  </div>
                )}
              </div>

              {modalProject.privateNote ? (
                <div className="mt-4 flex items-center gap-2.5 rounded-xl border border-amber-400/25 bg-amber-500/10 px-4 py-2.5 text-xs text-amber-200">
                  <Lock className="h-3.5 w-3.5 shrink-0 text-amber-300" />
                  <span>{modalProject.privateNote}</span>
                </div>
              ) : null}

              <div className="mt-5 space-y-3">
                <div className="rounded-2xl border border-white/8 bg-[#101A32] p-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-blue-300">
                    01 · Masalah
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                    {modalProject.problem}
                  </p>
                </div>
                <div className="rounded-2xl border border-white/8 bg-[#101A32] p-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-cyan-300">
                    02 · Solusi Arsitektur
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                    {modalProject.solution}
                  </p>
                </div>
                <div className="rounded-2xl border border-emerald-400/20 bg-emerald-500/10 p-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-emerald-300">
                    03 · Output
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-white">
                    {modalProject.output}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
