"use client";

import React, { useState } from "react";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { CaseStudyModal } from "./CaseStudyModal";
import { Github, Eye, Cpu, Layers, Play, ExternalLink } from "lucide-react";
import { portfolioData, ProjectItem } from "@/data/portfolio-data";

export function ProjectsGrid() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});

  const projects = portfolioData.projects;

  return (
    <section id="projects" className="py-16 md:py-20 border-t border-slate-800/60 relative">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-xs font-sans font-semibold text-cyan-400 mb-2 tracking-normal">
          {portfolioData.projectsSection.label}
        </p>

        <div className="mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            {portfolioData.projectsSection.title}
          </h2>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl">
            {portfolioData.projectsSection.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 items-stretch">
          {projects.map((p) => {
            const isAiAssisted = p.developmentApproach === "AI_ASSISTED";
            const hasValidImage = p.imageUrl && !imageErrors[p.id];

            return (
              <SpotlightCard
                key={p.id}
                className="flex flex-col h-full rounded-2xl border border-slate-800 bg-[#0f1420] overflow-hidden p-0 transition-colors duration-200 hover:border-cyan-500/50"
              >
                <div className="relative min-h-[220px] sm:min-h-[210px] sm:aspect-video w-full overflow-hidden border-b border-slate-800/80 bg-[#080b11]">
                  {hasValidImage ? (
                    <img
                      src={p.imageUrl}
                      alt={p.imageAlt || p.title}
                      loading="lazy"
                      decoding="async"
                      onError={() => setImageErrors((prev) => ({ ...prev, [p.id]: true }))}
                      className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-105"
                    />
                  ) : (
                    <div className="relative h-full w-full p-4 sm:p-5 flex flex-col justify-between bg-gradient-to-br from-[#141b2a] via-[#0f1420] to-[#080b11]">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-md border border-cyan-500/30 bg-cyan-950/50 px-2.5 py-1 text-[11px] font-mono text-cyan-300">
                          {isAiAssisted ? (
                            <>
                              <Layers className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                              <span>Sistem Operasional Retail</span>
                            </>
                          ) : (
                            <>
                              <Cpu className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                              <span>Web &amp; IoT Hardware</span>
                            </>
                          )}
                        </span>
                        <span className="text-[10px] font-mono text-cyan-400/80 uppercase tracking-wider shrink-0">
                          Arsitektur Sistem
                        </span>
                      </div>

                      <div className="flex flex-col items-center justify-center py-2 text-center">
                        <div className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-xl border border-slate-700/80 bg-[#080b11] text-cyan-400 mb-2 shadow-inner">
                          {isAiAssisted ? (
                            <Layers className="h-5 w-5 sm:h-6 sm:w-6 text-cyan-400" aria-hidden="true" />
                          ) : (
                            <Cpu className="h-5 w-5 sm:h-6 sm:w-6 text-emerald-400" aria-hidden="true" />
                          )}
                        </div>
                        <p className="text-xs sm:text-sm font-semibold text-slate-200 leading-snug">
                          {p.subtitle}
                        </p>
                      </div>

                      <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 pt-2 border-t border-slate-800/60">
                        <span>{isAiAssisted ? "Home Brass Bali" : "Tugas Akhir S1 INSTIKI"}</span>
                        <span className="text-cyan-400">{isAiAssisted ? "Retail POS & HRM" : "ESP32 & PHP Web"}</span>
                      </div>
                    </div>
                  )}
                </div>

                {p.imageCaption && (
                  <p className="px-5 sm:px-6 pt-3 text-[11px] text-slate-400 italic leading-relaxed">
                    {p.imageCaption}
                  </p>
                )}

                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5 mb-3">
                      {p.badges.map((badge, bIdx) => (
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
                    </div>

                    <h3 className="text-xl font-bold text-white mb-1.5 leading-snug group-hover:text-cyan-300 transition-colors">
                      {p.title}
                    </h3>
                    <p className="text-xs font-mono text-cyan-400 mb-3.5 leading-relaxed">
                      {p.subtitle}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                      {p.summary}
                    </p>

                    <div className="rounded-lg border border-slate-800/80 bg-[#080b11] px-3.5 py-2.5 text-xs text-slate-200 flex items-center gap-2 mb-5">
                      <span className="font-medium">{p.roleLabel}</span>
                    </div>
                  </div>

                  <div className="mt-auto pt-4 border-t border-slate-800/80">
                    <div className="flex flex-wrap gap-2 mb-4">
                      {p.techStack.map((t, i) => (
                        <span
                          key={i}
                          className="inline-flex items-center rounded-md border border-slate-700/60 bg-slate-800/50 px-2.5 py-1 text-xs font-mono font-medium text-slate-300 hover:border-slate-500/80 transition-colors"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-col gap-2">
                      {/* Baris 1: Tombol Utama — Lihat Studi Kasus (penuh) */}
                      <button
                        type="button"
                        onClick={() => setSelectedProject(p)}
                        className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-cyan-500 px-4 min-h-[44px] text-xs font-semibold text-slate-950 hover:bg-cyan-400 transition-colors"
                      >
                        <Eye className="h-4 w-4" aria-hidden="true" />
                        <span>Lihat Studi Kasus</span>
                      </button>

                      {/* Baris 2: Tombol Sekunder — Demo & Repo (berdampingan) */}
                      {(p.demoUrl || p.demoVideoUrl || p.repoUrl) && (
                        <div className="flex items-center gap-2">
                          {p.demoUrl && (
                            <a
                              href={p.demoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-950/40 px-3 min-h-[40px] text-xs font-semibold text-emerald-300 hover:bg-emerald-900/60 hover:border-emerald-400 hover:text-white transition-colors"
                              title="Coba Demo Sistem"
                            >
                              <ExternalLink className="h-3.5 w-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
                              <span>Coba Demo</span>
                            </a>
                          )}

                          {p.demoVideoUrl && (
                            <a
                              href={p.demoVideoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-cyan-500/40 bg-cyan-950/40 px-3 min-h-[40px] text-xs font-semibold text-cyan-300 hover:bg-cyan-900/60 hover:border-cyan-400 hover:text-white transition-colors"
                              title="Tonton Demo Video Alat (v1)"
                            >
                              <Play className="h-3.5 w-3.5 text-cyan-400 fill-cyan-400/20 shrink-0" aria-hidden="true" />
                              <span>Demo Video</span>
                            </a>
                          )}

                          {p.repoUrl && (
                            <a
                              href={p.repoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-700 bg-[#0f1420] px-3 min-h-[40px] text-xs font-medium text-slate-200 hover:text-white hover:border-slate-500 transition-colors"
                              title="Buka Repositori GitHub"
                            >
                              <Github className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                              <span className="font-mono">GitHub</span>
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
