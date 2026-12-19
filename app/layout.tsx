import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

import ConditionalSiteFooter from "@/components/ConditionalSiteFooter";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://fotoindia.in"),

  title: {
    default: "FotoIndia | Professional Photography & Videography in Bengaluru",
    template: "%s | FotoIndia",
  },

  description:
    "FotoIndia offers professional wedding photography, pre-wedding shoots, event photography, videography and entertainment services in Bengaluru, Karnataka.",

  keywords: [
    "FotoIndia",
    "photographers in Bengaluru",
    "photographers in Bangalore",
    "wedding photographers in Bengaluru",
    "wedding photography Bangalore",
    "pre wedding photography Bangalore",
    "event photography Bengaluru",
    "professional videography Bangalore",
    "corporate event photography Bengaluru",
    "photography and videography services",
  ],

  applicationName: "FotoIndia",

  authors: [{ name: "FotoIndia" }],
  creator: "FotoIndia",
  publisher: "FotoIndia",

  // Website logo and browser icons
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180" }],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://fotoindia.in",
    siteName: "FotoIndia",
    title: "FotoIndia | Photography & Videography in Bengaluru",
    description:
      "Discover professional wedding photography, event photography, videography and entertainment services by FotoIndia in Bengaluru.",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "FotoIndia Photography and Videography",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "FotoIndia | Photography & Videography in Bengaluru",
    description:
      "Professional wedding photography, event photography and videography services in Bengaluru by FotoIndia.",
    images: ["/opengraph-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <ConditionalSiteFooter />

        <a
          href="/"
          className="absolute left-[-10000px] top-4 z-[60] rounded-lg bg-white px-4 py-3 font-semibold text-black shadow-xl focus-visible:left-4"
        >
          Skip to content
        </a>
        <Header />
        {children}
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
