
import type { Metadata, Viewport } from "next";

import "./globals.css";

import Footer from "../components/Footer";
import Header from "../components/Navbar";
import ContactWidget from "../components/shared/ContactWidget";

import { LanguageProvider } from "./context/LanguageContext";

// ==========================================
// CONFIGURAÇÃO DO WEBSITE
// ==========================================

const SITE_NAME = "J&Tour";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL
  ? new URL(process.env.NEXT_PUBLIC_SITE_URL)
  : new URL("https://jtours.cv");

// ==========================================
// METADATA E SEO
// ==========================================

export const metadata: Metadata = {
  metadataBase: SITE_URL,

  applicationName: SITE_NAME,

  title: {
    default: "J&Tour | Descubra a Magia do Maio",
    template: "%s | J&Tour",
  },

  description:
    "Explore a Ilha do Maio, Cabo Verde, com a J&Tour. Descubra praias paradisíacas, passeios turísticos, experiências culturais e aventuras inesquecíveis.",

  keywords: [
    "J&Tour",
    "Ilha do Maio",
    "Djarmai",
    "Cabo Verde",
    "Turismo no Maio",
    "Tours turísticos",
    "Passeios no Maio",
    "Praias de Cabo Verde",
    "Experiências turísticas",
  ],

  authors: [{ name: "J&Tour" }],
  creator: "J&Tour",
  publisher: "J&Tour",

  category: "travel",

  alternates: {
    canonical: "/",
    languages: {
      "pt-CV": "/",
      "en": "/",
    },
  },

  icons: {
    icon: [
      {
        url: "/images/logo/logo.jpg",
        sizes: "any",
      },
      {
        url: "/images/logo/logo.jpg",
        type: "image/png",
        sizes: "32x32",
      },
    ],
    apple: [
      {
        url: "/images/logo/logo.jpg",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },

  openGraph: {
    type: "website",
    locale: "pt_CV",
    alternateLocale: ["en_US"],
    url: SITE_URL,
    siteName: SITE_NAME,

    title: "J&Tour | Descubra a Magia do Maio",

    description:
      "Descubra a beleza natural da Ilha do Maio com experiências autênticas, tours guiados e momentos inesquecíveis.",

    images: [
      {
        url: "/images/hero/fundd.jpg",
        width: 1200,
        height: 630,
        alt: "J&Tour - Descubra a Ilha do Maio",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "J&Tour | Descubra a Magia do Maio",
    description:
      "Explore a Ilha do Maio com experiências únicas em Cabo Verde.",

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

// ==========================================
// VIEWPORT
// ==========================================

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#103D32",
  colorScheme: "light",
};

// ==========================================
// ROOT LAYOUT
// ==========================================

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt">
      <body className="min-h-screen bg-white antialiased">

        <LanguageProvider>



          {/* Cabeçalho */}
          <Header />

          {/* Conteúdo principal */}
          <main id="main-content">
            {children}
          </main>

          {/* Rodapé */}
          <Footer />

          {/* Contactos flutuantes */}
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
