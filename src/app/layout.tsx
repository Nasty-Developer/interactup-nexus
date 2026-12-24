import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter, Montserrat } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Preloader } from "@/components/preloader";
import { CustomCursor } from "@/components/custom-cursor";
import { Footer } from "@/components/footer";
import { MotionProvider } from "@/components/motion";
import { PageTransition } from "@/components/page-transition";
import { FloatingActions } from "@/components/floating-actions";
import { siteUrl } from "@/lib/utils";

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "InteractUp — Accelerating Potential",
    template: "%s · InteractUp",
  },
  description:
    "A student-led leadership and public speaking community across India and beyond. Explore fourteen programmes, take the 30-second speak booth, build a seven-day roadmap and find the circle that fits what you want to build.",
  applicationName: "InteractUp",
  keywords: [
    "InteractUp",
    "public speaking India",
    "student leadership",
    "impromptu speaking",
    "student community",
    "Connect Circle",
    "fluency sessions",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "InteractUp",
    title: "InteractUp — Accelerating Potential",
    description:
      "Conquer stage anxiety, join wellness circles, run live industry projects and build with ambitious peers. Explore InteractUp's programmes.",
    url: siteUrl,
    images: [{ url: "/images/og.png", width: 1200, height: 630, alt: "InteractUp — Accelerating Potential" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "InteractUp — Accelerating Potential",
    description: "Conquer stage anxiety, join wellness circles and build with ambitious peers.",
    images: ["/images/og.png"],
  },
  robots: { index: true, follow: true },
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/icons/icon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/icons/icon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icons/icon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/icons/icon-180.png", sizes: "180x180", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4efe3" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0c15" },
  ],
  colorScheme: "light dark",
};

const themeScript = `try{var t=localStorage.getItem('iu-theme');document.documentElement.dataset.theme=t==='dark'?'dark':'light';try{if(sessionStorage.getItem('iu-intro-v1')==='1')document.documentElement.classList.add('iu-intro-seen');}catch(e){}}catch(e){document.documentElement.dataset.theme='light';}`;

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: "InteractUp",
  alternateName: ["Interact Up", "InteractUp Community", "InteractUp India"],
  description:
    "Pan-India and global youth leadership and public speaking community helping students and professionals work through stage anxiety, master impromptu speaking, run live industry projects and build professional networks.",
  url: siteUrl,
  logo: `${siteUrl}/images/logo.png`,
  sameAs: ["https://www.interactup.in/"],
  areaServed: "IN",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />
      </head>
      <body className={`${instrument.variable} ${inter.variable} ${montserrat.variable} grain`}>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <PageTransition />
        <MotionProvider />
        <Preloader />
        <CustomCursor />
        <Header />
        <main id="main" className="pt-[72px]">
          {children}
        </main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
