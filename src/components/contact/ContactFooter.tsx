"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { playSwitch, playTick } from "@/lib/sfx";

export function ContactFooter() {
  const [copied, setCopied] = useState<"idle" | "ok" | "err">("idle");

  const handleCopyEmail = async () => {
    playSwitch();
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied("ok");
      window.setTimeout(() => setCopied("idle"), 2400);
    } catch {
      setCopied("err");
      window.setTimeout(() => setCopied("idle"), 2400);
    }
  };

  return (
    <footer
      id="kontak"
      data-bp-tag="SEC.05 // CONTACT_TERMINAL"
      className="relative border-t border-[var(--border)] bg-[#0E1113]"
    >
      <div className="mx-auto w-full max-w-6xl px-5 pt-24 pb-32 sm:px-8">
        <div
          data-bp-container=""
          className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-8 sm:p-12 md:p-16"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/40 bg-[var(--accent)]/10 px-3.5 py-1 font-mono text-xs font-semibold text-[var(--accent)]">
            <span className="h-2 w-2 rounded-full bg-[var(--accent)] animate-pulse" />
            <span>OPEN FOR FULL-TIME &amp; PROJECT COLLABORATION</span>
          </div>

          <h2 className="mt-6 max-w-3xl font-display text-4xl font-extrabold tracking-tight text-[var(--ink)] sm:text-5xl md:text-6xl">
            Ada Proyek Sistem atau Peluang Tim Engineering?
          </h2>

          <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-[var(--muted)]">
            Siap berkontribusi membangun aplikasi web full-stack, backend
            enterprise, Decision Support System, maupun infrastruktur jaringan
            MikroTik.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              onPointerEnter={() => playTick()}
              onClick={() => playSwitch()}
              className="inline-flex items-center gap-2.5 rounded-full bg-[var(--accent)] px-6 py-3.5 text-sm font-semibold text-[#06110D] transition-transform duration-150 hover:-translate-y-0.5"
            >
              <Mail className="h-4 w-4" />
              <span>{PROFILE.email}</span>
            </a>

            <button
              type="button"
              onPointerEnter={() => playTick()}
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg)] px-5 py-3.5 font-mono text-xs sm:text-sm font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
            >
              {copied === "ok" ? (
                <>
                  <Check className="h-4 w-4 text-[var(--accent)]" />
                  <span className="text-[var(--accent)]">Tersalin!</span>
                </>
              ) : copied === "err" ? (
                <span>Salin manual: {PROFILE.email}</span>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  <span>Salin Email</span>
                </>
              )}
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-3 border-t border-[var(--border)] pt-8 sm:grid-cols-3">
            {PROFILE.socials.map((social) => (
              <a
                key={social.label}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                onPointerEnter={() => playTick()}
                className="group flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--bg)]/70 px-4 py-3.5 transition-colors hover:border-[var(--accent)]"
              >
                <div>
                  <p className="font-display text-sm font-bold text-[var(--ink)] group-hover:text-[var(--accent)]">
                    {social.label}
                  </p>
                  <p className="font-mono text-xs text-[var(--muted)]">
                    {social.handle}
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[var(--muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 font-mono text-xs text-[var(--muted)] sm:flex-row">
          <p>© 2026 {PROFILE.name}. All rights reserved.</p>
          <p>{PROFILE.education}</p>
        </div>
      </div>
    </footer>
  );
}
