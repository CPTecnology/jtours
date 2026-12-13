
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Bird,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  Globe2,
  MapPin,
  Mountain,
  Plane,
  Ship,
  Sun,
  Waves,
  Navigation,
  Sparkles,
} from "lucide-react";

import FinalCTA from "@/src/components/home/FinalCTA";

type Language = "pt" | "en";

type Destination = {
  id: string;
  name: string;
  category: { pt: string; en: string };
  description: { pt: string; en: string };
  latitude: number;
  longitude: number;
  coordinates: string;
  image: string;
  icon: typeof MapPin;
  experiences: { pt: string[]; en: string[] };
};

const destinations: Destination[] = [
  {
    id: "porto-ingles",
    name: "Porto Inglês",
    category: { pt: "Capital · Costa Sudoeste", en: "Capital · Southwest Coast" },
    description: {
      pt: "O coração histórico da ilha, com o Forte de São José, casas coloniais coloridas, cafés acolhedores e a extensa Praia de Bitche Rotcha.",
      en: "The historic heart of the island, featuring São José Fort, colourful colonial houses, welcoming cafés and the beautiful Bitche Rotcha Beach.",
    },
    latitude: 15.138889,
    longitude: -23.211111,
    coordinates: `15°08'20"N · 23°12'40"W`,
    image: "/images/destinations/porto-ingles.jpg",
    icon: MapPin,
    experiences: {
      pt: ["Tour Completo pela Ilha do Maio", "Transfers Privados · Aeroporto & Porto"],
      en: ["Complete Maio Island Tour", "Private Transfers · Airport & Port"],
    },
  },
  {
    id: "salinas",
    name: "Salinas de Porto Inglês",
    category: { pt: "Reserva Natural · Sítio Ramsar", en: "Nature Reserve · Ramsar Site" },
    description: {
      pt: "Uma paisagem espelhada de salinas naturais onde ainda se recolhe sal artesanalmente e onde descansam aves migratórias de todo o Atlântico.",
      en: "A remarkable landscape of natural salt pans, where salt is still harvested traditionally and migratory birds find refuge.",
    },
    latitude: 15.155,
    longitude: -23.218889,
    coordinates: `15°09'18"N · 23°13'08"W`,
    image: "/images/destinations/salinas.jpg",
    icon: Waves,
    experiences: {
      pt: ["Tour Completo pela Ilha do Maio"],
      en: ["Complete Maio Island Tour"],
    },
  },
  {
    id: "praia-morro",
    name: "Praia do Morro",
    category: { pt: "Costa Oeste · Areia Dourada", en: "West Coast · Golden Sand" },
    description: {
      pt: "Quilómetros de areia fina e águas azul-turquesa perfeitas para longas caminhadas, mergulhos serenos e desportos náuticos.",
      en: "Kilometres of fine sand and turquoise waters, perfect for long walks, peaceful swims and water sports.",
    },
    latitude: 15.194444,
    longitude: -23.222778,
    coordinates: `15°11'40"N · 23°13'22"W`,
    image: "/images/destinations/praia-morro.jpg",
    icon: Waves,
    experiences: {
      pt: ["Aventura no Mar", "Tour Completo pela Ilha do Maio"],
      en: ["Sea Adventures", "Complete Maio Island Tour"],
    },
  },
  {
    id: "calheta",
    name: "Calheta",
    category: { pt: "Vila Piscatória · Oeste", en: "Fishing Village · West" },
    description: {
      pt: "Aldeia autêntica onde os barcos de pesca regressam com peixe fresco e a hospitalidade maiense brilha em cada esquina.",
      en: "An authentic village where fishing boats return with fresh fish and the warm hospitality of Maio can be felt at every corner.",
    },
    latitude: 15.236667,
    longitude: -23.218056,
    coordinates: `15°14'12"N · 23°13'05"W`,
    image: "/images/destinations/calheta.jpg",
    icon: Navigation,
    experiences: {
      pt: ["Tour Completo pela Ilha do Maio"],
      en: ["Complete Maio Island Tour"],
    },
  },
  {
    id: "morrinho",
    name: "Morrinho",
    category: { pt: "Norte · Aldeia & Dunas", en: "North · Village & Dunes" },
    description: {
      pt: "Ruas de calçada tradicional, casinhas pintadas em tons pastéis e acesso direto às dunas douradas e praias selvagens do norte.",
      en: "Traditional streets, pastel-coloured houses and access to golden dunes and wild northern beaches.",
    },
    latitude: 15.279167,
    longitude: -23.202778,
    coordinates: `15°16'45"N · 23°12'10"W`,
    image: "/images/destinations/morrinho.jpg",
    icon: Mountain,
    experiences: {
      pt: ["Expedição Dunas de Morrinho", "Tour Completo pela Ilha do Maio"],
      en: ["Morrinho Dunes Expedition", "Complete Maio Island Tour"],
    },
  },
  {
    id: "pedro-vaz",
    name: "Pedro Vaz",
    category: { pt: "Costa Leste · Tranquilidade", en: "East Coast · Tranquillity" },
    description: {
      pt: "Pequena comunidade rodeada por paisagens áridas dramáticas e enseadas intocadas onde o silêncio do Atlântico é absoluto.",
      en: "A small community surrounded by dramatic arid landscapes and untouched coves where the Atlantic's tranquillity takes over.",
    },
    latitude: 15.251389,
    longitude: -23.1375,
    coordinates: `15°15'05"N · 23°08'15"W`,
    image: "/images/destinations/pedro-vaz.jpg",
    icon: Waves,
    experiences: {
      pt: ["Tour Completo pela Ilha do Maio"],
      en: ["Complete Maio Island Tour"],
    },
  },
  {
    id: "monte-penoso",
    name: "Monte Penoso",
    category: { pt: "Ponto Mais Alto · 436 m", en: "Highest Point · 436 m" },
    description: {
      pt: "O miradouro natural mais alto da Ilha do Maio, oferecendo panorâmicas de 360 graus sobre o oceano e o mosaico de praias da ilha.",
      en: "The highest natural viewpoint on Maio Island, offering panoramic views over the ocean and the island's beaches.",
    },
    latitude: 15.222778,
    longitude: -23.1625,
    coordinates: `15°13'22"N · 23°09'45"W`,
    image: "/images/destinations/monte-penoso.jpg",
    icon: Mountain,
    experiences: {
      pt: ["Tour Completo pela Ilha do Maio"],
      en: ["Complete Maio Island Tour"],
    },
  },
  {
    id: "alcatraz",
    name: "Alcatraz",
    category: { pt: "Costa Leste · Tradição Rural", en: "East Coast · Rural Traditions" },
    description: {
      pt: "Uma das aldeias mais serenas do leste do Maio, conhecida pelas suas tradições rurais, artesanato e proximidade a praias desertas.",
      en: "One of the most peaceful villages in eastern Maio, known for its rural traditions, crafts and proximity to deserted beaches.",
    },
    latitude: 15.205,
    longitude: -23.131944,
    coordinates: `15°12'18"N · 23°07'55"W`,
    image: "/images/destinations/alcatraz.jpg",
    icon: Bird,
    experiences: {
      pt: ["Tour Completo pela Ilha do Maio"],
      en: ["Complete Maio Island Tour"],
    },
  },
  {
    id: "figueira-da-horta",
    name: "Figueira da Horta",
    category: { pt: "Sul · Vale & Cultura", en: "South · Valley & Culture" },
    description: {
      pt: "Povoação acolhedora no sul da ilha, ponto de passagem para descobertas culturais, gastronomia caseira e pôr do sol dourado.",
      en: "A welcoming settlement in the south of the island, offering cultural discoveries, homemade cuisine and golden sunsets.",
    },
    latitude: 15.154167,
    longitude: -23.161111,
    coordinates: `15°09'15"N · 23°09'40"W`,
    image: "/images/destinations/figueira-da-horta.jpg",
    icon: MapPin,
    experiences: {
      pt: ["Tour Completo pela Ilha do Maio"],
      en: ["Complete Maio Island Tour"],
    },
  },
];

const translations = {
  pt: {
    eyebrow: "GUIA DA ILHA",
    title: "Explore a Ilha do Maio",
    subtitle:
      "Djarmai — como os locais chamam carinhosamente ao Maio — é uma ilha de praias intermináveis, salinas históricas e aldeias acolhedoras. Navegue pelo mapa e planeie o seu roteiro.",
    explore: "Explorar destinos",
    discover: "Descubra Djarmai",
    facts: "Conheça a ilha",
    factsSubtitle: "Tudo o que precisa de saber antes de descobrir o Maio.",
    climate: "Clima Tropical Seco",
    climateText: "Mais de 300 dias de sol por ano e águas entre 22°C e 27°C.",
    air: "Acesso Aéreo",
    airText: "Voos domésticos desde a Praia até ao Aeroporto do Maio.",
    sea: "Acesso Marítimo",
    seaText: "Ligações de ferry entre a Praia e o cais de Porto Inglês.",
    nature: "Reserva da Biosfera",
    natureText: "Biodiversidade costeira e marinha de grande valor natural.",
    mapEyebrow: "EXPLORE NO MAPA",
    mapTitle: "Descubra cada canto do Maio",
    mapSubtitle: "Escolha um destino e comece a explorar.",
    featured: "DESTINO SELECIONADO",
    coordinates: "COORDENADAS",
    related: "Experiências relacionadas",
    visit: "Reservar experiência",
    allEyebrow: "GUIA COMPLETO",
    allTitle: "Todos os destinos",
    allSubtitle: "Nove lugares, nove formas de viver a autenticidade do Maio.",
    explorePlace: "Explorar",
    mapOpen: "Abrir no Google Maps",
    previous: "Anterior",
    next: "Seguinte",
    ctaTitle: "A Ilha do Maio espera por si",
    ctaText: "Descubra praias, aldeias, paisagens e experiências inesquecíveis com a J&Tour.",
    ctaButton: "Planear a minha viagem",
  },
  en: {
    eyebrow: "ISLAND GUIDE",
    title: "Explore Maio Island",
    subtitle:
      "Djarmai — the affectionate name locals use for Maio — is an island of endless beaches, historic salt pans and welcoming villages. Explore the map and plan your itinerary.",
    explore: "Explore destinations",
    discover: "Discover Djarmai",
    facts: "Discover the island",
    factsSubtitle: "Everything you need to know before exploring Maio.",
    climate: "Dry Tropical Climate",
    climateText: "More than 300 sunny days a year and sea temperatures between 22°C and 27°C.",
    air: "Air Access",
    airText: "Domestic flights from Praia to Maio Airport.",
    sea: "Sea Access",
    seaText: "Ferry connections between Praia and Porto Inglês harbour.",
    nature: "Natural Heritage",
    natureText: "Outstanding coastal and marine biodiversity.",
    mapEyebrow: "EXPLORE THE MAP",
    mapTitle: "Discover every corner of Maio",
    mapSubtitle: "Choose a destination and start exploring.",
    featured: "SELECTED DESTINATION",
    coordinates: "COORDINATES",
    related: "Related experiences",
    visit: "Book an experience",
    allEyebrow: "COMPLETE GUIDE",
    allTitle: "All destinations",
    allSubtitle: "Nine places, nine ways to experience the authenticity of Maio.",
    explorePlace: "Explore",
    mapOpen: "Open in Google Maps",
    previous: "Previous",
    next: "Next",
    ctaTitle: "Maio Island is waiting for you",
    ctaText: "Discover beaches, villages, landscapes and unforgettable experiences with J&Tour.",
    ctaButton: "Plan my trip",
  },
};

export default function IslandGuidePage() {
  const [language, setLanguage] = useState<Language>("pt");
  const [selected, setSelected] = useState(0);

  const t = translations[language];
  const destination = destinations[selected];

  const googleMapsLink = `https://www.google.com/maps/search/?api=1&query=${destination.latitude},${destination.longitude}`;

  const mapUrl = `https://maps.google.com/maps?q=${destination.latitude},${destination.longitude}&z=13&output=embed`;

  function previous() {
    setSelected((current) =>
      current === 0 ? destinations.length - 1 : current - 1
    );
  }

  function next() {
    setSelected((current) =>
      current === destinations.length - 1 ? 0 : current + 1
    );
  }

  function selectDestination(index: number) {
    setSelected(index);
  }

  return (
    <main className="overflow-x-clip bg-[#fafaf7] text-[#103d32]">

      {/* LANGUAGE SELECTOR */}
      <div className="fixed right-3 top-24 z-40 flex items-center gap-1 rounded-full border border-white/30 bg-[#103d32]/95 p-1 shadow-lg backdrop-blur-md sm:right-6">
        <button
          onClick={() => setLanguage("pt")}
          aria-label="Português"
          aria-pressed={language === "pt"}
          className={`rounded-full px-3 py-2 text-[10px] font-bold ${
            language === "pt"
              ? "bg-[#d8bd55] text-[#103d32]"
              : "text-white"
          }`}
        >
          PT
        </button>
        <button
          onClick={() => setLanguage("en")}
          aria-label="English"
          aria-pressed={language === "en"}
          className={`rounded-full px-3 py-2 text-[10px] font-bold ${
            language === "en"
              ? "bg-[#d8bd55] text-[#103d32]"
              : "text-white"
          }`}
        >
          EN
        </button>
      </div>

      {/* HERO */}
      <section className="relative isolate flex min-h-[590px] items-center overflow-hidden bg-[#103d32] sm:min-h-[680px] lg:min-h-[760px]">
        <Image
          src="/images/hero/explora-maio.jpg"
          alt="Paisagem da Ilha do Maio"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#071e19]/90 via-[#071e19]/60 to-[#071e19]/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071e19]/60 via-transparent to-[#071e19]/10" />

        <div className="relative z-10 mx-auto w-full max-w-[1400px] px-5 pb-20 pt-32 sm:px-8 sm:pb-24 lg:px-14">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-2 text-[9px] font-bold uppercase tracking-[0.2em] text-[#e7d38a] backdrop-blur-md sm:px-4 sm:text-[10px]">
              <Compass size={14} />
              {t.eyebrow}
            </span>

            <h1 className="mt-7 max-w-3xl font-serif text-[clamp(2.9rem,10vw,6rem)] font-semibold leading-[0.98] tracking-tight text-white">
              {language === "pt" ? (
                <>
                  Explore a
                  <br />
                  <span className="italic text-[#d8bd55]">Ilha do Maio</span>
                </>
              ) : (
                <>
                  Explore
                  <br />
                  <span className="italic text-[#d8bd55]">Maio Island</span>
                </>
              )}
            </h1>

            <p className="mt-6 max-w-xl text-[13px] leading-7 text-white/80 sm:text-base sm:leading-8">
              {t.subtitle}
            </p>

            <div className="mt-8 flex flex-col gap-3 min-[430px]:flex-row">
              <a
                href="#destinos"
                className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-[#d8bd55] px-6 py-3.5 text-[10px] font-bold uppercase tracking-wider text-[#103d32] transition hover:bg-white sm:px-7"
              >
                {t.explore}
                <ArrowRight size={16} />
              </a>

              <a
                href="#mapa"
                className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-white/35 bg-white/10 px-6 py-3.5 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-sm transition hover:bg-white/20 sm:px-7"
              >
                <MapPin size={15} />
                {t.discover}
              </a>
            </div>
          </motion.div>

          <div className="absolute bottom-6 left-5 flex items-center gap-3 text-[9px] font-bold uppercase tracking-[0.18em] text-white/65 sm:bottom-9 sm:left-8 sm:text-[10px] lg:left-14">
            <span className="h-px w-8 bg-[#d8bd55]" />
            15°13&apos;N · 23°10&apos;W
          </div>
        </div>
      </section>

      {/* INFORMATION */}
      <section className="px-5 py-14 sm:px-8 sm:py-20 lg:px-14 lg:py-24">
        <div className="mx-auto max-w-[1300px]">
          <div className="mb-8 max-w-2xl sm:mb-12">
            <span className="text-[9px] font-bold uppercase tracking-[0.22em] text-[#b58b35] sm:text-[10px]">
              {t.facts}
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight sm:text-4xl md:text-5xl">
              {t.facts}
              <span className="text-[#b58b35]">.</span>
            </h2>
            <p className="mt-3 text-xs leading-6 text-[#78847d] sm:text-sm sm:leading-7">
              {t.factsSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {[
              { icon: Sun, title: t.climate, text: t.climateText },
              { icon: Plane, title: t.air, text: t.airText },
              { icon: Ship, title: t.sea, text: t.seaText },
              { icon: Globe2, title: t.nature, text: t.natureText },
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.article
                  key={item.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.06 }}
                  className="rounded-2xl border border-[#103d32]/10 bg-white p-4 sm:p-6"
                >
                  <div className="flex size-10 items-center justify-center rounded-xl bg-[#103d32]/5 text-[#b58b35] sm:size-12">
                    <Icon size={20} />
                  </div>
                  <h3 className="mt-4 font-serif text-sm font-semibold leading-snug sm:mt-5 sm:text-lg">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[10px] leading-5 text-[#89948d] sm:text-xs sm:leading-6">
                    {item.text}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* MAP AND DESTINATIONS */}
      <section
        id="mapa"
        className="bg-[#103d32] px-5 py-14 text-white sm:px-8 sm:py-20 lg:px-14 lg:py-24"
      >
        <div className="mx-auto max-w-[1300px]">
          <div className="mb-8 sm:mb-12">
            <span className="text-[9px] font-bold uppercase tracking-[0.22em] text-[#d8bd55] sm:text-[10px]">
              {t.mapEyebrow}
            </span>
            <h2 className="mt-3 max-w-2xl font-serif text-3xl font-semibold leading-tight sm:text-4xl md:text-5xl">
              {t.mapTitle}
            </h2>
            <p className="mt-3 text-xs leading-6 text-white/60 sm:text-sm sm:leading-7">
              {t.mapSubtitle}
            </p>
          </div>

          {/* DESTINATION SELECTOR - HORIZONTAL ON MOBILE */}
          <div className="-mx-5 mb-5 overflow-x-auto px-5 pb-3 sm:mx-0 sm:px-0">
            <div className="flex w-max gap-2 sm:w-full sm:flex-wrap">
              {destinations.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectDestination(index)}
                  aria-pressed={selected === index}
                  className={`flex min-h-10 shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-[10px] font-bold transition ${
                    selected === index
                      ? "border-[#d8bd55] bg-[#d8bd55] text-[#103d32]"
                      : "border-white/15 bg-white/[0.04] text-white/70 hover:border-white/40 hover:text-white"
                  }`}
                >
                  <span className="opacity-60">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {item.name}
                </button>
              ))}
            </div>
          </div>

          {/* MAP */}
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5 sm:rounded-3xl">
            <div className="relative h-[300px] w-full sm:h-[400px] lg:h-[490px]">
              <iframe
                key={destination.id}
                title={`Mapa de ${destination.name}`}
                src={mapUrl}
                className="absolute inset-0 h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />

              <a
                href={googleMapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-3 left-3 inline-flex min-h-10 items-center gap-2 rounded-full bg-[#103d32]/95 px-4 py-2.5 text-[9px] font-bold uppercase tracking-wider text-white shadow-lg backdrop-blur-md transition hover:bg-[#d8bd55] hover:text-[#103d32] sm:bottom-5 sm:left-5 sm:text-[10px]"
              >
                <Navigation size={13} />
                {t.mapOpen}
                <ArrowUpRight size={13} />
              </a>
            </div>
          </div>

          {/* SELECTED DESTINATION */}
          <AnimatePresence mode="wait">
            <motion.article
              key={destination.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="mt-5 grid overflow-hidden rounded-2xl border border-white/10 bg-white/[0.05] md:grid-cols-[0.9fr_1.1fr] md:rounded-3xl"
            >
              <div className="relative h-[230px] sm:h-[320px] md:h-full md:min-h-[390px]">
                <Image
                  src={destination.image}
                  alt={destination.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 45vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071e19]/50 to-transparent" />
                <span className="absolute bottom-4 left-4 rounded-full border border-white/30 bg-black/20 px-3 py-2 text-[9px] font-bold uppercase tracking-wider text-white backdrop-blur-md sm:bottom-5 sm:left-5">
                  {destination.category[language]}
                </span>
              </div>

              <div className="flex flex-col justify-center p-5 sm:p-8 lg:p-10">
                <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#d8bd55]">
                  {t.featured}
                </span>

                <h3 className="mt-3 font-serif text-2xl font-semibold sm:text-3xl lg:text-4xl">
                  {destination.name}
                </h3>

                <p className="mt-4 text-xs leading-6 text-white/65 sm:text-sm sm:leading-7">
                  {destination.description[language]}
                </p>

                <div className="mt-5 flex items-start gap-3 border-t border-white/10 pt-5">
                  <MapPin size={16} className="mt-0.5 shrink-0 text-[#d8bd55]" />
                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-wider text-white/40">
                      {t.coordinates}
                    </p>
                    <p className="mt-1 text-xs font-semibold tracking-wide text-white/85">
                      {destination.coordinates}
                    </p>
                  </div>
                </div>

                <div className="mt-5">
                  <p className="mb-3 text-[9px] font-bold uppercase tracking-wider text-[#d8bd55]">
                    {t.related}
                  </p>
                  <div className="space-y-2">
                    {destination.experiences[language].map((experience) => (
                      <div
                        key={experience}
                        className="flex items-start gap-2 text-[11px] leading-5 text-white/75 sm:text-xs"
                      >
                        <CheckCircle2
                          size={14}
                          className="mt-0.5 shrink-0 text-[#d8bd55]"
                        />
                        {experience}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-7 flex flex-col gap-3 min-[430px]:flex-row">
                  <Link
                    href="/booking"
                    className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-[#d8bd55] px-6 py-3.5 text-[10px] font-bold uppercase tracking-wider text-[#103d32] transition hover:bg-white"
                  >
                    {t.visit}
                    <ArrowUpRight size={15} />
                  </Link>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={previous}
                      aria-label={t.previous}
                      className="flex size-12 items-center justify-center rounded-full border border-white/20 transition hover:bg-white/10"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button
                      type="button"
                      onClick={next}
                      aria-label={t.next}
                      className="flex size-12 items-center justify-center rounded-full border border-white/20 transition hover:bg-white/10"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </div>
                </div>
              </div>
            </motion.article>
          </AnimatePresence>

          <div className="mt-5 flex items-center justify-between text-[10px] text-white/50">
            <span>{String(selected + 1).padStart(2, "0")} / 09</span>
            <div className="flex gap-1.5">
              {destinations.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectDestination(index)}
                  aria-label={`Selecionar ${item.name}`}
                  aria-pressed={selected === index}
                  className={`h-1.5 rounded-full transition-all ${
                    selected === index
                      ? "w-7 bg-[#d8bd55]"
                      : "w-1.5 bg-white/30"
                  }`}
                />
              ))}
            </div>
            <span>MAIO · CV</span>
          </div>
        </div>
      </section>

      {/* ALL DESTINATIONS */}
      <section
        id="destinos"
        className="px-5 py-14 sm:px-8 sm:py-20 lg:px-14 lg:py-24"
      >
        <div className="mx-auto max-w-[1300px]">
          <div className="mb-8 max-w-2xl sm:mb-12">
            <span className="text-[9px] font-bold uppercase tracking-[0.22em] text-[#b58b35] sm:text-[10px]">
              {t.allEyebrow}
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold sm:text-4xl md:text-5xl">
              {t.allTitle}
            </h2>
            <p className="mt-3 text-xs leading-6 text-[#89948d] sm:text-sm sm:leading-7">
              {t.allSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {destinations.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.4, delay: (index % 3) * 0.06 }}
                  className="group overflow-hidden rounded-2xl border border-[#103d32]/10 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#103d32]/10"
                >
                  <button
                    type="button"
                    onClick={() => {
                      selectDestination(index);
                      document.getElementById("mapa")?.scrollIntoView({
                        behavior: "smooth",
                      });
                    }}
                    className="relative block h-[210px] w-full overflow-hidden bg-[#103d32] text-left sm:h-[190px] lg:h-[225px]"
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 480px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#071e19]/75 via-transparent to-transparent" />

                    <span className="absolute left-4 top-4 flex size-9 items-center justify-center rounded-full border border-white/30 bg-black/20 text-white backdrop-blur-md">
                      <Icon size={15} />
                    </span>

                    <span className="absolute bottom-4 left-4 right-4 text-[9px] font-bold uppercase tracking-[0.16em] text-[#e8d48a]">
                      {item.category[language]}
                    </span>

                    <span className="absolute bottom-3 right-3 flex size-9 items-center justify-center rounded-full bg-[#d8bd55] text-[#103d32] transition group-hover:rotate-45">
                      <ArrowUpRight size={16} />
                    </span>
                  </button>

                  <div className="p-4 sm:p-5">
                    <h3 className="font-serif text-lg font-semibold sm:text-xl">
                      {item.name}
                    </h3>

                    <p className="mt-2 line-clamp-3 text-[11px] leading-6 text-[#89948d] sm:text-xs">
                      {item.description[language]}
                    </p>

                    <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#103d32]/10 pt-4">
                      <span className="min-w-0 truncate text-[9px] text-[#a0aaa3]">
                        {item.coordinates}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          selectDestination(index);
                          document.getElementById("mapa")?.scrollIntoView({
                            behavior: "smooth",
                          });
                        }}
                        className="inline-flex shrink-0 items-center gap-1.5 text-[9px] font-bold uppercase tracking-wider text-[#103d32] hover:text-[#b58b35]"
                      >
                        {t.explorePlace}
                        <ArrowRight size={12} />
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-[#d8bd55] px-5 py-14 sm:px-8 sm:py-20 lg:px-14 lg:py-24">
        <div className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full border border-[#103d32]/10 sm:size-96" />
        <div className="pointer-events-none absolute -right-10 -top-10 size-56 rounded-full border border-[#103d32]/10 sm:size-72" />

        <div className="relative mx-auto flex max-w-[1300px] flex-col gap-7 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.2em] text-[#103d32]/65 sm:text-[10px]">
              <Sparkles size={14} />
              J&Tour · Ilha do Maio
            </span>
            <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight sm:text-4xl md:text-5xl">
              {t.ctaTitle}
            </h2>
            <p className="mt-3 max-w-xl text-xs leading-6 text-[#103d32]/70 sm:text-sm sm:leading-7">
              {t.ctaText}
            </p>
          </div>

          <Link
            href="/booking"
            className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-[#103d32] px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-white transition hover:bg-white hover:text-[#103d32] sm:px-7"
          >
            {t.ctaButton}
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <FinalCTA />
    </main>
  );
}
