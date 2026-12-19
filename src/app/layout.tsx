
import type { Metadata, Viewport } from "next";

import "./globals.css";

import Footer from "../components/Footer";
import Header from "../components/Navbar";
import ContactWidget from "../components/shared/ContactWidget";

import { LanguageProvider } from "./context/LanguageContext";

const SITE_NAME = "J&Tour";
const SITE_URL = "https://jtourmaio.cv";

const DESCRIPTION =
  "Explore a Ilha do Maio, Cabo Verde, com a J&Tour. Descubra praias paradisíacas, passeios turísticos, experiências culturais e aventuras inesquecíveis.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  applicationName: SITE_NAME,

  title: {
    default: "J&Tour | Descubra a Magia da Ilha do Maio",
    template: "%s | J&Tour",
  },

  description: DESCRIPTION,

  keywords: [
    "J&Tour",
    "Ilha do Maio",
    "Djarmai",
    "Cabo Verde",
    "Turismo no Maio",
    "Maio Island Tours",
    "Maio Island Tourism",
    "Tours in Cape Verde",
    "Cape Verde beaches",
    "Cultural experiences in Maio",
    "Private tours Maio",
  ],

  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,

  category: "travel",

  icons: {
    icon: [
      { url: "/images/logo/logo.jpg" },
      { url: "/images/logo/logo.jpg" , type: "image/png" },
    ],
    apple: "/images/logo/logo.jpg" ,
  },

  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "pt_CV",
    alternateLocale: ["en_US"],
    title: "J&Tour | Discover the Magic of Maio Island",
    description: DESCRIPTION,
    images: [
      {
        url: "/images/hero/fundd.jpg",
        width: 1200,
        height: 630,
        alt: "J&Tour - Discover Maio Island, Cape Verde",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "J&Tour | Discover Maio Island",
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
    <html lang="pt-CV">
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
