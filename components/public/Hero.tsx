"use client";

import React, { useState } from "react";
import {
  Copy,
  Check,
  ArrowRight,
  MapPin,
  Mail,
  Download,
  MessageCircle,
  Linkedin,
  Github,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio-data";

export function Hero() {
  const [copied, setCopied] = useState(false);
  const email = portfolioData.personal.email;

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(email);
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      }
    } catch {
      // Abaikan jika browser membatasi izin clipboard
    }
  };

  return (
    <section id="hero" className="relative pt-28 pb-16 md:pt-36 md:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-wrap items-center gap-4 mb-6">
          <p className="inline-flex items-center gap-2 text-xs font-medium text-emerald-400">
            <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
            <span>{portfolioData.personal.statusAvailability}</span>
          </p>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="group inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-[#0f1420] px-3.5 min-h-[44px] text-xs text-slate-300 hover:border-cyan-500/50 hover:text-cyan-300 transition-colors"
            title="Salin alamat email ke clipboard"
          >
            {copied ? (
              <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
            ) : (
              <Copy className="h-4 w-4 text-slate-400 group-hover:text-cyan-400 transition-colors" aria-hidden="true" />
            )}
            <span className="font-mono">{email}</span>
            <span className="rounded bg-slate-800 px-1.5 py-0.5 text-[11px] text-slate-300 group-hover:bg-cyan-950 group-hover:text-cyan-300">
              {copied ? "Tersalin" : "Salin"}
            </span>
          </button>
          <span className="sr-only" aria-live="polite">
            {copied ? `Alamat email ${email} berhasil disalin ke clipboard.` : ""}
          </span>
        </div>

        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white mb-2 leading-[1.08]">
          Rizky <span className="text-cyan-400">Septian</span>
        </h1>

        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-300 mb-5">
          {portfolioData.personal.subheadline}
        </h2>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs sm:text-sm text-slate-400 mb-6 font-mono">
          <span className="inline-flex items-center gap-1.5 text-slate-300">
            <MapPin className="h-4 w-4 text-cyan-400" aria-hidden="true" />
            <span>{portfolioData.personal.location}</span>
          </span>
          <span className="text-slate-600 hidden sm:inline" aria-hidden="true">&bull;</span>
          <span className="text-slate-300">
            PHP &bull; Laravel &bull; MySQL &bull; JavaScript &bull; Jaringan &amp; IoT
          </span>
        </div>

        <p className="max-w-3xl text-base sm:text-lg text-slate-300 leading-relaxed mb-9">
          {portfolioData.personal.heroParagraph}
        </p>

        <div className="flex flex-wrap items-center gap-3.5 mb-12">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-6 min-h-[44px] text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-400"
          >
            <span>Lihat Proyek Utama</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={portfolioData.personal.resumeUrl}
            download="CV-Rizky-Septian.pdf"
            className="inline-flex items-center gap-2 rounded-lg border border-cyan-500/60 bg-cyan-500/10 px-5 min-h-[44px] text-sm font-semibold text-cyan-300 hover:bg-cyan-500 hover:text-slate-950 transition-all"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Unduh CV (PDF)</span>
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-[#0f1420] px-5 min-h-[44px] text-sm font-medium text-slate-200 hover:text-white hover:border-cyan-500/50 transition-colors"
          >
            <Mail className="h-4 w-4 text-cyan-400" aria-hidden="true" />
            <span>Hubungi Saya</span>
          </a>
        </div>

        <div className="grid grid-cols-3 max-w-2xl rounded-xl border border-slate-800 bg-[#0f1420] p-3 sm:p-5">
          {portfolioData.personal.summaryBoxes.map((box, idx) => (
            <div
              key={idx}
              className={`flex flex-col justify-center px-2 sm:px-4 py-1 sm:py-0${idx > 0 ? " border-l border-slate-800" : ""}`}
            >
              <div className="font-mono text-sm sm:text-xl font-extrabold text-cyan-400 leading-tight">
                {box.value}
              </div>
              <p className="text-[10px] sm:text-xs text-slate-300 font-medium mt-0.5 leading-snug">
                {box.label}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex items-center gap-3">
          <a
            href={portfolioData.personal.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp Langsung"
            title="Chat WhatsApp (+62 895-4015-89762)"
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-emerald-500/40 bg-emerald-950/30 text-emerald-400 hover:bg-emerald-500 hover:text-slate-950 hover:border-emerald-400 transition-colors"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
          </a>

          <a
            href={portfolioData.personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Profil LinkedIn"
            title="Buka Profil LinkedIn"
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-800 bg-[#0f1420] text-cyan-400 hover:border-cyan-500/50 hover:bg-cyan-950/40 hover:text-cyan-300 transition-colors"
          >
            <Linkedin className="h-5 w-5" aria-hidden="true" />
          </a>

          <a
            href={portfolioData.personal.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Repositori GitHub"
            title="Buka GitHub (rzkysptn19)"
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-800 bg-[#0f1420] text-slate-300 hover:border-slate-600 hover:bg-slate-800 hover:text-white transition-colors"
          >
            <Github className="h-5 w-5" aria-hidden="true" />
          </a>

          <a
            href={`mailto:${email}?subject=Diskusi%20Peluang%20Kerja%20-%20Rizky%20Septian`}
            aria-label="Kirim Email"
            title={`Kirim Email ke ${email}`}
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-800 bg-[#0f1420] text-cyan-400 hover:border-cyan-500/50 hover:bg-cyan-950/40 hover:text-cyan-300 transition-colors"
          >
            <Mail className="h-5 w-5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
