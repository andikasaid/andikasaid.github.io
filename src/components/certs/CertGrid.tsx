"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, X } from "lucide-react";
import { CERTS, type Cert } from "@/data/portfolio";
import { playSwitch, playTick } from "@/lib/sfx";

type CertFilter = "Semua" | "Utama" | "Networking" | "Programming";

const FILTERS: CertFilter[] = ["Semua", "Utama", "Networking", "Programming"];

function matchesFilter(cert: Cert, filter: CertFilter): boolean {
  if (filter === "Semua") return true;
  if (filter === "Utama") return cert.featured;
  if (filter === "Networking") return cert.domain === "networking";
  return cert.domain === "programming";
}

export function CertGrid() {
  const [activeFilter, setActiveFilter] = useState<CertFilter>("Semua");
  const [selectedCert, setSelectedCert] = useState<Cert | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredCerts = useMemo(
    () => CERTS.filter((c) => matchesFilter(c, activeFilter)),
    [activeFilter]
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
    <section
      id="sertif"
      className="relative border-t border-[#0a0a0a]/10 bg-[#f2f0e9] px-6 py-28 md:px-10 md:py-40"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-14 flex flex-col justify-between gap-6 md:mb-20 md:flex-row md:items-end">
          <div>
            <p className="micro-label mb-4">06 — Sertifikat</p>
            <h2
              style={{ fontSize: "clamp(38px, 5.8vw, 92px)" }}
              className="font-display font-medium leading-[0.98] tracking-tight text-[#0a0a0a]"
            >
              Sertifikat <span className="font-normal italic">&amp; lisensi.</span>
            </h2>
          </div>

          {/* Sharp 0px Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter Sertifikat"
            className="flex flex-wrap gap-2"
          >
            {FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  data-hover=""
                  aria-selected={active}
                  onPointerEnter={() => playTick()}
                  onClick={() => {
                    playSwitch();
                    setActiveFilter(filter);
                  }}
                  className={`border px-4 py-2 font-mono text-[10px] uppercase tracking-[0.22em] transition-colors ${
                    active
                      ? "border-[#0a0a0a] bg-[#0a0a0a] text-[#f2f0e9]"
                      : "border-[#0a0a0a]/20 bg-transparent text-[#0a0a0a] hover:border-[#2438e8] hover:text-[#2438e8]"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Hairline Specimen Grid (gap-px bg-ink/15 border-ink/15) */}
        <motion.div
          layout
          data-bp-container=""
          className="grid grid-cols-1 gap-px border border-[#0a0a0a]/15 bg-[#0a0a0a]/15 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredCerts.map((cert, idx) => (
              <motion.button
                layout
                key={cert.id}
                type="button"
                data-hover=""
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onPointerEnter={() => playTick()}
                onClick={() => {
                  playSwitch();
                  setSelectedCert(cert);
                }}
                className="group relative flex min-h-[210px] flex-col justify-between bg-[#f2f0e9] p-6 text-left transition-colors hover:bg-[#fbfaf6] focus-visible:outline-none md:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="micro-label">
                      {String(idx + 1).padStart(2, "0")} · {cert.org}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#0a0a0a]/40 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#2438e8]" />
                  </div>

                  <h3 className="mt-4 font-display text-xl font-medium leading-snug text-[#0a0a0a] transition-colors group-hover:text-[#2438e8]">
                    {cert.title}
                  </h3>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#0a0a0a]/10 pt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-[#0a0a0a]/50">
                  <span className="truncate pr-3">{cert.credId}</span>
                  <span className="shrink-0">
                    {cert.date.split("–")[0].trim()}
                  </span>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Proof Modal Lightbox on Warm Paper */}
      <AnimatePresence>
        {selectedCert ? (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => {
                playSwitch();
                setSelectedCert(null);
              }}
              className="fixed inset-0 bg-[#0a0a0a]/50 backdrop-blur-[2px]"
            />

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.24, ease: "easeOut" }}
              className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-[#0a0a0a]/20 bg-[#f2f0e9] p-6 text-[#0a0a0a] sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#0a0a0a]/15 pb-4">
                <div>
                  <p className="micro-label">
                    {selectedCert.org} · {selectedCert.date}
                  </p>
                  <h3
                    id="cert-modal-title"
                    className="mt-1.5 font-display text-2xl font-medium leading-tight text-[#0a0a0a]"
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
                  aria-label="Tutup bukti sertifikat"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[#0a0a0a]/20 bg-[#fbfaf6] text-[#0a0a0a] transition-colors hover:border-[#2438e8] hover:text-[#2438e8]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative mt-5 aspect-[4/3] w-full overflow-hidden border border-[#0a0a0a]/15 bg-[#fbfaf6]">
                {!proofFailed && proofSrc ? (
                  <Image
                    src={proofSrc}
                    alt={selectedCert.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 640px"
                    className="object-contain"
                    onError={() =>
                      setFailedImages((prev) => ({
                        ...prev,
                        [proofSrc]: true,
                      }))
                    }
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                    <span className="micro-label">ARSIP SERTIFIKAT</span>
                    <span className="mt-2 font-display text-xl italic">
                      {selectedCert.title}
                    </span>
                    <span className="mt-1 font-mono text-xs text-[#0a0a0a]/60">
                      {selectedCert.credId}
                    </span>
                  </div>
                )}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#0a0a0a]/15 pt-4">
                <div>
                  <p className="micro-label">ID Kredensial</p>
                  <p className="mt-0.5 font-mono text-xs font-medium text-[#0a0a0a]">
                    {selectedCert.credId}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {selectedCert.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-[#0a0a0a]/15 bg-[#fbfaf6] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#0a0a0a]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#0a0a0a]/70">
                {selectedCert.desc}
              </p>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
