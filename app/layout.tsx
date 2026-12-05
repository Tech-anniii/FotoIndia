
import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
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
  },

  twitter: {
    card: "summary_large_image",
    title: "FotoIndia | Photography & Videography in Bengaluru",
    description:
      "Professional wedding photography, event photography and videography services in Bengaluru by FotoIndia.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <a
          href="#main-content"
          className="absolute left-[-10000px] top-4 z-[60] rounded-lg bg-white px-4 py-3 font-semibold text-black shadow-xl focus-visible:left-4"
        >
          Skip to content
        </a>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
