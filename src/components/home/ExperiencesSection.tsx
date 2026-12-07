
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Clock3,
  MapPin,
} from "lucide-react";

import { useLanguage } from "@/src/app/context/LanguageContext";
import { homeContent } from "@/src/data/home";

const categoryAliases: Record<string, string[]> = {
  tours: ["tour", "tours", "ilha", "island"],
  turtles: ["turtle", "turtles", "tartaruga", "tartarugas"],
  beaches: ["beach", "beaches", "praia", "praias", "nature", "natureza"],
  adventure: [
    "adventure",
    "aventura",
    "desporto",
    "sport",
    "camping",
    "campismo",
  ],
  culture: ["culture", "cultura", "cultural", "historia", "history"],
  transfers: ["transfer", "transfers", "transporte", "transport"],
};

function normalizeText(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

function getCategoryKey(item: {
  category?: string;
  title?: string;
  slug?: string;
}) {
  const text = `${item.category ?? ""} ${item.title ?? ""} ${item.slug ?? ""}`
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  for (const [key, aliases] of Object.entries(categoryAliases)) {
    if (
      aliases.some((alias) =>
        text.includes(normalizeText(alias))
      )
    ) {
      return key;
    }
  }

  return null;
}

export default function ExperiencesSection() {
  const { language } = useLanguage();
  const content = homeContent[language].experiences;
  const items = content.items;

  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const nextSlide = () => {
    setActiveIndex((current) => (current + 1) % items.length);
  };

  const prevSlide = () => {
    setActiveIndex(
      (current) => (current - 1 + items.length) % items.length
    );
  };

 
useEffect(() => {
  const handleCategorySelection = (event: Event) => {
    const customEvent = event as CustomEvent<{ category: string }>;
    const selectedCategory = customEvent.detail?.category;

    if (!selectedCategory) return;

    const aliases = categoryAliases[selectedCategory] ?? [selectedCategory];

    const matchingIndex = items.findIndex((item) => {
      const category = normalizeText(item.category ?? "");
      const title = normalizeText(item.title ?? "");
      const description = normalizeText(item.description ?? "");
      const slug = normalizeText(item.slug ?? "");

      const searchableText = `${category} ${title} ${description} ${slug}`;

      return aliases.some((alias) =>
        searchableText.includes(normalizeText(alias))
      );
    });

    if (matchingIndex !== -1) {
      setActiveIndex(matchingIndex);
    } else {
      console.warn(
        `Não foi encontrada uma experiência para a categoria: ${selectedCategory}`
      );
    }
  };

  window.addEventListener(
    "experience-category-select",
    handleCategorySelection
  );

  return () => {
    window.removeEventListener(
      "experience-category-select",
      handleCategorySelection
    );
  };
}, [items]);

// SINCRONIZAR A CATEGORIA COM O CARD ATIVO
useEffect(() => {
  const activeItem = items[activeIndex];

  if (!activeItem) return;

  const category = getCategoryKey(activeItem);

  window.dispatchEvent(
    new CustomEvent("experience-active-category", {
      detail: { category },
    })
  );
}, [activeIndex, items]);
// AUTOPLAY — avança automaticamente a cada 2,5 segundos
useEffect(() => {
  if (paused || items.length <= 1) return;

  const interval = setInterval(() => {
    setActiveIndex((current) => (current + 1) % items.length);
  }, 2000);

  return () => clearInterval(interval);
}, [paused, items.length]);

  const getPosition = (index: number) => {
    const total = items.length;
    let position = (index - activeIndex + total) % total;

    if (position > total / 2) {
      position -= total;
    }

    return position;
  };

  if (!items.length) return null;

  return (
    <section className="relative overflow-hidden bg-[#f5f1e7] px-5 md:px-10 pb-10 md:pb-35 ">

      {/* BACKGROUND DETAILS */}
      <div className="pointer-events-none absolute -right-40 top-20 size-[400px] rounded-full bg-[#d8bd55]/10 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 size-[400px] rounded-full bg-[#103d32]/5 blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-[1460px]">

        

        {/* 3D EXPERIENCE CAROUSEL */}
        <div
          className="relative mx-auto h-[570px] w-full max-w-[1250px] overflow-hidden sm:h-[620px]"
          style={{ perspective: "1400px" }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setPaused(false);
            }
          }}
        >
          {items.map((item, index) => {
            const position = getPosition(index);
            const active = position === 0;
            const visible = Math.abs(position) <= 1;

            return (
              <motion.article
                key={item.slug}
                initial={false}
                animate={{
                  x: `${position * 76}%`,
                  scale: active ? 1 : 0.78,
                  rotateY: position * -24,
                  rotateZ: position * 2,
                  opacity: visible ? (active ? 1 : 0.62) : 0,
                  filter: active ? "blur(0px)" : "blur(1px)",
                  zIndex: 10 - Math.abs(position),
                }}
                transition={{
                  duration: 1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onClick={() => {
                  if (!active) setActiveIndex(index);
                }}
                style={{
                  transformStyle: "preserve-3d",
                  pointerEvents: visible ? "auto" : "none",
                }}
                className="absolute left-1/2 top-1/2 h-[450px] w-[min(78vw,390px)] -translate-x-1/2 -translate-y-1/2 cursor-pointer sm:h-[480px]"
              >
                <div
                  className={`group relative h-full overflow-hidden rounded-[28px] border border-white/30 bg-[#103d32] shadow-2xl transition-shadow duration-500 ${
                    active ? "shadow-[#103d32]/25" : ""
                  }`}
                >
                  {/* EXPERIENCE IMAGE */}
                  <Image
                    src={item.image}
                    alt={item.title}
                    draggable={false}
                    fill
                    sizes="(max-width: 768px) 100vw, 380px"
                    className={`absolute inset-0 size-full object-cover transition-transform duration-[1500ms] ${
                      active ? "group-hover:scale-110" : "scale-110"
                    }`}
                  />

                  {/* IMAGE OVERLAY */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#041e19] via-[#103d32]/25 to-black/10" />

                  {/* TOP INFORMATION */}
                  <div className="absolute left-5 right-5 top-5 flex items-center justify-between">
                    <span className="rounded-full border border-white/30 bg-black/25 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur-md">
                      {item.category}
                    </span>

                    <span className="font-serif text-3xl font-bold text-white/80">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* CARD CONTENT */}
                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">

                    <div className="mb-5 flex items-center gap-2 text-[#e5c45c]">
                      <MapPin size={15} />
                      <span className="text-[10px] font-bold uppercase tracking-[0.2em]">
                        Maio Island
                      </span>
                    </div>

                    <h3 className="font-serif text-3xl font-bold leading-tight text-white sm:text-4xl">
                      {item.title}
                    </h3>

                    <p className="mt-3 line-clamp-3 text-sm leading-6 text-white/75">
                      {item.description}
                    </p>

                    <div className="mt-6 flex items-center justify-between border-t border-white/20 pt-5">
                      <div>
                        <span className="flex items-center gap-2 text-xs text-white/70">
                          <Clock3 size={14} />
                          {content.duration}
                        </span>

                        <p className="mt-2 text-sm font-bold text-[#e5c45c]">
                          {content.price}
                        </p>
                      </div>

                      <Link
                        href={`/experiences/${item.slug}`}
                        onClick={(event) => event.stopPropagation()}
                        tabIndex={active ? 0 : -1}
                        className="flex size-11 items-center justify-center rounded-full bg-[#d8bd55] text-[#173d32] transition-all duration-300 hover:rotate-45 hover:bg-white"
                        aria-label={`View ${item.title}`}
                      >
                        <ArrowUpRight size={21} />
                      </Link>
                    </div>
                  </div>

                  {/* GOLD FRAME */}
                  {active && (
                    <div className="pointer-events-none absolute inset-0 rounded-[28px] border border-[#e5c45c]/40" />
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* CAROUSEL CONTROLS */}
        <div className="relative z-20 mt-1 flex flex-col items-center justify-center gap-7 sm:flex-row">

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous experience"
              className="flex size-6 items-center justify-center rounded-full border border-[#173d32]/20 transition-all bg-[#173d32] text-white"
            >
              <ArrowLeft size={15} />
            </button>

            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next experience"
              className="flex size-6 items-center justify-center rounded-full border border-[#173d32]/20 transition-all bg-[#173d32] text-white"
            >
              <ArrowRight size={15} />
            </button>
          </div>

          {/* PAGINATION */}
          <div className="flex items-center gap-2">
            {items.map((item, index) => (
              <button
                key={item.slug}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Go to experience ${index + 1}`}
                aria-current={activeIndex === index ? "true" : undefined}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  activeIndex === index
                    ? "w-10 bg-[#a68b36]"
                    : "w-3 bg-[#173d32]/20 hover:bg-[#173d32]/50"
                }`}
              />
            ))}
          </div>

          {/* COUNTER */}
          <div className="flex items-center gap-2 font-serif text-[#173d32]">
            <span className="text-2xl font-bold">
              {String(activeIndex + 1).padStart(2, "0")}
            </span>

            <span className="text-[#173d32]">/</span>

            <span className="text-sm text-[#173d32]">
              {String(items.length).padStart(2, "0")}
            </span>
          </div>
        </div>

        {/* BOTTOM CTA */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16 flex flex-col items-center justify-center gap-4 border-t border-[#173d32]/10 pt-8 text-center sm:flex-row sm:gap-8"
        >
          <p className="font-serif text-lg italic text-[#52645c]">
            {language === "pt"
              ? "A tua próxima aventura começa aqui."
              : "Your next adventure starts here."}
          </p>

          <Link
            href="/booking"
            className="group flex items-center gap-3 rounded-full bg-[#173d32] px-7 py-4 text-[10px] font-bold uppercase tracking-[0.2em] text-white transition-all hover:bg-[#b69a43] hover:text-[#173d32]"
          >
            {language === "pt"
              ? "Reservar experiência"
              : "Book an experience"}

            <ArrowUpRight
              size={16}
              className="transition-transform group-hover:rotate-45"
            />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
