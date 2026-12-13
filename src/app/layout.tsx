import type { Metadata } from "next";

import "./globals.css";
import Footer from "../components/Footer";
import Header from "../components/Navbar";
import { LanguageProvider } from "./context/LanguageContext";
import ContactWidget from "../components/shared/ContactWidget";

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
        <ContactWidget
          phone="+2389708809"
          whatsapp="2389261128"
          email="jtourmaio@gmail.com"
          title="Fale connosco"
          subtitle="Estamos disponíveis para ajudar."
          whatsappMessage="Olá! Gostaria de obter mais informações sobre os vossos serviços."
          position="right"
        />
        <LanguageProvider>
          <Header />

          <main>{children}</main>

          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}