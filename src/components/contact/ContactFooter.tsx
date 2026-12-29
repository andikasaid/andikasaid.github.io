"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { playSwitch, playTick } from "@/lib/sfx";

export function ContactFooter() {
  const [copied, setCopied] = useState<"idle" | "ok" | "err">("idle");

  const handleCopyEmail = async () => {
    playSwitch();
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied("ok");
      window.setTimeout(() => setCopied("idle"), 2200);
    } catch {
      setCopied("err");
      window.setTimeout(() => setCopied("idle"), 2200);
    }
  };

  return (
    <footer
      id="kontak"
      data-bp-tag="KONTAK"
      className="relative border-t border-[#23282D] bg-[#0B0D0E]"
    >
      <div className="mx-auto w-full max-w-6xl px-5 pt-24 pb-28 sm:px-8">
        <div
          data-bp-container=""
          className="grid grid-cols-1 gap-12 border-b border-[#23282D] pb-16 lg:grid-cols-12 lg:gap-8"
        >
          {/* Left Column */}
          <div className="lg:col-span-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8B949E]">
              DISKUSI &amp; KOLABORASI
            </p>
            <h2 className="mt-2 font-display text-4xl font-extrabold leading-[0.9] tracking-tight text-[#ECEEEB] sm:text-5xl">
              Kontak
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#8B949E]">
              Terbuka untuk posisi Full Stack / Backend Developer maupun
              kolaborasi pengembangan sistem web dan infrastruktur jaringan.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <a
                href={`mailto:${PROFILE.email}`}
                onPointerEnter={() => playTick()}
                onClick={() => playSwitch()}
                className="inline-flex items-center gap-2 rounded-md bg-[var(--accent)] px-5 py-3 font-mono text-xs font-semibold text-[#0B0D0E] transition-opacity hover:opacity-90"
              >
                <span>{PROFILE.email}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onPointerEnter={() => playTick()}
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-md border border-[#23282D] bg-[#131619] px-4 py-3 font-mono text-xs font-semibold text-[#ECEEEB] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
              >
                {copied === "ok" ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                    <span className="text-[var(--accent)]">Tersalin</span>
                  </>
                ) : copied === "err" ? (
                  <span>Gagal salin</span>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Salin</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Column: Hairline Social Directory */}
          <div className="lg:col-span-6 lg:border-l lg:border-[#23282D] lg:pl-8">
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#8B949E]">
              KANAL EKSTERNAL
            </p>
            <div className="divide-y divide-[#23282D] border-t border-b border-[#23282D]">
              {PROFILE.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onPointerEnter={() => playTick()}
                  className="group flex items-center justify-between py-4 transition-colors hover:text-[var(--accent)]"
                >
                  <span className="font-display text-base font-bold text-[#ECEEEB] group-hover:text-[var(--accent)]">
                    {social.label}
                  </span>
                  <span className="inline-flex items-center gap-2 font-mono text-xs text-[#8B949E] group-hover:text-[var(--accent)]">
                    <span>{social.handle}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#8B949E] sm:flex-row">
          <p>© 2026 {PROFILE.name}</p>
          <p>{PROFILE.education}</p>
        </div>
      </div>
    </footer>
  );
}
