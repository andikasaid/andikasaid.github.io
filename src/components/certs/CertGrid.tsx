"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion } from "motion/react";
import {
  Award,
  Briefcase,
  Download,
  Plus,
  Trophy,
  X,
} from "lucide-react";
import { CERTS, type Cert } from "@/data/portfolio";
import { playSwitch, playTick } from "@/lib/sfx";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const HIGHLIGHTS = [
  {
    id: "hl-mtcna",
    Icon: Trophy,
    title:
      "Tersertifikasi resmi MikroTik Certified Network Associate (MTCNA) dengan penguasaan routing, firewall, NAT, wireless, dan QoS.",
    subLabel: "Sertifikasi Industri Internasional",
    subMeta: "MikroTik · No. 2512NA1105 (Des 2025 – Des 2028)",
  },
  {
    id: "hl-industry",
    Icon: Briefcase,
    title:
      "Membangun sistem nyata di lingkungan industri manufaktur Astra Group: Inventory DSS di PT SRI dan GS Medical Care di PT GS Battery.",
    subLabel: "Implementasi Industri",
    subMeta: "Python · Streamlit · ASP.NET MVC · SQL Server",
  },
  {
    id: "hl-certs",
    Icon: Award,
    title:
      "Mengantongi 12 sertifikat teknis terverifikasi dari jaringan Cisco/PNETLab, keamanan siber, virtualisasi, hingga pemrograman OOP, Python, dan Dart.",
    subLabel: "Kompetisi & Sertifikasi",
    subMeta: "QCC NovaSTECH Politeknik Astra · ID-Networkers · Aguna Course",
  },
] as const;

const FAQS = [
  {
    q: "Apa fokus pengembangan utama Andika saat ini?",
    a: "Saat ini fokus membangun aplikasi web full-stack (Next.js, TypeScript, Laravel), sistem backend enterprise (.NET MVC & SQL Server), Decision Support System berbasis Python/Streamlit, serta manajemen jaringan MikroTik RouterOS.",
  },
  {
    q: "Apakah terbuka untuk posisi Full-Time, Magang, atau kolaborasi proyek?",
    a: "Sangat terbuka. Saya siap berkontribusi untuk peran Full Stack Developer, Backend Developer, maupun IT/Network Engineer, baik full-time maupun proyek kolaborasi.",
  },
  {
    q: "Teknologi apa yang paling sering digunakan dalam proyek?",
    a: "Untuk web dan backend: Next.js, React, TypeScript, C# ASP.NET MVC, Laravel, dan SQL Server. Untuk data & DSS: Python, Pandas, dan Streamlit. Untuk mobile & jaringan: Java Android (SQLite) dan MikroTik RouterOS.",
  },
  {
    q: "Apakah semua sertifikat memiliki bukti kredensial resmi?",
    a: "Ya, seluruh 12 sertifikat—termasuk MTCNA No. 2512NA1105, Lomba QCC NovaSTECH Politeknik Astra, ID-Networkers, dan Aguna Course—memiliki dokumen bukti yang dapat diklik dan diperbesar langsung pada bagian Sertifikat di atas.",
  },
  {
    q: "Mengapa kode sumber beberapa proyek industri tidak dipublikasikan?",
    a: "Proyek yang dibangun untuk kebutuhan internal perusahaan mitra (seperti PT Suryaraya Rubberindo Industries dan PT GS Battery) terikat perjanjian kerahasiaan data (NDA), namun arsitektur masalah, solusi, dan hasilnya tetap terdokumentasi di portofolio ini.",
  },
] as const;

export function CertGrid() {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const pinSectionRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  const [selectedCert, setSelectedCert] = useState<Cert | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  // Horizontal Pinned Scroll on Desktop matching 00:32.5 - 00:37.5
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const pinEl = pinSectionRef.current;
        const trackEl = trackRef.current;
        if (!pinEl || !trackEl) return;

        const getScrollAmount = () =>
          Math.max(0, trackEl.scrollWidth - pinEl.clientWidth + 64);

        gsap.to(trackEl, {
          x: () => -getScrollAmount(),
          ease: "none",
          scrollTrigger: {
            trigger: pinEl,
            start: "top top",
            end: () => `+=${getScrollAmount()}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (progressBarRef.current) {
                progressBarRef.current.style.transform = `scaleX(${Math.max(
                  0.06,
                  self.progress
                )})`;
              }
            },
          },
        });
      });

      return () => mm.revert();
    },
    { scope: wrapperRef }
  );

  useEffect(() => {
    if (!selectedCert) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        playSwitch();
        setSelectedCert(null);
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [selectedCert]);

  const proofSrc = selectedCert?.images[0];
  const proofFailed = !proofSrc || Boolean(proofSrc && failedImages[proofSrc]);

  return (
    <div ref={wrapperRef}>
      {/* =================================================================== */}
      {/* PART 1: HORIZONTAL SCROLL CERTIFICATE GALLERY (00:32.5 - 00:37.5)   */}
      {/* =================================================================== */}
      <section id="sertif" className="relative overflow-hidden">
        <div
          ref={pinSectionRef}
          className="mx-auto flex min-h-0 md:h-[100svh] w-full max-w-6xl flex-col justify-center px-5 py-20 sm:px-8 md:py-12"
        >
          <div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-[var(--ink)] sm:text-5xl">
              Sertifikat dan pencapaian
            </h2>
            <p className="mt-3 text-sm text-[var(--muted)] sm:text-base">
              Scroll untuk menjelajahi 12 sertifikat. Pilih salah satu untuk
              memperbesar bukti kredensial.
            </p>
          </div>

          {/* Horizontal Track (Pinned GSAP on Desktop, Smooth Snap-Scroll on Mobile) */}
          <div className="mt-10 overflow-x-auto pb-4 md:overflow-visible md:pb-0 no-scrollbar">
            <div
              ref={trackRef}
              className="flex w-max gap-5 snap-x snap-mandatory md:snap-none will-change-transform"
            >
              {CERTS.map((cert) => {
                const imgSrc = cert.images[0];
                const isFailed = !imgSrc || Boolean(failedImages[imgSrc]);

                return (
                  <div
                    key={cert.id}
                    onPointerEnter={() => playTick()}
                    className="group flex w-[290px] sm:w-[340px] shrink-0 snap-start flex-col justify-between rounded-3xl border border-[var(--border)] bg-[var(--card)] p-4 transition-colors hover:border-blue-400/45"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        playSwitch();
                        setSelectedCert(cert);
                      }}
                      className="w-full text-left cursor-pointer"
                    >
                      {/* Clean Framed Certificate Preview */}
                      <div className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl bg-white p-2 shadow-inner">
                        {!isFailed && imgSrc ? (
                          <Image
                            src={imgSrc}
                            alt={cert.title}
                            fill
                            sizes="340px"
                            className="object-contain p-1 transition-transform duration-300 group-hover:scale-[1.03]"
                            onError={() =>
                              setFailedImages((prev) => ({
                                ...prev,
                                [imgSrc]: true,
                              }))
                            }
                          />
                        ) : (
                          <div className="flex h-full w-full flex-col items-center justify-center p-4 text-center text-slate-800">
                            <Award className="h-8 w-8 text-blue-600" />
                            <p className="mt-2 text-xs font-bold">
                              {cert.title}
                            </p>
                          </div>
                        )}
                      </div>

                      <h3 className="mt-4 line-clamp-2 font-display text-sm font-bold leading-snug text-[var(--ink)] sm:text-base">
                        {cert.title}
                      </h3>
                      <p className="mt-1 text-xs text-[var(--muted)]">
                        {cert.org}, {cert.date}
                      </p>
                    </button>

                    <div className="mt-4 flex items-center justify-between border-t border-[var(--border)] pt-3">
                      {imgSrc ? (
                        <a
                          href={imgSrc}
                          download
                          onClick={() => playSwitch()}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
                        >
                          <Download className="h-3.5 w-3.5" />
                          <span>Download</span>
                        </a>
                      ) : (
                        <span />
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          playSwitch();
                          setSelectedCert(cert);
                        }}
                        className="font-mono text-[11px] font-semibold text-cyan-400 hover:underline cursor-pointer"
                      >
                        Perbesar
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Horizontal Scroll Progress Bar (Desktop) */}
          <div className="mt-8 hidden h-1 w-full overflow-hidden rounded-full bg-slate-500/20 md:block">
            <div
              ref={progressBarRef}
              style={{ transform: "scaleX(0.08)" }}
              className="h-full w-full origin-left rounded-full bg-gradient-to-r from-blue-500 to-cyan-300 will-change-transform"
            />
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* PART 2: STICKY STACKING "SOROTAN DAN PENCAPAIAN" (00:38 - 00:39.5)  */}
      {/* =================================================================== */}
      <section className="relative mx-auto w-full max-w-4xl px-5 py-20 sm:px-8">
        <h2 className="font-display text-3xl font-extrabold tracking-tight text-[var(--ink)] sm:text-5xl">
          Sorotan dan pencapaian
        </h2>

        <div className="mt-10 space-y-6">
          {HIGHLIGHTS.map(({ id, Icon, title, subLabel, subMeta }, idx) => (
            <div
              key={id}
              style={{ top: `${84 + idx * 18}px` }}
              className="sticky rounded-3xl border border-blue-300/15 bg-gradient-to-br from-[#0E1E42] via-[#0B1733] to-[#091228] p-7 text-white shadow-[0_20px_50px_rgba(0,0,0,0.45)] sm:p-9"
            >
              <Icon className="h-6 w-6 text-cyan-400" />
              <h3 className="mt-4 font-display text-lg font-bold leading-relaxed sm:text-2xl">
                {title}
              </h3>
              <div className="mt-6 border-t border-white/10 pt-4">
                <p className="text-xs font-bold text-white">{subLabel}</p>
                <p className="mt-0.5 text-xs text-slate-400">{subMeta}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =================================================================== */}
      {/* PART 3: FAQ ACCORDION (00:40 - 00:41.5)                             */}
      {/* =================================================================== */}
      <section className="relative mx-auto w-full max-w-4xl px-5 py-20 sm:px-8">
        <h2 className="max-w-lg font-display text-3xl font-extrabold leading-tight tracking-tight text-[var(--ink)] sm:text-5xl">
          Pertanyaan yang sering diajukan
        </h2>

        <div className="mt-10 divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div key={faq.q}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onPointerEnter={() => playTick()}
                  onClick={() => {
                    playSwitch();
                    setOpenFaqIdx((prev) => (prev === idx ? null : idx));
                  }}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left cursor-pointer"
                >
                  <span className="font-display text-sm font-bold text-[var(--ink)] sm:text-base">
                    {faq.q}
                  </span>
                  <Plus
                    className={`h-4 w-4 shrink-0 text-[var(--muted)] transition-transform duration-200 ${
                      isOpen ? "rotate-45 text-cyan-400" : ""
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.22, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 text-xs sm:text-sm leading-relaxed text-[var(--muted)]">
                        {faq.a}
                      </p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* High-Res Certificate Lightbox Modal */}
      <AnimatePresence>
        {selectedCert ? (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-zoom-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                playSwitch();
                setSelectedCert(null);
              }}
              className="fixed inset-0 bg-black/85 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ type: "spring", stiffness: 360, damping: 30 }}
              className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/12 bg-[#0B1325] p-6 text-slate-100 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <p className="font-mono text-xs text-cyan-300">
                    {selectedCert.org} · {selectedCert.date}
                  </p>
                  <h3
                    id="cert-zoom-title"
                    className="mt-1 font-display text-xl font-extrabold text-white sm:text-2xl"
                  >
                    {selectedCert.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    playSwitch();
                    setSelectedCert(null);
                  }}
                  aria-label="Tutup modal sertifikat"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/5 text-slate-300 hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative mt-5 aspect-[4/3] w-full overflow-hidden rounded-2xl bg-white p-2">
                {!proofFailed && proofSrc ? (
                  <Image
                    src={proofSrc}
                    alt={selectedCert.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 640px"
                    className="object-contain p-1"
                    onError={() =>
                      setFailedImages((prev) => ({
                        ...prev,
                        [proofSrc]: true,
                      }))
                    }
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center text-slate-800">
                    <Award className="h-10 w-10 text-blue-600" />
                    <p className="mt-2 font-bold">{selectedCert.title}</p>
                  </div>
                )}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#101A32] px-4 py-3">
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-slate-400">
                    Credential ID
                  </p>
                  <p className="font-mono text-xs font-bold text-cyan-300">
                    {selectedCert.credId}
                  </p>
                </div>
                {proofSrc ? (
                  <a
                    href={proofSrc}
                    download
                    className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-bold text-slate-950"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download</span>
                  </a>
                ) : null}
              </div>

              <p className="mt-3 text-xs sm:text-sm leading-relaxed text-slate-300">
                {selectedCert.desc}
              </p>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
