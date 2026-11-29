"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  Briefcase,
  GraduationCap,
  Award,
  Calendar,
  CheckCircle2,
  Eye,
  X,
  Maximize2,
  ExternalLink,
} from "lucide-react";
import { portfolioData, CertificateItem } from "@/data/portfolio-data";

type JourneyTab = "experience" | "education" | "certificates";

export function Journey() {
  const [activeTab, setActiveTab] = useState<JourneyTab>("experience");
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const tabButtonRefs = useRef<Record<JourneyTab, HTMLButtonElement | null>>({
    experience: null,
    education: null,
    certificates: null,
  });

  const exp = portfolioData.experience[0];
  const certMap: Record<string, CertificateItem> = {};
  portfolioData.certificates.forEach((c) => {
    certMap[c.credentialId] = c;
  });

  const openCertModal = (cert: CertificateItem) => {
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    setSelectedCert(cert);
  };

  const closeCertModal = () => {
    setSelectedCert(null);
    requestAnimationFrame(() => {
      previousFocusRef.current?.focus();
    });
  };

  useEffect(() => {
    if (!selectedCert || !modalRef.current) return;
    const modal = modalRef.current;
    const focusable = modal.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    first?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeCertModal();
        return;
      }
      if (e.key !== "Tab" || focusable.length === 0) return;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedCert]);

  const tabs: { id: JourneyTab; label: string; count: number; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: "experience", label: "Pengalaman Magang", count: portfolioData.experience.length, icon: Briefcase },
    { id: "education", label: "Pendidikan", count: portfolioData.education.length, icon: GraduationCap },
    { id: "certificates", label: "Sertifikasi", count: portfolioData.certificates.filter(c => c.credentialId !== "IGN/SKT-001/XII/2024").length, icon: Award },
  ];

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const idx = tabs.findIndex((t) => t.id === activeTab);
    if (e.key === "ArrowRight") {
      e.preventDefault();
      const next = tabs[(idx + 1) % tabs.length].id;
      setActiveTab(next);
      tabButtonRefs.current[next]?.focus();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      const prev = tabs[(idx - 1 + tabs.length) % tabs.length].id;
      setActiveTab(prev);
      tabButtonRefs.current[prev]?.focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      setActiveTab("experience");
      tabButtonRefs.current.experience?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      setActiveTab("certificates");
      tabButtonRefs.current.certificates?.focus();
    }
  };

  return (
    <section id="experience" className="py-16 md:py-20 border-t border-slate-800/60 scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-xs font-sans font-semibold text-cyan-400 mb-2 tracking-normal">
          Rekam Jejak &amp; Pendidikan
        </p>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Riwayat Pengalaman, Pendidikan &amp; Sertifikasi
            </h2>
            <p className="text-sm text-slate-400 mt-1 max-w-2xl">
              Jejak operasional industri, akademis resmi, dan sertifikasi kompetensi terstandarisasi yang pernah saya jalani.
            </p>
          </div>

          {/* 3 Tab Switcher */}
          <div
            role="tablist"
            aria-label="Pilihan riwayat pengalaman, pendidikan dan sertifikasi"
            onKeyDown={handleTabKeyDown}
            className="inline-flex rounded-xl border border-slate-800 bg-[#0f1420] p-1.5 self-start lg:self-auto gap-1"
          >
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabButtonRefs.current[tab.id] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`tab-${tab.id}`}
                  aria-selected={isActive}
                  aria-controls={`panel-${tab.id}`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 rounded-lg px-3.5 py-2 min-h-[44px] text-xs sm:text-sm font-medium transition-all ${
                    isActive
                      ? "bg-cyan-500 text-slate-950 font-bold shadow-md"
                      : "text-slate-300 hover:text-white hover:bg-slate-800/50"
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {tab.label} ({tab.count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* TAB 1: Pengalaman Magang / Kerja */}
        {activeTab === "experience" && (
          <div
            role="tabpanel"
            id="panel-experience"
            aria-labelledby="tab-experience"
            className="w-full focus:outline-none"
          >
            {exp && (
              <article className="rounded-2xl border border-slate-800 bg-[#0f1420] p-6 sm:p-8 shadow-xl transition-colors hover:border-slate-700">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 mb-6 border-b border-slate-800/80">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white">
                      {exp.role}
                    </h3>
                    <p className="text-sm sm:text-base font-semibold text-cyan-400 mt-1">
                      {exp.company}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-[#080b11] px-3 py-1.5 font-mono text-xs text-slate-300">
                      <Calendar className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                      <span>{exp.period}</span>
                    </span>
                    <span className="rounded-md border border-slate-800 bg-[#080b11] px-2.5 py-1.5 text-xs font-mono text-slate-300">
                      {exp.contract}
                    </span>
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3.5">
                    TANGGUNG JAWAB &amp; PENCAPAIAN INDUSTRI:
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    {exp.achievements.map((ach, aIdx) => (
                      <li
                        key={aIdx}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed"
                      >
                        <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{ach}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-5 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
                      SKILL &amp; TOOLS TERAPAN:
                    </h4>
                    <div className="flex flex-wrap items-center gap-2">
                      {exp.skills.map((s, sIdx) => (
                        <span
                          key={sIdx}
                          className="rounded-md border border-slate-700/60 bg-slate-800/60 px-2.5 py-1 text-xs font-mono text-slate-200"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Tombol Menampilkan Bukti Sertifikat Magang */}
                  {exp.certificateId && certMap[exp.certificateId] && (
                    <div className="shrink-0 pt-2 sm:pt-0">
                      <button
                        type="button"
                        onClick={() => openCertModal(certMap[exp.certificateId!])}
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-4 py-2.5 min-h-[44px] text-xs sm:text-sm font-bold transition-all shadow-md"
                      >
                        <Eye className="h-4 w-4" aria-hidden="true" />
                        <span>Lihat Bukti Sertifikat Magang</span>
                      </button>
                    </div>
                  )}
                </div>
              </article>
            )}
          </div>
        )}

        {/* TAB 2: Riwayat Pendidikan */}
        {activeTab === "education" && (
          <div
            role="tabpanel"
            id="panel-education"
            aria-labelledby="tab-education"
            className="w-full space-y-5 focus:outline-none"
          >
            {portfolioData.education.map((edu, idx) => (
              <article
                key={idx}
                className="rounded-xl border border-slate-800 bg-[#0f1420] p-6 transition-colors hover:border-slate-700 shadow-md"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 mb-3.5 border-b border-slate-800/80">
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-white">{edu.institution}</h3>
                    <p className="text-xs sm:text-sm text-cyan-400 font-semibold mt-0.5">
                      {edu.degree}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-md border border-cyan-500/25 bg-cyan-950/40 px-2.5 py-1 font-mono text-xs text-cyan-300">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{edu.period}</span>
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                  {edu.description}
                </p>

                <div>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-2.5">
                    Fokus Keilmuan &amp; Kompetensi Inti:
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-slate-300">
                    {edu.competencies.map((comp, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{comp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* TAB 3: Sertifikasi */}
        {activeTab === "certificates" && (
          <div
            role="tabpanel"
            id="panel-certificates"
            aria-labelledby="tab-certificates"
            className="w-full focus:outline-none"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {portfolioData.certificates.filter(c => c.credentialId !== "IGN/SKT-001/XII/2024").map((cert, idx) => (
                <article
                  key={idx}
                  className="rounded-xl border border-slate-800 bg-[#0f1420] p-6 transition-colors hover:border-slate-700 flex flex-col justify-between shadow-md"
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-300 mb-3">
                      <Award className="h-4 w-4 text-cyan-400 shrink-0" aria-hidden="true" />
                      <span className="truncate">{cert.issuer}</span>
                    </div>

                    <h3 className="text-base font-bold text-white mb-2 leading-snug">
                      {cert.title}
                    </h3>
                    <p className="text-xs text-slate-300 leading-relaxed mb-4">
                      {cert.description}
                    </p>

                    <div className="rounded-lg border border-slate-800 bg-[#080b11] p-3 mb-4 space-y-1 font-mono text-[11px]">
                      <div className="flex justify-between gap-2 text-slate-400">
                        <span>Terbit:</span>
                        <span className="text-slate-200 text-right">{cert.date}</span>
                      </div>
                      <div className="flex justify-between gap-2 text-slate-400">
                        <span>ID Kredensial:</span>
                        <span className="text-cyan-400 font-bold text-right">{cert.credentialId}</span>
                      </div>
                      {cert.score && (
                        <div className="flex justify-between gap-2 text-slate-400">
                          <span>Skor Ujian:</span>
                          <span className="text-emerald-400 font-bold text-right">{cert.score}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-800/80 space-y-3">
                    <div className="flex flex-wrap gap-1.5">
                      {cert.skills.slice(0, 3).map((s, i) => (
                        <span
                          key={i}
                          className="rounded-md bg-slate-800/70 px-2 py-0.5 text-[11px] font-mono text-slate-300"
                        >
                          {s}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openCertModal(cert)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-cyan-500/40 bg-cyan-950/30 px-3.5 min-h-[44px] text-xs font-semibold text-cyan-300 hover:bg-cyan-500 hover:text-slate-950 transition-colors"
                      >
                        <Eye className="h-4 w-4" aria-hidden="true" />
                        <span>Lihat Sertifikat</span>
                      </button>
                      {cert.url && (
                        <a
                          href={cert.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center rounded-lg border border-slate-700 bg-[#080b11] px-3 min-h-[44px] text-slate-300 hover:text-white hover:border-slate-500 transition-colors"
                          title="Verifikasi Kredensial Online"
                        >
                          <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Modal Pratinjau Sertifikat */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          onClick={closeCertModal}
        >
          <div
            ref={modalRef}
            className="relative w-full max-w-4xl rounded-xl border border-slate-700 bg-[#0f1420] p-4 sm:p-6 shadow-2xl text-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <p className="text-xs font-mono text-cyan-400">
                  {selectedCert.issuer} &bull; ID: {selectedCert.credentialId}
                </p>
                <h3 id="cert-modal-title" className="text-base sm:text-lg font-bold text-white mt-0.5">
                  {selectedCert.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={closeCertModal}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-slate-700 text-slate-300 hover:border-slate-500 hover:text-white transition-colors"
                aria-label="Tutup pratinjau sertifikat"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="rounded-lg border border-slate-800 bg-[#080b11] p-2 sm:p-3 overflow-hidden">
              <img
                src={selectedCert.imageUrl}
                alt={`Gambar sertifikat ${selectedCert.title}`}
                width={selectedCert.imageWidth}
                height={selectedCert.imageHeight}
                className="w-full h-auto max-h-[68vh] object-contain mx-auto rounded"
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs">
              <span className="text-slate-400 font-sans">
                Terbit: {selectedCert.date}
              </span>
              <div className="flex items-center gap-2.5">
                {selectedCert.url && (
                  <a
                    href={selectedCert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/30 bg-cyan-950/40 px-3.5 min-h-[44px] font-medium text-cyan-300 hover:border-cyan-400 transition-colors"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Verifikasi Kredensial</span>
                  </a>
                )}
                <a
                  href={selectedCert.imageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#0f1420] px-3.5 min-h-[44px] font-medium text-slate-200 hover:border-slate-500 hover:text-white transition-colors"
                >
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Buka Gambar Penuh</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
