import React, { useMemo, useState } from "react";

const company = {
  name: "PT Logicode Engineering Indonesia",
  shortName: "Logicode",
  tagline: "Software House & Digital Solution Partner",
  email: "toriqwajjdi76@gmail.com",
  phone: "+6281 703 323 009",
  location: "The Oso, Cluster The Trust D3, Tambak Oso, Waru, Sidoarjo",
  description:
    "PT Logicode Engineering Indonesia adalah software house yang berfokus pada pengembangan sistem informasi, integrasi aplikasi, implementasi Odoo ERP, dan solusi digital enterprise.",
};

const mapsQuery = encodeURIComponent(company.location);
const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;

const services = [
  {
    icon: "</>",
    title: "Custom Software Development",
    desc: "Pengembangan aplikasi web, mobile, dan sistem informasi sesuai kebutuhan proses bisnis perusahaan.",
  },
  {
    icon: "DB",
    title: "Enterprise System Integration",
    desc: "Integrasi data, modul, API, dan sistem internal untuk mendukung operasional yang lebih efisien.",
  },
  {
    icon: "ERP",
    title: "Odoo Implementation",
    desc: "Implementasi, kustomisasi, dan integrasi Odoo Community 18 ERP, termasuk HRIS untuk industri manufaktur.",
  },
  {
    icon: "✓",
    title: "System Maintenance & Support",
    desc: "Pendampingan teknis, pemeliharaan sistem, peningkatan fitur, dan dukungan pasca-implementasi.",
  },
];

const projects = [
  {
    icon: "🏥",
    title: "Sistem Informasi Rekam Medis Klinik Umum dan Gigi",
    category: "Healthcare Information System",
    client: "Klinik Umum dan Gigi dr. Indradiawan",
    desc: "Sistem untuk mendukung pengelolaan data pasien, rekam medis, layanan klinik umum, layanan klinik gigi, antrean, pemeriksaan, tindakan, dan pelaporan klinik secara terintegrasi.",
    points: ["Manajemen data pasien", "Rekam medis digital", "Layanan klinik umum dan gigi", "Pelaporan operasional"],
  },
  {
    icon: "👥",
    title: "Aplikasi HRIS Berbasis Odoo untuk Manufaktur Honda",
    category: "Enterprise Resource Planning",
    client: "PT Istana Tiara",
    desc: "Implementasi HRIS berbasis Odoo Community 18 untuk mendukung pengelolaan sumber daya manusia di lingkungan manufaktur, mulai dari data karyawan hingga proses administrasi HR yang lebih terstruktur.",
    points: ["Data karyawan terpusat", "Modul HR berbasis Odoo", "Digitalisasi administrasi SDM", "Dukungan proses manufaktur"],
  },
];

const partners = [
  {
    name: "Klinik Umum dan Gigi dr. Indradiawan",
    type: "Healthcare Partner",
    logoText: "KI",
    desc: "Rekanan pengembangan Sistem Informasi Rekam Medis untuk layanan klinik umum dan gigi.",
  },
  {
    name: "PT Istana Tiara",
    type: "Manufacturing Partner",
    logoText: "IT",
    desc: "Rekanan implementasi HRIS berbasis Odoo pada lingkungan manufaktur Honda.",
  },
];

const strengths = [
  "Solusi dikembangkan sesuai kebutuhan bisnis klien",
  "Pendekatan analisis proses bisnis sebelum implementasi",
  "Berpengalaman pada sistem healthcare dan enterprise",
  "Fokus pada integrasi, keamanan, dan kemudahan penggunaan",
  "Dukungan teknis setelah sistem berjalan",
  "Kustomisasi sistem berbasis open-source dan ERP",
];

const steps = [
  "Discovery & Requirement Analysis",
  "System Design & Prototyping",
  "Development & Customization",
  "Testing & User Acceptance",
  "Deployment & Training",
  "Maintenance & Improvement",
];

const pages = [
  { id: "home", label: "Home" },
  { id: "about", label: "Tentang" },
  { id: "services", label: "Layanan" },
  { id: "projects", label: "Proyek" },
  { id: "partners", label: "Rekanan" },
  { id: "contact", label: "Kontak" },
];

function runContentTests() {
  console.assert(services.length === 4, "Expected 4 service items");
  console.assert(projects.length === 2, "Expected 2 project items");
  console.assert(projects.every((project) => project.points.length >= 4), "Each project should have at least 4 points");
  console.assert(partners.length === 2, "Expected 2 partner items");
  console.assert(partners.every((partner) => partner.logoText.length >= 2), "Each partner should have logo initials");
  console.assert(strengths.length >= 6, "Expected at least 6 company strengths");
  console.assert(steps.length === 6, "Expected 6 workflow steps");
  console.assert(company.location.includes("Sidoarjo"), "Company location should include Sidoarjo");
  console.assert(mapsUrl.includes("google.com/maps"), "Maps URL should point to Google Maps");
  console.assert(mapsQuery.includes("Sidoarjo"), "Maps query should include Sidoarjo");
  console.assert(!mapsUrl.includes(" "), "Maps URL should not contain spaces");
}

runContentTests();

function ArrowIcon() {
  return <span className="ml-2 inline-block transition-transform group-hover:translate-x-1">→</span>;
}

function Card({ children, className = "" }) {
  return <div className={`rounded-3xl border border-white/10 bg-slate-900/80 shadow-lg ${className}`}>{children}</div>;
}

function Button({ children, variant = "primary", className = "", onClick }) {
  const base = "group inline-flex items-center justify-center rounded-full px-7 py-4 text-base font-semibold transition-all duration-300";
  const styles =
    variant === "outline"
      ? "border border-white/20 bg-white/5 text-white hover:bg-white/10"
      : "bg-cyan-400 text-slate-950 hover:bg-cyan-300";

  return (
    <button type="button" onClick={onClick} className={`${base} ${styles} ${className}`}>
      {children}
    </button>
  );
}

function SectionHeader({ eyebrow, title, desc }) {
  return (
    <div className="mb-12 max-w-3xl">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">{eyebrow}</p>
      <h2 className="text-3xl font-bold md:text-4xl">{title}</h2>
      {desc && <p className="mt-5 text-lg leading-8 text-slate-300">{desc}</p>}
    </div>
  );
}

function PartnerLogo({ partner }) {
  return (
    <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl border border-cyan-300/30 bg-cyan-300/10 text-2xl font-black text-cyan-200 shadow-lg shadow-cyan-950/30">
      {partner.logoText}
    </div>
  );
}

function HomePage({ setActivePage }) {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.25),transparent_35%),radial-gradient(circle_at_top_left,rgba(59,130,246,0.22),transparent_30%)]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 md:grid-cols-2 md:py-32">
          <div className="animate-[fadeIn_0.7s_ease-out]">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-300/10 px-4 py-2 text-sm text-cyan-200">
              ✨ {company.tagline}
            </div>
            <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
              Membangun Sistem Digital yang Efisien, Terintegrasi, dan Siap Berkembang
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">{company.description}</p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button onClick={() => setActivePage("contact")}>Mulai Konsultasi <ArrowIcon /></Button>
              <Button variant="outline" onClick={() => setActivePage("projects")}>Lihat Portofolio</Button>
            </div>
          </div>

          <div className="animate-[fadeIn_0.9s_ease-out] rounded-[2rem] border border-white/10 bg-white/10 p-6 shadow-2xl shadow-cyan-950/40 backdrop-blur-xl md:p-8">
            <div className="rounded-[1.5rem] bg-slate-900/90 p-5">
              <div className="mb-5 flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="h-3 w-3 rounded-full bg-yellow-400" />
                <span className="h-3 w-3 rounded-full bg-green-400" />
              </div>
              <div className="space-y-4 font-mono text-sm text-slate-300">
                <p><span className="text-cyan-300">const</span> company = &#123;</p>
                <p className="pl-5">name: <span className="text-emerald-300">"{company.name}"</span>,</p>
                <p className="pl-5">focus: <span className="text-emerald-300">"Software Development"</span>,</p>
                <p className="pl-5">projects: [<span className="text-emerald-300">"Medical Record System"</span>, <span className="text-emerald-300">"Odoo Community 18 HRIS"</span>],</p>
                <p className="pl-5">mission: <span className="text-emerald-300">"Build reliable digital solutions"</span></p>
                <p>&#125;;</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <SectionHeader eyebrow="Partner & Klien" title="Dipercaya oleh rekanan lintas sektor" />
        <div className="grid gap-5 md:grid-cols-2">
          {partners.map((partner) => (
            <Card key={partner.name} className="bg-slate-900/70">
              <div className="flex items-center gap-5 p-6">
                <PartnerLogo partner={partner} />
                <div>
                  <p className="text-sm text-cyan-300">{partner.type}</p>
                  <h3 className="text-xl font-bold">{partner.name}</h3>
                  <p className="mt-2 text-slate-400">{partner.desc}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </>
  );
}

function AboutPage() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="grid gap-10 md:grid-cols-[0.9fr_1.1fr] md:items-start">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">Tentang Kami</p>
          <h2 className="text-3xl font-bold md:text-5xl">Partner teknologi untuk membangun sistem bisnis modern.</h2>
        </div>
        <div>
          <p className="text-lg leading-8 text-slate-300">
            {company.name} hadir sebagai mitra pengembangan teknologi yang membantu organisasi merancang, membangun, dan mengimplementasikan solusi digital. Dengan pendekatan berbasis kebutuhan bisnis, Logicode mengutamakan sistem yang mudah digunakan, aman, terintegrasi, serta mampu mendukung pertumbuhan perusahaan.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {strengths.map((item) => (
              <div key={item} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-slate-900/70 p-4">
                <span className="mt-1 text-cyan-300">✓</span>
                <p className="text-slate-300">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ServicesPage() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <SectionHeader
        eyebrow="Layanan"
        title="Solusi digital untuk kebutuhan operasional dan enterprise."
        desc="Kami membantu organisasi mengembangkan sistem yang sesuai dengan proses bisnis, mulai dari analisis kebutuhan sampai pendampingan pasca-implementasi."
      />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {services.map((item) => (
          <Card key={item.title}>
            <div className="p-6">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400/15 text-sm font-bold text-cyan-300">
                {item.icon}
              </div>
              <h3 className="mb-3 text-xl font-semibold">{item.title}</h3>
              <p className="leading-7 text-slate-400">{item.desc}</p>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}

function ProjectsPage() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <SectionHeader eyebrow="Current Projects" title="Proyek yang sedang dikerjakan PT Logicode Engineering Indonesia." />
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <Card key={project.title} className="rounded-[2rem] bg-gradient-to-br from-slate-900 to-slate-900/60 shadow-xl">
            <div className="p-7">
              <div className="mb-5 flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-400 text-2xl text-slate-950">
                  {project.icon}
                </div>
                <div>
                  <p className="text-sm text-cyan-300">{project.category}</p>
                  <h3 className="text-xl font-bold">{project.title}</h3>
                  <p className="mt-1 text-sm text-slate-400">Rekanan: {project.client}</p>
                </div>
              </div>
              <p className="mb-6 leading-8 text-slate-300">{project.desc}</p>
              <div className="grid gap-3 sm:grid-cols-2">
                {project.points.map((point) => (
                  <div key={point} className="flex items-center gap-2 text-sm text-slate-300">
                    <span className="text-cyan-300">✓</span>
                    {point}
                  </div>
                ))}
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-16">
        <SectionHeader eyebrow="Workflow" title="Alur kerja pengembangan sistem" />
        <div className="grid gap-4 md:grid-cols-3">
          {steps.map((step, index) => (
            <div key={step} className="rounded-3xl border border-white/10 bg-slate-900/70 p-6">
              <p className="mb-4 text-4xl font-black text-cyan-300/30">0{index + 1}</p>
              <h3 className="text-lg font-semibold">{step}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PartnersPage() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <SectionHeader
        eyebrow="Rekanan"
        title="Partner & Klien Kami"
        desc="Logo partner dibuat dalam bentuk initial-logo agar tampilan lebih profesional sambil menunggu file logo resmi dari masing-masing rekanan."
      />
      <div className="grid gap-5 md:grid-cols-2">
        {partners.map((partner) => (
          <Card key={partner.name} className="bg-slate-900/70">
            <div className="flex items-center gap-5 p-6">
              <PartnerLogo partner={partner} />
              <div>
                <p className="text-sm text-cyan-300">{partner.type}</p>
                <h3 className="text-xl font-bold">{partner.name}</h3>
                <p className="mt-2 leading-7 text-slate-400">{partner.desc}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}

function ContactPage() {
  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-cyan-400 to-blue-500 p-8 text-slate-950 md:p-12">
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <h2 className="text-3xl font-bold md:text-5xl">Siap membangun sistem digital perusahaan Anda?</h2>
            <p className="mt-5 max-w-xl text-lg leading-8 text-slate-900/80">
              Diskusikan kebutuhan software, integrasi sistem, implementasi Odoo, atau digitalisasi proses bisnis bersama {company.name}.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button className="bg-slate-950 text-white hover:bg-slate-800">Hubungi Kami <ArrowIcon /></Button>
              <a href={mapsUrl} target="_blank" rel="noopener noreferrer">
                <Button variant="outline">Buka di Google Maps</Button>
              </a>
            </div>
          </div>
          <div className="rounded-[1.5rem] bg-white/40 p-6 backdrop-blur">
            <div className="space-y-5 text-slate-900">
              <div className="flex items-center gap-3"><span>🏢</span><span>{company.name}</span></div>
              <div className="flex items-center gap-3"><span>✉️</span><span>{company.email}</span></div>
              <div className="flex items-center gap-3"><span>☎️</span><span>{company.phone}</span></div>
              <div className="flex items-center gap-3"><span>📍</span><span>{company.location}</span></div>
            </div>
            <p className="mt-6 text-sm text-slate-800/80">*Kontak dapat disesuaikan dengan data resmi perusahaan.</p>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-7xl overflow-hidden rounded-3xl border border-white/10 bg-slate-900/80 p-6">
        <div className="grid gap-6 md:grid-cols-[1fr_1.2fr] md:items-center">
          <div className="flex min-h-[260px] items-center justify-center rounded-3xl bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.25),transparent_35%),linear-gradient(135deg,rgba(15,23,42,1),rgba(8,47,73,1))] p-8 text-center">
            <div>
              <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-cyan-400 text-4xl text-slate-950 shadow-xl shadow-cyan-400/20">
                📍
              </div>
              <p className="text-xl font-bold text-white">Lokasi Kantor</p>
              <p className="mt-2 text-sm text-slate-300">Area Waru, Sidoarjo</p>
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">Office Location</p>
            <h3 className="mt-3 text-3xl font-bold text-white">Kunjungi PT Logicode Engineering Indonesia</h3>
            <p className="mt-4 leading-8 text-slate-300">{company.location}</p>
            <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex rounded-full bg-cyan-400 px-6 py-3 font-semibold text-slate-950 hover:bg-cyan-300">
              Buka Lokasi di Google Maps →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function LogicodeCompanyProfile() {
  const [activePage, setActivePage] = useState("home");

  const pageTitle = useMemo(() => {
    const current = pages.find((page) => page.id === activePage);
    return current ? `${current.label} | ${company.shortName}` : company.name;
  }, [activePage]);

  const renderPage = () => {
    if (activePage === "home") return <HomePage setActivePage={setActivePage} />;
    if (activePage === "about") return <AboutPage />;
    if (activePage === "services") return <ServicesPage />;
    if (activePage === "projects") return <ProjectsPage />;
    if (activePage === "partners") return <PartnersPage />;
    if (activePage === "contact") return <ContactPage />;
    return <HomePage setActivePage={setActivePage} />;
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="sr-only">
        <h1>{pageTitle}</h1>
        <p>{company.description}</p>
      </div>

      <nav className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <button type="button" onClick={() => setActivePage("home")} className="flex items-center gap-3 text-left">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-cyan-400 text-xl font-black text-slate-950 shadow-lg shadow-cyan-400/20">
              L
            </div>
            <div>
              <p className="text-lg font-bold leading-tight">Logicode</p>
              <p className="text-xs text-slate-400">Engineering Indonesia</p>
            </div>
          </button>
          <div className="hidden items-center gap-6 text-sm text-slate-300 lg:flex">
            {pages.map((page) => (
              <button
                type="button"
                key={page.id}
                onClick={() => setActivePage(page.id)}
                className={activePage === page.id ? "text-cyan-300" : "hover:text-cyan-300"}
              >
                {page.label}
              </button>
            ))}
          </div>
          <Button className="hidden md:inline-flex" onClick={() => setActivePage("contact")}>Konsultasi Project</Button>
        </div>
        <div className="mx-auto flex max-w-7xl gap-3 overflow-x-auto px-6 pb-4 text-sm text-slate-300 lg:hidden">
          {pages.map((page) => (
            <button
              type="button"
              key={page.id}
              onClick={() => setActivePage(page.id)}
              className={`shrink-0 rounded-full px-4 py-2 ${activePage === page.id ? "bg-cyan-400 text-slate-950" : "bg-white/5"}`}
            >
              {page.label}
            </button>
          ))}
        </div>
      </nav>

      <main>{renderPage()}</main>

      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-slate-500">
        © 2026 {company.name}. All rights reserved.
      </footer>
    </div>
  );
}
