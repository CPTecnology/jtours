"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Maximize2,
  X,
} from "lucide-react";

import { useLanguage } from "@/src/app/context/LanguageContext";

type GalleryCategory =
  | "all"
  | "beaches"
  | "wildlife"
  | "nature"
  | "culture"
  | "adventure"
  | "landscapes";

type PhotoItem = {
  id: string;
  category: Exclude<GalleryCategory, "all">;
  titlePt: string;
  titleEn: string;
  location: string;
  image: string;
  featured?: boolean;
};

const PHOTOS: PhotoItem[] = [
  ...Array.from({ length: 15 }, (_, index) => {
    const number = index + 1;
    return {
      id: `gallery-${number}`,
      category: "landscapes" as const,
      titlePt: `Paisagem do Maio ${number}`,
      titleEn: `Maio Landscape ${number}`,
      location: "Ilha do Maio · Cabo Verde",
      image: `/images/gallery/gale${number}.jpg`,
      featured: number === 1 || number === 5 || number === 10,
    };
  }),
  {
    id: "gallery-fund",
    category: "nature",
    titlePt: "Natureza da Ilha do Maio",
    titleEn: "Nature of Maio Island",
    location: "Ilha do Maio · Cabo Verde",
    image: "/images/gallery/fund1.jpg",
    featured: true,
  },
  {
    id: "hero-maio",
    category: "landscapes",
    titlePt: "Paisagem de Maio",
    titleEn: "Maio Landscape",
    location: "Ilha do Maio · Cabo Verde",
    image: "/images/hero/maio.jpg",
  },
  {
    id: "hero-fund",
    category: "nature",
    titlePt: "Vista do Maio",
    titleEn: "View of Maio",
    location: "Ilha do Maio · Cabo Verde",
    image: "/images/hero/fund1.jpg",
  },
  {
    id: "hero-sobre",
    category: "culture",
    titlePt: "História do Maio",
    titleEn: "History of Maio",
    location: "Ilha do Maio · Cabo Verde",
    image: "/images/hero/sobre.jpg",
  },
];

export default function GalleryPage() {
  const { language } = useLanguage();
  const isEn = language === "en";

  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories: { id: GalleryCategory; label: string }[] = [
    { id: "all", label: isEn ? "All" : "Todas" },
    { id: "beaches", label: isEn ? "Beaches" : "Praias" },
    { id: "wildlife", label: isEn ? "Wildlife" : "Vida Selvagem" },
    { id: "nature", label: isEn ? "Nature" : "Natureza" },
    { id: "culture", label: isEn ? "Culture" : "Cultura" },
    { id: "adventure", label: isEn ? "Adventure" : "Aventura" },
    { id: "landscapes", label: isEn ? "Landscapes" : "Paisagens" },
  ];

  const filteredPhotos = useMemo(() => {
    if (activeCategory === "all") return PHOTOS;
    return PHOTOS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight")
        setLightboxIndex((i) =>
          i === null ? null : (i + 1) % filteredPhotos.length
        );
      if (e.key === "ArrowLeft")
        setLightboxIndex((i) =>
          i === null
            ? null
            : (i - 1 + filteredPhotos.length) % filteredPhotos.length
        );
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, filteredPhotos.length]);

  const activePhoto =
    lightboxIndex !== null ? filteredPhotos[lightboxIndex] : null;

  return (
    <main className="min-h-screen bg-[#faf7f0] text-[#103d32] px-6 py-14 md:px-15">
      {/* HERO ÚNICO DA GALERIA: CABEÇALHO + MOSAICO ARTÍSTICO */}
      <section className="px-5 pb-10 pt-28 sm:px-6 md:px-10 md:pt-36">
        <div className="mx-auto grid max-w-[1440px] items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
          >
            <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#a68b36]">
              <Camera size={14} />
              <span>{isEn ? "Visions of Maio" : "Olhares do Maio"}</span>
            </div>

            <h1 className="mt-4 font-serif text-4xl font-bold leading-tight text-[#103d32] sm:text-5xl md:text-6xl">
              {isEn ? "Photo " : "Galeria "}
              <span className="italic font-normal text-[#a68b36]">
                {isEn ? "Gallery" : "Fotográfica"}
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-7 text-[#5c6b63] sm:text-base">
              {isEn
                ? "Click any photograph to open fullscreen view and explore the colors, wildlife and coastal serenity of Maio."
                : "Clique em qualquer fotografia para ampliar em ecrã inteiro e descobrir as cores, a vida selvagem e a serenidade do Maio."}
            </p>
          </motion.div>

          {/* 3 mini-cartões artísticos em camadas */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="hidden grid-cols-3 gap-3 sm:grid"
          >
            {[PHOTOS[0], PHOTOS[4], PHOTOS[9]].map((photo, i) => (
              <div
                key={photo.id}
                className={`overflow-hidden rounded-2xl border border-[#103d32]/10 bg-[#103d32] shadow-md ${
                  i === 1 ? "-translate-y-3" : ""
                }`}
              >
                <div className="relative h-36 w-full">
                  <Image
                    src={photo.image}
                    alt={isEn ? photo.titleEn : photo.titlePt}
                    fill
                    sizes="(max-width: 1024px) 30vw, 400px"
                    className="object-cover"
                  />
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Filtros */}
        <div className="mx-auto mt-10 flex max-w-[1440px] gap-2 overflow-x-auto pb-2 [scrollbar-width:none] sm:flex-wrap">
          {categories.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setActiveCategory(cat.id);
                  setLightboxIndex(null);
                }}
                className={`shrink-0 rounded-full border px-4 py-2 text-[11px] font-bold uppercase tracking-wider transition-all ${
                  active
                    ? "border-[#103d32] bg-[#103d32] text-white shadow-sm"
                    : "border-[#103d32]/15 bg-white text-[#103d32]/75 hover:border-[#d8bd55]"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* BENTO GRID COM ENTRADA & SAÍDA */}
      <section className="mx-auto max-w-[1440px] px-5 pb-20 sm:px-6 md:px-10 md:pb-24">
        <motion.div
          layout
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredPhotos.map((photo, index) => (
              <motion.button
                key={photo.id}
                layout
                type="button"
                onClick={() => setLightboxIndex(index)}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.35 }}
                className={`group relative overflow-hidden rounded-3xl bg-[#103d32] text-left shadow-md transition-shadow hover:shadow-xl ${
                  photo.featured ? "sm:col-span-2 lg:col-span-2 h-80 sm:h-96" : "h-72 sm:h-80"
                }`}
              >
                <Image
                  src={photo.image}
                  alt={isEn ? photo.titleEn : photo.titlePt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08241d]/85 via-[#08241d]/20 to-transparent" />

                <span className="absolute right-4 top-4 flex size-9 items-center justify-center rounded-full bg-black/40 text-white opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100">
                  <Maximize2 size={15} />
                </span>

                <div className="absolute bottom-5 left-5 right-5">
                  <h2 className="font-serif text-xl font-bold text-white sm:text-2xl">
                    {isEn ? photo.titleEn : photo.titlePt}
                  </h2>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-[#ebd477]">
                    <MapPin size={12} />
                    <span>{photo.location}</span>
                  </p>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* LIGHTBOX EM ECRÃ INTEIRO COM ANIMAÇÃO DE ENTRADA/SAÍDA */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#061813]/92 p-4 backdrop-blur-md"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Fechar"
              className="absolute right-5 top-5 flex size-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white hover:text-[#103d32]"
            >
              <X size={20} />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((i) =>
                  i === null
                    ? null
                    : (i - 1 + filteredPhotos.length) % filteredPhotos.length
                );
              }}
              aria-label="Anterior"
              className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-black/45 p-3 text-white transition hover:bg-[#d8bd55] hover:text-[#103d32] sm:left-6"
            >
              <ChevronLeft size={22} />
            </button>

            <motion.div
              key={activePhoto.id}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[85vh] w-full max-w-4xl overflow-hidden rounded-3xl border border-white/15 bg-[#0c2f26] shadow-2xl"
            >
              <div className="relative h-[70vh] max-h-[70vh] w-full bg-black">
                <Image
                  src={activePhoto.image}
                  alt={isEn ? activePhoto.titleEn : activePhoto.titlePt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 1024px"
                  className="object-contain"
                />
              </div>
              <div className="flex items-center justify-between gap-4 px-6 py-4 text-white">
                <div>
                  <h3 className="font-serif text-xl font-bold">
                    {isEn ? activePhoto.titleEn : activePhoto.titlePt}
                  </h3>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-[#d8bd55]">
                    <MapPin size={12} />
                    <span>{activePhoto.location}</span>
                  </p>
                </div>
                <span className="text-xs text-white/60">
                  {(lightboxIndex ?? 0) + 1} / {filteredPhotos.length}
                </span>
              </div>
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((i) =>
                  i === null ? null : (i + 1) % filteredPhotos.length
                );
              }}
              aria-label="Seguinte"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-black/45 p-3 text-white transition hover:bg-[#d8bd55] hover:text-[#103d32] sm:right-6"
            >
              <ChevronRight size={22} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}