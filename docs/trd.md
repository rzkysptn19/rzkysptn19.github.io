# TECHNICAL REQUIREMENTS DOCUMENT (TRD)
# Web Portofolio Karir - Rizky Septian
================================================================================
STATUS DOKUMEN : AKTIF & TERVERIFIKASI
TARGET STACK   : Next.js 14 (App Router, TypeScript) + Tailwind CSS v3.4 (Stateless)
DEPLOYMENT     : Vercel / Node.js Hosting
================================================================================

## 1. TUMPUKAN TEKNOLOGI AKTIF
- **Frontend:** Next.js 14.2 (App Router, Server & Client Components), React 18, TypeScript 5.
- **Styling & A11y:** Tailwind CSS v3.4, CSS Custom Properties di `app/globals.css`, standar kontras WCAG AA 4.5:1, `:focus-visible` outline, base `cursor: pointer`, dan `@media (prefers-reduced-motion: reduce)`.
- **Tipografi:** Inter (body/UI) dan JetBrains Mono (identifier/tag teknis).
- **Ikonografi:** Lucide React SVG (`aria-hidden="true"` pada ikon dekoratif).
- **Data Persistence:** Stateless Static SSOT (`data/portfolio-data.ts`). Tidak menggunakan basis data SQLite/PostgreSQL, autentikasi admin, maupun API routes karena seluruh formulir kontak diteruskan langsung ke WhatsApp & Gmail.

## 2. KEAMANAN & HEADER HTTP
Konfigurasi header respons di `next.config.mjs`:
- `X-Frame-Options: DENY`
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `poweredByHeader: false`
