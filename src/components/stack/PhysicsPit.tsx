"use client";

import { useState } from "react";
import { motion } from "motion/react";
import {
  Atom,
  Bot,
  Braces,
  Check,
  Clock,
  Code2,
  Cpu,
  Database,
  FileSpreadsheet,
  GitBranch,
  Globe,
  Layers,
  Layout,
  Network,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Users,
  Workflow,
} from "lucide-react";
import { STACK } from "@/data/portfolio";
import { playSwitch, playTick } from "@/lib/sfx";

const FOCUS_TRACKS = [
  { label: "Full-Stack Web (Next.js, React, TypeScript)", pct: 90 },
  { label: "Backend Enterprise (.NET MVC, C#, Laravel)", pct: 88 },
  { label: "Data, DSS & SQL (Python, Pandas, SQL Server)", pct: 86 },
  { label: "Network Infrastructure (MikroTik RouterOS, VLAN)", pct: 84 },
] as const;

const RING_GAUGES = [
  { label: "Web & API", value: 90, stroke: "#10B981" },
  { label: "Data & DSS", value: 86, stroke: "#3B82F6" },
  { label: "MikroTik", value: 84, stroke: "#8B5CF6" },
] as const;

const CERT_ISSUERS = [
  { name: "ID-Networkers", count: 7, max: 7 },
  { name: "Aguna Course", count: 3, max: 7 },
  { name: "MikroTik", count: 1, max: 7 },
  { name: "Politeknik Astra", count: 1, max: 7 },
] as const;

const FEATURED_TECH = [
  {
    id: "nextjs",
    name: "Next.js",
    Icon: Globe,
    usage: "Arsitektur web full-stack modern, App Router, SSR, dan Static Export cepat.",
  },
  {
    id: "typescript",
    name: "TypeScript",
    Icon: Code2,
    usage: "Pengembangan aplikasi frontend & backend dengan strict static type safety.",
  },
  {
    id: "react",
    name: "React",
    Icon: Atom,
    usage: "Membangun komponen antarmuka interaktif, state terukur, dan animasi 60fps.",
  },
  {
    id: "tailwind",
    name: "Tailwind",
    Icon: Layers,
    usage: "Sistem desain responsif dari layar ponsel hingga desktop dengan CSS modern.",
  },
  {
    id: "dotnet",
    name: ".NET MVC",
    Icon: Server,
    usage: "Backend enterprise C# untuk aplikasi GS Medical Care (OCR & bulk import Excel).",
  },
  {
    id: "python",
    name: "Python",
    Icon: Braces,
    usage: "Pemrosesan data Pandas & logika optimasi stok pada proyek Inventory DSS PT SRI.",
  },
  {
    id: "streamlit",
    name: "Streamlit",
    Icon: FileSpreadsheet,
    usage: "Antarmuka dasbor analitik interaktif untuk Decision Support System produksi.",
  },
  {
    id: "laravel",
    name: "Laravel",
    Icon: Workflow,
    usage: "Pengembangan sistem informasi web berbasis MVC, autentikasi, dan REST API.",
  },
  {
    id: "sqlserver",
    name: "SQL Server",
    Icon: Database,
    usage: "Perancangan skema relasional, query analitik, dan integritas data rekam medis.",
  },
  {
    id: "android",
    name: "Android & SQLite",
    Icon: Smartphone,
    usage: "Aplikasi mobile native Java offline-first untuk manajemen transaksi Laundry System.",
  },
  {
    id: "mikrotik",
    name: "MikroTik",
    Icon: Network,
    usage: "Konfigurasi RouterOS tersertifikasi MTCNA (routing, firewall, NAT, wireless, QoS).",
  },
  {
    id: "git",
    name: "Git & GitHub",
    Icon: GitBranch,
    usage: "Kontrol versi kolaboratif, manajemen cabang rilis, dan CI/CD GitHub Actions.",
  },
] as const;

const SOFT_SKILLS = [
  { label: "Pemecahan Masalah (QCC)", Icon: Sparkles },
  { label: "Kerja Sama Tim", Icon: Users },
  { label: "Analisis Sistem", Icon: Cpu },
  { label: "Manajemen Waktu", Icon: Clock },
  { label: "Troubleshooting Jaringan", Icon: ShieldCheck },
  { label: "Dokumentasi Rapi", Icon: Check },
] as const;

const SPECIALTIES = [
  {
    title: "Full-Stack Web Systems",
    desc: "Aplikasi web responsif end-to-end dengan arsitektur bersih dari antarmuka hingga basis data.",
    Icon: Layout,
  },
  {
    title: "Backend & Enterprise App",
    desc: "Pengembangan logika bisnis ASP.NET MVC (C#) & Laravel, validasi bulk Excel, dan ekstraksi OCR.",
    Icon: Server,
  },
  {
    title: "Decision Support System",
    desc: "Sistem pendukung keputusan berbasis Python, Pandas, dan Streamlit untuk optimasi stok & produksi.",
    Icon: FileSpreadsheet,
  },
  {
    title: "MikroTik & Networking",
    desc: "Perancangan topologi jaringan, VLAN, routing, firewall, NAT, dan simulasi perangkat PNETLab/Cisco.",
    Icon: Network,
  },
  {
    title: "Mobile Offline-First",
    desc: "Aplikasi Android native dengan penyimpanan lokal SQLite yang tetap andal tanpa koneksi internet.",
    Icon: Smartphone,
  },
  {
    title: "Otomasi & Integrasi Bot",
    desc: "Panel web admin terintegrasi Telegram Bot API untuk penjadwalan siaran dan layanan informasi real-time.",
    Icon: Bot,
  },
] as const;

export function PhysicsPit() {
  const [selectedTechId, setSelectedTechId] = useState<string>(
    FEATURED_TECH[0].id
  );

  const selectedTech =
    FEATURED_TECH.find((t) => t.id === selectedTechId) ?? FEATURED_TECH[0];

  const ringCircumference = 2 * Math.PI * 22;

  return (
    <section
      id="stack"
      className="relative mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 md:py-28"
    >
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="font-display text-3xl font-extrabold tracking-tight text-[var(--ink)] sm:text-5xl">
          Skill dan teknologi
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--muted)] sm:text-base">
          Alat, bahasa pemrograman, dan infrastruktur jaringan yang saya pakai
          untuk mewujudkan sistem. Arahkan kursor atau sentuh kartunya.
        </p>
      </motion.div>

      {/* =================================================================== */}
      {/* TOP BENTO DASHBOARD (3 COLUMNS MATCHING 00:16)                      */}
      {/* =================================================================== */}
      <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Card 1: Engineering Focus Progress Bars */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col justify-between rounded-3xl border border-[var(--border)] bg-[var(--card)] p-5 lg:col-span-5"
        >
          <p className="text-xs font-medium text-[var(--muted)]">
            Fokus rekayasa sistem
          </p>

          <div className="mt-4 rounded-2xl border border-blue-400/15 bg-gradient-to-br from-[#102456] via-[#0D1C42] to-[#09132E] p-5 text-white">
            <p className="text-[11px] font-medium text-blue-300">
              Prinsip kerja
            </p>
            <h3 className="mt-1 font-display text-xl font-extrabold tracking-tight sm:text-2xl">
              Terukur, rapi, siap produksi.
            </h3>

            <div className="mt-5 space-y-3.5">
              {FOCUS_TRACKS.map((track) => (
                <div key={track.label}>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-200">
                      {track.label}
                    </span>
                    <span className="font-mono text-[11px] text-blue-300">
                      {track.pct}%
                    </span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${track.pct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.9, ease: "easeOut" }}
                      className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Card 2: macOS CLI Build Log (engineering.log) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="flex flex-col justify-between rounded-3xl border border-[var(--border)] bg-[#0A0F1D] p-5 text-slate-200 lg:col-span-4"
        >
          <div className="flex items-center justify-between border-b border-white/8 pb-3">
            <span className="font-mono text-xs text-slate-400">
              build-pipeline.log
            </span>
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500/85" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/85" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/85" />
            </div>
          </div>

          <div className="mt-4 space-y-2.5 font-mono text-[11px] leading-relaxed">
            <div>
              <p className="text-slate-300">$ build inventory-dss</p>
              <p className="text-emerald-400">
                ✓ Python + Pandas + Streamlit (PT SRI)
              </p>
            </div>
            <div>
              <p className="text-slate-300">$ build gs-medical-care</p>
              <p className="text-emerald-400">
                ✓ ASP.NET MVC + SQL Server + OCR
              </p>
            </div>
            <div>
              <p className="text-slate-300">$ routeros --verify mtcna</p>
              <p className="text-cyan-300">
                ✓ Routing, Firewall, NAT (2512NA1105)
              </p>
            </div>
            <div>
              <p className="text-slate-300">$ deploy --prod</p>
              <p className="text-emerald-400">✓ Portfolio v2 sudah online</p>
              <p className="text-blue-400 underline">
                → andika-porto-v2.vercel.app
              </p>
            </div>
          </div>
        </motion.div>

        {/* Card 3: Right Stacked Gauges & Certificate Publisher Breakdown */}
        <div className="flex flex-col gap-4 lg:col-span-3">
          {/* Circular Gauges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.14 }}
            className="rounded-3xl border border-[var(--border)] bg-[var(--card)] p-5"
          >
            <p className="text-xs font-semibold text-[var(--ink)]">
              Cakupan domain
            </p>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              {RING_GAUGES.map((g) => (
                <div key={g.label} className="flex flex-col items-center">
                  <div className="relative flex h-14 w-14 items-center justify-center">
                    <svg className="h-14 w-14 -rotate-90" viewBox="0 0 56 56">
                      <circle
                        cx="28"
                        cy="28"
                        r="22"
                        fill="none"
                        stroke="rgba(148,163,184,0.15)"
                        strokeWidth="4.5"
                      />
                      <motion.circle
                        cx="28"
                        cy="28"
                        r="22"
                        fill="none"
                        stroke={g.stroke}
                        strokeWidth="4.5"
                        strokeLinecap="round"
                        strokeDasharray={ringCircumference}
                        initial={{ strokeDashoffset: ringCircumference }}
                        whileInView={{
                          strokeDashoffset:
                            ringCircumference * (1 - g.value / 100),
                        }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: "easeOut" }}
                      />
                    </svg>
                    <span className="absolute font-display text-xs font-extrabold text-[var(--ink)]">
                      {g.value}
                    </span>
                  </div>
                  <span className="mt-1 text-[10px] text-[var(--muted)]">
                    {g.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Certificate Publisher Breakdown */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex-1 rounded-3xl border border-[var(--border)] bg-[var(--card)] p-5"
          >
            <p className="text-xs font-semibold text-[var(--ink)]">
              Sertifikat
            </p>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="font-display text-3xl font-extrabold text-[var(--ink)]">
                12
              </span>
              <span className="text-[11px] text-[var(--muted)]">
                dari 4 penerbit
              </span>
            </div>

            <div className="mt-3.5 space-y-2">
              {CERT_ISSUERS.map((issuer) => (
                <div
                  key={issuer.name}
                  className="grid grid-cols-[1fr_56px_14px] items-center gap-2 text-[11px]"
                >
                  <span className="truncate text-[var(--muted)]">
                    {issuer.name}
                  </span>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-500/15">
                    <div
                      style={{ width: `${(issuer.count / issuer.max) * 100}%` }}
                      className="h-full rounded-full bg-cyan-400"
                    />
                  </div>
                  <span className="text-right font-mono text-[var(--ink)]">
                    {issuer.count}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* =================================================================== */}
      {/* INTERACTIVE 12-TILE TECH GRID (MATCHING 00:17 - 00:18)              */}
      {/* =================================================================== */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mt-4 rounded-3xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-[var(--ink)]">
            Teknologi yang saya pakai
          </p>
          <span className="font-mono text-[11px] text-[var(--muted)]">
            {STACK.length} stack terdaftar
          </span>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {FEATURED_TECH.map(({ id, name, Icon }) => {
            const active = selectedTechId === id;
            return (
              <button
                key={id}
                type="button"
                onPointerEnter={() => {
                  playTick();
                  setSelectedTechId(id);
                }}
                onClick={() => {
                  playSwitch();
                  setSelectedTechId(id);
                }}
                className={`flex flex-col items-center justify-center gap-2 rounded-2xl border px-3 py-4 text-center transition-all cursor-pointer ${
                  active
                    ? "border-amber-400/60 bg-amber-400/10 text-amber-200 shadow-[0_0_24px_rgba(251,191,36,0.12)]"
                    : "border-[var(--border)] bg-[var(--card-inner)] text-[var(--ink)] hover:border-blue-400/40"
                }`}
              >
                <Icon
                  className={`h-5 w-5 ${
                    active ? "text-amber-300" : "text-slate-400"
                  }`}
                />
                <span className="text-xs font-semibold">{name}</span>
              </button>
            );
          })}
        </div>

        {/* Remaining Full Stack Chips */}
        <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[var(--border)] pt-3.5">
          {STACK.map((s) => (
            <span
              key={s.id}
              className="rounded-lg border border-[var(--border)] bg-[var(--card-inner)] px-2.5 py-1 font-mono text-[11px] text-[var(--muted)]"
            >
              {s.label}
            </span>
          ))}
        </div>

        <p className="mt-3.5 text-xs text-[var(--muted)]">
          <strong className="font-semibold text-[var(--ink)]">
            {selectedTech.name}:{" "}
          </strong>
          {selectedTech.usage}
        </p>
      </motion.div>

      {/* Soft Skills Card */}
      <div className="mt-4 rounded-3xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6">
        <p className="text-xs font-semibold text-[var(--ink)]">Soft skill</p>
        <div className="mt-3.5 flex flex-wrap gap-2">
          {SOFT_SKILLS.map(({ label, Icon }) => (
            <span
              key={label}
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--card-inner)] px-3.5 py-2 text-xs font-medium text-[var(--ink)]"
            >
              <Icon className="h-3.5 w-3.5 text-blue-400" />
              <span>{label}</span>
            </span>
          ))}
        </div>
      </div>

      {/* =================================================================== */}
      {/* "BIDANG YANG SAYA DALAMI" 6 SPECIALTY CARDS (00:21 - 00:24)         */}
      {/* =================================================================== */}
      <div className="mt-24">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-[var(--ink)] sm:text-5xl">
            Bidang yang saya dalami
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--muted)] sm:text-base">
            Kapabilitas utama yang saya bangun melalui magang manufaktur, proyek
            industri, dan sertifikasi jaringan.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SPECIALTIES.map(({ title, desc, Icon }, idx) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              onPointerEnter={() => playTick()}
              className="group rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/40"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-[0_0_24px_rgba(37,99,235,0.45)]">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display text-lg font-bold text-[var(--ink)]">
                {title}
              </h3>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[var(--muted)]">
                {desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
