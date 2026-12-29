"use client";

import { useEffect, useMemo, useRef, useState } from "react";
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

interface TiltCertCardProps {
  cert: Cert;
  onSelect: (cert: Cert) => void;
}

function TiltCertCard({ cert, onSelect }: TiltCertCardProps) {
  const cardRef = useRef<HTMLButtonElement | null>(null);
  const glareRef = useRef<HTMLDivElement | null>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = cardRef.current;
    const glare = glareRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const rotateY = ((px - 0.5) * 10).toFixed(2);
    const rotateX = ((0.5 - py) * 10).toFixed(2);

    el.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translate3d(0, -2px, 0)`;

    if (glare) {
      glare.style.opacity = "1";
      glare.style.transform = `translate3d(${(px * 100 - 50).toFixed(1)}%, ${(
        py * 100 -
        50
      ).toFixed(1)}%, 0)`;
    }
  };

  const handlePointerLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = "";
    }
    if (glareRef.current) {
      glareRef.current.style.opacity = "0";
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{
        opacity: { duration: 0.2 },
        layout: { type: "spring", stiffness: 380, damping: 32 },
      }}
      data-bp-container=""
    >
      <button
        ref={cardRef}
        type="button"
        onPointerEnter={() => playTick()}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onClick={() => {
          playSwitch();
          onSelect(cert);
        }}
        className="group relative flex h-full w-full flex-col justify-between overflow-hidden rounded-lg border border-[#23282D] bg-[#131619]/75 p-6 text-left transition-[transform,border-color,background-color] duration-200 ease-out hover:border-[var(--accent)]/60 hover:bg-[#131619] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)] will-change-transform cursor-pointer"
      >
        {/* Subtle GPU-safe Directional Sheen */}
        <div
          ref={glareRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.1)_0%,transparent_65%)] opacity-0 transition-opacity duration-200 will-change-transform"
        />

        <div className="relative z-10">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8B949E]">
              {cert.org}
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#8B949E] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]" />
          </div>

          <h3 className="mt-3 font-display text-lg font-bold leading-snug tracking-tight text-[#ECEEEB] transition-colors group-hover:text-[var(--accent)]">
            {cert.title}
          </h3>
        </div>

        <div className="relative z-10 mt-6 flex items-center justify-between border-t border-[#23282D] pt-3 font-mono text-[11px] text-[#8B949E]">
          <span className="truncate pr-2">{cert.credId}</span>
          <span className="shrink-0">{cert.date.split("–")[0].trim()}</span>
        </div>
      </button>
    </motion.div>
  );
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
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col gap-6 border-b border-[#23282D] pb-6 md:flex-row md:items-end md:justify-between"
      >
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8B949E]">
            LISENSI &amp; PELATIHAN
          </p>
          <h2 className="mt-2 font-display text-4xl font-extrabold leading-[0.9] tracking-tight text-[#ECEEEB] sm:text-5xl">
            Sertifikat
          </h2>
        </div>

        {/* Shared-Layout Animated Filter Bar */}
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
                className={`relative rounded border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                  active
                    ? "border-[var(--accent)] text-[var(--accent)]"
                    : "border-[#23282D] bg-[#0B0D0E] text-[#8B949E] hover:text-[#ECEEEB]"
                }`}
              >
                {active ? (
                  <motion.span
                    layoutId="cert-filter-indicator"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded bg-[#131619]"
                  />
                ) : null}
                <span className="relative z-10">{filter}</span>
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* 3D Tilt + FLIP Animated Grid */}
      <motion.div
        layout
        className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {filteredCerts.map((cert) => (
            <TiltCertCard
              key={cert.id}
              cert={cert}
              onSelect={setSelectedCert}
            />
          ))}
        </AnimatePresence>
      </motion.div>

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
              transition={{ duration: 0.18 }}
              onClick={() => {
                playSwitch();
                setSelectedCert(null);
              }}
              className="fixed inset-0 bg-black/85"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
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
