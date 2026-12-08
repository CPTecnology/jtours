"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { homeContent } from "@/src/data/home";
import { useLanguage } from "@/src/app/context/LanguageContext";


export default function GallerySection() {
  const { language } = useLanguage();
  const content = homeContent[language].gallery;
  const [activeImageIndex, setActiveImageIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeImageIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveImageIndex(null);
      if (event.key === "ArrowRight") {
        setActiveImageIndex((index) =>
          index === null ? null : (index + 1) % content.images.length,
        );
      }
      if (event.key === "ArrowLeft") {
        setActiveImageIndex((index) =>
          index === null
            ? null
            : (index - 1 + content.images.length) % content.images.length,
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeImageIndex, content.images.length]);

  const activeImage =
    activeImageIndex === null ? null : content.images[activeImageIndex];

  return (
    <section className="bg-[#f5f1e7] px-6 py-24 md:px-25">
      <div className="mx-auto max-w-[1460px]">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#a68b36]">
              {content.eyebrow}
            </span>
            <h2 className="mt-3 font-serif text-4xl font-bold text-[#173d32] md:text-5xl">
              {content.title}
            </h2>
            <p className="mt-3 text-sm text-[#65736b]">
              {content.description}
            </p>
          </div>

          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0d603d] hover:text-[#a68b36]"
          >
            {content.button}
            <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:grid-rows-2">
          {content.images.map((image, index) => (
            <motion.button
              key={image.src}
              type="button"
              onClick={() => setActiveImageIndex(index)}
              aria-label={language === "en" ? `Enlarge image: ${image.alt}` : `Ampliar imagem: ${image.alt}`}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className={`group relative overflow-hidden rounded-2xl bg-[#d8dfd7] ${
                index === 0 || index === 4
                  ? "col-span-2 min-h-64 md:row-span-2"
                  : "min-h-48"
              }`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#103d32]/50 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveImageIndex(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={activeImage.alt}
          >
            <button
              type="button"
              onClick={() => setActiveImageIndex(null)}
              aria-label={language === "en" ? "Close image" : "Fechar imagem"}
              className="absolute right-4 top-4 z-10 flex size-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 sm:right-6 sm:top-6"
            >
              <X size={22} />
            </button>

            {content.images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    setActiveImageIndex((index) =>
                      index === null
                        ? null
                        : (index - 1 + content.images.length) %
                          content.images.length,
                    );
                  }}
                  aria-label={language === "en" ? "Previous image" : "Imagem anterior"}
                  className="absolute left-3 z-10 flex size-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 sm:left-6"
                >
                  <ChevronLeft size={26} />
                </button>
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    setActiveImageIndex((index) =>
                      index === null
                        ? null
                        : (index + 1) % content.images.length,
                    );
                  }}
                  aria-label={language === "en" ? "Next image" : "Próxima imagem"}
                  className="absolute right-3 z-10 flex size-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 sm:right-6"
                >
                  <ChevronRight size={26} />
                </button>
              </>
            )}

            <motion.div
              key={activeImage.src}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              onClick={(event) => event.stopPropagation()}
              className="relative h-[75vh] w-full max-w-5xl"
            >
              <Image
                src={activeImage.src}
                alt={activeImage.alt}
                fill
                sizes="(max-width: 768px) 100vw, 80vw"
                className="object-contain"
                priority
              />
              <p className="absolute -bottom-8 left-0 right-0 text-center text-sm text-white/80">
                {activeImage.alt}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}