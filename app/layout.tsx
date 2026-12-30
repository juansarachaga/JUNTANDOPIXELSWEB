import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import ContactClicks from "./ContactClicks";
import { siteUrl } from "./site";

const geist = Geist({ subsets: ["latin"], display: "swap", variable: "--font-text" });
const geistMono = Geist_Mono({ subsets: ["latin"], display: "swap", variable: "--font-mono" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title:
    "Aplicaciones y desarrollo web en La Plata | Juntando Pixels",
  description:
    "Desarrollo de aplicaciones, productos digitales personalizados, sitios web y tiendas online en La Plata, Buenos Aires.",
  authors: [{ name: "Juan Pablo Saráchaga" }],
  creator: "Juan Pablo Saráchaga",
  openGraph: {
    title:
      "Juntando Pixels | Aplicaciones y desarrollo web en La Plata",
    description:
      "Desarrollo de aplicaciones, productos digitales personalizados, eCommerce y sitios web para empresas y profesionales.",
    url: siteUrl,
    siteName: "Juntando Pixels",
    images: [
      {
        url: "/juntando-pixels-compartir.jpg",
        width: 1200,
        height: 630,
        alt: "Juntando Pixels - Aplicaciones, desarrollo web y productos digitales"
      }
    ],
    type: "website",
    locale: "es_AR"
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Juntando Pixels | Aplicaciones y desarrollo web en La Plata",
    description:
      "Desarrollo de aplicaciones, productos digitales personalizados, eCommerce y sitios web para empresas y profesionales.",
    images: ["/juntando-pixels-compartir.jpg"]
  },
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large"
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0d14"
};

const googleAnalyticsId = process.env.NEXT_PUBLIC_GA_ID;

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-AR" className={`${geist.variable} ${geistMono.variable}`}>
      <body>
        {googleAnalyticsId ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${googleAnalyticsId}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${googleAnalyticsId}');
              `}
            </Script>
          </>
        ) : null}
        {children}
        <ContactClicks />
      </body>
    </html>
  );
}
