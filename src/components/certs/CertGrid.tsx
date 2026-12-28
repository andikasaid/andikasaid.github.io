"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Award, BadgeCheck, ExternalLink, ShieldCheck, X } from "lucide-react";
import { CERTS, type Cert } from "@/data/portfolio";
import { playSwitch, playTick } from "@/lib/sfx";

type CertFilter = "Semua" | "Featured" | "Networking" | "Programming";

const FILTERS: CertFilter[] = [
  "Semua",
  "Featured",
  "Networking",
  "Programming",
];

function matchesFilter(cert: Cert, filter: CertFilter): boolean {
  if (filter === "Semua") return true;
  if (filter === "Featured") return cert.featured;
  if (filter === "Networking") return cert.domain === "networking";
  return cert.domain === "programming";
}

export function CertGrid() {
  const [activeFilter, setActiveFilter] = useState<CertFilter>("Semua");
  const [flippedId, setFlippedId] = useState<string | null>(null);
  const [selectedCert, setSelectedCert] = useState<Cert | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredCerts = useMemo(
    () => CERTS.filter((c) => matchesFilter(c, activeFilter)),
    [activeFilter]
  );

  const counts = useMemo(
    () => ({
      Semua: CERTS.length,
      Featured: CERTS.filter((c) => c.featured).length,
      Networking: CERTS.filter((c) => c.domain === "networking").length,
      Programming: CERTS.filter((c) => c.domain === "programming").length,
    }),
    []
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

  const handleCardActivation = (cert: Cert) => {
    const isTouchOnly =
      typeof window !== "undefined" &&
      window.matchMedia("(hover: none)").matches;

    if (isTouchOnly && flippedId !== cert.id) {
      playTick();
      setFlippedId(cert.id);
      return;
    }

    playSwitch();
    setSelectedCert(cert);
  };

  const proofSrc = selectedCert?.images[0];
  const proofFailed = !proofSrc || Boolean(proofSrc && failedImages[proofSrc]);

  return (
    <section
      id="sertif"
      data-bp-tag="SEC.04 // VERIFIED_CERTS"
      className="relative mx-auto w-full max-w-6xl px-5 py-24 sm:px-8"
    >
      <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
            04 // CREDENTIALS &amp; LABS
          </p>
          <h2 className="mt-2 font-display text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
            12 Sertifikasi Terverifikasi
          </h2>
          <p className="mt-2 text-sm text-[var(--muted)]">
            Arahkan kursor (atau ketuk) untuk membalik kartu 3D, klik untuk
            melihat bukti sertifikat &amp; ID kredensial.
          </p>
        </div>

        {/* Filter Bar */}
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
                aria-selected={active}
                onPointerEnter={() => playTick()}
                onClick={() => {
                  playSwitch();
                  setActiveFilter(filter);
                  setFlippedId(null);
                }}
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? "border-[var(--accent)] bg-[var(--accent)] text-[#06110D]"
                    : "border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:border-[var(--accent)]/50 hover:text-[var(--ink)]"
                }`}
              >
                <span>{filter}</span>
                <span
                  className={`rounded-full px-1.5 py-0.2 text-[10px] ${
                    active
                      ? "bg-black/20 text-[#06110D]"
                      : "bg-[var(--bg)] text-[var(--muted)]"
                  }`}
                >
                  {counts[filter]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3D Flip Card Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredCerts.map((cert) => {
          const isFlipped = flippedId === cert.id;
          return (
            <div
              key={cert.id}
              data-bp-container=""
              className="group perspective-1000 h-[215px]"
            >
              <button
                type="button"
                onPointerEnter={() => playTick()}
                onClick={() => handleCardActivation(cert)}
                className="relative h-full w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-2xl cursor-pointer"
              >
                <div
                  className={`preserve-3d relative h-full w-full transition-transform duration-500 group-hover:rotate-y-180 ${
                    isFlipped ? "rotate-y-180" : ""
                  }`}
                >
                  {/* Front Face */}
                  <div className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                        {cert.tier ?? cert.org}
                      </span>
                      {cert.featured ? (
                        <Award className="h-4 w-4 text-[var(--accent)] shrink-0" />
                      ) : (
                        <ShieldCheck className="h-4 w-4 text-[var(--muted)] shrink-0" />
                      )}
                    </div>

                    <div>
                      <h3 className="font-display text-lg font-bold leading-snug text-[var(--ink)] line-clamp-3">
                        {cert.title}
                      </h3>
                    </div>

                    <div className="flex items-center justify-between border-t border-[var(--border)] pt-3 font-mono text-[11px] text-[var(--muted)]">
                      <span className="truncate">{cert.org}</span>
                      <span className="shrink-0">{cert.date.split("–")[0].trim()}</span>
                    </div>
                  </div>

                  {/* Back Face */}
                  <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-2xl border border-[var(--accent)]/60 bg-[#0F171A] p-5">
                    <div>
                      <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[var(--accent)]">
                        <BadgeCheck className="h-3.5 w-3.5" />
                        <span>{cert.org}</span>
                      </div>
                      <p className="mt-1 font-mono text-[11px] text-[var(--muted)]">
                        {cert.date}
                      </p>
                      <p className="mt-2.5 text-xs leading-relaxed text-[var(--ink)]/90 line-clamp-3">
                        {cert.desc}
                      </p>
                    </div>

                    <div className="border-t border-[var(--border)] pt-2.5">
                      <p className="truncate font-mono text-[10px] text-[var(--muted)]">
                        ID: {cert.credId}
                      </p>
                      <span className="mt-1 inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[var(--accent)]">
                        <span>Lihat Bukti</span>
                        <ExternalLink className="h-3 w-3" />
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            </div>
          );
        })}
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
              transition={{ duration: 0.18 }}
              onClick={() => {
                playSwitch();
                setSelectedCert(null);
              }}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.22 }}
              className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-[var(--border)] bg-[#101417] p-6 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] pb-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                    <span className="text-[var(--accent)] font-semibold">
                      {selectedCert.org}
                    </span>
                    <span className="text-[var(--muted)]">·</span>
                    <span className="text-[var(--muted)]">
                      {selectedCert.date}
                    </span>
                  </div>
                  <h3
                    id="cert-modal-title"
                    className="mt-1 font-display text-2xl font-extrabold text-[var(--ink)]"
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
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--ink)] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg)]">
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
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center">
                    <BadgeCheck className="h-10 w-10 text-[var(--accent)]" />
                    <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent)]">
                      VERIFIED CREDENTIAL RECORD
                    </p>
                    <p className="font-display text-lg font-bold text-[var(--ink)]">
                      {selectedCert.title}
                    </p>
                    <p className="font-mono text-xs text-[var(--muted)]">
                      {selectedCert.credId}
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--muted)]">
                    CREDENTIAL ID
                  </p>
                  <p className="font-mono text-sm font-semibold text-[var(--accent)]">
                    {selectedCert.credId}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {selectedCert.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono text-[11px] text-[var(--ink)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
                {selectedCert.desc}
              </p>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
