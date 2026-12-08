"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  Award,
  CheckCircle2,
  Clock,
  Compass,
  ExternalLink,
  Layers,
  Leaf,
  MapPin,
  Mountain,
  Navigation,
  Plane,
  Ship,
  Sparkles,
  Sun,
  Sunrise,
  Sunset,
  Users,
  Waves,
} from "lucide-react";

import { useLanguage } from "@/src/app/context/LanguageContext";
import FinalCTA from "@/src/components/home/FinalCTA";

type ZoneId = "all" | "west" | "north" | "east" | "south";

type IslandSpot = {
  id: string;
  zone: Exclude<ZoneId, "all">;
  name: string;
  subtitlePt: string;
  subtitleEn: string;
  descPt: string;
  descEn: string;
  highlightsPt: string[];
  highlightsEn: string[];
  bestTimePt: string;
  bestTimeEn: string;
  lat: number;
  lng: number;
  zoom: number;
  driveTime: string;
  tagPt: string;
  tagEn: string;
  image: string;
};

const IMAGES = {
  hero: "https://res.cloudinary.com/lveanbak/image/upload/v1796770343/site-assets/images/gallery/fund21.jpg",
  turtles: "/images/experiences/tartarugas.jpg",
};

const ISLAND_SPOTS: IslandSpot[] = [
  {
    id: "porto-ingles",
    zone: "west",
    name: "Vila do Maio (Porto Inglês)",
    subtitlePt: "A porta de entrada acolhedora da ilha",
    subtitleEn: "The island's welcoming historic gateway",
    descPt:
      "Capital tranquila onde tudo começa: casas coloridas, o Forte de São José do século XVIII, o farol e a baía calma da Praia da Rotcha.",
    descEn:
      "Quiet island capital where everything begins: colorful streets, the 18th-century São José Fort, lighthouse and calm waters at Rotcha Beach.",
    highlightsPt: [
      "Forte de São José & Farol histórico",
      "Praia de Bitche Rotcha a passos do centro",
      "Gastronomia local e chegada dos pescadores",
    ],
    highlightsEn: [
      "São José Fort & historic lighthouse",
      "Bitche Rotcha beach steps from town",
      "Local seafood and returning fishing boats",
    ],
    bestTimePt: "Manhã ou pôr do sol",
    bestTimeEn: "Morning or sunset",
    lat: 15.1386,
    lng: -23.2102,
    zoom: 14,
    driveTime: "5 min",
    tagPt: "Capital & História",
    tagEn: "Capital & Heritage",
    image: IMAGES.hero,
  },
  {
    id: "salinas",
    zone: "west",
    name: "Salinas de Porto Inglês",
    subtitlePt: "Espelhos brancos e refúgio de aves",
    subtitleEn: "White salt mirrors & bird sanctuary",
    descPt:
      "Zona húmida protegida onde a extração artesanal de sal, gerida pela comunidade local, convive com mais de 100 espécies de aves migratórias.",
    descEn:
      "Protected wetland where artisanal salt harvesting meets one of Cabo Verde's richest habitats for over 100 migratory bird species.",
    highlightsPt: [
      "Extração tradicional de sal branco",
      "Observação de aves migratórias",
      "Reflexos naturais perfeitos para fotografia",
    ],
    highlightsEn: [
      "Traditional white salt harvesting",
      "Migratory shorebird watching",
      "Natural mirror reflections for photos",
    ],
    bestTimePt: "08:00 – 10:30",
    bestTimeEn: "08:00 – 10:30",
    lat: 15.1515,
    lng: -23.217,
    zoom: 14,
    driveTime: "10 min",
    tagPt: "Reserva Natural",
    tagEn: "Nature Reserve",
    image: IMAGES.hero,
  },
  {
    id: "morro",
    zone: "west",
    name: "Praia do Morro",
    subtitlePt: "Areia branca infinita & tartarugas",
    subtitleEn: "Endless white sand & sea turtles",
    descPt:
      "Uma das praias mais impressionantes de Cabo Verde. De dia oferece quilómetros de mar turquesa; à noite é santuário de nidificação de tartarugas.",
    descEn:
      "One of Cabo Verde's most striking beaches. Turquoise ocean and empty golden sand by day; sacred sea-turtle nesting grounds by night.",
    highlightsPt: [
      "Extensa praia virgem sem multidões",
      "Nidificação de tartarugas Caretta caretta",
      "Águas cristalinas para nadar",
    ],
    highlightsEn: [
      "Kilometres of uncrowded sandy shoreline",
      "Caretta caretta turtle nesting beach",
      "Crystal-clear swimming waters",
    ],
    bestTimePt: "Dia todo · Noite (Jul–Out)",
    bestTimeEn: "All day · Night (Jul–Oct)",
    lat: 15.1833,
    lng: -23.2333,
    zoom: 14,
    driveTime: "15 min",
    tagPt: "Praia & Vida Selvagem",
    tagEn: "Beach & Wildlife",
    image: IMAGES.turtles,
  },
  {
    id: "calheta",
    zone: "west",
    name: "Calheta & Perímetro Florestal",
    subtitlePt: "Vila piscatória junto à maior floresta",
    subtitleEn: "Fishing village by the green forest",
    descPt:
      "Aldeia costeira autêntica rodeada pelo maior perímetro florestal de Cabo Verde, contrastando o verde das acácias com o azul do mar.",
    descEn:
      "Authentic fishing village bordered by Cabo Verde's largest planted forest belt, contrasting lush green acacias with Atlantic blue.",
    highlightsPt: [
      "Tradição pesqueira na baía da Calheta",
      "Trilhos frescos pelo perímetro florestal",
      "Queijo de cabra artesanal e vida local",
    ],
    highlightsEn: [
      "Artisanal fishermen at Calheta bay",
      "Shaded forest trails through acacias",
      "Local goat cheese and village life",
    ],
    bestTimePt: "Manhã",
    bestTimeEn: "Morning",
    lat: 15.2296,
    lng: -23.2141,
    zoom: 14,
    driveTime: "22 min",
    tagPt: "Tradição & Floresta",
    tagEn: "Tradition & Forest",
    image: IMAGES.hero,
  },
  {
    id: "terras-salgadas",
    zone: "north",
    name: "Terras Salgadas & Morrinho",
    subtitlePt: "O grande norte de dunas e silêncio",
    subtitleEn: "The wild north of dunes & silence",
    descPt:
      "O maior ecossistema de dunas e salinas naturais do norte do Maio, com baías remotas como Santana e Praia Real onde só se ouve o oceano.",
    descEn:
      "Maio's vast northern dune and salt-flat reserve, leading to remote bays like Santana and Praia Real where only the ocean speaks.",
    highlightsPt: [
      "Dunas douradas de Morrinho",
      "Praia Real e Baía de Santana",
      "Sensação pura de ilha intocada",
    ],
    highlightsEn: [
      "Golden Morrinho sand dunes",
      "Praia Real & Santana Bay",
      "Pure untouched island wilderness",
    ],
    bestTimePt: "Meio da manhã ou tarde",
    bestTimeEn: "Mid-morning or afternoon",
    lat: 15.308,
    lng: -23.168,
    zoom: 13,
    driveTime: "35 min",
    tagPt: "Norte Selvagem",
    tagEn: "Wild North",
    image: IMAGES.hero,
  },
  {
    id: "pedro-vaz",
    zone: "east",
    name: "Pedro Vaz & Monte Penoso",
    subtitlePt: "Vista 360° do cume e costa leste",
    subtitleEn: "360° summit views & east coast",
    descPt:
      "Suba até perto do Monte Penoso (436 m), o ponto mais alto do Maio, e desça pela costa leste até às enseadas serenas de Pedro Vaz.",
    descEn:
      "Climb toward Monte Penoso (436 m), Maio's highest peak, and descend to the quiet Atlantic coves of Pedro Vaz.",
    highlightsPt: [
      "Miradouro panorâmico sobre toda a ilha",
      "Aldeia serena e histórica de Pedro Vaz",
      "Costa atlântica mais selvagem a leste",
    ],
    highlightsEn: [
      "Panoramic views across the entire island",
      "Historic quiet village of Pedro Vaz",
      "Dramatic eastern Atlantic coastline",
    ],
    bestTimePt: "Manhã com céu limpo",
    bestTimeEn: "Clear morning",
    lat: 15.242,
    lng: -23.112,
    zoom: 13,
    driveTime: "30 min",
    tagPt: "Montanha & Costa",
    tagEn: "Peak & Coast",
    image: IMAGES.hero,
  },
  {
    id: "barreiro",
    zone: "south",
    name: "Barreiro & Ribeira Dom João",
    subtitlePt: "Lagoas costeiras e sul rural",
    subtitleEn: "Coastal lagoons & rural south",
    descPt:
      "Paisagens rurais tradicionais, lagoas costeiras protegidas e praias isoladas no sul-sudeste perfeitas para quem procura paz absoluta.",
    descEn:
      "Traditional countryside, protected coastal lagoons and secluded southeastern beaches made for pure relaxation.",
    highlightsPt: [
      "Praia de Lagoa e águas tranquilas",
      "Paisagem protegida Barreiro–Figueira",
      "Hospitalidade genuína das aldeias do sul",
    ],
    highlightsEn: [
      "Calm waters at Lagoa beach",
      "Barreiro–Figueira protected landscape",
      "Warm hospitality in southern villages",
    ],
    bestTimePt: "Manhã ou tarde",
    bestTimeEn: "Morning or afternoon",
    lat: 15.133,
    lng: -23.168,
    zoom: 14,
    driveTime: "20 min",
    tagPt: "Sul Tranquilo",
    tagEn: "Peaceful South",
    image: IMAGES.hero,
  },
];

export default function DestinationsPage() {
  const { language } = useLanguage();
  const isEn = language === "en";

  const [zone, setZone] = useState<ZoneId>("all");
  const [selectedSpot, setSelectedSpot] = useState<IslandSpot>(ISLAND_SPOTS[0]);
  const [mapType, setMapType] = useState<"satellite" | "roadmap">("satellite");
  const [activeMoment, setActiveMoment] = useState<number>(0);
  const mapRef = useRef<HTMLDivElement>(null);

  const zones: { id: ZoneId; label: string }[] = [
    { id: "all", label: isEn ? "All Island" : "Toda a Ilha" },
    { id: "west", label: isEn ? "West Coast" : "Costa Oeste" },
    { id: "north", label: isEn ? "North & Dunes" : "Norte & Dunas" },
    { id: "east", label: isEn ? "East & Peaks" : "Leste & Montes" },
    { id: "south", label: isEn ? "South" : "Sul" },
  ];

  const visibleSpots = useMemo(() => {
    if (zone === "all") return ISLAND_SPOTS;
    return ISLAND_SPOTS.filter((s) => s.zone === zone);
  }, [zone]);

  const handleZoneChange = (nextZone: ZoneId) => {
    setZone(nextZone);
    const nextList =
      nextZone === "all"
        ? ISLAND_SPOTS
        : ISLAND_SPOTS.filter((s) => s.zone === nextZone);

    if (nextList.length > 0 && !nextList.some((s) => s.id === selectedSpot.id)) {
      setSelectedSpot(nextList[0]);
    }
  };

  const mapUrl = `https://maps.google.com/maps?q=${selectedSpot.lat},${selectedSpot.lng}&z=${selectedSpot.zoom}&t=${
    mapType === "satellite" ? "k" : "m"
  }&hl=${isEn ? "en" : "pt"}&output=embed`;

  // Os 4 pilares que explicam a ilha para quem nunca a visitou
  const essenceCards = [
    {
      icon: Waves,
      badge: "38+ km",
      title: isEn ? "Beaches Without Crowds" : "Praias Sem Multidões",
      desc: isEn
        ? "Miles of white sand and crystal turquoise bays where your footprints are often the only ones."
        : "Quilómetros de areia branca e águas turquesa onde muitas vezes só vê as suas próprias pegadas.",
    },
    {
      icon: Award,
      badge: "UNESCO 2020",
      title: isEn ? "World Biosphere Reserve" : "Reserva da Biosfera",
      desc: isEn
        ? "A sanctuary for sea turtles, migratory birds, salt flats and Cabo Verde's largest planted forest."
        : "Santuário de tartarugas marinhas, aves migratórias, salinas naturais e a maior floresta do país.",
    },
    {
      icon: Users,
      badge: "~7.000 hab.",
      title: isEn ? "Authentic Morabeza" : "Vida Real & Morabeza",
      desc: isEn
        ? "Friendly fishing villages, fresh local cheese, warm smiles and zero mass-tourism resorts."
        : "Vilas piscatórias acolhedoras, queijo artesanal, sorrisos genuínos e zero turismo de massas.",
    },
    {
      icon: Plane,
      badge: "20 min",
      title: isEn ? "Close Yet Untouched" : "Perto, Mas Intocada",
      desc: isEn
        ? "Just a 20-minute flight or 2-hour ferry from Praia (Santiago), yet a world away in tranquility."
        : "A apenas 20 minutos de avião ou 2h de barco da Praia (Santiago), mas num ritmo totalmente sereno.",
    },
  ];

  // Roteiro sugerido de 1 dia para ajudar o visitante a imaginar-se lá
  const dayMoments = [
    {
      icon: Sunrise,
      time: "08:30",
      title: isEn ? "Morning in Porto Inglês & Salt Flats" : "Manhã em Porto Inglês & Salinas",
      place: isEn ? "West Coast" : "Costa Oeste",
      desc: isEn
        ? "Walk past the 18th-century São José Fort, watch fishermen unload their morning catch and see the dazzling white salt mirrors."
        : "Passeie pelo Forte de São José, veja a chegada dos pescadores na baía e descubra os espelhos brancos das Salinas de Porto Inglês.",
    },
    {
      icon: Sun,
      time: "12:00",
      title: isEn ? "Swim & Local Lunch by the Sea" : "Banho Turquesa & Almoço Local",
      place: isEn ? "Praia do Morro or Calheta" : "Praia do Morro ou Calheta",
      placeTag: true,
      desc: isEn
        ? "Dive into calm turquoise waters at Morro Beach and enjoy freshly grilled fish and traditional Cabo Verdean hospitality."
        : "Mergulhe nas águas calmas da Praia do Morro e saboreie peixe fresco grelhado preparado com hospitalidade maiense.",
    },
    {
      icon: Compass,
      time: "15:30",
      title: isEn ? "Northern Dunes or Monte Penoso" : "Dunas do Norte ou Monte Penoso",
      place: isEn ? "Terras Salgadas / East" : "Terras Salgadas / Leste",
      desc: isEn
        ? "Explore the sweeping golden dunes of Morrinho or climb toward 436 m Monte Penoso for 360° ocean panoramas."
        : "Aventure-se pelas dunas douradas de Morrinho e Terras Salgadas ou admire a ilha em 360° desde o Monte Penoso.",
    },
    {
      icon: Sunset,
      time: "18:30",
      title: isEn ? "Golden Sunset & Starlit Coast" : "Pôr do Sol & Costa Estrelada",
      place: isEn ? "Protected Beaches" : "Praias Protegidas",
      desc: isEn
        ? "Watch the sun melt into the Atlantic — and between July and October, join a certified guide for night turtle watching."
        : "Veja o sol mergulhar no Atlântico — e entre julho e outubro, acompanhe os nossos guias na observação noturna de tartarugas.",
    },
  ];

  return (
    <>
      <main className="min-h-screen overflow-hidden bg-[#f5f1e7] text-[#103d32]">
        {/* 1. HERO: BOAS-VINDAS À ILHA DO MAIO */}
        <section className="relative isolate overflow-hidden bg-[#0a2b22] pb-20 pt-32 sm:pb-24 md:pt-36">
          <motion.div
            initial={{ scale: 1.07 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <Image
              src={IMAGES.hero}
              alt="Paisagem natural da Ilha do Maio"
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </motion.div>

          <div className="absolute inset-0 bg-gradient-to-r from-[#061d17]/95 via-[#0c3127]/80 to-[#0c3127]/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#061d17]/90 via-transparent to-black/25" />

          <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
            <div className="grid items-end gap-10 lg:grid-cols-[1.15fr_0.85fr]">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75 }}
              >
                <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-[#d8bd55]/40 bg-white/10 px-4 py-2 backdrop-blur-xl">
                  <Compass size={14} className="text-[#d8bd55]" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#f0d982]">
                    {isEn
                      ? "Visitor Guide · Maio Island"
                      : "Guia do Visitante · Ilha do Maio"}
                  </span>
                </div>

                <h1 className="font-serif text-4xl font-bold leading-[1.06] text-white sm:text-6xl md:text-[66px]">
                  {isEn ? "Meet Maio: Cabo Verde's " : "Conheça o Maio: o "}
                  <span className="italic font-normal text-[#d8bd55]">
                    {isEn ? "quiet paradise." : "refúgio sereno"}
                  </span>
                  {!isEn && " de Cabo Verde."}
                </h1>

                <p className="mt-6 max-w-xl text-sm leading-8 text-white/80 sm:text-base">
                  {isEn
                    ? "Never heard of Maio? Imagine an island with 38 km of empty white-sand beaches, a UNESCO Biosphere Reserve and welcoming villages — just 20 minutes from Cabo Verde's capital."
                    : "Ainda não conhece a Ilha do Maio? Imagine 38 km de praias desertas de areia branca, uma Reserva da Biosfera da UNESCO e aldeias cheias de morabeza — a apenas 20 minutos da Praia."}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href="#conhecer"
                    className="group inline-flex items-center gap-2.5 rounded-full bg-[#d8bd55] px-7 py-4 text-xs font-bold uppercase tracking-wider text-[#103d32] shadow-lg transition-all hover:-translate-y-0.5 hover:bg-white"
                  >
                    <span>
                      {isEn ? "Discover the island" : "Descobrir a ilha"}
                    </span>
                    <ArrowUpRight
                      size={16}
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>

                  <a
                    href="#mapa-interativo"
                    className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/25 px-6 py-4 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-md transition hover:border-[#d8bd55] hover:text-[#d8bd55]"
                  >
                    <MapPin size={15} className="text-[#d8bd55]" />
                    <span>{isEn ? "Open Island Map" : "Ver no Mapa"}</span>
                  </a>
                </div>
              </motion.div>

              {/* Cartão de "Cartão de Identidade da Ilha" */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.12 }}
                className="rounded-3xl border border-white/15 bg-[#08241d]/80 p-6 text-white shadow-2xl backdrop-blur-xl sm:p-7"
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#d8bd55]">
                      {isEn ? "Island Identity" : "Identidade da Ilha"}
                    </p>
                    <p className="mt-1 font-serif text-xl font-bold">
                      Ilha do Maio · Cabo Verde
                    </p>
                  </div>
                  <span className="rounded-full bg-[#d8bd55]/15 px-3 py-1 text-[10px] font-bold text-[#d8bd55]">
                    15°13&apos;N · 23°10&apos;W
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-4">
                  {[
                    {
                      icon: Waves,
                      val: "269 km²",
                      lbl: isEn ? "Flat golden island" : "Ilha plana & dourada",
                    },
                    {
                      icon: Mountain,
                      val: "436 m",
                      lbl: "Monte Penoso",
                    },
                    {
                      icon: Leaf,
                      val: "6",
                      lbl: isEn ? "Protected areas" : "Áreas protegidas",
                    },
                    {
                      icon: Sun,
                      val: "350+",
                      lbl: isEn ? "Sunny days / year" : "Dias de sol / ano",
                    },
                  ].map((stat) => {
                    const Icon = stat.icon;
                    return (
                      <div
                        key={stat.lbl}
                        className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5"
                      >
                        <Icon size={15} className="text-[#d8bd55]" />
                        <p className="mt-1.5 font-serif text-xl font-bold">
                          {stat.val}
                        </p>
                        <p className="text-[11px] text-white/65">{stat.lbl}</p>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            </div>
          </div>

          <svg
            viewBox="0 0 1440 48"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 -bottom-px h-8 w-full sm:h-12"
          >
            <path d="M0 36 Q720 0 1440 36 L1440 48 L0 48 Z" fill="#f5f1e7" />
          </svg>
        </section>

        {/* 2. O MAIO NUM OLHAR: PARA QUEM NÃO CONHECE A ILHA */}
        <section
          id="conhecer"
          className="mx-auto max-w-[1440px] px-5 pb-12 pt-16 sm:px-8 lg:px-12"
        >
          <div className="mb-10 max-w-2xl">
            <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.28em] text-[#a68b36]">
              <Sparkles size={13} />
              <span>
                {isEn ? "Maio at a Glance" : "O Maio num Olhar"}
              </span>
            </span>
            <h2 className="mt-3 font-serif text-3xl font-bold text-[#103d32] sm:text-5xl">
              {isEn
                ? "Why travellers fall in love with Maio."
                : "Porque é que o Maio conquista quem chega."}
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {essenceCards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <motion.article
                  key={card.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  whileHover={{ y: -5 }}
                  className="flex flex-col justify-between rounded-3xl border border-[#103d32]/10 bg-white p-6 shadow-xs transition-shadow hover:border-[#d8bd55] hover:shadow-lg"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex size-11 items-center justify-center rounded-2xl bg-[#103d32] text-[#d8bd55]">
                        <Icon size={20} />
                      </span>
                      <span className="rounded-full bg-[#f5f1e7] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#a68b36]">
                        {card.badge}
                      </span>
                    </div>

                    <h3 className="mt-5 font-serif text-xl font-bold text-[#103d32]">
                      {card.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#5c6b63]">
                      {card.desc}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </section>

        {/* 3. ATLAS INTERATIVO: ONDE FICA CADA LUGAR NO MAPA */}
        <section
          id="mapa-interativo"
          className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 lg:px-12"
        >
          <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#a68b36]">
                {isEn ? "Interactive Island Guide" : "Atlas Interativo da Ilha"}
              </span>
              <h2 className="mt-2 font-serif text-3xl font-bold text-[#103d32] sm:text-4xl">
                {isEn
                  ? "Explore every corner on the map."
                  : "Conheça os principais lugares no mapa."}
              </h2>
            </div>

            {/* Filtros de zona */}
            <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] sm:flex-wrap">
              {zones.map((z) => {
                const active = zone === z.id;
                return (
                  <button
                    key={z.id}
                    type="button"
                    onClick={() => handleZoneChange(z.id)}
                    className={`relative shrink-0 rounded-full border px-4 py-2 text-[10px] font-bold uppercase tracking-wider transition-colors ${
                      active
                        ? "border-[#103d32] text-white"
                        : "border-[#103d32]/15 bg-white text-[#103d32]/75 hover:border-[#d8bd55]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="atlas-zone-pill"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-[#103d32]"
                      />
                    )}
                    <span className="relative z-10">{z.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            {/* Lista visual de destinos */}
            <div className="space-y-3">
              <AnimatePresence mode="popLayout">
                {visibleSpots.map((spot) => {
                  const isSelected = selectedSpot.id === spot.id;
                  return (
                    <motion.button
                      key={spot.id}
                      layout
                      type="button"
                      onClick={() => setSelectedSpot(spot)}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 16 }}
                      transition={{ duration: 0.28 }}
                      className={`group w-full rounded-2xl border p-4 text-left transition-all ${
                        isSelected
                          ? "border-[#d8bd55] bg-white shadow-xl ring-1 ring-[#d8bd55]/50"
                          : "border-[#103d32]/10 bg-white/75 hover:border-[#d8bd55]/70 hover:bg-white"
                      }`}
                    >
                      <div className="flex items-start gap-3.5">
                        <div className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-[#103d32]">
                          <Image
                            src={spot.image}
                            alt={spot.name}
                            fill
                            sizes="64px"
                            className="object-cover"
                          />
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#a68b36]">
                              {isEn ? spot.tagEn : spot.tagPt}
                            </span>
                            <span className="inline-flex items-center gap-1 text-[10px] text-[#728077]">
                              <Clock size={11} />
                              {spot.driveTime}
                            </span>
                          </div>

                          <h3 className="mt-1 font-serif text-lg font-bold text-[#103d32]">
                            {spot.name}
                          </h3>
                          <p className="text-xs font-medium text-[#4e705e]">
                            {isEn ? spot.subtitleEn : spot.subtitlePt}
                          </p>
                        </div>
                      </div>

                      <AnimatePresence initial={false}>
                        {isSelected && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden"
                          >
                            <div className="mt-3.5 border-t border-[#103d32]/10 pt-3.5">
                              <p className="text-xs leading-6 text-[#5c6b63]">
                                {isEn ? spot.descEn : spot.descPt}
                              </p>

                              <ul className="mt-3 space-y-1.5">
                                {(isEn ? spot.highlightsEn : spot.highlightsPt).map(
                                  (hl) => (
                                    <li
                                      key={hl}
                                      className="flex items-center gap-2 text-xs text-[#103d32]"
                                    >
                                      <CheckCircle2
                                        size={13}
                                        className="shrink-0 text-[#2d6a4f]"
                                      />
                                      <span>{hl}</span>
                                    </li>
                                  )
                                )}
                              </ul>

                              <div className="mt-3 flex items-center justify-between text-[11px]">
                                <span className="rounded-full bg-[#f5f1e7] px-3 py-1 font-semibold text-[#103d32]">
                                  {isEn ? "Best time:" : "Melhor hora:"}{" "}
                                  {isEn ? spot.bestTimeEn : spot.bestTimePt}
                                </span>

                                <span
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    mapRef.current?.scrollIntoView({
                                      behavior: "smooth",
                                      block: "center",
                                    });
                                  }}
                                  className="font-bold text-[#a68b36] underline lg:hidden"
                                >
                                  {isEn ? "See map ↓" : "Ver mapa ↓"}
                                </span>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.button>
                  );
                })}
              </AnimatePresence>
            </div>

            {/* Google Maps */}
            <div ref={mapRef} className="lg:sticky lg:top-28">
              <div className="overflow-hidden rounded-[28px] border border-[#103d32]/10 bg-white shadow-2xl">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#103d32]/10 p-5">
                  <div>
                    <span className="text-[9px] font-bold uppercase tracking-[0.24em] text-[#a68b36]">
                      {isEn ? "Location on Maio" : "Localização no Maio"}
                    </span>
                    <h3 className="mt-1 font-serif text-xl font-bold text-[#103d32]">
                      {selectedSpot.name}
                    </h3>
                  </div>

                  <div className="flex rounded-full bg-[#f5f1e7] p-1">
                    <button
                      type="button"
                      onClick={() => setMapType("satellite")}
                      className={`flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[10px] font-bold transition ${
                        mapType === "satellite"
                          ? "bg-[#103d32] text-white"
                          : "text-[#103d32]/65"
                      }`}
                    >
                      <Layers size={12} />
                      <span>{isEn ? "Satellite" : "Satélite"}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setMapType("roadmap")}
                      className={`flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[10px] font-bold transition ${
                        mapType === "roadmap"
                          ? "bg-[#103d32] text-white"
                          : "text-[#103d32]/65"
                      }`}
                    >
                      <MapPin size={12} />
                      <span>{isEn ? "Map" : "Mapa"}</span>
                    </button>
                  </div>
                </div>

                <div className="relative h-[380px] bg-[#e5e3df] sm:h-[490px]">
                  <iframe
                    key={`${selectedSpot.id}-${mapType}-${language}`}
                    title={`Google Maps - ${selectedSpot.name}`}
                    src={mapUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="size-full border-0"
                    allowFullScreen
                  />
                </div>

                <div className="flex flex-col justify-between gap-4 border-t border-[#103d32]/10 p-5 sm:flex-row sm:items-center">
                  <p className="font-mono text-xs text-[#68766c]">
                    GPS: {selectedSpot.lat.toFixed(4)}° N ·{" "}
                    {Math.abs(selectedSpot.lng).toFixed(4)}° W
                  </p>

                  <div className="flex flex-wrap gap-2">
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${selectedSpot.lat},${selectedSpot.lng}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#103d32]/15 px-4 py-2.5 text-[10px] font-bold uppercase tracking-wider text-[#103d32] transition hover:border-[#d8bd55]"
                    >
                      <Navigation size={12} />
                      <span>GPS</span>
                      <ExternalLink size={11} />
                    </a>
                    <Link
                      href="/booking"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#103d32] px-5 py-2.5 text-[10px] font-bold uppercase tracking-wider text-white transition hover:bg-[#d8bd55] hover:text-[#103d32]"
                    >
                      <span>{isEn ? "Tour this spot" : "Visitar com guia"}</span>
                      <ArrowUpRight size={13} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. COMO É UM DIA PERFEITO NO MAIO (PARA QUEM VISITA PELA 1ª VEZ) */}
        <section className="bg-[#103d32] px-5 py-16 text-white sm:px-8 md:py-20 lg:px-12">
          <div className="mx-auto max-w-[1440px]">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#d8bd55]">
                  {isEn ? "Sample Day Itinerary" : "Como é Um Dia no Maio"}
                </span>
                <h2 className="mt-3 font-serif text-3xl font-bold sm:text-5xl">
                  {isEn
                    ? "From salt flats at dawn to stars at dusk."
                    : "Das salinas ao amanhecer às estrelas ao entardecer."}
                </h2>
              </div>

              <Link
                href="/experiences"
                className="inline-flex w-fit items-center gap-2 rounded-full bg-[#d8bd55] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#103d32] transition hover:bg-white"
              >
                <span>{isEn ? "See full tours" : "Ver tours completos"}</span>
                <ArrowUpRight size={15} />
              </Link>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {dayMoments.map((moment, idx) => {
                const Icon = moment.icon;
                const active = activeMoment === idx;
                return (
                  <motion.button
                    key={moment.time}
                    type="button"
                    onClick={() => setActiveMoment(idx)}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    className={`flex flex-col items-start rounded-3xl border p-6 text-left transition-all ${
                      active
                        ? "border-[#d8bd55] bg-white/12 shadow-xl"
                        : "border-white/10 bg-white/[0.04] hover:border-white/25"
                    }`}
                  >
                    <div className="flex w-full items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#d8bd55]/20 px-3 py-1 text-xs font-bold text-[#d8bd55]">
                        <Icon size={13} />
                        {moment.time}
                      </span>
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-white/55">
                        {moment.place}
                      </span>
                    </div>

                    <h3 className="mt-5 font-serif text-xl font-bold text-white">
                      {moment.title}
                    </h3>
                    <p className="mt-2.5 text-xs leading-6 text-white/75 sm:text-sm">
                      {moment.desc}
                    </p>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. INFORMAÇÕES PRÁTICAS PARA PRIMEIRA VIAGEM */}
        <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12">
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Plane,
                title: isEn ? "How to Get Here" : "Como Chegar ao Maio",
                desc: isEn
                  ? "Fly from Praia (Santiago) in 20 minutes or take the ferry to Porto Inglês harbour (~2h). J&Tour greets every arrival."
                  : "Voe a partir da Praia (Santiago) em 20 minutos ou venha de ferry até ao Porto Inglês (~2h). A J&Tour recebe-o à chegada.",
              },
              {
                icon: Sun,
                title: isEn ? "When to Visit" : "Quando Visitar",
                desc: isEn
                  ? "Warm sunshine all year. July–October is sea-turtle nesting season; November–June brings calm turquoise seas."
                  : "Sol agradável todo o ano. Julho–Outubro é época de desova das tartarugas; Novembro–Junho tem mar calmo e brisa suave.",
              },
              {
                icon: Ship,
                title: isEn ? "Getting Around" : "Como Explorar",
                desc: isEn
                  ? "Main villages are linked by paved roads, while northern dunes and eastern coves are best explored with a local guide in a 4x4."
                  : "As vilas principais têm estrada asfaltada, enquanto as dunas do norte e enseadas do leste revelam-se melhor com guia local.",
              },
            ].map((info, i) => {
              const Icon = info.icon;
              return (
                <motion.div
                  key={info.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="rounded-3xl border border-[#103d32]/10 bg-white p-7 shadow-xs"
                >
                  <span className="inline-flex size-11 items-center justify-center rounded-2xl bg-[#f5f1e7] text-[#a68b36]">
                    <Icon size={20} />
                  </span>
                  <h3 className="mt-4 font-serif text-xl font-bold text-[#103d32]">
                    {info.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-7 text-[#5c6b63]">
                    {info.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </section>
      </main>

      <FinalCTA />
    </>
  );
}