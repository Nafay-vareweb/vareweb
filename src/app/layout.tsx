import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { ThemeProvider } from "@/components/theme-provider";
import CustomCursor from "@/components/CustomCursor";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import FacebookPixel from "@/components/FacebookPixel";
import SiteAnalytics from "@/components/SiteAnalytics";
import ChatWidget from "@/components/ChatWidget";
import PromoBanner from "@/components/PromoBanner";
import { getPublicBannerForRender } from "@/lib/server/promo/publicBanner";
import { jsonLdScript } from "@/lib/jsonLd";
import { BRAND_IMAGES } from "@/lib/brandImages";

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

const metaTitle =
  "Web Design, Digital Marketing & GoHighLevel Agency | Vareweb";

const metaDescription =
  "Vareweb builds conversion-focused websites, digital marketing campaigns and GoHighLevel automation systems that attract leads and support business growth.";

export const metadata: Metadata = {
  metadataBase: new URL("https://vareweb.com"),

  title: {
    default: metaTitle,
    template: "%s | Vareweb",
  },

  description: metaDescription,

  authors: [
    {
      name: "Vareweb",
      url: "https://vareweb.com",
    },
  ],

  creator: "Vareweb",
  publisher: "Vareweb",

  icons: {
    icon: BRAND_IMAGES.favicon,
    apple: BRAND_IMAGES.appleIcon,
  },

  openGraph: {
    title: metaTitle,
    description: metaDescription,
    url: "https://vareweb.com",
    siteName: "Vareweb",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: BRAND_IMAGES.ogImage,
        width: 1200,
        height: 630,
        alt: "Vareweb Web Design, Digital Marketing and GoHighLevel Agency",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: metaTitle,
    description: metaDescription,
    images: [BRAND_IMAGES.ogImage],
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

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "ProfessionalService"],
  "@id": "https://vareweb.com/#organization",

  name: "Vareweb",
  url: "https://vareweb.com",

  logo: {
    "@type": "ImageObject",
    url: BRAND_IMAGES.logo,
    width: 512,
    height: 512,
  },

  image: BRAND_IMAGES.ogImage,

  description: metaDescription,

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
  email: "contact@vareweb.com",

  contactPoint: [
    { "@type": "ContactPoint", telephone: "+14694666031", contactType: "customer service" },
    { "@type": "ContactPoint", telephone: "+14422336044", contactType: "customer service" },
  ],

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
    {
      "@type": "Country",
      name: "United States",
    },
    {
      "@type": "AdministrativeArea",
      name: "Worldwide",
    },
  ],

  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Web Design, Digital Marketing and Automation Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Custom Web Design",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Digital Marketing",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Search Engine Optimization",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "eCommerce Development",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Mobile App Development",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Game Development",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Brand Identity Design",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "GoHighLevel Automation",
        },
      },
    ],
  },

  foundingDate: "2022",

  numberOfEmployees: {
    "@type": "QuantitativeValue",
    value: 50,
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://vareweb.com/#website",

  name: "Vareweb",
  alternateName: "Vareweb Digital Agency",
  url: "https://vareweb.com",

  description: metaDescription,

  publisher: {
    "@id": "https://vareweb.com/#organization",
  },

  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: "https://vareweb.com/blogs?search={search_term_string}",
    },
    "query-input": "required name=search_term_string",
  },
};

// Next applies the LOWEST revalidate across a route's layout and page, so
// this caps every page on the site. Content changes refresh pages on demand
// (blog/author writes, and banner edits via the promo-banner cache tag), and
// the browser re-checks /api/promo-banner on load, so scheduled campaign
// start/end dates still show up without short page refreshes.
export const revalidate = 86400;

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta
          name="facebook-domain-verification"
          content="3ilf8my47etxos75yban30gamj9qxw"
        />

        <link rel="dns-prefetch" href="https://widgets.leadconnectorhq.com" />

        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js-ready')",
          }}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonLdScript(organizationSchema),
          }}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonLdScript(websiteSchema),
          }}
        />
      </head>

      <body
        className={`${inter.variable} ${jetbrainsMono.variable} antialiased bg-background text-foreground`}
        suppressHydrationWarning
      >
        <FacebookPixel />

        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-P4DJ47RJ"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>

        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <ScrollToTop />
          <CustomCursor />

          <PromoBanner initialBanner={await getPublicBannerForRender()} />
          {/*
          */}
          <div style={{ paddingTop: 'var(--vareweb-banner-h, 0px)', transition: 'padding-top 300ms ease' }}>
            {children}
          </div>
          <Footer />
          <Toaster />
        </ThemeProvider>

        <ChatWidget />
        <SiteAnalytics vercel={Boolean(process.env.VERCEL)} />
      </body>
    </html>
  );
}
