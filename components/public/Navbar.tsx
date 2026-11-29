"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Menu, X, Download } from "lucide-react";
import { portfolioData } from "@/data/portfolio-data";

const NAV_ITEMS = [
  { label: "Tentang", href: "#about", id: "about" },
  { label: "Rekam Jejak", href: "#experience", id: "experience" },
  { label: "Keahlian", href: "#skills", id: "skills" },
  { label: "Proyek", href: "#projects", id: "projects" },
  { label: "Kontak", href: "#contact", id: "contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("about");
  const toggleBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const scrollPosition = window.scrollY + 200;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const id = NAV_ITEMS[i].id;
        const el = document.getElementById(id);
        if (el && scrollPosition >= el.offsetTop) {
          setActiveSection(id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
        toggleBtnRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-200 border-b border-slate-800/90 bg-[#080b11]/98 backdrop-blur-md shadow-lg ${
        isScrolled ? "py-2.5" : "py-3.5"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="#hero" className="group flex items-center gap-2.5 min-h-[44px]">
          <div className="relative h-9 w-9 overflow-hidden rounded-lg border border-slate-800 bg-[#0f1420] transition-colors group-hover:border-cyan-500/50 shrink-0">
            <img
              src={portfolioData.personal.avatarUrl}
              alt={portfolioData.personal.shortName}
              width={36}
              height={36}
              className="h-full w-full object-cover object-top"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-semibold text-slate-100 group-hover:text-cyan-400 transition-colors text-sm sm:text-base leading-tight">
              {portfolioData.personal.shortName}
            </span>
            <span className="text-[11px] text-slate-400">
              {portfolioData.personal.role}
            </span>
          </div>
        </Link>

        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-1 text-xs lg:text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                className={`inline-flex items-center px-3 py-1.5 rounded-lg transition-all ${
                  isActive
                    ? "text-cyan-400 bg-cyan-500/10 font-semibold"
                    : "text-slate-400 hover:text-slate-100 hover:bg-slate-800/40"
                }`}
              >
                {item.label}
              </a>
            );
          })}

          <a
            href={portfolioData.personal.resumeUrl}
            download="CV-Rizky-Septian.pdf"
            className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/60 bg-cyan-500/10 hover:bg-cyan-500 hover:text-slate-950 px-3.5 py-1.5 text-xs lg:text-sm font-semibold text-cyan-300 transition-all ml-2"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Unduh CV</span>
          </a>
        </nav>

        <button
          ref={toggleBtnRef}
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden inline-flex items-center gap-2 min-h-[44px] px-3 rounded-lg border border-slate-700 bg-[#0f1420] text-xs font-medium text-slate-200 hover:border-cyan-500/50 hover:text-white transition-colors"
          aria-label={mobileMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav-drawer"
        >
          {mobileMenuOpen ? (
            <>
              <X className="h-4 w-4" aria-hidden="true" />
              <span>Tutup</span>
            </>
          ) : (
            <>
              <Menu className="h-4 w-4" aria-hidden="true" />
              <span>Menu</span>
            </>
          )}
        </button>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden border-b border-slate-800/90 bg-[#0f1420]/98 backdrop-blur-md px-5 py-4 shadow-xl"
        >
          <nav aria-label="Navigasi mobile" className="flex flex-col gap-1 text-sm font-medium text-slate-300">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between px-3.5 py-2.5 min-h-[44px] rounded-lg transition-colors ${
                    isActive
                      ? "bg-cyan-500/10 text-cyan-400 font-semibold"
                      : "text-slate-300 hover:text-white hover:bg-slate-800/40"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" aria-hidden="true" />
                  )}
                </a>
              );
            })}

            <a
              href={portfolioData.personal.resumeUrl}
              download="CV-Rizky-Septian.pdf"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2.5 flex items-center justify-center gap-2 rounded-lg bg-cyan-500 px-4 py-2.5 min-h-[44px] text-sm font-semibold text-slate-950 hover:bg-cyan-400 transition-colors"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Unduh CV</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
