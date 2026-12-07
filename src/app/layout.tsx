import type { Metadata } from "next";

import "./globals.css";
import Footer from "../components/Footer";
import Header from "../components/Navbar";
import { LanguageProvider } from "./context/LanguageContext";

export const metadata: Metadata = {
  title: {
    default: "J&Tour | Descubra a Magia do Maio",
    template: "%s | J&Tour",
  },
  description:
    "Descubra experiências autênticas, tours guiados e a beleza natural da Ilha do Maio, Cabo Verde.",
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

          <main>{children}</main>

          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}