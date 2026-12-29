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
      data-bp-tag="SERTIFIKAT"
      className="relative mx-auto w-full max-w-6xl px-5 py-24 sm:px-8"
    >
      <div className="flex flex-col gap-6 border-b border-[#23282D] pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8B949E]">
            LISENSI &amp; PELATIHAN
          </p>
          <h2 className="mt-2 font-display text-4xl font-extrabold leading-[0.9] tracking-tight text-[#ECEEEB] sm:text-5xl">
            Sertifikat
          </h2>
        </div>

        {/* Segmented Sharp Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter Sertifikat"
          className="flex flex-wrap gap-1.5"
        >
          {FILTERS.map((filter) => {
            const active = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={active}
                onPointerEnter={() => playTick()}
                onClick={() => {
                  playSwitch();
                  setActiveFilter(filter);
                }}
                className={`rounded border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                  active
                    ? "border-[var(--accent)] bg-[#131619] text-[var(--accent)]"
                    : "border-[#23282D] bg-[#0B0D0E] text-[#8B949E] hover:border-[#8B949E]/50 hover:text-[#ECEEEB]"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>
      </div>

      {/* Crisp Hairline Grid */}
      <div className="mt-8 grid grid-cols-1 border-t border-l border-[#23282D] sm:grid-cols-2 lg:grid-cols-3">
        {filteredCerts.map((cert) => (
          <button
            key={cert.id}
            type="button"
            data-bp-container=""
            onPointerEnter={() => playTick()}
            onClick={() => {
              playSwitch();
              setSelectedCert(cert);
            }}
            className="group flex flex-col justify-between border-r border-b border-[#23282D] bg-[#0B0D0E] p-6 text-left transition-colors hover:bg-[#131619] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)] cursor-pointer"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8B949E]">
                  {cert.org}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#8B949E] transition-colors group-hover:text-[var(--accent)]" />
              </div>

              <h3 className="mt-3 font-display text-lg font-bold leading-snug tracking-tight text-[#ECEEEB] transition-colors group-hover:text-[var(--accent)]">
                {cert.title}
              </h3>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-[#23282D] pt-3 font-mono text-[11px] text-[#8B949E]">
              <span className="truncate pr-2">{cert.credId}</span>
              <span className="shrink-0">{cert.date.split("–")[0].trim()}</span>
            </div>
          </button>
        ))}
      </div>

      {/* Proof Modal Viewer */}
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
              transition={{ duration: 0.16 }}
              onClick={() => {
                playSwitch();
                setSelectedCert(null);
              }}
              className="fixed inset-0 bg-black/85"
            />

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.18 }}
              className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-[#23282D] bg-[#0B0D0E] p-6"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#23282D] pb-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8B949E]">
                    {selectedCert.org} · {selectedCert.date}
                  </p>
                  <h3
                    id="cert-modal-title"
                    className="mt-1.5 font-display text-2xl font-extrabold leading-tight text-[#ECEEEB]"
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
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded border border-[#23282D] bg-[#131619] text-[#8B949E] transition-colors hover:border-[var(--accent)] hover:text-[#ECEEEB] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative mt-5 aspect-[4/3] w-full overflow-hidden rounded border border-[#23282D] bg-[#131619]">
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
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8B949E]">
                      DOKUMEN KREDENSIAL
                    </p>
                    <p className="mt-1 font-display text-lg font-bold text-[#ECEEEB]">
                      {selectedCert.title}
                    </p>
                    <p className="mt-1 font-mono text-xs text-[var(--accent)]">
                      {selectedCert.credId}
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#23282D] pt-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8B949E]">
                    ID KREDENSIAL
                  </p>
                  <p className="mt-0.5 font-mono text-xs font-semibold text-[var(--accent)]">
                    {selectedCert.credId}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {selectedCert.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-[#23282D] bg-[#131619] px-2.5 py-1 font-mono text-[11px] text-[#ECEEEB]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#8B949E]">
                {selectedCert.desc}
              </p>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
