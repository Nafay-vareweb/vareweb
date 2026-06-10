import type { Metadata } from "next";
import { Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import ClientLoader from "@/components/ClientLoader";
import CustomCursor from "@/components/CustomCursor";
import Footer from "@/components/Footer";
import TitleRotator from "@/components/TitleRotator";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "VareWeb - Premium Web Design & Digital Agency",
  description:
    "Award-winning digital agency delivering creative branding, stunning websites, and automated growth solutions that drive results.",
  keywords: [
    "web design",
    "logo design",
    "digital agency",
    "branding",
    "SEO",
    "eCommerce",
    "web development",
  ],
  authors: [{ name: "VareWeb" }],
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    title: "VareWeb - Premium Web Design & Digital Agency",
    description:
      "Award-winning digital agency delivering creative branding, stunning websites, and automated growth solutions.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "VareWeb - Premium Web Design & Digital Agency",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Primary Meta Tags */}
        <meta name="title" content="VareWeb - Premium Web Design & Digital Agency" />
        <meta name="description" content="Award-winning digital agency delivering creative branding, stunning websites, and automated growth solutions that drive results." />
        <meta name="keywords" content="web design, logo design, digital agency, branding, SEO, eCommerce, web development, vareweb, vareweb agency, vareweb digital, vareweb web design, vareweb branding, vareweb SEO, vareweb Dallas, vareweb USA, vareweb creative, vareweb portfolio, vareweb services, vareweb reviews, vareweb contact" />
        <meta name="author" content="VareWeb" />
        <meta name="robots" content="index, follow" />
        <meta httpEquiv="Content-Type" content="text/html; charset=utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://vareweb.com/" />
        <meta property="og:title" content="VareWeb - Premium Web Design & Digital Agency" />
        <meta property="og:description" content="Award-winning digital agency delivering creative branding, stunning websites, and automated growth solutions that drive results." />
        <meta property="og:image" content="/logo.png" />

        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://vareweb.com/" />
        <meta property="twitter:title" content="VareWeb - Premium Web Design & Digital Agency" />
        <meta property="twitter:description" content="Award-winning digital agency delivering creative branding, stunning websites, and automated growth solutions that drive results." />
        <meta property="twitter:image" content="/logo.png" />

        {/* Canonical URL */}
        <link rel="canonical" href="https://vareweb.com/" />

        {/* Favicon */}
        <link rel="icon" href="/logo.png" />
        <link rel="apple-touch-icon" href="/logo.png" />

        {/* JSON-LD Structured Data */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            'name': 'VareWeb',
            'url': 'https://vareweb.com/',
            'potentialAction': {
              '@type': 'SearchAction',
              'target': 'https://vareweb.com/?s={search_term_string}',
              'query-input': 'required name=search_term_string'
            },
            'description': 'Award-winning digital agency delivering creative branding, stunning websites, and automated growth solutions that drive results.',
            'sameAs': [
              'https://www.facebook.com/vareweb',
              'https://www.instagram.com/vareweb',
              'https://www.linkedin.com/company/vareweb',
              'https://twitter.com/vareweb'
            ]
          })
        }} />
      </head>
      <body
        className={`${outfit.variable} ${jetbrainsMono.variable} antialiased bg-background text-foreground`}
      >
        <ClientLoader>
          <TitleRotator />
          {children}
          <Footer />
        </ClientLoader>
        <CustomCursor />
        <Toaster />
      </body>
    </html>
  );
}
