import type { Metadata } from "next";
import "./globals.css";
import { profile } from "@/lib/data";
import { profileAr } from "@/lib/data.ar";
import { asset } from "@/lib/asset";
import { getLang } from "@/lib/i18n";
import { LangProvider } from "@/components/portfolio/lang-provider";
import { IBM_Plex_Sans_Arabic } from "next/font/google";

const arabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-arabic",
  display: "swap",
  preload: false,
});

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  const p = lang === "ar" ? profileAr : profile;
  const title = `${profile.name} - ${p.titleRole}`;
  return {
  title,
  description: p.bio,
  openGraph: {
    title,
    description: p.bio,
    siteName: profile.name,
    locale: lang === "ar" ? "ar_AE" : "en_US",
    type: "website",
    images: [
      {
        url: asset("/og/og-image.png"),
        width: 1200,
        height: 630,
        alt: title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: p.bio,
    images: [asset("/og/og-image.png")],
  },
  icons: {
    icon: "/favicon.svg",
    apple: "/favicon.svg",
  },
  manifest: "/manifest.webmanifest",
  };
}

/* Sets the theme class before first paint: saved choice, light by default. */
const themeInit = `(function(){try{var t=localStorage.getItem("theme");var d=t==="dark";if(d)document.documentElement.classList.add("dark");}catch(e){}})();`;

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const lang = await getLang();
  return (
    <html lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} className={`scroll-smooth ${arabic.variable}`} suppressHydrationWarning>
      <head>
        <link
          rel="preload"
          href={asset("/fonts/Outfit-VariableFont_wght.woff2?v=2")}
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href={asset("/fonts/NyghtSerif-MediumItalic.woff2?v=2")}
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body className="font-outfit antialiased bg-[var(--background)] text-[var(--foreground)]">
        <LangProvider initial={lang}>{children}</LangProvider>
      </body>
    </html>
  );
}
