export interface ProjectAsideItem {
  k: string;
  v: string;
  accent?: boolean;
}

export interface ProjectLink {
  label: string;
  url: string;
}

export interface Project {
  id: string;
  index: string;
  category: "data" | "web" | "mobile";
  featured: boolean;
  status: string;
  isLive: boolean;
  period: string;
  company: string;
  title: string;
  summary: string;
  role: string;
  problem: string;
  solution: string;
  output: string;
  tags: string[];
  aside: ProjectAsideItem[];
  images: string[];
  privateNote?: string;
  links: ProjectLink[];
}

export type CertDomain = "networking" | "programming" | "achievement";

export interface Cert {
  id: string;
  featured: boolean;
  tier?: string;
  domain: CertDomain;
  title: string;
  org: string;
  date: string;
  credId: string;
  desc: string;
  tags: string[];
  images: string[];
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  org: string;
  detail: string;
  type: "work" | "leadership" | "education";
}

export interface StackItem {
  id: string;
  label: string;
  group: "frontend" | "backend" | "data" | "mobile" | "network" | "tools";
}

export interface SocialLink {
  label: string;
  url: string;
  handle: string;
}

export interface ProfileData {
  name: string;
  role: string;
  subtitle: string;
  bio: string;
  location: string;
  education: string;
  email: string;
  cvPath: string;
  avatarPath: string;
  siteUrl: string;
  marquee: string[];
  socials: SocialLink[];
}

export const PROFILE: ProfileData = {
  name: "Andika Said",
  role: "Full Stack Developer",
  subtitle: "Full Stack Developer · Web Systems, Backend & MikroTik Networking",
  bio: "Full Stack Developer dari Bekasi, lulusan D3 Manajemen Informatika Politeknik Astra (ASTRAtech). Membangun sistem web end-to-end, backend enterprise, Decision Support System, dan infrastruktur jaringan MikroTik.",
  location: "Bekasi, Indonesia",
  education: "D3 Manajemen Informatika · Politeknik Astra",
  email: "andikasaid88@gmail.com",
  cvPath: "/CV Andika Said CDC.pdf",
  avatarPath: "/assets/profile-andika.jpg",
  siteUrl: "https://andikasaid.github.io/",
  marquee: [
    "Next.js",
    ".NET MVC",
    "Laravel",
    "MikroTik",
    "Python",
    "SQL Server",
  ],
  socials: [
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/andika-said-413289326",
      handle: "in/andika-said-413289326",
    },
    {
      label: "GitHub",
      url: "https://github.com/andikasaid",
      handle: "github.com/andikasaid",
    },
    {
      label: "Instagram",
      url: "https://instagram.com/andhsayyeid",
      handle: "@andhsayyeid",
    },
  ],
};

export const PROJECTS: Project[] = [
  {
    id: "inventory-dss",
    index: "01",
    category: "data",
    featured: true,
    status: "Selesai",
    isLive: true,
    period: "Feb – Jul 2026",
    company: "PT Suryaraya Rubberindo Industries · Magang",
    title: "Inventory DSS",
    summary:
      "Decision Support System berbasis Python dan Streamlit yang dibangun end-to-end untuk membantu optimasi stok dan kestabilan jadwal produksi.",
    role: "Full Stack Developer",
    problem:
      "Perencanaan ketersediaan stok membutuhkan analisis cepat agar tidak mengganggu ritme produksi.",
    solution:
      "Membangun aplikasi secara menyeluruh mulai dari pemrosesan data Pandas, logika pendukung keputusan, hingga antarmuka analitik interaktif menggunakan Streamlit.",
    output:
      "Diselesaikan sebagai bagian dari program magang 6 bulan (Feb – Jul 2026).",
    tags: ["Python", "Streamlit", "Pandas", "DSS"],
    aside: [
      { k: "STATUS", v: "Selesai", accent: true },
      { k: "PERAN", v: "Full Stack Developer" },
      { k: "PERIODE", v: "Feb – Jul 2026" },
      { k: "STACK", v: "Python · Streamlit" },
    ],
    images: ["/assets/projects/inventory-dss-1.png"],
    privateNote: "Kode & data internal perusahaan (NDA).",
    links: [],
  },
  {
    id: "gs-medical-care",
    index: "02",
    category: "web",
    featured: false,
    status: "Selesai",
    isLive: false,
    period: "Mei – Okt 2025",
    company: "PT GS Battery",
    title: "GS Medical Care",
    summary:
      "Aplikasi web manajemen Medical Check-Up (MCU) dan rekam medis karyawan dengan fitur OCR, unggahan Excel, dan dasbor analitik.",
    role: "Backend Developer",
    problem:
      "Input dan rekap hasil MCU karyawan secara manual lambat dan rentan kesalahan pencatatan.",
    solution:
      "Membangun logika backend ASP.NET MVC dan skema database SQL Server untuk pemrosesan dokumen OCR, validasi bulk import Excel, serta penyediaan data analitik kesehatan.",
    output: "Digunakan dalam kolaborasi proyek industri PT GS Battery.",
    tags: [".NET MVC", "C#", "SQL Server", "OCR"],
    aside: [
      { k: "STATUS", v: "Selesai", accent: true },
      { k: "PERAN", v: "Backend Developer" },
      { k: "PERIODE", v: "Mei – Okt 2025" },
      { k: "STACK", v: ".NET MVC · SQL Server" },
    ],
    images: ["/assets/projects/gs-medical-care-1.png"],
    privateNote: "Sistem internal perusahaan — repository tidak publik.",
    links: [],
  },
  {
    id: "chatbot-askmi",
    index: "03",
    category: "mobile",
    featured: false,
    status: "Selesai",
    isLive: false,
    period: "Mei – Okt 2025",
    company: "Politeknik Astra",
    title: "Chatbot ASKMI",
    summary:
      "Platform manajemen bot Telegram berbasis web dengan penjadwalan pesan kustom dan otomasi kegiatan organisasi.",
    role: "Web & Bot Developer",
    problem:
      "Penyebaran pengumuman kegiatan organisasi sering terlambat atau tidak terjadwal rapi.",
    solution:
      "Merancang panel web admin terhubung ke Telegram Bot API untuk penjadwalan siaran dan pengelolaan informasi.",
    output:
      "Digunakan untuk kebutuhan otomasi informasi internal prodi/organisasi.",
    tags: ["Web", "Telegram API", "Automation"],
    aside: [
      { k: "STATUS", v: "Selesai", accent: true },
      { k: "PERAN", v: "Web & Bot Developer" },
      { k: "PERIODE", v: "Mei – Okt 2025" },
      { k: "STACK", v: "Web · Telegram API" },
    ],
    images: ["/assets/projects/chatbot-askmi-1.png"],
    links: [],
  },
  {
    id: "pmb-chatbot",
    index: "04",
    category: "web",
    featured: false,
    status: "Selesai",
    isLive: false,
    period: "Sep 2024 – Feb 2025",
    company: "Politeknik Astra",
    title: "PMB Chatbot",
    summary:
      "Sistem web terintegrasi untuk cek kelulusan dan informasi Penerimaan Mahasiswa Baru (PMB) secara real-time.",
    role: "Full Stack Developer",
    problem:
      "Calon mahasiswa membutuhkan akses cepat untuk mengecek informasi pendaftaran dan status kelulusan.",
    solution:
      "Membangun antarmuka web dan alur chatbot responsif guna melayani pertanyaan berulang serta pengecekan data real-time.",
    output: "Proyek terapan akademik Politeknik Astra.",
    tags: ["Web", "Chatbot", "Database"],
    aside: [
      { k: "STATUS", v: "Selesai", accent: true },
      { k: "PERAN", v: "Full Stack Developer" },
      { k: "PERIODE", v: "Sep 2024 – Feb 2025" },
      { k: "STACK", v: "Web · Chatbot · DB" },
    ],
    images: ["/assets/projects/pmb-chatbot-1.png"],
    links: [],
  },
  {
    id: "laundry-system",
    index: "05",
    category: "mobile",
    featured: false,
    status: "Selesai",
    isLive: false,
    period: "Mei – Jul 2025",
    company: "Politeknik Astra",
    title: "Laundry System",
    summary:
      "Aplikasi Android untuk manajemen transaksi dan status layanan laundry dengan penyimpanan lokal SQLite.",
    role: "Android Developer",
    problem:
      "Pencatatan order laundry skala kecil masih rawan tercecer tanpa sistem lokal offline-first.",
    solution:
      "Membangun aplikasi Android native dengan operasi CRUD lengkap dan basis data lokal SQLite agar tetap berjalan tanpa koneksi internet.",
    output: "Berjalan penuh offline di perangkat Android.",
    tags: ["Android", "Java", "SQLite"],
    aside: [
      { k: "STATUS", v: "Selesai", accent: true },
      { k: "PERAN", v: "Android Developer" },
      { k: "PERIODE", v: "Mei – Jul 2025" },
      { k: "STACK", v: "Android · Java · SQLite" },
    ],
    images: ["/assets/projects/laundry-system-1.png"],
    links: [],
  },
];

export const CERTS: Cert[] = [
  {
    id: "cert-mikrotik",
    featured: true,
    tier: "INDUSTRY CERT",
    domain: "networking",
    title: "MikroTik Certified Network Associate (MTCNA)",
    org: "MikroTik",
    date: "Des 2025 – Des 2028",
    credId: "No. 2512NA1105",
    desc: "Sertifikasi resmi kompetensi jaringan komputer dan konfigurasi MikroTik RouterOS (routing, firewall, NAT, wireless, bandwidth management).",
    tags: ["MikroTik RouterOS", "Networking", "MTCNA"],
    images: ["/assets/certs/cert-mikrotik-mtcna.jpg"],
  },
  {
    id: "cert-qcc",
    featured: true,
    tier: "ACHIEVEMENT",
    domain: "achievement",
    title: "Lomba QCC NovaSTECH 2025",
    org: "Politeknik Astra",
    date: "15 Mei 2025",
    credId: "Peserta Kompetisi",
    desc: "Sertifikat partisipasi kompetisi Quality Control Circle (QCC) NovaSTECH 2025 di lingkungan Politeknik Astra.",
    tags: ["Quality Control", "Problem Solving", "Teamwork"],
    images: ["/assets/certs/cert-lomba-qcc.jpg"],
  },
  {
    id: "cert-pnetlab",
    featured: true,
    tier: "PRACTICAL LAB",
    domain: "networking",
    title: "Simulasi Jaringan dengan PNETLab",
    org: "ID-Networkers",
    date: "Sep 2025",
    credId: "IDN-1758123894-4357-33357",
    desc: "Pelatihan praktik simulasi topologi dan perangkat jaringan menggunakan PNETLab.",
    tags: ["PNETLab", "Network Simulation"],
    images: ["/assets/certs/cert-belajar-simulasi-jaringan-dengan-pnetlab.jpg"],
  },
  {
    id: "cert-network-fundamental",
    featured: false,
    domain: "networking",
    title: "Network Fundamental",
    org: "Aguna Course",
    date: "Sep 2025",
    credId: "AC-555-23291893-72",
    desc: "Sertifikat pengelolaan jaringan dasar dan simulasi topologi.",
    tags: ["Pengelolaan Jaringan", "Network Simulation"],
    images: ["/assets/certs/cert-network-fundamental.jpg"],
  },
  {
    id: "cert-python",
    featured: false,
    domain: "programming",
    title: "Python Fundamental",
    org: "Aguna Course",
    date: "Sep 2025",
    credId: "AC-521-85480893-59",
    desc: "Sertifikat dasar pemrograman Python untuk otomasi dan pengolahan data.",
    tags: ["Python", "Programming Dasar"],
    images: ["/assets/certs/cert-python-fundamental.jpg"],
  },
  {
    id: "cert-vm-fundamental",
    featured: false,
    domain: "networking",
    title: "Virtual Machine Fundamental",
    org: "Aguna Course",
    date: "Sep 2025",
    credId: "AC-920-11280517-73",
    desc: "Sertifikat konsep virtualisasi dan manajemen Virtual Machine.",
    tags: ["Virtual Machine"],
    images: ["/assets/certs/cert-virtual-machine-fundamental.jpg"],
  },
  {
    id: "cert-mikrotik-dasar",
    featured: false,
    domain: "networking",
    title: "MikroTik Dasar",
    org: "ID-Networkers",
    date: "Sep 2025 – Sep 2028",
    credId: "ID-Networkers Course",
    desc: "Sertifikat dasar konfigurasi perangkat MikroTik dan RouterOS.",
    tags: ["MikroTik", "RouterOS"],
    images: ["/assets/certs/cert-mikrotik-dasar.jpg"],
  },
  {
    id: "cert-jaringan-dasar",
    featured: false,
    domain: "networking",
    title: "Jaringan Komputer Dasar",
    org: "ID-Networkers",
    date: "Sep 2025 – Sep 2028",
    credId: "IDN-1758123088-180-33357",
    desc: "Sertifikat fundamental jaringan komputer (IP addressing, subnetting, layer OSI).",
    tags: ["Jaringan Komputer", "Networking Dasar"],
    images: ["/assets/certs/cert-jaringan-komputer-dasar.jpg"],
  },
  {
    id: "cert-cisco",
    featured: false,
    domain: "networking",
    title: "Cisco Dasar",
    org: "ID-Networkers",
    date: "Sep 2025 – Sep 2028",
    credId: "ID-Networkers Course",
    desc: "Sertifikat pengenalan perangkat switching dan routing Cisco.",
    tags: ["Cisco", "Networking"],
    images: ["/assets/certs/cert-cisco-dasar.jpeg"],
  },
  {
    id: "cert-cybersecurity",
    featured: false,
    domain: "networking",
    title: "Cyber Security Dasar",
    org: "ID-Networkers",
    date: "Sep 2025 – Sep 2028",
    credId: "IDN-1758113581-13888-33357",
    desc: "Sertifikat fundamental keamanan siber dan proteksi jaringan.",
    tags: ["Cyber Security"],
    images: ["/assets/certs/cert-cyber-security-dasar.jpeg"],
  },
  {
    id: "cert-oop",
    featured: false,
    domain: "programming",
    title: "Object-Oriented Programming (OOP)",
    org: "ID-Networkers",
    date: "Sep 2025 – Sep 2028",
    credId: "ID-Networkers Course",
    desc: "Sertifikat konsep pemrograman berorientasi objek (encapsulation, inheritance, polymorphism).",
    tags: ["OOP", "Programming"],
    images: ["/assets/certs/cert-course-oop.jpeg"],
  },
  {
    id: "cert-dart",
    featured: false,
    domain: "programming",
    title: "Pemrograman Dart Dasar",
    org: "ID-Networkers",
    date: "Sep 2025 – Sep 2028",
    credId: "ID-Networkers Course",
    desc: "Sertifikat dasar sintaks dan struktur logika pemrograman Dart.",
    tags: ["Dart", "Programming Dasar"],
    images: ["/assets/certs/cert-pemrograman-dart-dasar.jpg"],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "exp-sri",
    period: "Feb–Jul 2026",
    role: "Full Stack Developer Intern",
    org: "PT Suryaraya Rubberindo Industries",
    detail: "PT Suryaraya Rubberindo Industries. Inventory DSS end-to-end.",
    type: "work",
  },
  {
    id: "exp-gsb",
    period: "Mei–Okt 2025",
    role: "Backend Developer",
    org: "PT GS Battery",
    detail: "PT GS Battery. GS Medical Care: MCU, OCR, impor Excel.",
    type: "work",
  },
  {
    id: "exp-himma-head",
    period: "Nov 2024–Nov 2025",
    role: "Kepala Departemen PHD",
    org: "HIMMA Politeknik Astra",
    detail: "HIMMA Politeknik Astra.",
    type: "leadership",
  },
  {
    id: "exp-himma-staff",
    period: "Nov 2023–Nov 2024",
    role: "Staff Departemen PHD",
    org: "HIMMA Politeknik Astra",
    detail: "HIMMA Politeknik Astra.",
    type: "leadership",
  },
  {
    id: "exp-astratech",
    period: "2023–2026",
    role: "D3 Manajemen Informatika",
    org: "Politeknik Astra",
    detail: "Politeknik Astra.",
    type: "education",
  },
  {
    id: "exp-smk",
    period: "2020–2023",
    role: "Elektronika Industri",
    org: "SMK Mitra Industri MM2100",
    detail: "SMK Mitra Industri MM2100.",
    type: "education",
  },
];

export const STACK: StackItem[] = [
  { id: "typescript", label: "TypeScript", group: "frontend" },
  { id: "nextjs", label: "Next.js", group: "frontend" },
  { id: "react", label: "React", group: "frontend" },
  { id: "tailwind", label: "Tailwind", group: "frontend" },
  { id: "javascript", label: "JavaScript", group: "frontend" },
  { id: "csharp", label: "C#", group: "backend" },
  { id: "dotnet-mvc", label: ".NET MVC", group: "backend" },
  { id: "nodejs", label: "Node.js", group: "backend" },
  { id: "laravel", label: "Laravel", group: "backend" },
  { id: "python", label: "Python", group: "data" },
  { id: "sql-server", label: "SQL Server", group: "data" },
  { id: "mysql", label: "MySQL", group: "data" },
  { id: "sqlite", label: "SQLite", group: "data" },
  { id: "firebase", label: "Firebase", group: "data" },
  { id: "android", label: "Android", group: "mobile" },
  { id: "java", label: "Java", group: "mobile" },
  { id: "react-native", label: "React Native", group: "mobile" },
  { id: "mikrotik", label: "MikroTik", group: "network" },
  { id: "vlan", label: "VLAN", group: "network" },
  { id: "cisco", label: "Cisco", group: "network" },
  { id: "git", label: "Git", group: "tools" },
  { id: "streamlit", label: "Streamlit", group: "data" },
  { id: "power-bi", label: "Power BI", group: "data" },
  { id: "figma", label: "Figma", group: "tools" },
];
