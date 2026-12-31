import type { Metadata, Viewport } from "next";
import { Gabarito, Geist, Gochi_Hand } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import ContactClicks from "./ContactClicks";
import { siteUrl } from "./site";

const geist = Geist({ subsets: ["latin"], display: "swap", variable: "--font-text" });
const gabarito = Gabarito({ subsets: ["latin"], display: "swap", variable: "--font-title" });
const gochi = Gochi_Hand({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  preload: false,
  variable: "--font-hand"
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title:
    "Páginas web, tiendas y sistemas en La Plata | Juntando Pixels",
  description:
    "Hacemos páginas web, tiendas online y sistemas a medida en La Plata para empresas, comercios y profesionales. Contanos tu idea y pedí presupuesto.",
  authors: [{ name: "Juan Pablo Saráchaga" }],
  creator: "Juan Pablo Saráchaga",
  openGraph: {
    title:
      "Juntando Pixels | Webs, tiendas y sistemas a medida en La Plata",
    description:
      "Páginas web, tiendas online y sistemas a medida para empresas, comercios y profesionales.",
    url: siteUrl,
    siteName: "Juntando Pixels",
    images: [
      {
        url: "/juntando-pixels-compartir.jpg",
        width: 1200,
        height: 630,
        alt: "Juntando Pixels: webs, tiendas y sistemas a medida en La Plata"
      }
    ],
    type: "website",
    locale: "es_AR"
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Juntando Pixels | Webs, tiendas y sistemas a medida en La Plata",
    description:
      "Páginas web, tiendas online y sistemas a medida para empresas, comercios y profesionales.",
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

// Flujo web "Juntando Pixels" de Google Analytics. Es un dato público.
// Las vistas previas de Vercel no se miden, para no mezclar visitas propias.
const googleAnalyticsId = process.env.VERCEL_ENV === "preview" ? "" : "G-T24GG5HFF1";

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-AR" className={`${geist.variable} ${gabarito.variable} ${gochi.variable}`}>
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
