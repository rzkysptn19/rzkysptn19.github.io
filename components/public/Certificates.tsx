"use client";

import React, { useState, useEffect, useRef } from "react";
import { Award, Eye, X, Maximize2 } from "lucide-react";
import { portfolioData, CertificateItem } from "@/data/portfolio-data";

export function Certificates() {
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const openModal = (cert: CertificateItem) => {
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    setSelectedCert(cert);
  };

  const closeModal = () => {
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
        closeModal();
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

  return (
    <section id="certificates" className="py-16 md:py-20 border-t border-slate-800/60">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-xs font-sans font-semibold text-cyan-400 mb-2 tracking-normal">
          Lisensi &amp; Kompetensi
        </p>

        <div className="mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            Lisensi &amp; Sertifikat Kompetensi
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Sertifikasi kompetensi dari Certiport dan bukti penyelesaian kerja praktek industri di PT. Ibinet Global Nusatindo.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {portfolioData.certificates.map((c, idx) => (
            <article
              key={idx}
              className="rounded-xl border border-slate-800 bg-[#0f1420] p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-slate-300 mb-3">
                  <Award className="h-4 w-4 text-cyan-400 shrink-0" aria-hidden="true" />
                  <span className="truncate">{c.issuer}</span>
                </div>

                <h3 className="text-base font-bold text-white mb-2 leading-snug">
                  {c.title}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed mb-4">
                  {c.description}
                </p>

                <div className="rounded-lg border border-slate-800 bg-[#080b11] p-3 mb-4 space-y-1 font-mono text-[11px]">
                  <div className="flex justify-between gap-2 text-slate-400">
                    <span>Terbit:</span>
                    <span className="text-slate-200 text-right">{c.date}</span>
                  </div>
                  <div className="flex justify-between gap-2 text-slate-400">
                    <span>ID Kredensial:</span>
                    <span className="text-cyan-400 font-bold text-right">{c.credentialId}</span>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800/80 space-y-3">
                <div className="flex flex-wrap gap-1.5">
                  {c.skills.slice(0, 3).map((s, i) => (
                    <span
                      key={i}
                      className="rounded-md bg-slate-800/70 px-2 py-0.5 text-[11px] font-mono text-slate-300"
                    >
                      {s}
                    </span>
                  ))}
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => openModal(c)}
                    className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg border border-cyan-500/35 bg-cyan-950/30 px-3.5 min-h-[44px] text-xs font-semibold text-cyan-300 hover:bg-cyan-500 hover:text-slate-950 transition-colors"
                  >
                    <Eye className="h-4 w-4" aria-hidden="true" />
                    <span>Lihat Sertifikat</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          onClick={closeModal}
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
                onClick={closeModal}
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
              <div>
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
