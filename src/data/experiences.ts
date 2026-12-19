export type ExperiencePrice = {
  people: string;
  amount: number;
};

export type Experience = {
  slug: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  location: string;
  duration: string;
  participants: string;
  image: string;
  highlights: string[];
  gallery: string[];
  prices: ExperiencePrice[];
};

export const experiences: Experience[] = [
  {
    slug: "areas-protegidas",
    category: "Cultura e natureza",
    title: "Áreas Protegidas e Cultura",
    subtitle: "Descobre a fauna e a cultura local dos Maenses.",
    description:
      "Uma experiência de contacto com a fauna e a cultura local dos Maenses. Inclui carro, guia, almoço tradicional e meia hora para um banho numa linda praia da Ilha do Maio.",
    location: "Diferentes localidades da Ilha do Maio",
    duration: "Dia inteiro",
    participants: "Grupos de 1 a 30+ pessoas",
    image: "/images/gallery/gale16.jpeg",
    highlights: [
      "Contacto com a fauna local",
      "Conhecimento da cultura Maense",
      "Carro e acompanhamento por guia",
      "Almoço tradicional",
      "Meia hora para um banho numa linda praia",
    ],
    gallery: [
      "/images/gallery/gale18.jpg",
      "/images/gallery/gale19.jpg",
      "/images/gallery/gale20.jpg",
      "/images/gallery/gale21.jpg",
    ],
    prices: [
      { people: "1–4 pessoas", amount: 70 },
      { people: "5–9 pessoas", amount: 55 },
      { people: "10–30+ pessoas", amount: 40 },
    ],
  },
  {
    slug: "rota-do-sal",
    category: "Cultura e história",
    title: "Rota do Sal",
    subtitle: "Uma viagem pela história de Porto Inglês.",
    description:
      "Uma viagem no tempo através dos encantos da cidade de Porto Inglês e dos seus monumentos históricos.",
    location: "Porto Inglês",
    duration: "Conforme programa",
    participants: "Até 7 participantes",
    image: "/images/gallery/sal2.jpg",

    highlights: [
      "Visita às salinas",
      "Descoberta da história local",
      "Conhecimento dos monumentos históricos",
      "Contacto com as tradições da ilha",
    ],
    gallery: [
      "/images/gallery/sal2.jpg",
      "/images/gallery/sal1.jpg",
      "/images/gallery/sal.jpg",
      "/images/gallery/sal4.jpg",

    ],
    prices: [
      { people: "1–2 pessoas", amount: 50 },
      { people: "3–4 pessoas", amount: 40 },
      { people: "5–7 pessoas", amount: 30 },
    ],
  },
  {
    slug: "sabores-do-campo",
    category: "Natureza e gastronomia",
    title: "Caminhada Sabores do Campo",
    subtitle: "Sabores tradicionais em paisagens protegidas.",
    description:
      "Uma caminhada que permite degustar os sabores dos campos, desfrutando de uma paisagem protegida e deslumbrante que rodeia a Ilha do Maio. Inclui um lanche tradicional.",
    location: "Campos e zonas rurais da Ilha do Maio",
    duration: "Conforme percurso",
    participants: "Até 7 participantes",
    image: "/images/gallery/sabor2.jpg",
    highlights: [
      "Caminhada em paisagens naturais",
      "Contacto com a vida rural",
      "Degustação de produtos locais",
      "Lanche tradicional Maense",
    ],
    gallery: [
      "/images/gallery/sabor.jpg",
      "/images/gallery/sabor3.jpg",
      "/images/gallery/sabir4.jpg",
      "/images/gallery/sabor2.jpg",
      "/images/gallery/sabor5.jpg",
    ],
    prices: [
      { people: "1–2 pessoas", amount: 70 },
      { people: "3–4 pessoas", amount: 60 },
      { people: "5–7 pessoas", amount: 50 },
    ],
  },
  {
    slug: "monte-penoso",
    category: "Aventura e natureza",
    title: "Subida do Monte Penoso",
    subtitle: "Contempla a Ilha do Maio a partir do seu ponto mais alto.",
    description:
      "O Monte Penoso é o ponto mais alto da ilha, com 431 metros. Propomos uma caminhada até ao topo, onde poderás apreciar a beleza da Ilha do Maio e desfrutar de um almoço tradicional.",
    location: "Monte Penoso",
    duration: "Conforme percurso",
    participants: "Até 7 participantes",
    image: "/images/gallery/monte1.jpg",

    highlights: [
      "Caminhada até ao topo do Monte Penoso",
      "Vista panorâmica sobre a ilha",
      "Acompanhamento por guia",
      "Almoço tradicional e banho na praia",
    ],
    gallery: [
      "/images/gallery/monte2.jpg",
      "/images/gallery/monte3.jpg",
      "/images/gallery/monte4.jpg",
      "/images/gallery/monte1.jpg",
    ],
    prices: [
      { people: "1–2 pessoas", amount: 100 },
      { people: "3–4 pessoas", amount: 90 },
      { people: "5–7 pessoas", amount: 80 },
    ],
  },
  {
    slug: "rota-do-queijo",
    category: "Cultura e gastronomia",
    title: "Rota do Queijo",
    subtitle: "Conhece uma tradição centenária da Ilha do Maio.",
    description:
      "Descobre o processo tradicional de produção do queijo de cabra, desde a recolha do leite até à produção do queijo, com degustação de um almoço tradicional Maense.",
    location: "Comunidades rurais da Ilha do Maio",
    duration: "Conforme programa",
    participants: "Até 7 participantes",
    image: "/images/gallery/rota4.jpg",
    highlights: [
      "Conhecimento da produção artesanal",
      "Contacto com produtores locais",
      "Descoberta de uma tradição centenária",
      "Degustação de almoço tradicional",
    ],
    gallery: [
      "/images/gallery/rota4.jpg",
      "/images/gallery/rota3.jpg",
      "/images/gallery/rota2.jpg",
      "/images/gallery/rota1.jpg",
    ],
    prices: [
      { people: "1–2 pessoas", amount: 90 },
      { people: "3–4 pessoas", amount: 80 },
      { people: "5–7 pessoas", amount: 70 },
    ],
  },
  {
    slug: "tartarugas",
    category: "Vida selvagem",
    title: "Observação de Tartarugas",
    subtitle: "Uma experiência especial de conservação marinha.",
    description:
      "A Ilha do Maio é um dos importantes pontos de reprodução de tartarugas no Atlântico. Vive uma experiência de observação responsável destas espécies protegidas, sempre com acompanhamento local.",
    location: "Praias protegidas da Ilha do Maio",
    duration: "Período noturno",
    participants: "Até 7 participantes",
    image: "/images/gallery/gale17.jpeg",
    highlights: [
      "Observação responsável de tartarugas",
      "Acompanhamento por guia local",
      "Conhecimento sobre conservação marinha",
      "Respeito pelas regras de proteção",
    ],
    gallery: [
      "/images/gallery/tart.jpg",
      "/images/gallery/tart2.jpg",
      "/images/gallery/tart3.jpg",
    ],
    prices: [
      { people: "1–2 pessoas", amount: 60 },
      { people: "3–4 pessoas", amount: 50 },
      { people: "5–7 pessoas", amount: 40 },
    ],
  },
  {
    slug: "observacao-passaros",
    category: "Natureza e vida selvagem",
    title: "Observação de Pássaros",
    subtitle: "Descobre a diversidade de aves da Ilha do Maio.",
    description:
      "O Maio oferece uma excelente oportunidade para observar uma interessante diversidade de avifauna, incluindo espécies migratórias e endémicas nas salinas, sempre com guia local.",
    location: "Salinas e zonas naturais da Ilha do Maio",
    duration: "Conforme percurso",
    participants: "Até 7 participantes",
    image: "/images/gallery/pasa3.jpg",
    highlights: [
      "Observação de aves migratórias",
      "Descoberta de espécies endémicas",
      "Visita às salinas",
      "Acompanhamento por guia local",
    ],
    gallery: [
      "/images/gallery/pasa1.jpg",
      "/images/gallery/pasa2.jpg",
      "/images/gallery/pasa4.jpg",
    ],
    prices: [
      { people: "1–2 pessoas", amount: 60 },
      { people: "3–4 pessoas", amount: 50 },
      { people: "5–7 pessoas", amount: 40 },
    ],
  },
  {
    slug: "transfers",
    category: "Transportes",
    title: "Transfer ",
    subtitle: "Desloca-te pela ilha com conforto e tranquilidade.",
    description:
      "Serviço de transporte entre o cais, aeroporto e outros pontos da Ilha do Maio.",
    location: "Cais e Aeroporto do Maio",
    duration: "Conforme destino",
    participants: "Sob consulta",
    image: "/images/gallery/tour.jpg",

    highlights: [
      "Transporte entre cais e aeroporto",
      "Serviço mediante reserva",
      "Deslocação confortável",
    ],
    gallery: [
      "/images/gallery/tour.jpg",
      "/images/destinations/maio1.jpg",
      "/images/destinations/praia-morro.jpg",
    ],
    prices: [{ people: "Por pessoa", amount: 2.5 }],
  },
];
