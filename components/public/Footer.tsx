import React from "react";
import { Github, Mail, Linkedin, ArrowUp } from "lucide-react";
import { portfolioData } from "@/data/portfolio-data";

export function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-[#080b11] py-12 mt-auto">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Informasi Pengembang */}
          <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
            <span className="font-bold text-white tracking-tight text-base">
              {portfolioData.footer.line1}
            </span>
            <p className="text-xs text-slate-400 mt-1 font-sans">
              {portfolioData.footer.line2}
            </p>
            <p className="text-xs text-slate-400 mt-2">
              {portfolioData.footer.line3}
            </p>
          </div>

          {/* Ikon Sosial & Kembali ke Atas (Sejajar) */}
          <div className="flex items-center gap-3">
            <a
              href={portfolioData.personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-800 bg-[#0f1420] text-slate-300 hover:border-slate-600 hover:text-white transition-colors"
              aria-label="GitHub Profil"
              title="GitHub"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={`https://${portfolioData.personal.linkedin.replace(/^https?:\/\//, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-800 bg-[#0f1420] text-slate-300 hover:border-cyan-500 hover:text-cyan-400 transition-colors"
              aria-label="LinkedIn Profil"
              title="LinkedIn"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${portfolioData.personal.email}`}
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-800 bg-[#0f1420] text-slate-300 hover:border-cyan-500 hover:text-cyan-400 transition-colors"
              aria-label="Kirim Email"
              title="Email"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#hero"
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-800 bg-[#0f1420] text-slate-300 hover:border-slate-600 hover:text-white transition-colors"
              aria-label="Kembali ke atas"
              title="Kembali ke atas"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
