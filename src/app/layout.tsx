import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { ThemeProvider } from "@/components/theme-provider";
import CustomCursor from "@/components/CustomCursor";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import FacebookPixel from "@/components/FacebookPixel";
import ChatWidget from "@/components/ChatWidget";
import PromoBanner from "@/components/PromoBanner";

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
    icon: "/hover-logo-dark.png",
    apple: "/hover-logo-dark.png",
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
        url: "/Vareweb-logo.png",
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
    images: ["/Vareweb-logo.png"],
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
    url: "https://vareweb.com/logo.png",
    width: 200,
    height: 60,
  },

  image: "https://vareweb.com/Vareweb-logo.png",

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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Google Tag Manager */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','GTM-P4DJ47RJ');
            `,
          }}
        />
        {/* End Google Tag Manager */}

        {/* Google Tag Manager */}
        <script
           dangerouslySetInnerHTML={{
            __html: `
          (function(w,d,s,l,i){w[l] = w[l] || [];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-P4DJ47RJ');
`, }}
 />
        {/* End Google Tag Manager */}

        <meta
          name="facebook-domain-verification"
          content="3ilf8my47etxos75yban30gamj9qxw"
        />

        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />

        <link rel="dns-prefetch" href="https://widgets.leadconnectorhq.com" />

        {/* Google tag (gtag.js) */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-148E41YSYR"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());

              gtag('config', 'G-148E41YSYR');
            `,
          }}
        />

        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js-ready')",
          }}
        />


        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema),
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

          <PromoBanner />
          {/*
            Navigation is `fixed` and reads --vareweb-banner-h to shift itself
            down below the banner (see src/components/PromoBanner.tsx and
            src/components/Navigation.tsx) — but every page's own hero section
            has a fixed top padding calibrated for nav sitting at the very top
            (banner height 0). Without this wrapper, a live banner pushes nav
            down while hero content stays put, crushing the gap between them.
            Padding this wrapper by the same variable pushes ALL in-flow page
            content down to match, so the nav-to-hero gap stays constant
            whether or not a banner is showing — and is exactly 0px (no
            change at all) when there's no banner.
          */}
          <div style={{ paddingTop: 'var(--vareweb-banner-h, 0px)', transition: 'padding-top 300ms ease' }}>
            {children}
          </div>
          <Footer />
          <Toaster />
        </ThemeProvider>

        <ChatWidget />
        <Analytics />
      </body>
    </html>
  );
}
