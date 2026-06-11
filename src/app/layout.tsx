import type { Metadata } from "next";
import Script from "next/script";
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
  metadataBase: new URL("https://vareweb.com"),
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
        <Script
          src="https://widgets.leadconnectorhq.com/loader.js"
          data-resources-url="https://widgets.leadconnectorhq.com/chat-widget/loader.js"
          data-widget-id="69baf7cf88f7833fffd22a37"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
