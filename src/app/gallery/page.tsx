"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  MapPin,
  Maximize2,
  X,
  Images,
  ArrowUpRight,
} from "lucide-react";

import { useLanguage } from "@/src/app/context/LanguageContext";
import FinalCTA from "@/src/components/home/FinalCTA";

type PhotoItem = {
  id: string;
  titlePt: string;
  titleEn: string;
  location: string;
  image: string;
  featured?: boolean;
};

type CloudinaryImage = {
  public_id: string;
  secure_url: string;
  width: number;
  height: number;
  format: string;
};


export default function GalleryPage() {
 
const { language } = useLanguage();
const isEn = language === "en";

const [photos, setPhotos] = useState<PhotoItem[]>([]);
const [isLoading, setIsLoading] = useState(true);
const [galleryError, setGalleryError] = useState(false);

const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

// Carregar automaticamente todas as imagens do Cloudinary
useEffect(() => {
  let cancelled = false;

  async function loadGallery() {
    try {
      setIsLoading(true);
      setGalleryError(false);

      const response = await fetch("/api/gallery");

      if (!response.ok) {
        throw new Error("Erro ao carregar imagens");
      }

      const data: CloudinaryImage[] = await response.json();

      if (cancelled) return;

      const mappedPhotos: PhotoItem[] = data.map((image, index) => ({
        id: image.public_id,
        titlePt: `Fotografia ${index + 1}`,
        titleEn: `Photo ${index + 1}`,
        location: "Ilha do Maio · Cabo Verde",
        image: image.secure_url,
        featured: index % 6 === 0,
      }));

      setPhotos(mappedPhotos);
    } catch (error) {
      console.error(error);

      if (!cancelled) {
        setGalleryError(true);
      }
    } finally {
      if (!cancelled) {
        setIsLoading(false);
      }
    }
  }

  loadGallery();

  return () => {
    cancelled = true;
  };
}, []);

const filteredPhotos = photos;

const activePhoto =
  lightboxIndex !== null ? filteredPhotos[lightboxIndex] : null;


  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const nextPhoto = useCallback(() => {
    setLightboxIndex((current) => {
      if (current === null || filteredPhotos.length === 0) {
        return null;
      }

      return (current + 1) % filteredPhotos.length;
    });
  }, [filteredPhotos.length]);

  const previousPhoto = useCallback(() => {
    setLightboxIndex((current) => {
      if (current === null || filteredPhotos.length === 0) {
        return null;
      }

      return (current - 1 + filteredPhotos.length) % filteredPhotos.length;
    });
  }, [filteredPhotos.length]);

  // Navegação por teclado e bloqueio do scroll
  useEffect(() => {
    if (lightboxIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowRight") nextPhoto();
      if (event.key === "ArrowLeft") previousPhoto();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxIndex, closeLightbox, nextPhoto, previousPhoto]);

  const title = isEn ? "Discover the beauty of " : "Descubra a beleza de ";

  return (
    <>
      <main className="min-h-screen overflow-hidden bg-[#faf8f2] text-[#103d32] px-6 md:px-25">
        {/* =========================================
            HERO
        ========================================= */}

        <section className="relative px-5 pb-12 pt-32 sm:px-8 md:pb-16 md:pt-40">
          <div className="mx-auto max-w-[1440px]">
            <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
              {/* HERO TEXT */}

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <div className="mb-6 inline-flex items-center gap-3"></div>

                <h1 className="max-w-2xl font-serif text-5xl font-medium leading-[1.08] tracking-tight sm:text-6xl lg:text-[76px]">
                  {title}

                  <span className="italic text-[#b49a43]">
                    {isEn ? "Maio Island" : "Ilha do Maio"}
                  </span>
                </h1>

                <p className="mt-7 max-w-lg text-sm leading-8 text-[#66736a] sm:text-base">
                  {isEn
                    ? "Every corner has a story. Explore the landscapes, culture and unforgettable moments that make Maio Island so special."
                    : "Cada recanto tem uma história. Explore as paisagens, a cultura e os momentos inesquecíveis que tornam a Ilha do Maio tão especial."}
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#103d32]">
                    <MapPin size={15} className="text-[#b49a43]" />
                    Ilha do Maio, Cabo Verde
                  </div>
                </div>

                <div className="mt-10 flex items-center gap-3">
                  <div className="h-px w-12 bg-[#d8bd55]" />

                  <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#a68b36]">
                    {isEn ? "Explore the gallery" : "Explore a galeria"}
                  </span>
                </div>
              </motion.div>

              {/* HERO IMAGE MOSAIC */}

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="relative mx-auto w-full max-w-[580px] px-2 sm:px-6"
              >
                {/* Moldura dourada deslocada por trás do arco */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: 0.15 }}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-6 bottom-14 top-14 translate-x-3 translate-y-3 rounded-b-[32px] rounded-t-[220px] border border-[#d8bd55]/55 sm:inset-x-10"
                />

                {/* Selo circular giratório no canto superior direito */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.35, duration: 0.6 }}
                  className="absolute right-0 top-3 z-20 flex size-24 items-center justify-center rounded-full border border-[#e5decb] bg-white shadow-xl sm:right-2 sm:top-2 sm:size-28"
                >
                  <motion.svg
                    viewBox="0 0 120 120"
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 26,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="size-full text-[#103d32]"
                    aria-hidden="true"
                  >
                    <defs>
                      <path
                        id="jtour-circle-stamp"
                        d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                      />
                    </defs>
                    <text
                      fill="currentColor"
                      fontSize="8.8"
                      fontWeight="700"
                      letterSpacing="2.4"
                    >
                      <textPath href="#jtour-circle-stamp">
                        J&amp;TOUR • ILHA DO MAIO • CABO VERDE •
                      </textPath>
                    </text>
                  </motion.svg>

                  <div className="absolute flex size-12 items-center justify-center rounded-full bg-white  shadow-xs sm:size-16">
                    <Image
                      src="https://res.cloudinary.com/lveanbak/image/upload/v1796770428/site-assets/images/logo/logoo.png"
                      alt="J&Tour"
                      width={60}
                      height={32}
                      className="h-full w-full object-contain"
                    />
                  </div>
                </motion.div>

                {/* Fotografia principal em formato de ARCO */}
                <div className="group relative h-[430px] overflow-hidden rounded-b-[32px] rounded-t-[220px] bg-[#0d332a] shadow-2xl shadow-[#103d32]/20 sm:h-[530px]">
                  <Image
                    src="https://res.cloudinary.com/lveanbak/image/upload/v1796770355/site-assets/images/gallery/fund22.png"
                    alt="Descubra a Ilha do Maio"
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 580px"
                    className="object-cover transition-transform duration-1000 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#071f19]/90 via-[#08241d]/25 to-transparent" />

                  {/* Conteúdo no interior do arco */}
                  <div className="absolute bottom-12 left-6 right-6 sm:bottom-14 sm:left-9 sm:right-9">
                    <h3 className="mt-3 max-w-sm font-serif text-3xl leading-[1.12] text-white sm:text-5xl">
                      {isEn
                        ? "Where nature meets "
                        : "Onde a natureza encontra "}
                      <span className="italic text-[#e9d477]">
                        authenticity
                      </span>
                    </h3>
                  </div>
                </div>

                {/* Postal secundário inclinado no lado esquerdo */}
                <motion.div
                  initial={{ opacity: 0, x: -24, rotate: -8 }}
                  whileInView={{ opacity: 1, x: 0, rotate: -5 }}
                  whileHover={{ rotate: 0, scale: 1.04 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.25, duration: 0.6 }}
                  className="absolute left-0 top-20 z-10 w-[132px] overflow-hidden rounded-2xl border border-[#e9e3d5] bg-[#faf8f2] p-1.5 pb-2.5 shadow-2xl sm:-left-3 sm:top-24 sm:w-[162px] sm:p-2 sm:pb-3"
                >
                  <div className="relative h-[120px] w-full overflow-hidden rounded-xl sm:h-[155px]">
                    <Image
                      src="https://res.cloudinary.com/lveanbak/image/upload/v1796770403/site-assets/images/gallery/sabor2.jpg"
                      alt="Cultura da Ilha do Maio"
                      fill
                      sizes="165px"
                      className="object-cover"
                    />
                  </div>
                  <p className="mt-2 text-center font-serif text-[11px] font-semibold italic text-[#103d32] sm:text-xs">
                    {isEn ? "Culture & Flavors" : "Cultura & Sabores"}
                  </p>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* =========================================
            DIVIDER
        ========================================= */}

        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <div className="h-px bg-[#103d32]/10" />
        </div>

        <section className="px-5 pb-24 pt-4 sm:px-8 md:pb-32">
          <div className="mx-auto max-w-[1440px]">


{isLoading && (
  <div className="py-24 text-center">
    <div className="mx-auto size-10 animate-spin rounded-full border-2 border-[#d8bd55] border-t-transparent" />

    <p className="mt-5 text-sm text-[#66736a]">
      {isEn
        ? "Loading photographs..."
        : "A carregar fotografias..."}
    </p>
  </div>
)}

{galleryError && (
  <div className="py-24 text-center">
    <Images size={36} className="mx-auto text-[#b49a43]" />

    <p className="mt-5 text-sm text-[#66736a]">
      {isEn
        ? "Unable to load the gallery. Please try again."
        : "Não foi possível carregar a galeria. Tenta novamente."}
    </p>

    <button
      onClick={() => window.location.reload()}
      className="mt-5 rounded-full bg-[#103d32] px-6 py-3 text-xs font-bold text-white"
    >
      {isEn ? "Try again" : "Tentar novamente"}
    </button>
  </div>
)}
{!isLoading && !galleryError && (
            <motion.div
              layout
              className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
            >
              <AnimatePresence mode="popLayout">
                {filteredPhotos.map((photo, index) => {
                  const isFeatured = photo.featured;

                  return (
                    <motion.button
                      key={photo.id}
                      layout
                      type="button"
                      onClick={() => setLightboxIndex(index)}
                      initial={{
                        opacity: 0,
                        y: 25,
                        scale: 0.97,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        scale: 1,
                      }}
                      exit={{
                        opacity: 0,
                        scale: 0.94,
                      }}
                      transition={{
                        duration: 0.4,
                        delay: Math.min(index * 0.035, 0.2),
                      }}
                      aria-label={
                        isEn ? `View ${photo.titleEn}` : `Ver ${photo.titlePt}`
                      }
                      className={`group relative isolate overflow-hidden rounded-[24px] bg-[#103d32] text-left outline-none focus-visible:ring-4 focus-visible:ring-[#d8bd55] ${
                        isFeatured
                          ? "sm:col-span-2 h-[300px] sm:h-[390px] lg:h-[460px]"
                          : "h-[310px] sm:h-[350px] lg:h-[380px]"
                      }`}
                    >
                      <Image
                        src={photo.image}
                        alt={isEn ? photo.titleEn : photo.titlePt}
                        fill
                        sizes={
                          isFeatured
                            ? "(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 950px"
                            : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 480px"
                        }
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                      />

                      {/* IMAGE OVERLAY */}

                      <div className="absolute inset-0 bg-gradient-to-t from-[#061b14]/90 via-[#061b14]/10 to-[#061b14]/5 opacity-90 transition-opacity duration-500 group-hover:opacity-100" />

                      {/* TOP TAG */}

                      <div className="absolute left-5 top-5">
                        <span className="rounded-full border border-white/30 bg-black/20 px-4 py-2 text-[9px] font-bold uppercase tracking-[0.2em] text-white backdrop-blur-md">
                          {isEn ? "Maio Island" : "Ilha do Maio"}
                        </span>
                      </div>

                      {/* ZOOM ICON */}

                      <div className="absolute right-5 top-5 flex size-10 translate-y-2 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                        <Maximize2 size={16} />
                      </div>

                      {/* BOTTOM CONTENT */}

                      <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                        <div className="mb-3 flex items-center gap-2 text-[#e7cf75]">
                          <MapPin size={13} />

                          <span className="text-[10px] font-semibold uppercase tracking-[0.16em]">
                            {photo.location}
                          </span>
                        </div>

                        <div className="flex items-end justify-between gap-3">
                          <h3 className="max-w-[85%] font-serif text-2xl font-medium text-white sm:text-3xl">
                            {isEn ? photo.titleEn : photo.titlePt}
                          </h3>

                          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#d8bd55] text-[#103d32] transition-transform duration-300 group-hover:rotate-45">
                            <ArrowUpRight size={17} />
                          </span>
                        </div>
                      </div>
                    </motion.button>
                  );
                })}
              </AnimatePresence>
            </motion.div>
)}

            {/* EMPTY STATE */}
            {!isLoading && !galleryError && photos.length === 0 && (
              <div className="col-span-full py-16 text-center text-sm text-[#66736a]">
                {isEn
                  ? "No photographs are available yet."
                  : "Ainda não há fotografias disponíveis."}
              </div>
            )}

            
          </div>
        </section>

        {/* =========================================
            LIGHTBOX
        ========================================= */}

        <AnimatePresence>
          {activePhoto && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={closeLightbox}
              className="fixed inset-0 z-[100] flex items-center justify-center bg-[#061813]/95 p-3 backdrop-blur-xl sm:p-8"
              role="dialog"
              aria-modal="true"
              aria-label={isEn ? "Photo viewer" : "Visualizador de fotografias"}
            >
              {/* CLOSE */}

              <button
                type="button"
                onClick={closeLightbox}
                aria-label={isEn ? "Close" : "Fechar"}
                className="absolute right-5 top-5 z-20 flex size-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:rotate-90 hover:bg-[#d8bd55] hover:text-[#103d32] sm:right-8 sm:top-8"
              >
                <X size={20} />
              </button>

              {/* PREVIOUS */}

              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  previousPhoto();
                }}
                aria-label={isEn ? "Previous photo" : "Fotografia anterior"}
                className="absolute left-2 z-20 flex size-11 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white transition hover:bg-[#d8bd55] hover:text-[#103d32] sm:left-6 sm:size-12"
              >
                <ChevronLeft size={23} />
              </button>

              {/* IMAGE */}

              <motion.div
                key={activePhoto.id}
                initial={{ opacity: 0, scale: 0.96, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                onClick={(event) => event.stopPropagation()}
                className="relative flex max-h-[88vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0c2f26] shadow-2xl sm:rounded-3xl"
              >
                <div className="relative min-h-0 flex-1 bg-black">
                  <Image
                    src={activePhoto.image}
                    alt={isEn ? activePhoto.titleEn : activePhoto.titlePt}
                    width={1600}
                    height={1100}
                    priority
                    sizes="100vw"
                    className="max-h-[72vh] h-auto w-full object-contain"
                  />
                </div>

                {/* IMAGE INFORMATION */}

                <div className="flex items-center justify-between gap-4 border-t border-white/10 px-4 py-4 text-white sm:px-7 sm:py-5">
                  <div className="min-w-0">
                    <h3 className="truncate font-serif text-lg font-medium sm:text-2xl">
                      {isEn ? activePhoto.titleEn : activePhoto.titlePt}
                    </h3>

                    <p className="mt-2 flex items-center gap-2 text-[10px] text-[#d8bd55] sm:text-xs">
                      <MapPin size={13} />

                      {activePhoto.location}
                    </p>
                  </div>

                  <div className="shrink-0 rounded-full border border-white/15 px-4 py-2 text-xs font-medium tabular-nums text-white/70">
                    {(lightboxIndex ?? 0) + 1}
                    {" / "}
                    {filteredPhotos.length}
                  </div>
                </div>
              </motion.div>

              {/* NEXT */}

              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  nextPhoto();
                }}
                aria-label={isEn ? "Next photo" : "Fotografia seguinte"}
                className="absolute right-2 z-20 flex size-11 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white transition hover:bg-[#d8bd55] hover:text-[#103d32] sm:right-6 sm:size-12"
              >
                <ChevronRight size={23} />
              </button>

              {/* KEYBOARD HINT */}

              <div className="absolute bottom-3 hidden text-[9px] font-semibold uppercase tracking-[0.2em] text-white/35 sm:block">
                ESC {isEn ? "to close" : "para fechar"} · ← →{" "}
                {isEn ? "to navigate" : "para navegar"}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* FINAL CTA */}

      <FinalCTA />
    </>
  );
}
