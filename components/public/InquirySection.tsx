"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  MessageCircle,
  Mail,
  AlertCircle,
  CheckCircle2,
  Copy,
  Check,
  ExternalLink,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio-data";

export function InquirySection() {
  const [senderName, setSenderName] = useState("");
  const [senderContact, setSenderContact] = useState("");
  const [message, setMessage] = useState("");
  const [errorField, setErrorField] = useState<"senderName" | "message" | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [dispatchInfo, setDispatchInfo] = useState<{
    channel: "whatsapp" | "gmail";
    targetUrl: string;
    formattedText: string;
    copied: boolean;
  } | null>(null);

  const nameInputRef = useRef<HTMLInputElement>(null);
  const messageInputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const handlePrefill = (event: Event) => {
      const customEvent = event as CustomEvent<{ message?: string }>;
      if (typeof customEvent.detail?.message === "string") {
        setMessage(customEvent.detail.message.trim().slice(0, 2000));
        setDispatchInfo(null);
        setErrorMsg(null);
        setErrorField(null);
      }
    };
    window.addEventListener("prefill-contact", handlePrefill);
    return () => window.removeEventListener("prefill-contact", handlePrefill);
  }, []);

  const buildPayload = () => {
    const cleanName = senderName.trim().slice(0, 100);
    const cleanContact = senderContact.trim().slice(0, 100);
    const cleanMessage = message.trim().slice(0, 2000);

    if (cleanName.length < 2) {
      setErrorField("senderName");
      setErrorMsg("Mohon isi nama Anda atau instansi/perusahaan terlebih dahulu (minimal 2 karakter).");
      nameInputRef.current?.focus();
      return null;
    }
    if (cleanMessage.length < 5) {
      setErrorField("message");
      setErrorMsg("Mohon tulis pesan Anda minimal 5 karakter.");
      messageInputRef.current?.focus();
      return null;
    }

    setErrorField(null);
    setErrorMsg(null);

    const waContact = cleanContact ? ` (${cleanContact})` : "";
    const waText = `Halo Rizky Septian, perkenalkan saya *${cleanName}*${waContact}.\n\nSaya melihat portofolio Anda dan ingin berdiskusi terkait:\n"${cleanMessage}"\n\nTerima kasih!`;

    const emailContact = cleanContact ? `Kontak yang dapat dihubungi: ${cleanContact}\n\n` : "";
    const emailText = `Halo Rizky Septian,\n\nPerkenalkan saya ${cleanName}.\nMelalui portofolio Anda, saya ingin menyampaikan pesan berikut:\n\n${cleanMessage}\n\n${emailContact}Salam hormat,\n${cleanName}`;

    return { cleanName, waText, emailText };
  };

  const copySilently = async (text: string): Promise<boolean> => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {
      // Abaikan jika izin clipboard dibatasi browser
    }
    return false;
  };

  const handleSendWhatsApp = async () => {
    const payload = buildPayload();
    if (!payload) return;

    const waUrl = `https://wa.me/${portfolioData.personal.whatsappNumber}?text=${encodeURIComponent(
      payload.waText
    )}`;
    const copied = await copySilently(payload.waText);

    setDispatchInfo({
      channel: "whatsapp",
      targetUrl: waUrl,
      formattedText: payload.waText,
      copied,
    });

    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  const handleSendGmail = async () => {
    const payload = buildPayload();
    if (!payload) return;

    const subject = `Diskusi Peluang - ${payload.cleanName}`;
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      portfolioData.personal.email
    )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      payload.emailText
    )}`;
    const copied = await copySilently(payload.emailText);

    setDispatchInfo({
      channel: "gmail",
      targetUrl: gmailUrl,
      formattedText: payload.emailText,
      copied,
    });

    window.open(gmailUrl, "_blank", "noopener,noreferrer");
  };

  const handleManualCopy = async () => {
    if (!dispatchInfo) return;
    const ok = await copySilently(dispatchInfo.formattedText);
    if (ok) {
      setDispatchInfo({ ...dispatchInfo, copied: true });
    }
  };

  return (
    <section id="contact" className="py-16 md:py-20 border-t border-slate-800/60 scroll-mt-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <p className="text-xs font-sans font-semibold text-cyan-400 mb-2 text-center sm:text-left tracking-normal">
          {portfolioData.contactSection.label}
        </p>

        <div className="mb-8 text-center sm:text-left">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
            {portfolioData.contactSection.title}
          </h2>
          <p className="text-sm text-slate-400 mt-2 leading-relaxed">
            {portfolioData.contactSection.subtitle}
          </p>
        </div>

        {/* Formulir 3 Kolom */}
        <div className="rounded-xl border border-slate-800 bg-[#0f1420] p-6 sm:p-8 shadow-xl">
          <form
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
            }}
            className="space-y-4"
          >
            {errorMsg && (
              <div
                id="contact-error"
                role="alert"
                aria-live="assertive"
                className="flex items-center gap-2 rounded-lg border border-red-500/40 bg-red-950/40 p-3 text-xs text-red-200"
              >
                <AlertCircle className="h-4 w-4 shrink-0 text-red-400" aria-hidden="true" />
                <span>{errorMsg}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="senderName"
                  className="block text-xs font-medium text-slate-200 mb-1.5"
                >
                  Nama Anda / Perusahaan <span className="text-cyan-400">*</span>
                </label>
                <input
                  ref={nameInputRef}
                  type="text"
                  id="senderName"
                  maxLength={100}
                  value={senderName}
                  aria-invalid={errorField === "senderName"}
                  aria-describedby={errorField === "senderName" ? "contact-error" : undefined}
                  onChange={(e) => {
                    setSenderName(e.target.value);
                    if (errorField === "senderName") {
                      setErrorField(null);
                      setErrorMsg(null);
                    }
                  }}
                  placeholder="Nama Anda atau perwakilan HR"
                  className="w-full rounded-lg border border-slate-700 bg-[#080b11] px-3.5 min-h-[44px] text-sm text-white placeholder-slate-400 focus:border-cyan-400 transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="senderContact"
                  className="block text-xs font-medium text-slate-200 mb-1.5"
                >
                  Kontak Balik (Email / No. WA - Opsional)
                </label>
                <input
                  type="text"
                  id="senderContact"
                  maxLength={100}
                  value={senderContact}
                  onChange={(e) => setSenderContact(e.target.value)}
                  placeholder="email@perusahaan.com atau 0812xxxx"
                  className="w-full rounded-lg border border-slate-700 bg-[#080b11] px-3.5 min-h-[44px] text-xs sm:text-sm font-mono text-white placeholder-slate-400 focus:border-cyan-400 transition-colors"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-xs font-medium text-slate-200 mb-1.5"
              >
                Pesan / Jadwal Diskusi <span className="text-cyan-400">*</span>
              </label>
              <textarea
                ref={messageInputRef}
                id="message"
                rows={4}
                maxLength={2000}
                value={message}
                aria-invalid={errorField === "message"}
                aria-describedby={errorField === "message" ? "contact-error" : undefined}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (errorField === "message") {
                    setErrorField(null);
                    setErrorMsg(null);
                  }
                }}
                placeholder="Tuliskan pesan, informasi posisi lowongan, atau ajakan wawancara..."
                className="w-full rounded-lg border border-slate-700 bg-[#080b11] px-3.5 py-2.5 text-sm text-white placeholder-slate-400 focus:border-cyan-400 transition-colors resize-y"
              />
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={handleSendWhatsApp}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-500 px-5 min-h-[44px] text-sm font-semibold text-slate-950 transition-colors hover:bg-emerald-400"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Kirim via WhatsApp</span>
              </button>

              <button
                type="button"
                onClick={handleSendGmail}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-cyan-500 px-5 min-h-[44px] text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-400"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Kirim via Gmail</span>
              </button>
            </div>
          </form>

          {dispatchInfo && (
            <div
              role="status"
              aria-live="polite"
              className="mt-6 rounded-lg border border-slate-700 bg-[#080b11] p-4 text-xs space-y-3"
            >
              <div className="flex items-center gap-2 text-emerald-400 font-semibold">
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  {dispatchInfo.channel === "whatsapp"
                    ? "Tautan WhatsApp telah dibuka di tab baru."
                    : "Layar compose Gmail telah dibuka di tab baru."}
                </span>
              </div>
              <p className="text-slate-400 leading-relaxed">
                Jika jendela aplikasi tidak terbuka otomatis atau terhalang pemblokir popup, Anda dapat menyalin draf pesan berikut secara manual:
              </p>
              <pre className="rounded bg-[#0f1420] p-3 text-[11px] font-mono text-slate-300 whitespace-pre-wrap break-words border border-slate-800">
                {dispatchInfo.formattedText}
              </pre>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={handleManualCopy}
                  className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-[#0f1420] px-3 min-h-[44px] text-xs font-medium text-slate-200 hover:text-white hover:border-slate-500 transition-colors"
                >
                  {dispatchInfo.copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      <span>Tersalin ke Clipboard</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                      <span>Salin Draf Pesan</span>
                    </>
                  )}
                </button>
                <a
                  href={dispatchInfo.targetUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-cyan-500/30 bg-cyan-950/40 px-3 min-h-[44px] text-xs font-semibold text-cyan-300 hover:bg-cyan-900/50 hover:border-cyan-400 transition-colors"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    Buka Ulang {dispatchInfo.channel === "whatsapp" ? "WhatsApp" : "Gmail"}
                  </span>
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
