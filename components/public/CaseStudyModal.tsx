"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  X,
  Github,
  CheckCircle2,
  AlertCircle,
  BarChart3,
  Layers,
  Briefcase,
  Play,
  ExternalLink,
  Cpu,
  Wrench,
} from "lucide-react";
import { ProjectItem } from "@/data/portfolio-data";

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  const [activeTab, setActiveTab] = useState<"overview" | "architecture" | "challenges">("overview");
  const modalRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const tabLabels = {
    overview: "Masalah & Fitur Utama",
    architecture:
      project?.id === "smart-composter"
        ? "Cara Kerja Sistem"
        : "Cara Kerja Sistem & Peran Saya",
    challenges:
      project?.id === "smart-composter"
        ? "Tantangan, Perbaikan & Hasil"
        : "Tantangan & Hasil",
  };

  const modalTabs: { id: "overview" | "architecture" | "challenges"; label: string }[] = [
    { id: "overview", label: tabLabels.overview },
    { id: "architecture", label: tabLabels.architecture },
    { id: "challenges", label: tabLabels.challenges },
  ];

  useEffect(() => {
    if (!project) return;
    setActiveTab("overview");
    previousFocusRef.current = document.activeElement as HTMLElement | null;

    const modal = modalRef.current;
    if (!modal) return;

    const focusable = modal.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    first?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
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

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      requestAnimationFrame(() => {
        previousFocusRef.current?.focus();
      });
    };
  }, [project, onClose]);

  if (!project) return null;

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const idx = modalTabs.findIndex((t) => t.id === activeTab);
    if (e.key === "ArrowRight") {
      e.preventDefault();
      const next = modalTabs[(idx + 1) % modalTabs.length].id;
      setActiveTab(next);
      tabRefs.current[next]?.focus();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      const prev = modalTabs[(idx - 1 + modalTabs.length) % modalTabs.length].id;
      setActiveTab(prev);
      tabRefs.current[prev]?.focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      setActiveTab("overview");
      tabRefs.current.overview?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      setActiveTab("challenges");
      tabRefs.current.challenges?.focus();
    }
  };

  const handleInviteInterview = () => {
    const prefillText = `Halo Rizky, kami telah meninjau studi kasus proyek "${project.title}" Anda dan tertarik untuk berdiskusi lebih lanjut.`;
    onClose();
    window.dispatchEvent(
      new CustomEvent("prefill-contact", { detail: { message: prefillText } })
    );
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        ref={modalRef}
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-xl border border-slate-700 bg-[#0f1420] p-6 sm:p-8 shadow-2xl text-slate-100"
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 flex h-11 w-11 items-center justify-center rounded-lg border border-slate-700 text-slate-300 hover:border-slate-500 hover:text-white transition-colors"
          aria-label="Tutup dialog studi kasus"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="pr-12 mb-6">
          <div className="flex flex-wrap items-center gap-1.5 mb-2.5">
            {project.badges.map((badge, bIdx) => (
              <span
                key={bIdx}
                className={`inline-flex items-center rounded-md px-2.5 py-0.5 text-[11px] font-mono font-medium ${
                  bIdx === 0
                    ? "border border-cyan-500/40 bg-cyan-950/40 text-cyan-300"
                    : "border border-slate-800 bg-[#080b11] text-slate-300"
                }`}
              >
                {badge}
              </span>
            ))}
            <span className="text-xs font-mono text-cyan-400 font-semibold ml-1">
              {project.roleLabel}
            </span>
          </div>
          <h2 id="case-study-title" className="text-xl sm:text-2xl font-bold text-white leading-snug">
            {project.title}
          </h2>
          <p className="text-xs font-mono text-cyan-400 mt-1">{project.subtitle}</p>
          <p className="text-xs sm:text-sm text-slate-300 mt-2.5 leading-relaxed">
            {project.summary}
          </p>
        </div>

        {/* Tab Headers */}
        <div
          role="tablist"
          aria-label="Detail studi kasus"
          onKeyDown={handleTabKeyDown}
          className="flex border-b border-slate-800 mb-6 gap-2 text-xs font-medium overflow-x-auto"
        >
          {modalTabs.map((tab) => {
            const isActive = activeTab === tab.id;
            const TabIcon =
              tab.id === "challenges"
                ? BarChart3
                : tab.id === "architecture"
                ? Layers
                : Wrench;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[tab.id] = el;
                }}
                type="button"
                role="tab"
                id={`cs-tab-${tab.id}`}
                aria-selected={isActive}
                aria-controls={`cs-panel-${tab.id}`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[44px] px-3.5 border-b-2 transition-colors flex items-center gap-1.5 whitespace-nowrap text-xs sm:text-sm ${
                  isActive
                    ? "border-cyan-400 text-cyan-400 font-bold"
                    : "border-transparent text-slate-300 hover:text-white"
                }`}
              >
                <TabIcon className="h-4 w-4" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab 1: Masalah & Fitur Utama */}
        {activeTab === "overview" && (
          <div
            role="tabpanel"
            id="cs-panel-overview"
            aria-labelledby="cs-tab-overview"
            className="space-y-6 text-sm"
          >
            <div>
              <h3 className="text-xs font-sans font-semibold text-slate-200 mb-2">
                Latar Belakang Masalah
              </h3>
              <p className="rounded-lg border border-slate-800 bg-[#080b11] p-4 text-slate-300 leading-relaxed text-xs sm:text-sm">
                {project.caseStudy.problem}
              </p>
            </div>

            <div>
              <h3 className="text-xs font-sans font-semibold text-slate-200 mb-2.5">
                Fitur Utama yang Diimplementasikan
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {project.caseStudy.features.map((f, i) => (
                  <div
                    key={i}
                    className="flex flex-col gap-1 rounded-lg border border-slate-800 bg-[#141b2a] p-3.5 text-xs text-slate-300"
                  >
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                      <span className="font-semibold text-white">{f.title}</span>
                    </div>
                    <p className="text-slate-300 pl-6 leading-relaxed text-[11px] sm:text-xs">
                      {f.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xs font-sans font-semibold text-slate-200 mb-2">
                Teknologi dalam Proyek Ini
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {project.techStack.map((t, i) => (
                  <span
                    key={i}
                    className="rounded-md border border-slate-800 bg-[#141b2a] px-2.5 py-1 text-xs font-mono text-cyan-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Cara Kerja Sistem / Cara Kerja Sistem & Peran Saya */}
        {activeTab === "architecture" && (
          <div
            role="tabpanel"
            id="cs-panel-architecture"
            aria-labelledby="cs-tab-architecture"
            className="space-y-4 text-sm"
          >
            <h3 className="text-xs font-sans font-semibold text-slate-200">
              {project.id === "smart-composter"
                ? "Alur & Cara Kerja Sistem Komposter"
                : "Alur Sistem, Akses Operasional & Peran Saya"}
            </h3>

            <div className="grid grid-cols-1 gap-3">
              {project.caseStudy.systemWorkflow.map((step, idx) => (
                <div
                  key={idx}
                  className="rounded-lg border border-slate-800 bg-[#080b11] p-4 text-xs sm:text-sm"
                >
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-cyan-950 text-cyan-400 border border-cyan-800 text-[11px] font-bold">
                      {idx + 1}
                    </span>
                    <h4 className="font-bold text-slate-100">{step.title}</h4>
                  </div>
                  <p className="text-slate-300 leading-relaxed text-xs sm:text-sm pl-7">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Tantangan, Perbaikan & Hasil / Tantangan & Hasil */}
        {activeTab === "challenges" && (
          <div
            role="tabpanel"
            id="cs-panel-challenges"
            aria-labelledby="cs-tab-challenges"
            className="space-y-5 text-sm"
          >
            <div>
              <h3 className="text-xs font-sans font-semibold text-slate-200 mb-2.5 flex items-center gap-1.5">
                <AlertCircle className="h-4 w-4 text-amber-400" aria-hidden="true" />
                <span>Kendala Teknis &amp; Pendekatan Solusi</span>
              </h3>
              <div className="grid grid-cols-1 gap-3">
                {project.caseStudy.challenges.map((ch, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg border border-slate-800 bg-[#080b11] p-4 text-xs sm:text-sm"
                  >
                    <h4 className="font-bold text-amber-300 mb-1.5">{ch.title}</h4>
                    <p className="text-slate-300 leading-relaxed text-xs sm:text-sm">
                      {ch.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xs font-sans font-semibold text-slate-200 mb-2 flex items-center gap-1.5">
                <BarChart3 className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                <span>
                  {project.id === "smart-composter"
                    ? "Hasil & Perkembangan Versi"
                    : "Hasil Uji Coba Lapangan"}
                </span>
              </h3>
              <div className="rounded-lg border border-emerald-950/60 bg-emerald-950/20 p-4 text-emerald-200 text-xs sm:text-sm leading-relaxed">
                {project.caseStudy.results}
              </div>
            </div>
          </div>
        )}

        {/* Modal Footer CTA */}
        <div className="mt-8 pt-5 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-950/40 px-4 min-h-[44px] text-xs font-semibold text-emerald-300 hover:bg-emerald-900/60 hover:border-emerald-400 hover:text-white transition-colors"
              >
                <ExternalLink className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                <span>Coba Demo Sistem</span>
              </a>
            )}

            {project.demoVideoUrl && (
              <a
                href={project.demoVideoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/40 bg-cyan-950/40 px-4 min-h-[44px] text-xs font-semibold text-cyan-300 hover:bg-cyan-900/60 hover:border-cyan-400 hover:text-white transition-colors"
              >
                <Play className="h-4 w-4 text-cyan-400 fill-cyan-400/20" aria-hidden="true" />
                <span>Demo Video Alat (v1)</span>
              </a>
            )}

            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#080b11] px-4 min-h-[44px] text-xs font-medium text-slate-300 hover:text-white hover:border-slate-500 transition-colors"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={handleInviteInterview}
            className="inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-5 min-h-[44px] text-xs font-bold text-slate-950 hover:bg-cyan-400 transition-colors"
          >
            <Briefcase className="h-4 w-4" aria-hidden="true" />
            <span>Diskusikan Proyek Ini</span>
          </button>
        </div>
      </div>
    </div>
  );
}
