"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  CalendarCheck,
  Layers,
  MapPin,
} from "lucide-react";

import { homeContent } from "@/src/data/home";
import { useLanguage } from "@/src/app/context/LanguageContext";

type MapSpot = {
  id: string;
  name: string;
  description: string;
  lat: number;
  lng: number;
  zoom: number;
  categoryPt: string;
  categoryEn: string;
  image?: string;
};

type GoogleMapType = "satellite" | "roadmap";

function normalizeText(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

const MAIO_SPOTS = [
  {
    id: "porto-ingles",
    name: "Vila do Maio (Porto Inglês)",
    subtitlePt: "Capital histórica, Forte de São José & Praia da Rotcha.",
    subtitleEn: "Historic capital, São José Fort & Rotcha Beach.",
    lat: 15.1386,
    lng: -23.2102,
    zoom: 14,
    categoryPt: "Cultura & Praia",
    categoryEn: "Culture & Beach",
  },
  {
    id: "salinas",
    name: "Salinas de Porto Inglês",
    subtitlePt: "Área protegida com salinas naturais e aves migratórias.",
    subtitleEn: "Protected wetland with salt flats and migratory birds.",
    lat: 15.1515,
    lng: -23.217,
    zoom: 14,
    categoryPt: "Reserva Natural",
    categoryEn: "Nature Reserve",
  },
  {
    id: "morro",
    name: "Morro",
    subtitlePt: "Extensa praia de areia branca e desova de tartarugas.",
    subtitleEn: "Long white-sand beach and turtle nesting site.",
    lat: 15.1833,
    lng: -23.2333,
    zoom: 14,
    categoryPt: "Praia & Tartarugas",
    categoryEn: "Beach & Turtles",
  },
  {
    id: "calheta",
    name: "Calheta",
    subtitlePt: "Vila piscatória tranquila junto ao perímetro florestal.",
    subtitleEn: "Peaceful fishing village beside the forest reserve.",
    lat: 15.2296,
    lng: -23.2141,
    zoom: 14,
    categoryPt: "Vila Costeira",
    categoryEn: "Coastal Village",
  },
  {
    id: "terras-salgadas",
    name: "Terras Salgadas",
    subtitlePt: "Dunas douradas e paisagens selvagens no norte da ilha.",
    subtitleEn: "Golden dunes and wild landscapes in the north.",
    lat: 15.308,
    lng: -23.168,
    zoom: 13,
    categoryPt: "Reserva Natural",
    categoryEn: "Nature Reserve",
  },
  {
    id: "monte-penoso",
    name: "Monte Penoso",
    subtitlePt: "Ponto mais alto do Maio (436 m) com vista panorâmica.",
    subtitleEn: "Maio's highest peak (436 m) with panoramic views.",
    lat: 15.215,
    lng: -23.148,
    zoom: 14,
    categoryPt: "Miradouro",
    categoryEn: "Viewpoint",
  },
  {
    id: "pedro-vaz",
    name: "Pedro Vaz",
    subtitlePt: "Costa atlântica intocada e pequenas baías naturais.",
    subtitleEn: "Untouched Atlantic coast and natural coves.",
    lat: 15.242,
    lng: -23.112,
    zoom: 14,
    categoryPt: "Costa Leste",
    categoryEn: "East Coast",
  },
  {
    id: "barreiro",
    name: "Barreiro",
    subtitlePt: "Vila tradicional, lagoas costeiras e natureza rural.",
    subtitleEn: "Traditional village, coastal lagoons and rural charm.",
    lat: 15.133,
    lng: -23.168,
    zoom: 14,
    categoryPt: "Parque Natural",
    categoryEn: "Natural Park",
  },
] as const;

function matchSpotCoordinates(name: string, index: number) {
  const n = normalizeText(name);
  if (n.includes("salina")) return MAIO_SPOTS[1];
  if (
    n.includes("porto") ||
    n.includes("vila") ||
    n.includes("rotcha") ||
    n.includes("ponta preta")
  )
    return MAIO_SPOTS[0];
  if (n.includes("morro")) return MAIO_SPOTS[2];
  if (n.includes("calheta") || n.includes("florest")) return MAIO_SPOTS[3];
  if (
    n.includes("terras") ||
    n.includes("santana") ||
    n.includes("duna") ||
    n.includes("morrinho") ||
    n.includes("norte")
  )
    return MAIO_SPOTS[4];
  if (n.includes("penoso") || n.includes("monte")) return MAIO_SPOTS[5];
  if (n.includes("pedro") || n.includes("alcatraz") || n.includes("goncalo"))
    return MAIO_SPOTS[6];
  if (n.includes("barreiro") || n.includes("figueira") || n.includes("lagoa"))
    return MAIO_SPOTS[7];

  return MAIO_SPOTS[index % MAIO_SPOTS.length];
}

export default function DestinationsSection() {
  const { language } = useLanguage();
  const isEnglish = language === "en";
  const content = homeContent[language].destinations;

  const spots = useMemo<MapSpot[]>(() => {
    const overviewSpot: MapSpot = {
      id: "ilha-maio",
      name: isEnglish ? "Maio Island (Overview)" : "Ilha do Maio (Vista Geral)",
      description: isEnglish
        ? "Explore beaches, salt flats, dunes and coastal villages across Maio Island"
        : "Explore praias, salinas, dunas e vilas costeiras por toda a Ilha do Maio",
      lat: 15.215,
      lng: -23.165,
      zoom: 11,
      categoryPt: "Ilha Completa",
      categoryEn: "Full Island",
    };

    const matchedIds = new Set<string>();

    const featuredSpots: MapSpot[] = content.locations.map((loc, idx) => {
      const base = matchSpotCoordinates(loc.name, idx);
      matchedIds.add(base.id);
      return {
        id: base.id,
        name: loc.name,
        description: loc.description,
        lat: base.lat,
        lng: base.lng,
        zoom: base.zoom,
        categoryPt: base.categoryPt,
        categoryEn: base.categoryEn,
        image: loc.image,
      };
    });

    const extraSpots: MapSpot[] = MAIO_SPOTS.filter(
      (spot) => !matchedIds.has(spot.id)
    ).map((spot) => ({
      id: spot.id,
      name: spot.name,
      description: isEnglish ? spot.subtitleEn : spot.subtitlePt,
      lat: spot.lat,
      lng: spot.lng,
      zoom: spot.zoom,
      categoryPt: spot.categoryPt,
      categoryEn: spot.categoryEn,
    }));

    return [overviewSpot, ...featuredSpots, ...extraSpots];
  }, [content.locations, isEnglish]);

  const [selectedId, setSelectedId] = useState<string>("ilha-maio");
  const [mapType, setMapType] = useState<GoogleMapType>("satellite");

  const activeSpot = spots.find((s) => s.id === selectedId) ?? spots[0];

  const googleMapsEmbedUrl = `https://maps.google.com/maps?q=${activeSpot.lat},${activeSpot.lng}&z=${activeSpot.zoom}&t=${
    mapType === "satellite" ? "k" : "m"
  }&hl=${isEnglish ? "en" : "pt"}&output=embed`;


  return (
    <section className=" bg-white px-6 py-24 md:px-35">
      <div className="mx-auto max-w-[1460px]">
        {/* HEADER (com flex-col / md:flex-row corrigido) */}
        <div className="mb-10 flex flex-col gap-6 md:mb-12 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#d8bd55]">
              <span className="h-2 w-12 bg-[[#d8bd55]" />
              {content.eyebrow}
            </span>

            <h2 className="mt-4 font-serif text-4xl font-bold leading-tight tracking-tight text-[#123D2F] md:text-5xl lg:text-[54px]">
              {content.title}
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-[#64756B] md:text-base">
              {content.description}
            </p>
          </div>

          <Link
            href="/destinations"
            className="group inline-flex w-fit shrink-0 items-center gap-3 rounded-full bg-[#123D2F] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-md shadow-[#123D2F]/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#245C43] hover:shadow-lg"
          >
            <span>{content.button}</span>
            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>

        {/* CARTÃO PRINCIPAL DO GOOGLE MAPS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="overflow-hidden rounded-[28px]  bg-white "
        >
          {/* ÁREA DO MAPA */}
          <div className="relative h-[380px] w-full bg-[#EDF2EF] sm:h-[460px] lg:h-[520px]">
            <iframe
              key={`${activeSpot.id}-${mapType}-${language}`}
              title={`Google Maps - ${activeSpot.name}`}
              src={googleMapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 size-full border-0"
              allowFullScreen
            />

            {/* SELETOR FLUTUANTE DE VISTA (canto superior direito para não sobrepor a caixa do Google Maps) */}
            <div className="absolute right-3.5 top-3.5 z-10 inline-flex rounded-full border border-[#DCE8DF] bg-white/95 p-1 text-[11px] font-semibold shadow-lg backdrop-blur-md">
              <button
                type="button"
                onClick={() => setMapType("satellite")}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 transition-all ${
                  mapType === "satellite"
                    ? "bg-[#123D2F] text-white shadow-xs"
                    : "text-[#52665A] hover:text-[#123D2F]"
                }`}
              >
                <Layers size={12} />
                <span>{isEnglish ? "Satellite" : "Satélite"}</span>
              </button>
              <button
                type="button"
                onClick={() => setMapType("roadmap")}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 transition-all ${
                  mapType === "roadmap"
                    ? "bg-[#123D2F] text-white shadow-xs"
                    : "text-[#52665A] hover:text-[#123D2F]"
                }`}
              >
                <MapPin size={12} />
                <span>{isEnglish ? "Map" : "Mapa"}</span>
              </button>
            </div>
          </div>

          {/* PAINEL INFERIOR DE INFORMAÇÕES + NAVEGAÇÃO RÁPIDA */}
          <div className="border-t border-[#E8EEE9] bg-white p-5 sm:p-7">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              {/* DESTINO SELECIONADO */}
              <div className="flex items-start gap-4">
                
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#EAF3ED] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#245C43]">
                      {isEnglish ? activeSpot.categoryEn : activeSpot.categoryPt}
                    </span>
                    <span className="text-[11px] font-medium text-[#849188]">
                      {activeSpot.lat.toFixed(4)}° N ·{" "}
                      {Math.abs(activeSpot.lng).toFixed(4)}° W
                    </span>
                  </div>

                  <h3 className="mt-1.5 font-serif text-xl font-bold text-[#123D2F] sm:text-2xl">
                    {activeSpot.name}
                  </h3>

                  <p className="mt-1 max-w-2xl text-xs leading-relaxed text-[#64756B] sm:text-sm">
                    {activeSpot.description}
                  </p>
                </div>
              </div>

              {/* AÇÕES */}
              <div className="flex flex-wrap items-center gap-2.5 lg:shrink-0">
                

                <Link
                  href="/booking"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#123D2F] px-5 py-3 text-[11px] font-bold uppercase tracking-wider text-white transition-all hover:bg-[#245C43]"
                >
                  <CalendarCheck size={14} />
                  <span>{isEnglish ? "Book tour" : "Reservar tour"}</span>
                </Link>
              </div>
            </div>

            {/* SELETOR RÁPIDO DE LOCAIS */}
            <div className="mt-6 border-t border-[#E8EEE9] pt-5">
              <div className="mb-3 flex items-center justify-between gap-2">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#849188]">
                  {isEnglish ? "Explore locations in Maio" : "Explorar locais no Maio"}
                </p>
                <span className="text-[11px] text-[#849188] sm:hidden">
                  {isEnglish ? "Swipe →" : "Deslize →"}
                </span>
              </div>

              <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] sm:flex-wrap sm:overflow-visible">
                {spots.map((spot) => {
                  const active = spot.id === activeSpot.id;

                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => setSelectedId(spot.id)}
                      aria-pressed={active}
                      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-200 ${
                        active
                          ? "border-[#123D2F] bg-[#123D2F] text-white shadow-sm"
                          : "border-[#E1EAE4] bg-[#FAFDFB] text-[#52665A] hover:border-[#347653] hover:bg-[#EAF3ED] hover:text-[#123D2F]"
                      }`}
                    >
                      <MapPin
                        size={12}
                        className={active ? "text-[#9FE0B8]" : "text-[#347653]"}
                      />
                      <span>{spot.name.split(" (")[0]}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}