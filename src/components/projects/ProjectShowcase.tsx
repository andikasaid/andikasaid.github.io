"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion } from "motion/react";
import { Lock, X } from "lucide-react";
import { PROJECTS, type Project } from "@/data/portfolio";
import { playSwitch, playTick } from "@/lib/sfx";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

// Asymmetric editorial 12-column choreography matching Works.tsx
const CARD_LAYOUTS = [
  "lg:col-span-7",
  "lg:col-span-5 lg:mt-28",
  "lg:col-span-5",
  "lg:col-span-7 lg:-mt-12",
  "lg:col-span-8 lg:mt-16",
] as const;

const CARD_ASPECTS = [
  "aspect-[16/11]",
  "aspect-[4/3]",
  "aspect-[4/3]",
  "aspect-[16/10]",
  "aspect-[16/10]",
] as const;

export function ProjectShowcase() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useGSAP(
    () => {
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reducedMotion) return;

      const items = gsap.utils.toArray<HTMLElement>("[data-work-item]");
      items.forEach((el) => {
        gsap.fromTo(
          el,
          { y: 44, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.95,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 84%",
              once: true,
            },
          }
        );
      });
    },
    { scope: sectionRef }
  );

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
      ref={sectionRef}
      className="relative border-t border-[#0a0a0a]/10 bg-[#f2f0e9] px-6 py-28 md:px-10 md:py-40"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Editorial Header Row */}
        <div className="mb-16 flex flex-col justify-between gap-4 md:mb-24 md:flex-row md:items-end">
          <div>
            <p className="micro-label mb-4">03 — Proyek</p>
            <h2
              style={{ fontSize: "clamp(38px, 5.8vw, 92px)" }}
              className="font-display font-medium leading-[0.98] tracking-tight text-[#0a0a0a]"
            >
              Lima sistem,
              <br />
              <span className="font-normal italic">lima solusi nyata.</span>
            </h2>
          </div>
          <p className="micro-label hidden md:block">MMXXIV — MMXXVI</p>
        </div>

        {/* Asymmetric 12-Column Staggered Specimen Grid */}
        <div className="grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2 lg:grid-cols-12">
          {PROJECTS.map((project, idx) => {
            const imgSrc = project.images[0];
            const isFailed = !imgSrc || Boolean(failedImages[imgSrc]);
            const colClass = CARD_LAYOUTS[idx % CARD_LAYOUTS.length];
            const aspectClass = CARD_ASPECTS[idx % CARD_ASPECTS.length];

            return (
              <article
                key={project.id}
                data-work-item=""
                data-bp-container=""
                className={`${colClass} pb-4`}
              >
                <button
                  type="button"
                  data-hover=""
                  onPointerEnter={() => playTick()}
                  onClick={() => handleOpen(project)}
                  className="group block w-full text-left focus-visible:outline-none"
                >
                  {/* Warm Paper Specimen Frame with Cobalt Offset Outline on Hover */}
                  <div className="work-frame border border-[#0a0a0a]/15 bg-[#fbfaf6]">
                    <div
                      className={`relative w-full overflow-hidden ${aspectClass}`}
                    >
                      {!isFailed && imgSrc ? (
                        <Image
                          src={imgSrc}
                          alt={project.title}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 720px"
                          className="object-cover grayscale contrast-95 opacity-80 transition-all duration-500 ease-out group-hover:scale-[1.02] group-hover:grayscale-0 group-hover:contrast-105 group-hover:opacity-100"
                          onError={() =>
                            setFailedImages((prev) => ({
                              ...prev,
                              [imgSrc]: true,
                            }))
                          }
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col justify-between p-8">
                          <span className="micro-label">{project.index}</span>
                          <span className="font-display text-5xl italic text-[#0a0a0a]/20">
                            {project.title}
                          </span>
                          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#0a0a0a]/45">
                            {project.tags.join(" · ")}
                          </span>
                        </div>
                      )}

                      {/* Subtle top-left index tag */}
                      <div className="absolute top-3 left-3 border border-[#0a0a0a]/15 bg-[#fbfaf6]/90 px-2 py-0.5 font-mono text-[10px] tracking-[0.2em] text-[#0a0a0a]">
                        {project.index}
                      </div>
                    </div>
                  </div>

                  {/* Below-Frame Editorial Caption */}
                  <div className="mt-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                    <div className="flex flex-wrap items-baseline gap-3">
                      <h3 className="font-display text-2xl font-medium tracking-tight text-[#0a0a0a] transition-colors group-hover:text-[#2438e8]">
                        {project.title}
                      </h3>
                      <span className="font-mono text-[11px] text-[#0a0a0a]/50">
                        /{project.company}/
                      </span>
                    </div>
                    <span className="micro-label">
                      {project.tags.slice(0, 3).join(" · ")}
                    </span>
                  </div>

                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#0a0a0a]/65">
                    {project.summary}
                  </p>
                </button>
              </article>
            );
          })}
        </div>
      </div>

      {/* Editorial Rice-Paper Case Study Drawer */}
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
              transition={{ duration: 0.22 }}
              onClick={handleClose}
              className="fixed inset-0 bg-[#0a0a0a]/45 backdrop-blur-[2px]"
            />

            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 340, damping: 34 }}
              className="relative z-10 flex h-full w-full max-w-2xl flex-col overflow-y-auto border-l border-[#0a0a0a]/15 bg-[#f2f0e9] text-[#0a0a0a]"
            >
              <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[#0a0a0a]/15 bg-[#f2f0e9]/90 px-6 py-4 backdrop-blur-md">
                <span className="micro-label">
                  {activeProject.index} — {activeProject.company}
                </span>
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Tutup studi kasus"
                  className="inline-flex h-8 w-8 items-center justify-center border border-[#0a0a0a]/20 bg-[#fbfaf6] text-[#0a0a0a] transition-colors hover:border-[#2438e8] hover:text-[#2438e8]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-7 p-6 sm:p-10">
                <div>
                  <p className="micro-label">
                    {activeProject.role} · {activeProject.period}
                  </p>
                  <h3
                    id="case-study-title"
                    className="mt-2 font-display text-4xl font-medium leading-tight tracking-tight text-[#0a0a0a]"
                  >
                    {activeProject.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#0a0a0a]/70">
                    {activeProject.summary}
                  </p>
                </div>

                <div className="relative aspect-[16/9] w-full overflow-hidden border border-[#0a0a0a]/15 bg-[#fbfaf6]">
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
                    <div className="flex h-full w-full flex-col justify-end p-6">
                      <span className="micro-label">ARSIP INTERNAL</span>
                      <span className="mt-1 font-display text-2xl italic">
                        {activeProject.title}
                      </span>
                    </div>
                  )}
                </div>

                {/* Hairline Metadata Grid (gap-px pattern) */}
                <div className="grid grid-cols-2 gap-px border border-[#0a0a0a]/15 bg-[#0a0a0a]/15 sm:grid-cols-4">
                  {activeProject.aside.map((meta) => (
                    <div key={meta.k} className="bg-[#fbfaf6] p-3.5">
                      <p className="micro-label">{meta.k}</p>
                      <p className="mt-1 text-xs font-semibold text-[#0a0a0a]">
                        {meta.v}
                      </p>
                    </div>
                  ))}
                </div>

                {activeProject.privateNote ? (
                  <div className="flex items-center gap-3 border border-[#0a0a0a]/15 bg-[#fbfaf6] px-4 py-3">
                    <Lock className="h-3.5 w-3.5 shrink-0 text-[#2438e8]" />
                    <p className="font-mono text-xs text-[#0a0a0a]/70">
                      {activeProject.privateNote}
                    </p>
                  </div>
                ) : null}

                {/* Masalah / Solusi / Output */}
                <div className="grid grid-cols-1 gap-px border border-[#0a0a0a]/15 bg-[#0a0a0a]/15">
                  <div className="bg-[#fbfaf6] p-5">
                    <p className="micro-label">01 · Masalah</p>
                    <p className="mt-2 text-sm leading-relaxed text-[#0a0a0a]/85">
                      {activeProject.problem}
                    </p>
                  </div>
                  <div className="bg-[#fbfaf6] p-5">
                    <p className="micro-label">02 · Solusi</p>
                    <p className="mt-2 text-sm leading-relaxed text-[#0a0a0a]/85">
                      {activeProject.solution}
                    </p>
                  </div>
                  <div className="bg-[#fbfaf6] p-5">
                    <p className="micro-label">03 · Output</p>
                    <p className="mt-2 text-sm leading-relaxed text-[#0a0a0a]">
                      {activeProject.output}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  {activeProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-[#0a0a0a]/20 bg-[#fbfaf6] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#0a0a0a]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.aside>
          </div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
