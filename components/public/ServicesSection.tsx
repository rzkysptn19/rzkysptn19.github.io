import React from "react";
import { Network, Cpu, TrendingUp, Users2, CheckCircle2 } from "lucide-react";
import { portfolioData } from "@/data/portfolio-data";

export function ServicesSection() {
  const iconList = [Network, Cpu, TrendingUp, Users2];

  return (
    <section id="value" className="py-16 md:py-20 border-t border-slate-800/60">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-xs font-sans font-semibold text-cyan-400 mb-2 tracking-normal">
          Nilai Rekayasa Sistem
        </p>

        <div className="mb-12">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            Kontribusi Nyata untuk Tim Rekayasa Anda
          </h2>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl leading-relaxed">
            Kombinasi unik latar belakang hardware jaringan, dasar pemrograman web, dan jam terbang magang industri yang saya bawa untuk tim Anda.
          </p>
        </div>

        {/* Layout daftar editorial 2x2 bersekat datar agar ritme berbeda dari grid kartu proyek */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
          {portfolioData.engineeringValues.map((v, idx) => {
            const Icon = iconList[idx] || Network;
            return (
              <div key={idx} className="border-t border-slate-800 pt-5">
                <div className="flex items-center gap-3 mb-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-cyan-500/25 bg-[#0f1420] text-cyan-400">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-bold text-white">{v.title}</h3>
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                  {v.description}
                </p>

                <ul className="space-y-2">
                  {v.points.map((p, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
