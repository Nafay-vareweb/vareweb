import type { Metadata } from "next";
import Script from "next/script";
import { Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/theme-provider";
import CustomCursor from "@/components/CustomCursor";
import Footer from "@/components/Footer";
import TitleRotator from "@/components/TitleRotator";
import ScrollToTop from "@/components/ScrollToTop";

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
  metadataBase: new URL("https://vareweb.com"),
  title: {
    default: "VareWeb - Premium Web Design & Digital Agency | Dallas, TX",
    template: "%s | VareWeb",
  },
  description:
    "Award-winning digital agency in Dallas delivering creative branding, stunning websites, SEO, eCommerce, and automated growth solutions that drive real results.",
  keywords: [
    "web design agency Dallas",
    "web development company",
    "digital agency",
    "branding agency",
    "SEO services",
    "eCommerce development",
    "custom web design",
    "logo design",
    "GoHighLevel automation",
    "UI UX design",
  ],
  authors: [{ name: "VareWeb", url: "https://vareweb.com" }],
  creator: "VareWeb",
  publisher: "VareWeb",
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    title: "VareWeb - Premium Web Design & Digital Agency",
    description:
      "Award-winning digital agency delivering creative branding, stunning websites, and automated growth solutions.",
    url: "https://vareweb.com",
    siteName: "VareWeb",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "VareWeb - Premium Web Design & Digital Agency",
    description:
      "Award-winning digital agency delivering creative branding, stunning websites, and automated growth solutions.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://vareweb.com",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "VareWeb",
  url: "https://vareweb.com",
  logo: "https://vareweb.com/logo.png",
  description:
    "Award-winning digital agency delivering creative branding, stunning websites, and automated growth solutions.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "5400 Preston Oaks Rd",
    addressLocality: "Dallas",
    addressRegion: "TX",
    postalCode: "75254",
    addressCountry: "US",
  },
  telephone: "+14694666031",
  email: "contact@vareweb.com",
  sameAs: [
    "https://instagram.com/vareweb",
    "https://linkedin.com/company/vareweb",
    "https://facebook.com/vareweb",
    "https://twitter.com/vareweb",
  ],
  priceRange: "$$",
  openingHours: "Mo-Fr 09:00-18:00",
  areaServed: "Worldwide",
  serviceType: [
    "Web Design",
    "Web Development",
    "SEO",
    "eCommerce Development",
    "Digital Marketing",
    "Branding",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: `document.documentElement.classList.add('js-ready')` }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${outfit.variable} ${jetbrainsMono.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <ScrollToTop />
          <TitleRotator />
          {children}
          <Footer />
          <CustomCursor />
          <Toaster />
        </ThemeProvider>
        <Script
          src="https://widgets.leadconnectorhq.com/loader.js"
          data-resources-url="https://widgets.leadconnectorhq.com/chat-widget/loader.js"
          data-widget-id="69baf7cf88f7833fffd22a37"
          strategy="lazyOnload"
        />
      </body>
    </html>
  );
}
