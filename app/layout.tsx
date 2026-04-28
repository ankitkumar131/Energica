import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import Script from "next/script";
import "./globals.css";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Breadcrumbs from "./components/Breadcrumbs";
import SmoothScroll from "./components/SmoothScroll";
import CustomCursor from "./components/CustomCursor";
import ScrollToTop from "./components/ScrollToTop"; 
import GsapConfig from "./components/GsapConfig";

const montserrat = Montserrat({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Energica Sustain Foundation",
  description: "Solar and Renewable Energy Solutions",
  icons: {
    icon: "/favicon.png",
  },
  // ✅ ADDED OPEN GRAPH FOR WHATSAPP/FACEBOOK/LINKEDIN PREVIEWS
  openGraph: {
    title: "Energica Sustain Foundation",
    description: "Solar and Renewable Energy Solutions",
    url: "https://energicasustainfoundation.com",
    siteName: "Energica Sustain Foundation",
    images: [
      {
        // Must be an absolute URL
        url: "https://energicasustainfoundation.com/logo-preview.jpeg",
        width: 1200,
        height: 630,
        alt: "Energica Sustain Foundation Logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  // ✅ ADDED TWITTER METADATA
  twitter: {
    card: "summary_large_image",
    title: "Energica Sustain Foundation",
    description: "Solar and Renewable Energy Solutions",
    images: ["https://energicasustainfoundation.com/logo-preview.jpeg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* ✅ Google Analytics Code */}
        <Script 
          strategy="afterInteractive" 
          src="https://www.googletagmanager.com/gtag/js?id=G-RS18BNLS9N" 
        />
        <Script 
          id="google-analytics" 
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-RS18BNLS9N', {
                page_path: window.location.pathname,
              });
            `,
          }}
        />
      </head>

      {/* ✅ Aapka Font aur Body */}
      <body className={montserrat.className}>
        <SmoothScroll>
          <GsapConfig />
          <ScrollToTop /> 
          <CustomCursor />
          <div className="noise-overlay"></div>
          
          <Navbar />
          <Breadcrumbs />
          
          <main className="min-h-screen">
            {children}
          </main>
          
          <Footer />
          
        </SmoothScroll>
      </body>
    </html>
  );
}