export type Language = "pt" | "en";

export const translations = {
  pt: {
    nav: {
      home: "Início",
      experiences: "Experiências",
      explore: "Explore o Maio",
      residence: "Alojamento",
      about: "Sobre Nós",
      gallery: "Galeria",
      contact: "Contactos",
      reserve: "Reservar experiência",
    },
    common: {
      location: "Ilha do Maio, Cabo Verde",
      whatsapp: "Fale connosco pelo WhatsApp",
      reserve: "Solicitar reserva",
    },
    footer: {
      description:
        "Experiências autênticas, passeios guiados, observação responsável de tartarugas, transfers e lazer na Ilha do Maio, Cabo Verde.",
      navigation: "Navegação",
      experiences: "Experiências",
      contacts: "Contactos oficiais",
      tagline: "Descubra o Maio. Viva Cabo Verde.",
      copyright: "Todos os direitos reservados.",
      tours: "Tours pela ilha",
      turtles: "Observação de tartarugas",
      adventure: "Aventura & Desporto",
      nature: "Natureza & Paisagens",
      transfers: "Transfers",
      leisure: "Campismo & Lazer",
      reserve: "Solicitar reserva",
    },
  },
  en: {
    nav: {
      home: "Home",
      experiences: "Experiences",
      explore: "Explore Maio",
      residence: "Accommodation",
      about: "About Us",
      gallery: "Gallery",
      contact: "Contact",
      reserve: "Book an experience",
    },
    common: {
      location: "Maio Island, Cape Verde",
      whatsapp: "Contact us on WhatsApp",
      reserve: "Request a booking",
    },
    footer: {
      description:
        "Authentic experiences, guided tours, responsible turtle watching, transfers and leisure on Maio Island, Cape Verde.",
      navigation: "Navigation",
      experiences: "Experiences",
      contacts: "Official contacts",
      tagline: "Discover Maio. Experience Cape Verde.",
      copyright: "All rights reserved.",
      tours: "Island tours",
      turtles: "Turtle watching",
      adventure: "Adventure & Sports",
      nature: "Nature & Landscapes",
      transfers: "Transfers",
      leisure: "Camping & Leisure",
      reserve: "Request a booking",
    },
  },
} as const;