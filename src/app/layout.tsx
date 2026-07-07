import type { Metadata } from "next";
import Script from "next/script";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/theme-provider";
import CustomCursor from "@/components/CustomCursor";
import Footer from "@/components/Footer";
import TitleRotator from "@/components/TitleRotator";
import ScrollToTop from "@/components/ScrollToTop";
import { SpeedInsights } from "@vercel/speed-insights/next"
import { Analytics } from "@vercel/analytics/next"


const inter = Inter({
  variable: "--font-inter",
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
  metadataBase: new URL("https://Vareweb.com"),
  title: {
    default: "Vareweb - Premium Web Design & Digital Agency | Dallas, TX",
    template: "%s | Vareweb",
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
  authors: [{ name: "Vareweb", url: "https://Vareweb.com" }],
  creator: "Vareweb",
  publisher: "Vareweb",
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    title: "Vareweb - Premium Web Design & Digital Agency | Dallas, TX",
    description:
      "Award-winning digital agency in Dallas delivering creative branding, stunning websites, SEO, and automated growth solutions.",
    url: "https://Vareweb.com",
    siteName: "Vareweb",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/Vareweb-logo.png",
        width: 1200,
        height: 630,
        alt: "Vareweb - Premium Web Design & Digital Agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vareweb - Premium Web Design & Digital Agency",
    description:
      "Award-winning digital agency delivering creative branding, stunning websites, and automated growth solutions.",
  },
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://Vareweb.com",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "ProfessionalService"],
  "@id": "https://Vareweb.com/#organization",
  name: "Vareweb",
  url: "https://Vareweb.com",
  logo: {
    "@type": "ImageObject",
    url: "https://Vareweb.com/logo.png",
    width: 200,
    height: 60,
  },
  image: "https://Vareweb.com/Vareweb-logo.png",
  description:
    "Award-winning digital agency in Dallas delivering creative branding, stunning websites, SEO, eCommerce, and automated growth solutions that drive real results.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "5400 Preston Oaks Rd",
    addressLocality: "Dallas",
    addressRegion: "TX",
    postalCode: "75254",
    addressCountry: "US",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 32.9483,
    longitude: -96.8306,
  },
  telephone: "+14694666031",
  email: "contact@Vareweb.com",
  sameAs: [
    "https://instagram.com/Vareweb",
    "https://linkedin.com/company/Vareweb",
    "https://facebook.com/Vareweb",
    "https://twitter.com/Vareweb",
  ],
  priceRange: "$$",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    },
  ],
  areaServed: [
    { "@type": "Country", name: "United States" },
    { "@type": "AdministrativeArea", name: "Worldwide" },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Digital Services",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Custom Web Design" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Search Engine Optimization" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "eCommerce Development" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Mobile App Development" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Brand Identity Design" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "GoHighLevel Automation" } },
    ],
  },
  foundingDate: "2020",
  numberOfEmployees: { "@type": "QuantitativeValue", value: 50 },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "200",
    bestRating: "5",
    worstRating: "1",
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://Vareweb.com/#website",
  name: "Vareweb",
  url: "https://Vareweb.com",
  description: "Award-winning digital agency in Dallas delivering creative branding, stunning websites, and automated growth solutions.",
  publisher: { "@id": "https://Vareweb.com/#organization" },
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: "https://Vareweb.com/blog?search={search_term_string}",
    },
    "query-input": "required name=search_term_string",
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
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://widgets.leadconnectorhq.com" />
        <script
          dangerouslySetInnerHTML={{ __html: `document.documentElement.classList.add('js-ready')` }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} antialiased bg-background text-foreground`}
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
          <SpeedInsights />
        </ThemeProvider>
        <Script
          src="https://widgets.leadconnectorhq.com/loader.js"
          data-resources-url="https://widgets.leadconnectorhq.com/chat-widget/loader.js"
          data-widget-id="69baf7cf88f7833fffd22a37"
          strategy="afterInteractive"
        />
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
