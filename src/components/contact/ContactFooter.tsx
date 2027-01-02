"use client";

import { useState, type FormEvent } from "react";
import { Check, Copy, Mail, MapPin, Send } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { playSwitch, playTick } from "@/lib/sfx";

// Deterministic starfield coordinates (SSR-safe, zero hydration mismatch)
const STAR_PARTICLES = [
  { x: 6, y: 14, size: 3, delay: "0s" },
  { x: 14, y: 38, size: 2, delay: "0.7s" },
  { x: 9, y: 68, size: 4, delay: "1.4s" },
  { x: 19, y: 82, size: 3, delay: "0.3s" },
  { x: 26, y: 24, size: 2, delay: "1.9s" },
  { x: 31, y: 58, size: 3, delay: "1.1s" },
  { x: 38, y: 86, size: 2, delay: "2.3s" },
  { x: 46, y: 18, size: 3, delay: "0.5s" },
  { x: 54, y: 74, size: 2, delay: "1.6s" },
  { x: 66, y: 15, size: 3, delay: "0.9s" },
  { x: 78, y: 22, size: 2, delay: "2.1s" },
  { x: 88, y: 36, size: 3, delay: "0.4s" },
  { x: 93, y: 66, size: 3, delay: "1.3s" },
  { x: 84, y: 84, size: 2, delay: "1.8s" },
] as const;

export function ContactFooter() {
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const handleCopyEmail = async () => {
    playSwitch();
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    playSwitch();
    const subjectLine = encodeURIComponent(
      subject.trim() || `Kolaborasi Proyek — dari ${name.trim() || "Website"}`
    );
    const bodyText = encodeURIComponent(
      `Halo Andika,\n\nNama: ${name}\nEmail: ${email}\n\n${message}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subjectLine}&body=${bodyText}`;
    setSent(true);
    window.setTimeout(() => setSent(false), 3000);
  };

  const githubUrl =
    PROFILE.socials.find((s) => s.label === "GitHub")?.url ??
    "https://github.com/andikasaid";
  const linkedinUrl =
    PROFILE.socials.find((s) => s.label === "LinkedIn")?.url ??
    "https://www.linkedin.com/in/andika-said-413289326";

  return (
    <footer
      id="kontak"
      className="relative overflow-hidden border-t border-[var(--border)] pt-24 pb-28"
    >
      {/* Subtle Dotted Grid + Twinkling Cyan Particles (matching 00:43 - 00:46) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(rgba(148, 163, 184, 0.25) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {STAR_PARTICLES.map((p, idx) => (
          <span
            key={idx}
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDelay: p.delay,
            }}
            className="animate-twinkle absolute rounded-full bg-cyan-300 shadow-[0_0_8px_rgba(34,211,238,0.8)]"
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Heading & Contact Cards */}
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-[var(--ink)] sm:text-5xl">
              Yuk, bangun sesuatu bersama
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
              Punya proyek, kebutuhan sistem, atau peluang bergabung di tim
              engineering? Kotak masuk saya selalu terbuka.
            </p>

            <div className="mt-8 space-y-4">
              {/* Email + Copy */}
              <div className="flex items-center justify-between gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  onPointerEnter={() => playTick()}
                  className="flex items-center gap-3.5 group"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-400/25 bg-indigo-500/15 text-indigo-300">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[11px] text-[var(--muted)]">Email</p>
                    <p className="text-sm font-semibold text-[var(--ink)] group-hover:text-blue-400">
                      {PROFILE.email}
                    </p>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  title="Salin email"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--card)] px-3 py-1.5 text-xs font-semibold text-[var(--muted)] hover:text-[var(--ink)] cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Salin</span>
                    </>
                  )}
                </button>
              </div>

              {/* GitHub */}
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onPointerEnter={() => playTick()}
                className="flex items-center gap-3.5 group"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-400/25 bg-indigo-500/15 text-indigo-300">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4"
                    aria-hidden="true"
                  >
                    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                    <path d="M9 18c-4.51 2-5-2-7-2" />
                  </svg>
                </span>
                <div>
                  <p className="text-[11px] text-[var(--muted)]">GitHub</p>
                  <p className="text-sm font-semibold text-[var(--ink)] group-hover:text-blue-400">
                    github.com/andikasaid
                  </p>
                </div>
              </a>

              {/* LinkedIn */}
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                onPointerEnter={() => playTick()}
                className="flex items-center gap-3.5 group"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-400/25 bg-indigo-500/15 text-indigo-300">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4"
                    aria-hidden="true"
                  >
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect width="4" height="12" x="2" y="9" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </span>
                <div>
                  <p className="text-[11px] text-[var(--muted)]">LinkedIn</p>
                  <p className="text-sm font-semibold text-[var(--ink)] group-hover:text-blue-400">
                    linkedin.com/in/andika-said-413289326
                  </p>
                </div>
              </a>

              {/* Lokasi */}
              <div className="flex items-center gap-3.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-400/25 bg-indigo-500/15 text-indigo-300">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[11px] text-[var(--muted)]">Lokasi</p>
                  <p className="text-sm font-semibold text-[var(--ink)]">
                    Bekasi, Jawa Barat
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form Card */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6 shadow-2xl sm:p-8"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-[var(--ink)]"
                  >
                    Nama
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Nama lengkap kamu"
                    className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--card-inner)] px-4 py-3 text-sm text-[var(--ink)] placeholder:text-[var(--muted)]/60 focus:border-blue-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-[var(--ink)]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="kamu@contoh.com"
                    className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--card-inner)] px-4 py-3 text-sm text-[var(--ink)] placeholder:text-[var(--muted)]/60 focus:border-blue-400 focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold text-[var(--ink)]"
                >
                  Subjek
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Tentang apa pesan ini?"
                  className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--card-inner)] px-4 py-3 text-sm text-[var(--ink)] placeholder:text-[var(--muted)]/60 focus:border-blue-400 focus:outline-none"
                />
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-[var(--ink)]"
                >
                  Pesan
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Ceritakan proyek atau peluang kerja sama..."
                  className="mt-2 w-full resize-none rounded-xl border border-[var(--border)] bg-[var(--card-inner)] px-4 py-3 text-sm text-[var(--ink)] placeholder:text-[var(--muted)]/60 focus:border-blue-400 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                onPointerEnter={() => playTick()}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white py-3.5 text-sm font-bold text-slate-950 shadow-lg transition-transform hover:-translate-y-0.5 cursor-pointer"
              >
                <Send className="h-4 w-4" />
                <span>{sent ? "Membuka Aplikasi Email..." : "Send message"}</span>
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Colophon Bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-3 border-t border-[var(--border)] pt-6 text-xs text-[var(--muted)] sm:flex-row">
          <p>
            © 2026 {PROFILE.name}. Dibuat dengan Next.js, TypeScript, GSAP, dan
            Motion.
          </p>
          <a
            href="#hero"
            onClick={() => playSwitch()}
            className="font-semibold text-[var(--ink)] hover:text-blue-400"
          >
            Back to top
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="hover:text-[var(--ink)]"
          >
            {PROFILE.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
