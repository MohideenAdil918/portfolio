import type { Metadata } from "next";
import { Outfit, Geist_Mono, Fjalla_One } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { profile } from "@/lib/data";

/* ------------------------------------------------------------------ */
/*  Type system — Outfit for UI text, Geist Mono for chips, Nyght      */
/*  Serif for the italic gradient accents, Clash Display for the       */
/*  footer display line, Fjalla One for footer micro copy.             */
/* ------------------------------------------------------------------ */

const outfit = Outfit({
  variable: "--font-outfit-src",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono-src",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const fjalla = Fjalla_One({
  variable: "--font-fjalla-src",
  subsets: ["latin"],
  weight: "400",
});

const nyght = localFont({
  variable: "--font-nyght-src",
  src: [
    { path: "../../public/fonts/NyghtSerif-RegularItalic.ttf", weight: "400", style: "italic" },
    { path: "../../public/fonts/NyghtSerif-MediumItalic.ttf", weight: "500", style: "italic" },
  ],
});

const clash = localFont({
  variable: "--font-clash-src",
  src: [{ path: "../../public/fonts/ClashDisplay-Variable.ttf", weight: "200 700" }],
});

export const metadata: Metadata = {
  title: `${profile.name} — ${profile.role}`,
  description: `${profile.bio}`,
  openGraph: {
    title: `${profile.name} — ${profile.role}`,
    description: profile.bio,
    siteName: profile.name,
    type: "website",
  },
};

/* Sets the theme class before first paint: saved choice, dark by default. */
const themeInit = `(function(){try{var t=localStorage.getItem("theme");var d=t?t==="dark":true;if(d)document.documentElement.classList.add("dark");}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body
        className={`${outfit.variable} ${geistMono.variable} ${fjalla.variable} ${nyght.variable} ${clash.variable} font-outfit antialiased bg-neutral-50 text-neutral-900 dark:bg-black dark:text-[#ededed]`}
      >
        {children}
      </body>
    </html>
  );
}
