import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const display = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://codecreativitybd.top"),
  title: {
    default: "CodeCreativityBD — We Build. We Market. We Ship.",
    template: "%s | CodeCreativityBD",
  },
  description:
    "A Bangladesh-based digital agency blending software engineering (WordPress, MERN, AI automation) with performance digital marketing. Top-rated Fiverr delivery, CPA/affiliate systems, and SEO. 9.3K+ community.",
  keywords: [
    "Bangladesh web development agency",
    "WordPress plugin development",
    "MERN stack development",
    "AI automation Bangladesh",
    "CPA affiliate marketing",
    "digital marketing Dhaka",
    "Fiverr top rated developer",
    "CodeCreativityBD",
    "goDevs",
    "Nayan Ray",
  ],
  authors: [{ name: "Nayan Ray", url: "https://codecreativitybd.top" }],
  creator: "CodeCreativityBD",
  publisher: "CodeCreativityBD",
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "CodeCreativityBD — We Build. We Market. We Ship.",
    description:
      "Bangladesh-built, world-shipped. Software engineering + performance marketing — WordPress, MERN, AI automation, CPA/affiliate systems.",
    url: "https://codecreativitybd.top",
    siteName: "CodeCreativityBD",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CodeCreativityBD — We Build. We Market. We Ship.",
    description:
      "Bangladesh-built, world-shipped. Software engineering + performance marketing.",
    creator: "@codecreativitybd",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  alternates: { canonical: "https://codecreativitybd.top" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "CodeCreativityBD",
  alternateName: "goDevs",
  url: "https://codecreativitybd.top",
  founder: {
    "@type": "Person",
    name: "Nayan Ray",
    jobTitle: "Full-Stack Developer & Affiliate Marketing Engineer",
  },
  description:
    "Bangladesh-based digital agency blending software engineering with performance digital marketing.",
  knowsAbout: [
    "WordPress plugin development",
    "MERN stack",
    "AI automation",
    "CPA affiliate marketing",
    "SEO",
    "Laravel",
  ],
  areaServed: "Worldwide",
  foundingLocation: "Bangladesh",
  sameAs: [
    "https://www.facebook.com/codecreativitybd",
    "https://www.fiverr.com/",
    "https://github.com/",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${display.variable} ${inter.variable} ${jetbrains.variable} antialiased bg-background text-foreground`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
