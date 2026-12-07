"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  Clock,
  Compass,
  ExternalLink,
  Layers,
  MapPin,
  Mountain,
  Navigation,
  Sun,
  Waves,
} from "lucide-react";

import { useLanguage } from "@/src/app/context/LanguageContext";

type ZoneId = "all" | "west" | "north" | "east" | "south";

type IslandSpot = {
  id: string;
  zone: Exclude<ZoneId, "all">;
  name: string;
  subtitlePt: string;
  subtitleEn: string;
  descPt: string;
  descEn: string;
  lat: number;
  lng: number;
  zoom: number;
  driveTime: string;
  tagPt: string;
  tagEn: string;
  image: string;
};

const IMAGES = {
  hero: "/images/hero/story-maio.jpg",
  turtles: "/images/experiences/tartarugas.jpg",
};

const ISLAND_SPOTS: IslandSpot[] = [
  {
    id: "porto-ingles",
    zone: "west",
    name: "Vila do Maio (Porto Inglês)",
    subtitlePt: "Capital histórica & Praia da Rotcha",
    subtitleEn: "Historic capital & Rotcha Beach",
    descPt:
      "Centro acolhedor da ilha com o Forte de São José, arquitetura colonial colorida, porto pesqueiro e praias calmas ao pôr do sol.",
    descEn:
      "Welcoming island capital featuring São José Fort, colorful colonial streets, fishing harbour and calm sunset beaches.",
    lat: 15.1386,
    lng: -23.2102,
    zoom: 14,
    driveTime: "5 min",
    tagPt: "Cultura & Praia",
    tagEn: "Culture & Beach",
    image: IMAGES.hero,
  },
  {
    id: "salinas",
    zone: "west",
    name: "Salinas de Porto Inglês",
    subtitlePt: "Espelhos naturais & aves migratórias",
    subtitleEn: "Natural salt flats & migratory birds",
    descPt:
      "Paisagem protegida onde a extração artesanal de sal se cruza com um dos habitats mais importantes para aves costeiras de Cabo Verde.",
    descEn:
      "Protected wetland where artisanal salt harvesting meets one of Cabo Verde's key habitats for migratory shorebirds.",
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
    subtitlePt: "Areia infinita & ninhos de tartarugas",
    subtitleEn: "Endless sand & turtle nesting",
    descPt:
      "Uma das praias mais extensas do Maio, com águas azul-turquesa de dia e zona sagrada de nidificação durante a noite.",
    descEn:
      "One of Maio's longest white-sand beaches with turquoise waters by day and sacred sea-turtle nesting grounds at night.",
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
    subtitlePt: "Vila piscatória & floresta de acácias",
    subtitleEn: "Fishing village & acacia forest",
    descPt:
      "Aldeia costeira serena rodeada pelo maior pulmão verde da ilha, ideal para sentir o ritmo autêntico da vida maiense.",
    descEn:
      "Peaceful coastal village bordered by Maio's largest green forest belt, ideal to feel authentic island life.",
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
    subtitlePt: "Dunas douradas & costa selvagem",
    subtitleEn: "Golden dunes & wild coastline",
    descPt:
      "Extensas dunas moldadas pelos ventos alísios e praias quase desertas onde o silêncio do Atlântico domina o horizonte.",
    descEn:
      "Sweeping dunes sculpted by trade winds and secluded beaches where the Atlantic horizon stretches endlessly.",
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
    subtitlePt: "Costa leste & miradouro a 436 m",
    subtitleEn: "East coast & 436 m summit",
    descPt:
      "Vista panorâmica de 360 graus sobre toda a ilha a partir do Monte Penoso, descendo até às enseadas tranquilas de Pedro Vaz.",
    descEn:
      "360-degree panoramic island views from Monte Penoso descending towards the quiet coves of Pedro Vaz.",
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
    subtitlePt: "Lagoas costeiras & sul rural",
    subtitleEn: "Coastal lagoons & rural south",
    descPt:
      "Paisagens rurais tradicionais, ribeiras sazonais e praias isoladas no sul-sudeste perfeitas para quem procura paz absoluta.",
    descEn:
      "Traditional rural landscapes, seasonal valleys and secluded southeastern beaches perfect for pure tranquility.",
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

  const mapUrl = `https://maps.google.com/maps?q=${selectedSpot.lat},${selectedSpot.lng}&z=${selectedSpot.zoom}&t=${
    mapType === "satellite" ? "k" : "m"
  }&hl=${isEn ? "en" : "pt"}&output=embed`;

  return (
    <main className="min-h-screen bg-[#f5f1e7] text-[#103d32]">
      {/* HERO ÚNICO: SPLIT EDITORIAL COM CARTÃO DE COORDENADAS */}
      <section className="relative overflow-hidden bg-[#103d32] px-5 pb-16 pt-28 text-white sm:px-6 md:px-10 md:pb-20 md:pt-36">
        <div className="pointer-events-none absolute -right-24 top-10 h-96 w-96 rounded-full bg-[#d8bd55]/10 blur-[130px]" />

        <div className="relative mx-auto grid max-w-[1440px] items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#d8bd55]/35 bg-white/[0.06] px-4 py-1.5">
              <Compass size={14} className="text-[#d8bd55]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#ebd477]">
                {isEn ? "UNESCO Biosphere Reserve" : "Reserva da Biosfera UNESCO"}
              </span>
            </div>

            <h1 className="mt-5 font-serif text-4xl font-bold leading-[1.08] sm:text-5xl md:text-6xl">
              {isEn ? "Explore every corner of " : "Explore cada canto da "}
              <span className="italic font-normal text-[#d8bd55]">
                {isEn ? "Maio Island" : "Ilha do Maio"}
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
              {isEn
                ? "269 km² of golden dunes, wild Atlantic bays, salt flats and serene coastal villages. Select a region below to locate it on Google Maps."
                : "269 km² de dunas douradas, baías atlânticas selvagens, salinas naturais e vilas costeiras serenas. Escolha um ponto para explorar no mapa."}
            </p>

            {/* 3 Micro-métricas da ilha */}
            <div className="mt-8 grid max-w-lg grid-cols-3 gap-3">
              {[
                { icon: Waves, val: "38+ km", lbl: isEn ? "Beaches" : "De praias" },
                { icon: Mountain, val: "436 m", lbl: "Monte Penoso" },
                { icon: Sun, val: "350+", lbl: isEn ? "Sunny days" : "Dias de sol" },
              ].map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.lbl}
                    className="rounded-2xl border border-white/10 bg-white/[0.05] p-3.5 backdrop-blur-sm"
                  >
                    <Icon size={16} className="text-[#d8bd55]" />
                    <p className="mt-2 font-serif text-xl font-bold text-white">
                      {stat.val}
                    </p>
                    <p className="text-[11px] text-white/65">{stat.lbl}</p>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Imagem emoldurada do Hero */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="relative"
          >
            <div className="relative h-72 overflow-hidden rounded-3xl border border-white/15 shadow-2xl sm:h-88">
              <Image
                src={IMAGES.hero}
                alt="Paisagem da Ilha do Maio"
                fill
                sizes="(max-width: 640px) 100vw, 700px"
                className="size-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08241d]/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl border border-white/15 bg-[#0a2a22]/85 px-4 py-3 backdrop-blur-md">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-[#d8bd55]">
                    15°13&apos;N · 23°10&apos;W
                  </p>
                  <p className="text-xs font-semibold text-white">
                    {isEn ? "Sotavento Islands · Cabo Verde" : "Ilhas de Sotavento · Cabo Verde"}
                  </p>
                </div>
                <Link
                  href="/experiences"
                  className="inline-flex items-center gap-1 rounded-full bg-[#d8bd55] px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-[#103d32] transition hover:bg-[#ebd477]"
                >
                  <span>{isEn ? "Tours" : "Tours"}</span>
                  <ArrowUpRight size={13} />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECÇÃO INTERATIVA: FILTRO POR ZONAS + GOOGLE MAPS SINCRONIZADO */}
      <section className="mx-auto max-w-[1440px] px-5 py-14 sm:px-6 md:px-10 md:py-20">
        {/* Filtros de região */}
        <div className="mb-8 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] sm:flex-wrap">
          {zones.map((z) => {
            const active = zone === z.id;
            return (
              <button
                key={z.id}
                type="button"
                onClick={() => setZone(z.id)}
                className={`shrink-0 rounded-full border px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-all ${
                  active
                    ? "border-[#103d32] bg-[#103d32] text-white shadow-md"
                    : "border-[#103d32]/15 bg-white text-[#103d32]/75 hover:border-[#d8bd55]"
                }`}
              >
                {z.label}
              </button>
            );
          })}
        </div>

        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          {/* LISTA DE DESTINOS COM ENTRADA/SAÍDA */}
          <div className="space-y-4">
            <AnimatePresence mode="popLayout">
              {visibleSpots.map((spot) => {
                const isSelected = selectedSpot.id === spot.id;
                return (
                  <motion.article
                    key={spot.id}
                    layout
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 16 }}
                    transition={{ duration: 0.3 }}
                    onClick={() => setSelectedSpot(spot)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedSpot(spot);
                      }
                    }}
                    className={`group cursor-pointer rounded-2xl border p-5 transition-all duration-300 ${
                      isSelected
                        ? "border-[#d8bd55] bg-white shadow-lg ring-2 ring-[#d8bd55]/40"
                        : "border-[#103d32]/10 bg-white/80 hover:border-[#d8bd55]/60 hover:bg-white"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="inline-block rounded-full bg-[#103d32]/8 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#a68b36]">
                          {isEn ? spot.tagEn : spot.tagPt}
                        </span>
                        <h2 className="mt-2 font-serif text-xl font-bold text-[#103d32]">
                          {spot.name}
                        </h2>
                        <p className="text-xs font-semibold text-[#2d6a4f]">
                          {isEn ? spot.subtitleEn : spot.subtitlePt}
                        </p>
                      </div>

                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#faf7f0] px-3 py-1 text-[11px] font-semibold text-[#103d32]/75">
                        <Clock size={12} className="text-[#a68b36]" />
                        {spot.driveTime}
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[#5c6b63]">
                      {isEn ? spot.descEn : spot.descPt}
                    </p>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </div>

          {/* GOOGLE MAPS FIXO NO DESKTOP */}
          <div className="lg:sticky lg:top-28">
            <div className="overflow-hidden rounded-3xl border border-[#103d32]/15 bg-white shadow-xl">
              <div className="relative h-[380px] bg-[#e5e3df] sm:h-[460px]">
                <iframe
                  key={`${selectedSpot.id}-${mapType}-${language}`}
                  title={`Google Maps - ${selectedSpot.name}`}
                  src={mapUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="size-full border-0"
                  allowFullScreen
                />

                <div className="absolute right-3 top-3 z-10 inline-flex rounded-full border border-[#103d32]/15 bg-white/95 p-1 text-[11px] font-semibold shadow-md backdrop-blur-md">
                  <button
                    type="button"
                    onClick={() => setMapType("satellite")}
                    className={`inline-flex items-center gap-1 rounded-full px-3 py-1 transition ${
                      mapType === "satellite"
                        ? "bg-[#103d32] text-white"
                        : "text-[#103d32]/70"
                    }`}
                  >
                    <Layers size={12} />
                    <span>{isEn ? "Satellite" : "Satélite"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setMapType("roadmap")}
                    className={`inline-flex items-center gap-1 rounded-full px-3 py-1 transition ${
                      mapType === "roadmap"
                        ? "bg-[#103d32] text-white"
                        : "text-[#103d32]/70"
                    }`}
                  >
                    <MapPin size={12} />
                    <span>{isEn ? "Map" : "Mapa"}</span>
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#103d32]/10 p-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#a68b36]">
                    {selectedSpot.lat.toFixed(4)}° N · {Math.abs(selectedSpot.lng).toFixed(4)}° W
                  </p>
                  <p className="font-serif text-lg font-bold text-[#103d32]">
                    {selectedSpot.name}
                  </p>
                </div>

                <div className="flex gap-2">
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${selectedSpot.lat},${selectedSpot.lng}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#103d32]/20 px-4 py-2.5 text-xs font-bold text-[#103d32] transition hover:bg-[#faf7f0]"
                  >
                    <Navigation size={13} />
                    <span>GPS</span>
                    <ExternalLink size={12} />
                  </a>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#103d32] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#d8bd55] hover:text-[#103d32]"
                  >
                    <span>{isEn ? "Visit with us" : "Visitar connosco"}</span>
                    <ArrowUpRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}