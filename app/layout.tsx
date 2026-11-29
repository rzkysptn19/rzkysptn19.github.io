import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rizky Septian — Junior Web Developer",
  description:
    "Portofolio karir Rizky Septian, Junior Web Developer dengan fondasi PHP, Laravel, MySQL, JavaScript, dan rekam jejak operasional Helpdesk & OMC ISP.",
  keywords: [
    "Junior Web Developer",
    "Rizky Septian",
    "PHP",
    "Laravel",
    "MySQL",
    "JavaScript",
    "IoT ESP32",
    "Networking",
    "Denpasar Bali",
  ],
  authors: [{ name: "Rizky Septian Anggara Putra Nawarsyah" }],
  icons: {
    icon: [{ url: "/icon.svg?v=2", type: "image/svg+xml" }],
    shortcut: ["/icon.svg?v=2"],
  },
  openGraph: {
    title: "Rizky Septian — Junior Web Developer",
    description:
      "Portofolio karir Rizky Septian, Junior Web Developer dengan fondasi PHP, Laravel, MySQL, JavaScript, dan rekam jejak operasional Helpdesk & OMC ISP.",
    url: "https://rzkysptn19.github.io",
    siteName: "Rizky Septian Portfolio",
    locale: "id_ID",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={`dark ${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="bg-[#080b11] text-slate-50 antialiased min-h-screen flex flex-col font-sans">
        {children}
      </body>
    </html>
  );
}
