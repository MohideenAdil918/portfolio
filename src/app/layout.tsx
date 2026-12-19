import type { Metadata } from "next";
import "./globals.css";
import { profile } from "@/lib/data";
import { asset } from "@/lib/asset";

export const metadata: Metadata = {
  title: `${profile.name} - Developer, Freelancer & Founder; Problem Solver`,
  description: profile.bio,
  openGraph: {
    title: `${profile.name} - Developer, Freelancer & Founder; Problem Solver`,
    description: profile.bio,
    siteName: profile.name,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: asset("/og/og-image.png"),
        width: 1200,
        height: 630,
        alt: `${profile.name} - Developer, Freelancer & Founder; Problem Solver`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@ksparth12",
    creator: "@ksparth12",
    title: `${profile.name} - Developer, Freelancer & Founder; Problem Solver`,
    description: profile.bio,
    images: [asset("/og/og-image.png")],
  },
  icons: {
    icon: "/favicon.svg",
    apple: "/favicon.svg",
  },
  manifest: "/manifest.webmanifest",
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
        <link
          rel="preload"
          href={asset("/fonts/Outfit-VariableFont_wght.ttf")}
          as="font"
          type="font/ttf"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href={asset("/fonts/NyghtSerif-MediumItalic.ttf")}
          as="font"
          type="font/ttf"
          crossOrigin="anonymous"
        />
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body className="font-outfit antialiased bg-[var(--background)] text-[var(--foreground)]">
        {children}
      </body>
    </html>
  );
}
