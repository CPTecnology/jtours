
export type Experience = {
  slug: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  location: string;
  duration: string;
  participants: string;
  price: string;
  image: string;
  highlights: string[];
  gallery: string[];
};

export const experiences: Experience[] = [
  {
    slug: "tours",
    category: "Tours pela ilha",
    title: "Tour Completo pela Ilha do Maio",
    subtitle: "Descobre a essência da ilha num só dia.",
    description:
      "Uma viagem guiada pelas aldeias, praias, salinas e paisagens naturais do Maio. Conhece a cultura local, as tradições e os lugares mais especiais da ilha.",
    location: "Partida em Porto Inglês · Volta à ilha",
    duration: "Dia inteiro · 7 horas",
    participants: "2 a 12 participantes",
    price: "Sob consulta",
    image: "/images/experiences/tour-completo.jpg",
    highlights: [
      "Visita às principais aldeias da ilha",
      "Exploração de praias e paisagens naturais",
      "Conhecimento da cultura e história local",
      "Acompanhamento por guia local",
    ],
    gallery: [
      "/images/gallery/praia-maio.jpg",
      "/images/gallery/porto-ingles.jpg",
      "/images/gallery/paisagem-maio.jpg",
    ],
  },
  {
    slug: "tartarugas",
    category: "Observação de tartarugas",
    title: "Observação Responsável de Tartarugas",
    subtitle: "Um encontro especial com a vida marinha.",
    description:
      "Acompanha guias locais em experiências de observação de tartarugas marinhas, respeitando as regras de conservação e protegendo os habitats naturais.",
    location: "Praias protegidas do Maio",
    duration: "3 horas · Noturno",
    participants: "Máximo 8 participantes",
    price: "Sob consulta",
    image: "/images/experiences/tartarugas.jpg",
    highlights: [
      "Acompanhamento por guia local",
      "Experiência educativa sobre conservação",
      "Observação responsável da vida marinha",
      "Respeito pelas normas ambientais",
    ],
    gallery: [
      "/images/gallery/tartaruga.jpg",
      "/images/gallery/praia-maio.jpg",
      "/images/gallery/natureza-maio.jpg",
    ],
  },
  {
    slug: "natureza",
    category: "Natureza e paisagens",
    title: "Expedição Dunas de Morrinho e Salinas",
    subtitle: "Descobre os cenários naturais do Maio.",
    description:
      "Explora as paisagens das salinas, dunas e zonas naturais da ilha. Uma experiência para quem procura tranquilidade, fotografia e contacto com a natureza.",
    location: "Salinas de Porto Inglês e Morrinho",
    duration: "Meio dia · 4 horas",
    participants: "2 a 10 participantes",
    price: "Sob consulta",
    image: "/images/experiences/salinas.jpg",
    highlights: [
      "Visita às salinas naturais",
      "Paisagens únicas para fotografia",
      "Conhecimento dos ecossistemas locais",
      "Percurso acompanhado por guia",
    ],
    gallery: [
      "/images/gallery/salinas.jpg",
      "/images/gallery/paisagem-maio.jpg",
      "/images/gallery/morrinho.jpg",
    ],
  },
  {
    slug: "aventura",
    category: "Aventura e desporto",
    title: "Aventura no Mar e Atividades Desportivas",
    subtitle: "O oceano é o teu próximo destino.",
    description:
      "Desfruta de atividades junto ao mar, explora águas cristalinas e vive momentos de aventura nas praias da Ilha do Maio.",
    location: "Praia do Morrinho e Baía de Porto Inglês",
    duration: "3 a 5 horas",
    participants: "1 a 6 participantes",
    price: "Sob consulta",
    image: "/images/experiences/aventura.jpg",
    highlights: [
      "Atividades aquáticas",
      "Praias de águas cristalinas",
      "Experiências para diferentes níveis",
      "Acompanhamento durante a atividade",
    ],
    gallery: [
      "/images/gallery/aventura.jpg",
      "/images/gallery/praia-maio.jpg",
      "/images/gallery/mar-maio.jpg",
    ],
  },
  {
    slug: "lazer",
    category: "Campismo e lazer",
    title: "Campismo e Lazer sob as Estrelas",
    subtitle: "Desliga da rotina e aproveita a natureza.",
    description:
      "Vive uma experiência tranquila ao ar livre, aproveitando o ambiente natural da ilha, o céu estrelado e momentos de descanso.",
    location: "Parque Recreativo Costeiro · Maio",
    duration: "1 noite · 16:00 às 10:00",
    participants: "2 a 10 participantes",
    price: "Sob consulta",
    image: "/images/experiences/campismo.jpg",
    highlights: [
      "Experiência ao ar livre",
      "Contacto com a natureza",
      "Ambiente tranquilo para descansar",
      "Momentos especiais sob as estrelas",
    ],
    gallery: [
      "/images/gallery/campismo.jpg",
      "/images/gallery/paisagem-maio.jpg",
      "/images/gallery/praia-maio.jpg",
    ],
  },
  {
    slug: "transfers",
    category: "Transfers",
    title: "Transfers Privados · Aeroporto e Porto",
    subtitle: "Chega ao teu destino com tranquilidade.",
    description:
      "Serviço de transporte privado entre o aeroporto, Porto Inglês, alojamentos e outros pontos da Ilha do Maio.",
    location: "Aeroporto do Maio · Porto Inglês · Toda a ilha",
    duration: "15 a 45 minutos · Conforme destino",
    participants: "1 a 8 passageiros",
    price: "Sob consulta",
    image: "/images/experiences/transfers.jpg",
    highlights: [
      "Transporte privado",
      "Receção no aeroporto ou porto",
      "Transporte para alojamentos",
      "Serviço mediante reserva",
    ],
    gallery: [
      "/images/gallery/barcos.jpg",
      "/images/gallery/porto-ingles.jpg",
      "/images/gallery/praia-maio.jpg",
    ],
  },
];
