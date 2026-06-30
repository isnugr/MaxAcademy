import { useState } from "react";
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  ChevronDown,
  Cloud,
  Code2,
  GraduationCap,
  Layers3,
  LockKeyhole,
  MonitorCog,
  Router,
  Server,
  ShieldCheck,
  Sparkles,
  TerminalSquare,
  UsersRound,
} from "lucide-react";

const brand = {
  blue: "#2E56DB",
  sky: "#3FABFF",
  yellow: "#F6C262",
  dark: "#111827",
};

const programs = [
  {
    title: "IT Support & NOC Fundamental",
    icon: MonitorCog,
    level: "Beginner",
    duration: "6 minggu",
    format: "Online + Lab",
    output: "Troubleshooting workflow",
    motif: "support",
    description: "Dasar operasional helpdesk, NOC, monitoring, incident handling, dan dokumentasi teknis.",
  },
  {
    title: "Network Engineer Fundamental",
    icon: Router,
    level: "Beginner+",
    duration: "8 minggu",
    format: "Hands-on lab",
    output: "Topology project",
    motif: "network",
    description: "Routing, switching, subnetting, VLAN, firewall dasar, dan desain jaringan kecil-menengah.",
  },
  {
    title: "Cloud Infrastructure with Proxmox",
    icon: Cloud,
    level: "Intermediate",
    duration: "8 minggu",
    format: "VM lab",
    output: "Private cloud lab",
    motif: "cloud",
    description: "Virtualisasi, VM lifecycle, storage, backup, cluster concept, dan praktik Proxmox.",
  },
  {
    title: "Cybersecurity Operations Fundamental",
    icon: ShieldCheck,
    level: "Beginner+",
    duration: "8 minggu",
    format: "SOC simulation",
    output: "Alert triage report",
    motif: "security",
    description: "Security monitoring, log analysis, alert triage, incident response dasar, dan hardening.",
  },
  {
    title: "DevOps & Automation Fundamental",
    icon: Code2,
    level: "Intermediate",
    duration: "7 minggu",
    format: "Project based",
    output: "Automation pipeline",
    motif: "devops",
    description: "Linux automation, Git workflow, CI/CD concept, container basics, dan infrastructure scripting.",
  },
];

const learningPaths = [
  "IT Support to Network Engineer",
  "IT Support to Cloud Engineer",
  "IT Support to Cybersecurity",
  "Developer to DevOps",
];

const whyItems = [
  ["Belajar dari praktisi infrastruktur nyata", Server],
  ["Lab praktikal, bukan hanya slide", TerminalSquare],
  ["Studi kasus cloud, network, security", Layers3],
  ["Cocok untuk pemula sampai engineer", UsersRound],
  ["Siap untuk dunia kerja", CheckCircle2],
  ["Corporate training ready", Building2],
];

const certs = [
  "MikroTik MTCNA Preparation",
  "CompTIA Network+ Preparation",
  "CompTIA Security+ Preparation",
  "CompTIA CySA+ Preparation",
  "Fortinet Fundamental Preparation",
  "Linux Fundamental Preparation",
  "Kubernetes Basic Preparation",
];

const faqs = [
  {
    q: "Apakah MaxAcademy cocok untuk pemula?",
    a: "Ya. Program fundamental dirancang dari dasar, lalu diarahkan ke praktik lab dan final project agar peserta memahami alur kerja nyata.",
  },
  {
    q: "Apakah pembelajaran hanya teori?",
    a: "Tidak. Setiap program membawa peserta ke lab, simulasi kasus, troubleshooting, dokumentasi, dan project akhir.",
  },
  {
    q: "Apakah tersedia corporate training?",
    a: "Tersedia. Materi dapat disesuaikan untuk kebutuhan perusahaan, sekolah, kampus, ISP, atau tim operasional IT.",
  },
  {
    q: "Apakah MaxAcademy penyedia ujian sertifikasi resmi?",
    a: "Section sertifikasi adalah preparation. MaxAcademy membantu persiapan konsep dan praktik, bukan klaim sebagai official exam provider.",
  },
];

function BrandPattern({ variant = "light" }: { variant?: "light" | "dark" }) {
  const opacity = variant === "dark" ? "opacity-25" : "opacity-70";
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${opacity}`}>
      <div className="absolute -right-16 top-12 h-48 w-48 rotate-45 rounded-[2rem] border border-[#3FABFF]/35" />
      <div className="absolute left-6 top-20 h-32 w-32 rotate-45 border border-[#2E56DB]/20" />
      <div className="blue-lines absolute bottom-0 left-0 h-28 w-full" />
      <div className="absolute bottom-10 right-20 flex gap-3">
        {Array.from({ length: 5 }).map((_, index) => (
          <span key={index} className="h-8 w-3 skew-x-[-25deg] rounded-full bg-[#3FABFF]/30" />
        ))}
      </div>
    </div>
  );
}

function LogoLockup({ light = false }: { light?: boolean }) {
  return (
    <a href="#" className="focus-ring flex items-center gap-3 rounded-2xl" aria-label="MaxAcademy home">
      <span className={`grid h-10 w-10 place-items-center rounded-xl ${light ? "bg-white text-[#2E56DB]" : "bg-[#2E56DB] text-white"} shadow-glow`}>
        <GraduationCap size={22} strokeWidth={2.4} />
      </span>
      <span className="leading-none">
        <span className={`block text-lg font-bold ${light ? "text-white" : "text-[#2E56DB]"}`}>MaxAcademy</span>
        <span className={`text-[11px] font-medium ${light ? "text-white/70" : "text-slate-500"}`}>by Maxcloud</span>
      </span>
    </a>
  );
}

function SectionTitle({
  eyebrow,
  title,
  description,
  center = false,
}: {
  eyebrow: string;
  title: string;
  description: string;
  center?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#3FABFF]/25 bg-[#3FABFF]/10 px-4 py-2 text-sm font-semibold text-[#2E56DB]">
        <Sparkles size={16} className="text-[#F6C262]" />
        {eyebrow}
      </div>
      <h2 className="text-3xl font-semibold leading-[1.2] text-[#111827] md:text-5xl">{title}</h2>
      <p className="mt-5 text-base leading-[1.4] text-slate-600 md:text-lg">{description}</p>
    </div>
  );
}

function CtaButton({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "light";
}) {
  const classes =
    variant === "primary"
      ? "bg-[#2E56DB] text-white shadow-glow hover:bg-[#2449c8]"
      : variant === "light"
        ? "bg-white text-[#2E56DB] shadow-glow hover:bg-blue-50"
        : "border border-[#2E56DB]/20 bg-white text-[#2E56DB] hover:border-[#3FABFF] hover:bg-[#3FABFF]/10";
  return (
    <a
      href={href}
      className={`focus-ring inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition ${classes}`}
    >
      {children}
      <ArrowRight size={17} />
    </a>
  );
}

function HeroIllustration() {
  return (
    <>
    <div className="relative mx-auto min-h-[430px] w-full max-w-[350px] overflow-hidden rounded-[2rem] bg-gradient-to-br from-white via-[#DDF2FF] to-[#3FABFF]/65 p-4 shadow-glow sm:hidden">
      <div className="brand-grid absolute inset-4 rounded-[1.5rem] border border-white/80 bg-white/45" />
      <svg className="relative mt-10 h-72 w-full" viewBox="0 0 320 280" role="img" aria-label="Mobile cloud lab topology illustration">
        <path d="M50 178 L112 116 L170 148 L246 82" fill="none" stroke="#2E56DB" strokeWidth="4" strokeLinecap="round" strokeDasharray="8 10" />
        <path d="M94 208 L160 140 L232 204" fill="none" stroke="#3FABFF" strokeWidth="4" strokeLinecap="round" />
        <rect x="34" y="164" width="86" height="78" rx="16" fill="#fff" stroke="#3FABFF" strokeWidth="2" />
        <rect x="58" y="188" width="42" height="8" rx="4" fill="#2E56DB" />
        <rect x="58" y="205" width="34" height="7" rx="3.5" fill="#3FABFF" />
        <circle cx="105" cy="218" r="7" fill="#F6C262" />
        <rect x="136" y="120" width="76" height="86" rx="18" fill="#2E56DB" />
        <rect x="154" y="146" width="28" height="42" rx="8" fill="#3FABFF" />
        <rect x="188" y="146" width="18" height="42" rx="8" fill="#F6C262" />
        <path d="M154 196 H200" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity="0.8" />
        <rect x="218" y="174" width="76" height="70" rx="16" fill="#111827" />
        <path d="M236 200 L250 212 L236 224" fill="none" stroke="#3FABFF" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M258 226 H286" stroke="#F6C262" strokeWidth="4" strokeLinecap="round" />
        {[50, 112, 170, 246].map((cx, index) => (
          <circle key={cx} cx={cx} cy={[178, 116, 148, 82][index]} r="11" fill="#fff" stroke={index % 2 ? "#3FABFF" : "#2E56DB"} strokeWidth="4" />
        ))}
      </svg>
      <div className="absolute left-6 top-10 rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-[#2E56DB] shadow-soft">Cloud Lab</div>
      <div className="absolute right-5 top-24 rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-[#2E56DB] shadow-soft">Topology</div>
      <div className="absolute bottom-24 left-9 rounded-2xl bg-[#111827] px-4 py-3 text-sm font-semibold text-white shadow-soft">SOC Simulation</div>
      <div className="absolute bottom-8 right-7 rounded-2xl border border-[#F6C262]/45 bg-white px-4 py-3 text-sm font-semibold text-[#111827] shadow-soft">Final Project</div>
    </div>
    <div
      className="hero-visual relative mx-auto hidden min-h-[520px] overflow-hidden rounded-[2rem] sm:block sm:overflow-visible"
      style={{ width: "min(100%, calc(100vw - 2.5rem))", maxWidth: "620px" }}
    >
      <div className="absolute inset-4 rounded-[2rem] bg-gradient-to-br from-white via-[#DDF2FF] to-[#3FABFF]/70 shadow-glow" />
      <div className="brand-grid absolute inset-8 rounded-[1.6rem] border border-white/80 bg-white/55 backdrop-blur" />
      <svg className="absolute inset-x-8 top-14 h-[360px] w-[calc(100%-4rem)]" viewBox="0 0 520 360" role="img" aria-label="Cloud lab network academy illustration">
        <defs>
          <linearGradient id="heroBlue" x1="0" x2="1">
            <stop offset="0%" stopColor={brand.sky} />
            <stop offset="100%" stopColor={brand.blue} />
          </linearGradient>
          <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="14" stdDeviation="14" floodColor="#2E56DB" floodOpacity="0.18" />
          </filter>
        </defs>
        <path d="M92 210 L172 122 L282 176 L396 86" fill="none" stroke="#2E56DB" strokeWidth="5" strokeLinecap="round" strokeDasharray="8 14" />
        <path d="M164 239 L254 153 L358 229" fill="none" stroke="#3FABFF" strokeWidth="4" strokeLinecap="round" />
        <g filter="url(#softShadow)">
          <rect x="68" y="188" width="110" height="104" rx="18" fill="#fff" stroke="#3FABFF" strokeWidth="2" />
          <rect x="92" y="210" width="62" height="10" rx="5" fill="#2E56DB" />
          <rect x="92" y="232" width="48" height="8" rx="4" fill="#3FABFF" />
          <rect x="92" y="252" width="70" height="8" rx="4" fill="#E5F4FF" />
          <circle cx="155" cy="260" r="8" fill="#F6C262" />
        </g>
        <g filter="url(#softShadow)">
          <rect x="214" y="126" width="112" height="124" rx="20" fill="url(#heroBlue)" />
          <rect x="236" y="150" width="68" height="12" rx="6" fill="#fff" opacity="0.92" />
          <rect x="236" y="177" width="34" height="46" rx="8" fill="#fff" opacity="0.25" />
          <rect x="280" y="177" width="24" height="46" rx="8" fill="#F6C262" />
          <path d="M238 232 L302 232" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity="0.75" />
        </g>
        <g filter="url(#softShadow)">
          <path d="M372 100 C372 70 397 48 428 54 C439 32 473 33 488 57 C513 60 530 79 530 103 C530 130 508 151 479 151 H410 C389 151 372 132 372 100Z" transform="translate(-32 0)" fill="#fff" stroke="#2E56DB" strokeWidth="2.5" />
          <path d="M407 98 L430 119 L475 76" transform="translate(-32 0)" fill="none" stroke="#F6C262" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <g filter="url(#softShadow)">
          <rect x="344" y="208" width="110" height="94" rx="18" fill="#111827" />
          <path d="M365 235 L383 249 L365 263" fill="none" stroke="#3FABFF" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M395 265 H432" stroke="#F6C262" strokeWidth="5" strokeLinecap="round" />
          <rect x="365" y="222" width="70" height="8" rx="4" fill="#fff" opacity="0.2" />
        </g>
        {[
          [91, 210],
          [172, 122],
          [282, 176],
          [396, 86],
          [254, 153],
          [358, 229],
        ].map(([cx, cy], index) => (
          <g key={`${cx}-${cy}`}>
            <circle cx={cx} cy={cy} r="14" fill="#fff" stroke={index % 2 ? "#3FABFF" : "#2E56DB"} strokeWidth="4" />
            <circle cx={cx} cy={cy} r="4" fill={index === 3 ? "#F6C262" : "#2E56DB"} />
          </g>
        ))}
      </svg>
      <div className="absolute left-2 top-20 animate-float rounded-2xl border border-white/70 bg-white/90 px-4 py-3 text-sm font-semibold text-[#2E56DB] shadow-soft">Cloud Lab</div>
      <div className="absolute right-0 top-32 animate-float-slow rounded-2xl border border-white/70 bg-white/90 px-4 py-3 text-sm font-semibold text-[#2E56DB] shadow-soft">Network Topology</div>
      <div className="absolute bottom-28 left-10 animate-float-slow rounded-2xl border border-white/70 bg-[#111827] px-4 py-3 text-sm font-semibold text-white shadow-soft">SOC Simulation</div>
      <div className="absolute bottom-16 right-8 animate-float rounded-2xl border border-[#F6C262]/40 bg-white px-4 py-3 text-sm font-semibold text-[#111827] shadow-soft">Final Project</div>
    </div>
    </>
  );
}

function MiniProgramIllustration({ motif }: { motif: string }) {
  const bars = motif === "security" ? [42, 60, 30] : motif === "cloud" ? [30, 52, 74] : [54, 36, 66];
  return (
    <div className="relative h-36 overflow-hidden rounded-2xl bg-gradient-to-br from-[#F7FBFF] to-[#DDF2FF] p-4">
      <div className="diamond-pattern absolute inset-0 opacity-35" />
      <div className="relative flex h-full items-end gap-3">
        {bars.map((height) => (
          <div key={height} className="w-10 rounded-t-xl bg-gradient-to-t from-[#2E56DB] to-[#3FABFF]" style={{ height }} />
        ))}
        <div className="ml-auto grid h-16 w-16 rotate-45 place-items-center rounded-xl border border-[#3FABFF]/40 bg-white shadow-soft">
          <span className="h-6 w-6 rounded-md bg-[#F6C262]" />
        </div>
      </div>
      <div className="absolute left-6 top-6 h-3 w-20 rounded-full bg-white" />
      <div className="absolute right-6 top-7 h-2 w-12 rounded-full bg-[#2E56DB]/30" />
    </div>
  );
}

function LearningPathDiagram() {
  const steps = ["Foundation", "Practical Lab", "Final Project", "Certification Prep / Job Ready"];
  return (
    <div className="rounded-[2rem] border border-[#3FABFF]/20 bg-white p-4 shadow-soft md:p-8">
      <div className="grid gap-5">
        {learningPaths.map((path, pathIndex) => (
          <div key={path} className="rounded-3xl bg-gradient-to-r from-[#F8FBFF] to-white p-4">
            <div className="mb-4 flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#2E56DB] text-sm font-bold text-white">{pathIndex + 1}</span>
              <h3 className="font-semibold text-[#111827]">{path}</h3>
            </div>
            <div className="grid gap-3 md:grid-cols-4">
              {steps.map((step, stepIndex) => (
                <div key={step} className="relative">
                  {stepIndex < steps.length - 1 && <div className="absolute left-[calc(100%-8px)] top-1/2 hidden h-0.5 w-6 bg-[#3FABFF]/60 md:block" />}
                  <div className="gradient-border rounded-2xl bg-white p-4">
                    <div className="mb-3 flex items-center justify-between">
                      <span className="h-2.5 w-2.5 rotate-45 bg-[#F6C262]" />
                      <span className="text-xs font-semibold text-[#2E56DB]">0{stepIndex + 1}</span>
                    </div>
                    <p className="text-sm font-semibold text-slate-700">{step}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function NetworkTopologyIllustration() {
  return (
    <div className="relative rounded-[2rem] bg-gradient-to-br from-[#111827] via-[#2E56DB] to-[#3FABFF] p-6 text-white shadow-glow">
      <div className="vertical-lines absolute inset-0 rounded-[2rem]" />
      <svg className="relative h-[390px] w-full" viewBox="0 0 640 390" role="img" aria-label="Hands-on cloud lab topology">
        <defs>
          <linearGradient id="nodeGrad" x1="0" x2="1">
            <stop offset="0%" stopColor="#fff" />
            <stop offset="100%" stopColor="#DDF2FF" />
          </linearGradient>
        </defs>
        <path d="M110 200 H252 L320 92 L388 200 H530" fill="none" stroke="#fff" strokeWidth="3" strokeDasharray="8 12" opacity="0.7" />
        <path d="M252 200 L320 310 L388 200" fill="none" stroke="#F6C262" strokeWidth="4" opacity="0.8" />
        <path d="M320 92 V310" fill="none" stroke="#3FABFF" strokeWidth="4" opacity="0.9" />
        {[
          ["VM Lab", 80, 170, Server],
          ["vRouter", 242, 170, Router],
          ["Linux", 290, 62, TerminalSquare],
          ["Firewall", 378, 170, ShieldCheck],
          ["SOC Alert", 500, 170, LockKeyhole],
          ["Monitor", 290, 280, MonitorCog],
        ].map(([label, x, y, Icon]) => {
          const TypedIcon = Icon as typeof Server;
          return (
            <foreignObject key={label as string} x={x as number} y={y as number} width="92" height="92">
              <div className="grid h-[92px] w-[92px] place-items-center rounded-2xl border border-white/35 bg-white/95 text-[#2E56DB] shadow-soft">
                <TypedIcon size={25} />
                <span className="text-center text-[11px] font-bold text-[#111827]">{label as string}</span>
              </div>
            </foreignObject>
          );
        })}
        <rect x="42" y="32" width="120" height="36" rx="18" fill="#fff" opacity="0.16" />
        <rect x="460" y="312" width="116" height="36" rx="18" fill="#F6C262" opacity="0.9" />
        <path d="M502 330 h32" stroke="#111827" strokeWidth="4" strokeLinecap="round" />
      </svg>
    </div>
  );
}

function LabDashboardIllustration() {
  return (
    <div className="gradient-border rounded-[2rem] bg-white p-5 shadow-soft">
      <div className="rounded-[1.5rem] bg-[#111827] p-4">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <div className="h-3 w-28 rounded-full bg-white/80" />
            <div className="mt-2 h-2 w-20 rounded-full bg-[#3FABFF]/70" />
          </div>
          <div className="rounded-full bg-[#F6C262] px-3 py-1 text-xs font-bold text-[#111827]">Live Lab</div>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          {["VM uptime", "Router", "Firewall"].map((label, index) => (
            <div key={label} className="rounded-2xl bg-white/10 p-4">
              <div className="mb-4 h-9 w-9 rounded-xl bg-gradient-to-br from-[#3FABFF] to-[#2E56DB]" />
              <div className="h-2 w-20 rounded-full bg-white/70" />
              <div className="mt-3 h-2 rounded-full bg-white/20">
                <div className="h-2 rounded-full bg-[#F6C262]" style={{ width: `${58 + index * 13}%` }} />
              </div>
              <p className="mt-3 text-xs font-semibold text-white/80">{label}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 rounded-2xl bg-white p-4">
          <div className="mb-3 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#2E56DB]" />
            <span className="h-2 w-2 rounded-full bg-[#3FABFF]" />
            <span className="h-2 w-2 rounded-full bg-[#F6C262]" />
          </div>
          <div className="grid gap-2">
            <div className="h-2 w-11/12 rounded-full bg-[#2E56DB]/20" />
            <div className="h-2 w-8/12 rounded-full bg-[#3FABFF]/25" />
            <div className="h-2 w-10/12 rounded-full bg-[#2E56DB]/20" />
          </div>
        </div>
      </div>
    </div>
  );
}

function SocMonitoringIllustration() {
  return (
    <div className="rounded-[2rem] bg-gradient-to-br from-[#F8FBFF] to-[#DDF2FF] p-5">
      <div className="rounded-[1.5rem] border border-[#3FABFF]/30 bg-white p-5 shadow-soft">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <p className="text-sm font-bold text-[#2E56DB]">SOC Monitoring</p>
            <p className="text-xs text-slate-500">Alert triage simulation</p>
          </div>
          <ShieldCheck className="text-[#2E56DB]" />
        </div>
        <div className="grid gap-3">
          {["Suspicious login", "Firewall anomaly", "Linux auth log"].map((item, index) => (
            <div key={item} className="flex items-center gap-3 rounded-2xl border border-slate-100 p-3">
              <span className={`h-3 w-3 rotate-45 ${index === 0 ? "bg-[#F6C262]" : "bg-[#3FABFF]"}`} />
              <div className="flex-1">
                <p className="text-sm font-semibold text-[#111827]">{item}</p>
                <div className="mt-2 h-2 rounded-full bg-slate-100">
                  <div className="h-2 rounded-full bg-[#2E56DB]" style={{ width: `${42 + index * 18}%` }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <div className="grid gap-4">
      {faqs.map((faq, index) => (
        <button
          key={faq.q}
          type="button"
          onClick={() => setOpen(open === index ? -1 : index)}
          className="focus-ring rounded-3xl border border-[#3FABFF]/20 bg-white p-5 text-left shadow-soft transition hover:border-[#3FABFF]/55"
        >
          <span className="flex items-center justify-between gap-4">
            <span className="text-base font-semibold text-[#111827]">{faq.q}</span>
            <ChevronDown className={`shrink-0 text-[#2E56DB] transition ${open === index ? "rotate-180" : ""}`} />
          </span>
          {open === index && <p className="mt-4 text-sm leading-[1.4] text-slate-600">{faq.a}</p>}
        </button>
      ))}
    </div>
  );
}

export default function App() {
  return (
    <main className="overflow-hidden bg-white font-jakarta text-[#111827]">
      <nav className="fixed inset-x-0 top-0 z-50 border-b border-[#2E56DB]/10 bg-white/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <LogoLockup />
          <div className="hidden items-center gap-7 text-sm font-semibold text-slate-600 md:flex">
            <a className="hover:text-[#2E56DB]" href="#program">Program</a>
            <a className="hover:text-[#2E56DB]" href="#lab">Lab</a>
            <a className="hover:text-[#2E56DB]" href="#corporate">Corporate</a>
            <a className="hover:text-[#2E56DB]" href="#faq">FAQ</a>
          </div>
          <a href="https://wa.me/6280000000000" className="focus-ring hidden rounded-full bg-[#2E56DB] px-5 py-2.5 text-sm font-semibold text-white shadow-glow transition hover:bg-[#2449c8] sm:inline-flex">
            Hubungi Kami
          </a>
        </div>
      </nav>

      <section className="relative pt-28 md:pt-32">
        <BrandPattern />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_80%_12%,rgba(63,171,255,0.28),transparent_32%),linear-gradient(110deg,#FFFFFF_0%,#F8FBFF_42%,rgba(63,171,255,0.16)_100%)]" />
        <div className="mx-auto grid max-w-7xl min-w-0 items-center gap-10 px-5 pb-20 pt-10 md:grid-cols-[0.95fr_1.05fr] md:pb-28">
          <div className="min-w-0">
            <div className="mb-6 flex flex-wrap gap-3">
              {["Powered by Maxcloud", "Hands-on Cloud Lab", "Beginner to Job-Ready"].map((badge) => (
                <span key={badge} className="rounded-full border border-[#3FABFF]/25 bg-white/80 px-4 py-2 text-xs font-semibold text-[#2E56DB] shadow-sm">
                  {badge}
                </span>
              ))}
            </div>
            <h1 className="max-w-[22rem] break-words text-[2.45rem] font-semibold leading-[1.2] text-[#111827] sm:max-w-full sm:text-5xl md:max-w-4xl md:text-6xl">
              Practical IT Infrastructure & Cybersecurity Academy
            </h1>
            <p className="mt-6 max-w-[22rem] text-lg leading-[1.4] text-slate-600 sm:max-w-2xl md:text-xl">
              Belajar network, cloud infrastructure, Linux, DevOps, dan cybersecurity langsung dari praktisi yang mengelola infrastruktur nyata.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <CtaButton href="#program">Daftar Batch Pertama</CtaButton>
              <CtaButton href="#program" variant="secondary">Lihat Program</CtaButton>
            </div>
          </div>
          <HeroIllustration />
        </div>
      </section>

      <section className="border-y border-[#2E56DB]/10 bg-[#2E56DB] py-5 text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 md:flex-row md:items-center md:justify-between">
          <LogoLockup light />
          <p className="max-w-3xl text-sm leading-[1.4] text-white/80">
            Kurikulum praktikal untuk ekosistem IT modern: network, cloud lab, Linux operations, automation, dan security monitoring.
          </p>
        </div>
      </section>

      <section className="relative px-5 py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[0.95fr_1.05fr] md:items-center">
          <SectionTitle
            eyebrow="Problem"
            title="Belajar IT Tidak Cukup Hanya Teori"
            description="Banyak peserta paham istilah, tetapi belum terbiasa membaca topologi, mengoperasikan VM, menganalisis log, atau menulis dokumentasi insiden. MaxAcademy membawa materi ke lab yang bisa disentuh."
          />
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              ["Teori", "Konsep tanpa simulasi sering sulit dipakai saat troubleshooting."],
              ["Lab", "Peserta membangun, merusak, memperbaiki, dan mendokumentasikan."],
              ["Project", "Output akhir menjadi bukti skill yang bisa ditunjukkan."],
            ].map(([title, desc], index) => (
              <div key={title} className="card-hover gradient-border rounded-3xl bg-white p-5 shadow-soft">
                <div className="mb-8 flex h-16 items-center gap-2">
                  <span className="h-10 w-10 rotate-45 rounded-lg bg-[#2E56DB]" />
                  <span className="h-10 w-10 rotate-45 rounded-lg bg-[#3FABFF]" />
                  {index === 2 && <span className="h-10 w-10 rotate-45 rounded-lg bg-[#F6C262]" />}
                </div>
                <h3 className="text-lg font-semibold text-[#111827]">{title}</h3>
                <p className="mt-3 text-sm leading-[1.4] text-slate-600">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="program" className="relative bg-[#F8FBFF] px-5 py-20 md:py-28">
        <BrandPattern />
        <div className="relative mx-auto max-w-7xl">
          <SectionTitle
            eyebrow="Program Utama"
            title="Jalur belajar untuk skill infrastruktur modern"
            description="Setiap program dibuat ringkas, praktikal, dan berujung pada output yang bisa dievaluasi."
            center
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {programs.map((program) => {
              const Icon = program.icon;
              return (
                <article key={program.title} className="card-hover gradient-border rounded-[1.75rem] bg-white p-5 shadow-soft">
                  <MiniProgramIllustration motif={program.motif} />
                  <div className="mt-5 flex items-start gap-4">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#2E56DB] text-white">
                      <Icon size={22} />
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold leading-[1.25] text-[#111827]">{program.title}</h3>
                      <p className="mt-3 text-sm leading-[1.4] text-slate-600">{program.description}</p>
                    </div>
                  </div>
                  <div className="mt-5 grid grid-cols-2 gap-3 text-xs">
                    {[
                      ["Level", program.level],
                      ["Durasi", program.duration],
                      ["Format", program.format],
                      ["Output", program.output],
                    ].map(([label, value]) => (
                      <div key={label} className="rounded-2xl bg-[#F8FBFF] p-3">
                        <p className="font-semibold text-[#2E56DB]">{label}</p>
                        <p className="mt-1 text-slate-600">{value}</p>
                      </div>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="learning-paths" className="px-5 py-20 md:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            eyebrow="Learning Paths"
            title="Dari fundamental ke final project"
            description="Pilih arah pengembangan, lalu ikuti jalur belajar yang terhubung dari pondasi sampai persiapan sertifikasi atau job-ready."
            center
          />
          <div className="mt-12">
            <LearningPathDiagram />
          </div>
        </div>
      </section>

      <section id="lab" className="bg-[#F8FBFF] px-5 py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[0.9fr_1.1fr] md:items-center">
          <div>
            <SectionTitle
              eyebrow="Hands-on Cloud Lab"
              title="Peserta belajar lewat VM, router, server, firewall, dan SOC alert"
              description="Lab dirancang agar peserta memahami koneksi antar komponen, bukan hanya menghafal command. Setiap aktivitas punya konteks operasional."
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {["VM lab per peserta", "Virtual router", "Linux server", "Monitoring dashboard", "Firewall node", "SOC alert"].map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm">
                  <span className="h-3 w-3 rotate-45 bg-[#F6C262]" />
                  <span className="text-sm font-semibold text-slate-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <NetworkTopologyIllustration />
        </div>
      </section>

      <section className="px-5 py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 md:items-center">
          <LabDashboardIllustration />
          <div>
            <SectionTitle
              eyebrow="Lab Dashboard"
              title="Progress belajar terlihat dari aktivitas praktikal"
              description="Mockup dashboard memberi gambaran bagaimana peserta mengikuti tugas, memantau lab, dan melihat progres dari latihan ke project."
            />
          </div>
        </div>
      </section>

      <section className="bg-[#F8FBFF] px-5 py-20 md:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            eyebrow="Why MaxAcademy"
            title="Belajar dengan konteks operasional nyata"
            description="MaxAcademy menghubungkan fundamental, lab, dan studi kasus agar peserta lebih siap menghadapi pekerjaan IT modern."
            center
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {whyItems.map(([text, Icon]) => {
              const TypedIcon = Icon as typeof Server;
              return (
                <div key={text as string} className="card-hover rounded-3xl border border-[#3FABFF]/20 bg-white p-6 shadow-soft">
                  <div className="mb-6 flex items-center justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#2E56DB] text-white">
                      <TypedIcon size={22} />
                    </span>
                    <span className="h-8 w-8 rotate-45 rounded-lg border border-[#F6C262] bg-[#F6C262]/25" />
                  </div>
                  <p className="text-lg font-semibold leading-[1.3] text-[#111827]">{text as string}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="corporate" className="px-5 py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 rounded-[2rem] bg-gradient-to-br from-[#2E56DB] to-[#3FABFF] p-6 text-white shadow-glow md:grid-cols-[0.9fr_1.1fr] md:p-10">
          <div>
            <div className="mb-4 inline-flex rounded-full bg-white/15 px-4 py-2 text-sm font-semibold">Corporate Training</div>
            <h2 className="text-3xl font-semibold leading-[1.2] md:text-5xl">Training untuk tim IT, sekolah, kampus, dan ISP</h2>
            <p className="mt-5 text-base leading-[1.4] text-white/82">
              Materi dapat disesuaikan dengan kebutuhan tim: network operations, private cloud, Linux operations, security awareness, atau automation workflow.
            </p>
            <div className="mt-8">
              <CtaButton href="https://wa.me/6280000000000" variant="light">Hubungi Tim MaxAcademy</CtaButton>
            </div>
          </div>
          <div className="rounded-[1.5rem] bg-white p-5 text-[#111827] shadow-soft">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="font-bold text-[#2E56DB]">Team Learning Dashboard</p>
                <p className="text-sm text-slate-500">Enterprise cohort overview</p>
              </div>
              <Award className="text-[#F6C262]" />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-[#F8FBFF] p-4">
                <p className="text-sm font-semibold text-slate-500">Participants</p>
                <p className="mt-2 text-3xl font-bold text-[#2E56DB]">24</p>
              </div>
              <div className="rounded-2xl bg-[#F8FBFF] p-4">
                <p className="text-sm font-semibold text-slate-500">Completion</p>
                <p className="mt-2 text-3xl font-bold text-[#2E56DB]">78%</p>
              </div>
            </div>
            <div className="mt-4 rounded-2xl border border-[#3FABFF]/20 p-4">
              <div className="mb-3 flex items-center gap-3">
                <span className="h-10 w-10 rounded-xl bg-[#2E56DB]" />
                <div>
                  <p className="font-semibold">Certificate Preview</p>
                  <p className="text-sm text-slate-500">Final project + assessment</p>
                </div>
              </div>
              <div className="h-2 rounded-full bg-slate-100">
                <div className="h-2 w-3/4 rounded-full bg-[#F6C262]" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="certification" className="bg-[#F8FBFF] px-5 py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1fr_0.9fr] md:items-center">
          <div>
            <SectionTitle
              eyebrow="Certification Preparation"
              title="Persiapan sertifikasi, bukan official exam provider"
              description="Fokus pada pemahaman konsep, latihan praktikal, dan readiness sebelum peserta mengambil sertifikasi dari penyelenggara resmi."
            />
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {certs.map((cert) => (
                <div key={cert} className="rounded-2xl border border-[#3FABFF]/20 bg-white p-4 text-sm font-semibold text-slate-700 shadow-sm">
                  <span className="mr-2 inline-block h-2.5 w-2.5 rotate-45 bg-[#F6C262]" />
                  {cert}
                </div>
              ))}
            </div>
          </div>
          <SocMonitoringIllustration />
        </div>
      </section>

      <section id="faq" className="px-5 py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[0.85fr_1.15fr]">
          <SectionTitle
            eyebrow="FAQ"
            title="Pertanyaan yang sering muncul"
            description="Ringkasan informasi dasar sebelum memilih program atau menghubungi tim MaxAcademy."
          />
          <FAQ />
        </div>
      </section>

      <section id="contact" className="px-5 pb-20">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-r from-[#2E56DB] to-[#3FABFF] p-8 text-white shadow-glow md:p-14">
          <div className="vertical-lines absolute inset-0" />
          <BrandPattern variant="dark" />
          <div className="relative max-w-3xl">
            <div className="mb-5 inline-flex rounded-full bg-[#F6C262] px-4 py-2 text-sm font-bold text-[#111827]">Batch pertama segera dibuka</div>
            <h2 className="text-3xl font-semibold leading-[1.2] md:text-5xl">Mulai Bangun Skill IT yang Siap Dipakai</h2>
            <p className="mt-5 text-base leading-[1.4] text-white/82 md:text-lg">
              Dari fundamental sampai praktik nyata, MaxAcademy membantu kamu memahami teknologi melalui lab, studi kasus, dan final project.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <CtaButton href="#program" variant="light">Daftar Sekarang</CtaButton>
              <a href="https://wa.me/6280000000000" className="focus-ring inline-flex items-center justify-center gap-2 rounded-full border border-white/35 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
                Hubungi Tim MaxAcademy
                <ArrowRight size={17} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#2E56DB]/10 px-5 py-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <LogoLockup />
          <p className="text-sm text-slate-500">Practical IT Infrastructure, Network Engineering, Cloud, Linux, DevOps, dan Cybersecurity Academy.</p>
        </div>
      </footer>
    </main>
  );
}
