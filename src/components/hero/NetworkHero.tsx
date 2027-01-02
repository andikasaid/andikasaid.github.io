"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  Check,
  ChevronDown,
  Code2,
  Cpu,
  Download,
  Gauge,
  GraduationCap,
  Send,
} from "lucide-react";
import { CERTS, PROFILE } from "@/data/portfolio";
import { playSwitch, playTick } from "@/lib/sfx";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const MARQUEE_ROW_1 = [
  "Next.js",
  "TypeScript",
  ".NET MVC",
  "Python",
  "SQL Server",
  "MikroTik",
  "Laravel",
  "Streamlit",
];

const MARQUEE_ROW_2 = [
  "React",
  "C#",
  "Pandas",
  "Android",
  "SQLite",
  "VLAN & Routing",
  "Git & GitHub",
  "Power BI",
];

const BIO_PARAGRAPH_1 =
  "Saya lulusan D3 Manajemen Informatika Politeknik Astra (ASTRAtech) yang membangun aplikasi web full-stack, sistem backend enterprise, Decision Support System, serta infrastruktur jaringan komputer.";

const BIO_PARAGRAPH_2 =
  "Tujuan saya sederhana: menerjemahkan masalah operasional nyata menjadi perangkat lunak yang rapi, terukur, dan siap berjalan stabil di lingkungan produksi.";

const QUICK_JOURNEY = [
  {
    period: "Feb – Jul 2026",
    title: "Full Stack Developer Intern, PT Suryaraya Rubberindo Industries",
    desc: "Membangun Inventory Decision Support System (DSS) end-to-end berbasis Python, Pandas, dan Streamlit.",
    accent: "bg-emerald-400",
  },
  {
    period: "Mei – Okt 2025",
    title: "Backend Developer, Proyek Industri PT GS Battery",
    desc: "Mengembangkan backend ASP.NET MVC, SQL Server, ekstraksi OCR hasil MCU, dan bulk import Excel.",
    accent: "bg-blue-400",
  },
  {
    period: "Des 2025 – Des 2028",
    title: "MikroTik Certified Network Associate (MTCNA)",
    desc: "Sertifikasi kompetensi resmi RouterOS No. 2512NA1105 (routing, firewall, NAT, wireless, QoS).",
    accent: "bg-cyan-400",
  },
] as const;

export function NetworkHero() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const pinTrackRef = useRef<HTMLDivElement | null>(null);
  const greetingRef = useRef<HTMLDivElement | null>(null);
  const blueStageRef = useRef<HTMLDivElement | null>(null);
  const phoneMockRef = useRef<HTMLDivElement | null>(null);
  const leftCopyRef = useRef<HTMLDivElement | null>(null);
  const rightNameRef = useRef<HTMLDivElement | null>(null);
  const pillTopLeftRef = useRef<HTMLDivElement | null>(null);
  const pillBottomRightRef = useRef<HTMLDivElement | null>(null);
  const ringCircleRef = useRef<SVGCircleElement | null>(null);
  const certCountRef = useRef<HTMLSpanElement | null>(null);
  const bioContainerRef = useRef<HTMLDivElement | null>(null);

  const totalCerts = CERTS.length;
  const circumference = 2 * Math.PI * 46; // r = 46 -> ~289

  useGSAP(
    () => {
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reducedMotion) {
        if (ringCircleRef.current) {
          ringCircleRef.current.style.strokeDashoffset = `${
            circumference * 0.22
          }`;
        }
        if (certCountRef.current) {
          certCountRef.current.textContent = String(totalCerts);
        }
        return;
      }

      // Pinned Hero Scroll Choreography matching 00:00 - 00:09 of reference video
      if (
        pinTrackRef.current &&
        greetingRef.current &&
        blueStageRef.current &&
        phoneMockRef.current
      ) {
        const counterObj = { val: 0 };

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: pinTrackRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.65,
          },
        });

        // Step 1: Blur & scale down greeting while Royal Blue Stage rises up
        tl.to(
          greetingRef.current,
          {
            scale: 0.9,
            opacity: 0.08,
            filter: "blur(12px)",
            duration: 1,
            ease: "power2.inOut",
          },
          0
        )
          .fromTo(
            blueStageRef.current,
            { yPercent: 102, scale: 0.94 },
            { yPercent: 0, scale: 1, duration: 1.15, ease: "power3.out" },
            0.08
          )
          // Step 2: Phone mockup rises into center stage
          .fromTo(
            phoneMockRef.current,
            { y: 180, opacity: 0, scale: 0.92 },
            { y: 0, opacity: 1, scale: 1, duration: 0.9, ease: "power3.out" },
            0.75
          )
          // Step 3: Animate SVG circular progress ring & count 0 -> 12
          .fromTo(
            ringCircleRef.current,
            { strokeDashoffset: circumference },
            {
              strokeDashoffset: circumference * 0.22,
              duration: 1,
              ease: "power2.out",
            },
            1.2
          )
          .to(
            counterObj,
            {
              val: totalCerts,
              duration: 1,
              ease: "power2.out",
              onUpdate: () => {
                if (certCountRef.current) {
                  certCountRef.current.textContent = String(
                    Math.round(counterObj.val)
                  );
                }
              },
            },
            1.2
          )
          // Step 4: Pop floating glass pills, left editorial copy & right display name
          .fromTo(
            [pillTopLeftRef.current, pillBottomRightRef.current],
            { opacity: 0, scale: 0.84, y: 18 },
            {
              opacity: 1,
              scale: 1,
              y: 0,
              stagger: 0.15,
              duration: 0.7,
              ease: "back.out(1.4)",
            },
            1.45
          )
          .fromTo(
            [leftCopyRef.current, rightNameRef.current],
            { opacity: 0, y: 26 },
            {
              opacity: 1,
              y: 0,
              stagger: 0.12,
              duration: 0.75,
              ease: "power3.out",
            },
            1.55
          )
          // Hold stage cleanly for viewer to read before unpinning
          .to({}, { duration: 0.85 });
      }

      // Word-by-word Scroll Illumination in About Section (00:12 - 00:14)
      if (bioContainerRef.current) {
        const words =
          bioContainerRef.current.querySelectorAll<HTMLElement>(
            "[data-bio-word]"
          );
        if (words.length > 0) {
          gsap.fromTo(
            words,
            { opacity: 0.24 },
            {
              opacity: 1,
              stagger: 0.03,
              ease: "none",
              scrollTrigger: {
                trigger: bioContainerRef.current,
                start: "top 82%",
                end: "bottom 52%",
                scrub: 0.4,
              },
            }
          );
        }
      }
    },
    { scope: rootRef }
  );

  const renderWords = (text: string, prefix: string) =>
    text.split(" ").map((word, idx) => (
      <span
        key={`${prefix}-${idx}`}
        data-bio-word=""
        className="inline-block mr-[0.3em] transition-opacity"
      >
        {word}
      </span>
    ));

  return (
    <div ref={rootRef}>
      {/* ===================================================================== */}
      {/* SCENE 1: PINNED GREETING -> ROYAL BLUE IPHONE STAGE (00:00 - 00:09)    */}
      {/* ===================================================================== */}
      <section id="hero" ref={pinTrackRef} className="relative h-[310vh]">
        <div className="sticky top-0 flex h-[100svh] w-full items-center justify-center overflow-hidden px-3 py-3 sm:px-6 sm:py-5">
          {/* Layer 1: Initial Centered Greeting */}
          <div
            ref={greetingRef}
            className="mx-auto flex max-w-4xl flex-col items-center px-4 text-center will-change-transform"
          >
            <h1 className="font-display text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-6xl md:text-7xl">
              <span className="block text-[var(--ink)]">
                Selamat datang di portofolio
              </span>
              <span className="mt-1 block bg-gradient-to-r from-slate-200 via-blue-200 to-slate-400 bg-clip-text text-transparent">
                Andika Said.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-sm leading-relaxed text-[var(--muted)] sm:text-base md:text-lg">
              Full Stack Developer lulusan D3 Manajemen Informatika Politeknik
              Astra, fokus membangun sistem web, backend enterprise, DSS, dan
              infrastruktur jaringan.
            </p>

            <div className="mt-12 flex flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.26em] text-[var(--muted)]">
              <span>SCROLL UNTUK MENJELAJAH</span>
              <ChevronDown className="h-4 w-4 animate-bounce text-blue-400" />
            </div>
          </div>

          {/* Layer 2: Rising Royal Blue Showcase Card */}
          <div
            ref={blueStageRef}
            className="absolute inset-2.5 sm:inset-5 flex items-center justify-center overflow-hidden rounded-[26px] sm:rounded-[34px] border border-blue-300/15 bg-gradient-to-br from-[#132F78] via-[#0D2156] to-[#071232] px-5 py-8 shadow-[0_30px_90px_rgba(0,0,0,0.65)] will-change-transform"
          >
            {/* Subtle Ambient Stage Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(59,130,246,0.24),transparent_65%)]"
            />

            <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 lg:grid-cols-12">
              {/* Left Stage Copy */}
              <div
                ref={leftCopyRef}
                className="hidden lg:col-span-4 lg:flex lg:flex-col lg:pr-4 text-white"
              >
                <h2 className="font-display text-3xl xl:text-4xl font-extrabold leading-[1.15] tracking-tight">
                  Full-stack, dari sistem ke jaringan.
                </h2>
                <p className="mt-4 text-sm xl:text-base leading-relaxed text-blue-100/80">
                  Lulusan Politeknik Astra yang merancang fondasi kuat di{" "}
                  <strong className="font-semibold text-white">
                    Next.js, .NET MVC, Python, dan SQL Server
                  </strong>
                  , sekaligus tersertifikasi resmi pada manajemen jaringan{" "}
                  <strong className="font-semibold text-white">
                    MikroTik RouterOS
                  </strong>
                  .
                </p>
              </div>

              {/* Center iPhone Dynamic Island Mockup + Floating Glass Callouts */}
              <div className="relative mx-auto flex items-center justify-center lg:col-span-4">
                {/* Top-Left Floating Glass Callout */}
                <div
                  ref={pillTopLeftRef}
                  className="absolute -top-3 -left-6 sm:-left-28 z-30 flex items-center gap-3 rounded-2xl border border-blue-200/20 bg-[#1B3168]/80 px-3.5 py-2.5 text-white shadow-2xl backdrop-blur-xl will-change-transform"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-blue-500/25 text-blue-300">
                    <GraduationCap className="h-4 w-4" />
                  </span>
                  <div className="text-left">
                    <p className="text-[11px] font-bold leading-tight">
                      D3 Manajemen Informatika
                    </p>
                    <p className="text-[10px] text-blue-200/75">
                      Politeknik Astra (ASTRAtech)
                    </p>
                  </div>
                </div>

                {/* Bottom-Right Floating Glass Callout */}
                <div
                  ref={pillBottomRightRef}
                  className="absolute -right-6 bottom-8 sm:-right-28 z-30 flex items-center gap-3 rounded-2xl border border-blue-200/20 bg-[#162754]/85 px-3.5 py-2.5 text-white shadow-2xl backdrop-blur-xl will-change-transform"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-indigo-500/25 text-indigo-300">
                    <Cpu className="h-4 w-4" />
                  </span>
                  <div className="text-left">
                    <p className="text-[11px] font-bold leading-tight">
                      MTCNA Certified
                    </p>
                    <p className="text-[10px] text-blue-200/75">
                      MikroTik · 2512NA1105
                    </p>
                  </div>
                </div>

                {/* iPhone Chassis */}
                <div
                  ref={phoneMockRef}
                  className="relative z-20 w-[262px] sm:w-[292px] rounded-[42px] border-[5px] border-[#253047] bg-[#0A101D] p-4 text-white shadow-[0_28px_70px_rgba(0,0,0,0.75)] will-change-transform"
                >
                  {/* Dynamic Island */}
                  <div className="mx-auto mb-4 h-5 w-24 rounded-full bg-black" />

                  {/* App Header inside Phone */}
                  <div className="flex items-center justify-between px-1">
                    <div>
                      <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-slate-400">
                        PORTOFOLIO
                      </p>
                      <p className="font-display text-base font-bold text-white">
                        Perjalananku
                      </p>
                    </div>
                    <div className="relative h-8 w-8 overflow-hidden rounded-full border border-white/20">
                      <Image
                        src={PROFILE.avatarPath}
                        alt={PROFILE.name}
                        fill
                        sizes="32px"
                        className="object-cover object-[50%_20%]"
                      />
                    </div>
                  </div>

                  {/* Circular Animated Ring Counter */}
                  <div className="relative my-5 flex items-center justify-center">
                    <svg
                      className="h-32 w-32 -rotate-90"
                      viewBox="0 0 112 112"
                    >
                      <circle
                        cx="56"
                        cy="56"
                        r="46"
                        fill="none"
                        stroke="rgba(148,163,184,0.14)"
                        strokeWidth="8"
                      />
                      <circle
                        ref={ringCircleRef}
                        cx="56"
                        cy="56"
                        r="46"
                        fill="none"
                        stroke="#3B82F6"
                        strokeWidth="8"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        strokeDashoffset={circumference}
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                      <span
                        ref={certCountRef}
                        className="font-display text-2xl font-extrabold text-white"
                      >
                        0
                      </span>
                      <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-slate-400">
                        SERTIFIKAT
                      </span>
                    </div>
                  </div>

                  {/* 3 Stack Cards inside Phone */}
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-3 rounded-2xl border border-white/8 bg-[#111A2E] px-3 py-2.5">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <div>
                        <p className="text-xs font-bold leading-tight">
                          Python &amp; Next.js
                        </p>
                        <p className="text-[10px] text-slate-400">
                          Full-Stack &amp; DSS
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 rounded-2xl border border-white/8 bg-[#111A2E] px-3 py-2.5">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-500/15 text-blue-400">
                        <Gauge className="h-3.5 w-3.5" />
                      </span>
                      <div>
                        <p className="text-xs font-bold leading-tight">
                          .NET MVC &amp; SQL Server
                        </p>
                        <p className="text-[10px] text-slate-400">
                          Backend Enterprise
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 rounded-2xl border border-white/8 bg-[#111A2E] px-3 py-2.5">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-500/15 text-indigo-300">
                        <Code2 className="h-3.5 w-3.5" />
                      </span>
                      <div>
                        <p className="text-xs font-bold leading-tight">
                          MikroTik RouterOS
                        </p>
                        <p className="text-[10px] text-slate-400">
                          Routing, Firewall &amp; VLAN
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Home Indicator */}
                  <div className="mx-auto mt-4 h-1 w-24 rounded-full bg-white/25" />
                </div>
              </div>

              {/* Right Giant Metallic Display Name */}
              <div
                ref={rightNameRef}
                className="text-center lg:col-span-4 lg:text-right"
              >
                <span className="font-display text-4xl sm:text-6xl xl:text-7xl font-extrabold tracking-tight bg-gradient-to-b from-white via-slate-200 to-slate-400 bg-clip-text text-transparent select-none">
                  ANDIKA
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* QUICK CTA BAR + DUAL OPPOSING KINETIC MARQUEE (00:09.5 - 00:11.5)     */}
      {/* ===================================================================== */}
      <div className="relative overflow-hidden py-12">
        <div className="mx-auto flex flex-col items-center justify-center gap-4 px-4 text-center">
          <p className="text-xs text-[var(--muted)]">
            Unduh dokumen lengkap atau mulai diskusi proyek.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={PROFILE.cvPath}
              download
              onPointerEnter={() => playTick()}
              onClick={() => playSwitch()}
              className="inline-flex items-center gap-2.5 rounded-2xl bg-white px-6 py-3 text-xs font-bold text-slate-950 shadow-lg transition-transform hover:-translate-y-0.5"
            >
              <Download className="h-4 w-4" />
              <span>Download CV</span>
            </a>

            <a
              href="#kontak"
              onPointerEnter={() => playTick()}
              onClick={() => playSwitch()}
              className="inline-flex items-center gap-2.5 rounded-2xl border border-[var(--border)] bg-[var(--card)] px-6 py-3 text-xs font-bold text-[var(--ink)] transition-colors hover:border-blue-400/50"
            >
              <Send className="h-3.5 w-3.5 text-blue-400" />
              <span>Hire Me</span>
            </a>
          </div>
        </div>

        {/* Dual Opposing Kinetic Marquee */}
        <div aria-hidden="true" className="mt-14 space-y-2 select-none">
          <div className="animate-marquee-left">
            {[0, 1].map((dup) => (
              <div key={`r1-${dup}`} className="flex shrink-0 items-center">
                {MARQUEE_ROW_1.map((item) => (
                  <span
                    key={`${dup}-${item}`}
                    className="mx-5 font-display text-4xl sm:text-6xl font-extrabold tracking-tight text-[var(--ink)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            ))}
          </div>

          <div className="animate-marquee-right">
            {[0, 1].map((dup) => (
              <div key={`r2-${dup}`} className="flex shrink-0 items-center">
                {MARQUEE_ROW_2.map((item) => (
                  <span
                    key={`${dup}-${item}`}
                    className="text-stroke-outline mx-5 font-display text-4xl sm:text-6xl font-extrabold tracking-tight"
                  >
                    {item}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* SCENE 2: ABOUT SECTION WITH PORTRAIT PHOTO & WORD REVEAL (00:12-00:15)*/}
      {/* ===================================================================== */}
      <section
        id="tentang"
        className="relative mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 md:py-28"
      >
        <h2 className="max-w-xl font-display text-3xl font-extrabold leading-tight tracking-tight text-[var(--ink)] sm:text-5xl">
          Mengubah kebutuhan menjadi sistem yang rapi
        </h2>

        <div className="mt-12 grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Main Suit Portrait + Overlapping Inset Mobile Frame */}
          <div className="relative mx-auto w-full max-w-md lg:col-span-5">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--card)] shadow-2xl">
              <Image
                src={PROFILE.avatarPath}
                alt={PROFILE.name}
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 420px"
                className="object-cover object-[50%_18%]"
              />
            </div>

            {/* Overlapping Mini Phone Frame at Bottom-Right (matching 00:13) */}
            <div className="absolute -right-3 -bottom-6 sm:-right-6 w-32 sm:w-40 overflow-hidden rounded-[22px] border-[4px] border-[#0D162B] bg-[#0B1220] shadow-[0_20px_50px_rgba(0,0,0,0.7)]">
              <div className="mx-auto mt-1.5 h-2.5 w-12 rounded-full bg-black" />
              <div className="relative mt-1.5 aspect-[3/4] w-full overflow-hidden">
                <Image
                  src={PROFILE.avatarPath}
                  alt={`${PROFILE.name} closeup`}
                  fill
                  sizes="160px"
                  className="object-cover object-[50%_15%] scale-110"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-2.5">
                  <p className="font-mono text-[9px] font-semibold text-cyan-300">
                    MTCNA · ASTech
                  </p>
                  <p className="text-[10px] font-bold text-white">
                    Bekasi, ID
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Avatar Header + Scroll Word Illumination + Info Grid */}
          <div className="lg:col-span-7 space-y-7">
            <div className="flex items-center gap-3.5">
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-blue-400/30">
                <Image
                  src={PROFILE.avatarPath}
                  alt={PROFILE.name}
                  fill
                  sizes="48px"
                  className="object-cover object-[50%_18%]"
                />
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-[var(--ink)]">
                  {PROFILE.name}
                </h3>
                <p className="text-xs text-[var(--muted)]">
                  {PROFILE.education}
                </p>
              </div>
            </div>

            {/* Word-by-word Scroll Illuminated Narrative */}
            <div
              ref={bioContainerRef}
              className="space-y-4 text-base sm:text-lg font-medium leading-relaxed text-[var(--ink)]"
            >
              <p>{renderWords(BIO_PARAGRAPH_1, "p1")}</p>
              <p>{renderWords(BIO_PARAGRAPH_2, "p2")}</p>
            </div>

            {/* 2x2 Metadata Grid */}
            <div className="grid grid-cols-1 gap-4 border-t border-b border-[var(--border)] py-5 sm:grid-cols-2">
              <div>
                <p className="text-[11px] text-[var(--muted)]">Nama</p>
                <p className="mt-0.5 text-sm font-semibold text-[var(--ink)]">
                  {PROFILE.name}
                </p>
              </div>
              <div>
                <p className="text-[11px] text-[var(--muted)]">Pendidikan</p>
                <p className="mt-0.5 text-sm font-semibold text-[var(--ink)]">
                  D3 Manajemen Informatika, Politeknik Astra
                </p>
              </div>
              <div>
                <p className="text-[11px] text-[var(--muted)]">Email</p>
                <p className="mt-0.5 text-sm font-semibold text-[var(--ink)]">
                  {PROFILE.email}
                </p>
              </div>
              <div>
                <p className="text-[11px] text-[var(--muted)]">Lokasi</p>
                <p className="mt-0.5 text-sm font-semibold text-[var(--ink)]">
                  Bekasi, Jawa Barat
                </p>
              </div>
            </div>

            {/* Mini Vertical Status Highlights */}
            <div className="relative space-y-5 pl-5 before:absolute before:top-2 before:bottom-2 before:left-[5px] before:w-px before:bg-[var(--border)]">
              {QUICK_JOURNEY.map((j) => (
                <div key={j.title} className="relative">
                  <span
                    className={`absolute top-1.5 -left-[18px] h-2.5 w-2.5 rounded-full ${j.accent}`}
                  />
                  <p className="font-mono text-[11px] text-blue-400">
                    {j.period}
                  </p>
                  <p className="text-sm font-bold text-[var(--ink)]">
                    {j.title}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[var(--muted)]">
                    {j.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-1">
              <a
                href={PROFILE.cvPath}
                download
                onPointerEnter={() => playTick()}
                onClick={() => playSwitch()}
                className="inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3 text-xs font-bold text-slate-950 shadow-lg transition-transform hover:-translate-y-0.5"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
