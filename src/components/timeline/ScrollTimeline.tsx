"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion } from "motion/react";
import { Plus, Minus } from "lucide-react";
import { EXPERIENCE, type ExperienceItem } from "@/data/portfolio";
import { playSwitch, playTick } from "@/lib/sfx";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const TYPE_LABELS: Record<ExperienceItem["type"], string> = {
  work: "Industri",
  leadership: "Organisasi",
  education: "Pendidikan",
};

const EXP_HIGHLIGHTS: Record<string, string[]> = {
  "exp-sri": [
    "Membangun Decision Support System (DSS) optimasi stok end-to-end berbasis Python, Pandas, dan Streamlit.",
    "Membantu percepatan analisis ketersediaan material agar selaras dengan jadwal produksi.",
  ],
  "exp-gsb": [
    "Mengembangkan backend ASP.NET MVC (C#) dan skema database SQL Server pada aplikasi GS Medical Care.",
    "Mengimplementasikan pemrosesan dokumen hasil MCU berbasis OCR serta validasi bulk import Excel.",
  ],
  "exp-himma-head": [
    "Memimpin pelaksanaan program kerja Departemen PHD di HIMMA Politeknik Astra.",
    "Mengelola alur komunikasi organisasi dan otomasi penyebaran informasi kegiatan.",
  ],
  "exp-himma-staff": [
    "Menangani publikasi informasi, dokumentasi kegiatan, dan komunikasi mahasiswa prodi.",
  ],
  "exp-astratech": [
    "Program studi D3 Manajemen Informatika dengan fokus rekayasa sistem web, backend enterprise, DSS, dan jaringan komputer.",
  ],
  "exp-smk": [
    "Fondasi elektronika industri, sistem kontrol terprogram, dan pemecahan masalah perangkat keras.",
  ],
};

export function ScrollTimeline() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(
    EXPERIENCE[0]?.id ?? null
  );

  useGSAP(
    () => {
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      const rows = gsap.utils.toArray<HTMLElement>("[data-exp-row]");

      if (reducedMotion) {
        if (progressRef.current) {
          gsap.set(progressRef.current, { scaleY: 1 });
        }
        return;
      }

      if (progressRef.current && trackRef.current) {
        gsap.fromTo(
          progressRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: trackRef.current,
              start: "top 75%",
              end: "bottom 75%",
              scrub: 0.3,
            },
          }
        );
      }

      rows.forEach((row) => {
        gsap.fromTo(
          row,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: {
              trigger: row,
              start: "top 86%",
              once: true,
            },
          }
        );
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="jejak"
      ref={sectionRef}
      className="relative border-t border-[#0a0a0a]/10 bg-[#f2f0e9] px-6 py-28 md:px-10 md:py-40"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-16 flex flex-col justify-between gap-4 md:mb-24 md:flex-row md:items-end">
          <div>
            <p className="micro-label mb-4">05 — Pengalaman</p>
            <h2
              style={{ fontSize: "clamp(38px, 5.8vw, 92px)" }}
              className="font-display font-medium leading-[0.98] tracking-tight text-[#0a0a0a]"
            >
              Pengalaman <span className="font-normal italic">&amp; jejak.</span>
            </h2>
          </div>
          <p className="micro-label hidden md:block">MMXX — MMXXVI</p>
        </div>

        <div ref={trackRef} className="relative pl-6 md:pl-12">
          {/* Hairline Track */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-0 w-px bg-[#0a0a0a]/15"
          />
          {/* Scrubbed Cobalt Progress Line */}
          <div
            ref={progressRef}
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-0 w-px origin-top scale-y-0 bg-[#2438e8] will-change-transform"
          />

          <div className="divide-y divide-[#0a0a0a]/15 border-t border-b border-[#0a0a0a]/15">
            {EXPERIENCE.map((item, idx) => {
              const isOpen = expandedId === item.id;
              const points = EXP_HIGHLIGHTS[item.id] ?? [];

              return (
                <div
                  key={item.id}
                  data-exp-row=""
                  data-bp-container=""
                  className="will-change-transform"
                >
                  <button
                    type="button"
                    data-hover=""
                    aria-expanded={isOpen}
                    onPointerEnter={() => playTick()}
                    onClick={() => {
                      playSwitch();
                      setExpandedId((prev) =>
                        prev === item.id ? null : item.id
                      );
                    }}
                    className="group grid w-full grid-cols-1 gap-3 py-8 text-left transition-colors hover:bg-[#fbfaf6] md:grid-cols-12 md:gap-8 md:px-6"
                  >
                    <div className="flex items-baseline justify-between md:col-span-4 md:flex-col md:justify-start md:gap-1.5">
                      <span className="micro-label">
                        0{idx + 1} · {TYPE_LABELS[item.type]}
                      </span>
                      <span className="font-mono text-xs text-[#0a0a0a]/55">
                        {item.period}
                      </span>
                    </div>

                    <div className="md:col-span-7">
                      <h3 className="font-display text-2xl font-medium tracking-tight text-[#0a0a0a] transition-colors group-hover:text-[#2438e8] md:text-3xl">
                        {item.role}
                      </h3>
                      <p className="mt-1 text-sm text-[#0a0a0a]/65">
                        {item.detail}
                      </p>

                      <AnimatePresence initial={false}>
                        {isOpen && points.length > 0 ? (
                          <motion.ul
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.24, ease: "easeOut" }}
                            className="overflow-hidden"
                          >
                            <div className="mt-4 space-y-2 border-t border-[#0a0a0a]/10 pt-3">
                              {points.map((pt) => (
                                <li
                                  key={pt}
                                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#0a0a0a]/80"
                                >
                                  <span className="mt-2 h-1 w-1 shrink-0 bg-[#2438e8]" />
                                  <span>{pt}</span>
                                </li>
                              ))}
                            </div>
                          </motion.ul>
                        ) : null}
                      </AnimatePresence>
                    </div>

                    <div className="hidden md:col-span-1 md:flex md:justify-end md:pt-1">
                      {isOpen ? (
                        <Minus className="h-4 w-4 text-[#2438e8]" />
                      ) : (
                        <Plus className="h-4 w-4 text-[#0a0a0a]/45 group-hover:text-[#2438e8]" />
                      )}
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
