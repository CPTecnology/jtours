
import type { Metadata, Viewport } from "next";

import "./globals.css";

import Footer from "../components/Footer";
import Header from "../components/Navbar";
import ContactWidget from "../components/shared/ContactWidget";

import { LanguageProvider } from "./context/LanguageContext";

const SITE_NAME = "J&Tour";
const SITE_URL = new URL(
  process.env.NEXT_PUBLIC_SITE_URL || "https://jtourmaio.cv"
);

const DESCRIPTION =
  "Descubra a Ilha do Maio, Cabo Verde, com a J&Tour. Explore praias paradisíacas, passeios turísticos, experiências culturais e aventuras autênticas.";

export const metadata: Metadata = {
  metadataBase: SITE_URL,

  applicationName: SITE_NAME,

  title: {
    default: "J&Tour | Tours, Praias e Experiências na Ilha do Maio",
    template: "%s | J&Tour",
  },

  description: DESCRIPTION,

  keywords: [
    "J&Tour",
    "Ilha do Maio",
    "Djarmai",
    "Cabo Verde",
    "Turismo na Ilha do Maio",
    "Tours na Ilha do Maio",
    "Passeios turísticos",
    "Praias do Maio",
    "Turismo em Cabo Verde",
  ],

  authors: [{ name: "J&Tour" }],
  creator: SITE_NAME,
  publisher: SITE_NAME,

  category: "travel",

  alternates: {
    canonical: "/",
  },

  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },

  openGraph: {
    type: "website",
    locale: "pt_CV",
    url: SITE_URL.toString(),
    siteName: SITE_NAME,
    title: "J&Tour | Descubra a Magia do Maio",
    description: DESCRIPTION,
    images: [
      {
        url: "/images/hero/fundd.jpg",
        width: 1200,
        height: 630,
        alt: "J&Tour - Descubra a Ilha do Maio, Cabo Verde",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "J&Tour | Descubra a Magia do Maio",
    description: DESCRIPTION,
    images: ["/images/hero/fundd.jpg"],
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
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#103D32",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt">
      <body className="min-h-screen bg-white antialiased">
        <LanguageProvider>
          <Header />

          <main id="main-content">
            {children}
          </main>

          <Footer />

          <ContactWidget
            phone="+2389708809"
            whatsapp="2389261128"
            email="jtourmaio@gmail.com"
            title="Fale connosco"
            subtitle="Estamos disponíveis para ajudar."
            whatsappMessage="Olá! Gostaria de obter mais informações sobre os vossos serviços."
            position="right"
          />
        </LanguageProvider>
      </body>
    </html>
  );
}
