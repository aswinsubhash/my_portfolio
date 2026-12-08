import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Bricolage_Grotesque, DM_Sans, IBM_Plex_Mono, IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { MotionProvider } from "@/components/motion-provider";
import { LangProvider } from "@/lib/i18n";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { ScrollProgress } from "@/components/scroll-progress";
import { CardGlowTracker } from "@/components/card-glow-tracker";
import { personal, projects, skills } from "@/lib/content";
import { siteUrl } from "@/lib/site";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { ResumeModal } from "@/components/resume-modal";
import { CommandPalette } from "@/components/command-palette";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700", "800"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

const ibmMono = IBM_Plex_Mono({
  variable: "--font-ibm-mono",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500"],
  preload: false,
});

const ibmArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${personal.name} - ${personal.title}`,
    template: `%s · ${personal.name}`,
  },
  description: personal.tagline,
  keywords: [
    "Aswin Subhash",
    "Flutter Developer",
    "Mobile Application Developer",
    "Dart",
    "iOS",
    "Android",
    "Cross-Platform",
    "Dubai",
  ],
  authors: [{ name: personal.name, url: siteUrl }],
  creator: personal.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: personal.name,
    title: `${personal.name} - ${personal.title}`,
    description: personal.tagline,
    images: [
      {
        url: `${siteUrl}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: `${personal.name} - ${personal.title}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${personal.name} - ${personal.title}`,
    description: personal.tagline,
    images: [`${siteUrl}/opengraph-image`],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f7fa" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: personal.name,
    jobTitle: personal.title,
    description: personal.tagline,
    url: siteUrl,
    image: `${siteUrl}/opengraph-image`,
    sameAs: [personal.github, personal.linkedin],
    knowsAbout: skills.flatMap((s) => s.items),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Dubai",
      addressCountry: "AE",
    },
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: personal.name,
    url: siteUrl,
    inLanguage: ["en", "ar", "ja", "de"],
    author: { "@type": "Person", name: personal.name, url: siteUrl },
  };
  const appsJsonLd = {
    "@context": "https://schema.org",
    "@graph": projects
      .filter((project) => project.links)
      .map((project) => ({
        "@type": "SoftwareApplication",
        name: project.title,
        description: project.summary,
        applicationCategory: "MobileApplication",
        operatingSystem: "Android, iOS",
        url: project.links?.appStore ?? project.links?.playStore,
        downloadUrl: [project.links?.playStore, project.links?.appStore].filter(Boolean),
        author: { "@type": "Person", name: personal.name, url: siteUrl },
      })),
  };

  return (
    <html
      lang="en"
      dir="ltr"
      className={`${bricolage.variable} ${dmSans.variable} ${ibmMono.variable} ${ibmArabic.variable} antialiased`}
      suppressHydrationWarning
    >
      <body className="relative min-h-screen bg-bg text-fg">
        <Script id="lang-init" strategy="beforeInteractive">
          {`try{var l=localStorage.getItem("lang");if(l==="en"||l==="ar"||l==="ja"||l==="de"){document.documentElement.lang=l;document.documentElement.dir=l==="ar"?"rtl":"ltr";}}catch(e){}`}
        </Script>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-accent-strong focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to content
        </a>
        <Script
          id="person-json-ld"
          type="application/ld+json"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
        />
        <Script
          id="website-json-ld"
          type="application/ld+json"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd).replace(/</g, "\\u003c") }}
        />
        <Script
          id="apps-json-ld"
          type="application/ld+json"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(appsJsonLd).replace(/</g, "\\u003c") }}
        />
        <LangProvider>
        <ThemeProvider>
        <MotionProvider>
          <ResumeModal />
          <CommandPalette />
          <ScrollProgress />
          <CardGlowTracker />
          <Nav />
          <main id="main" className="relative">
            {children}
          </main>
          <Footer />
        </MotionProvider>
        </ThemeProvider>
        </LangProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
