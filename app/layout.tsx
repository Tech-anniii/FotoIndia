import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "MG Entertainment | Photography & Events in Bengaluru",
    template: "%s | MG Entertainment",
  },

  description:
    "MG Entertainment provides professional photography, videography, event and entertainment services in Bengaluru.",

  keywords: [
    "MG Entertainment Bangalore",
    "MG Entertainment Bengaluru",
    "photographers in Bangalore",
    "wedding photography Bangalore",
    "event photography Bangalore",
    "videography Bangalore",
    "event entertainment Bangalore",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}