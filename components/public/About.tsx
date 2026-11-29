import React from "react";
import { GraduationCap, Briefcase } from "lucide-react";
import { portfolioData } from "@/data/portfolio-data";

export function About() {
  return (
    <section id="about" className="py-16 md:py-20 border-t border-slate-800/60 scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-xs font-sans font-semibold text-cyan-400 mb-2 tracking-normal">
          {portfolioData.about.sectionLabel}
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Kolom Kiri: Foto Profil & Info Cepat */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-800 bg-[#0f1420] p-5 sm:p-6 shadow-xl">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-slate-800 bg-[#080b11] mb-5 shadow-inner group">
                <img
                  src={portfolioData.personal.avatarUrl}
                  alt={`Foto Profil ${portfolioData.personal.name}`}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f1420] via-transparent to-transparent opacity-75 pointer-events-none" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-cyan-500/35 bg-[#080b11] px-2.5 py-1 text-[11px] font-sans font-medium text-cyan-300 shadow">
                    <GraduationCap className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                    <span>S1 RSK INSTIKI</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-500/35 bg-emerald-950 px-2.5 py-1 text-[11px] font-sans font-medium text-emerald-300 shadow">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                    <span>Siap Kerja</span>
                  </span>
                </div>
              </div>

              <div className="pb-4 border-b border-slate-800">
                <p className="text-base sm:text-lg font-bold text-white leading-snug">
                  {portfolioData.personal.name}
                </p>
                <p className="text-xs font-mono text-cyan-400 mt-1">
                  {portfolioData.personal.role} &bull; {portfolioData.personal.location}
                </p>
              </div>

              <dl className="mt-4 divide-y divide-slate-800/60 text-xs">
                {portfolioData.about.quickInfo.map((info, idx) => (
                  <div key={idx} className="flex justify-between gap-3 py-2.5">
                    <dt className="text-slate-400">{info.label}</dt>
                    <dd className="text-slate-200 font-medium text-right">{info.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Kolom Kanan: Narasi Profil Profesional */}
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
              {portfolioData.about.title}
            </h2>

            <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
              {portfolioData.about.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-800/80 flex flex-wrap items-center gap-3">
              <a
                href={portfolioData.personal.resumeUrl}
                download="CV-Rizky-Septian.pdf"
                className="inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-5 py-2.5 min-h-[44px] text-xs font-bold text-slate-950 hover:bg-cyan-400 transition-colors"
              >
                <span>Unduh CV (PDF)</span>
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-[#0f1420] px-5 py-2.5 min-h-[44px] text-xs font-medium text-slate-200 hover:text-white hover:border-cyan-500/50 transition-colors"
              >
                <Briefcase className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                <span>Diskusikan Peluang</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
