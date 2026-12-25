"use client";

import { useEffect, useState, type TouchEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Clock3,
  MapPin,
  Users,
  Euro,
} from "lucide-react";

import { useLanguage } from "@/src/app/context/LanguageContext";
import { homeContent } from "@/src/data/home";

type PriceInfo = {
  type: "group" | "person";
  prices?: {
    group: string;
    price: number;
  }[];
  price?: number;
};

const officialPrices: Record<string, PriceInfo> = {
  "areas-protegidas": {
    type: "group",
    prices: [
      { group: "1–4 pessoas", price: 70 },
      { group: "5–9 pessoas", price: 55 },
      { group: "10–30+ pessoas", price: 40 },
    ],
  },
  "rota-sal": {
    type: "group",
    prices: [
      { group: "1–2 pessoas", price: 50 },
      { group: "3–4 pessoas", price: 40 },
      { group: "5–7 pessoas", price: 30 },
    ],
  },
  "sabores-campo": {
    type: "group",
    prices: [
      { group: "1–2 pessoas", price: 70 },
      { group: "3–4 pessoas", price: 60 },
      { group: "5–7 pessoas", price: 50 },
    ],
  },
  "monte-penoso": {
    type: "group",
    prices: [
      { group: "1–2 pessoas", price: 100 },
      { group: "3–4 pessoas", price: 90 },
      { group: "5–7 pessoas", price: 80 },
    ],
  },
  "rota-queijo": {
    type: "group",
    prices: [
      { group: "1–2 pessoas", price: 90 },
      { group: "3–4 pessoas", price: 80 },
      { group: "5–7 pessoas", price: 70 },
    ],
  },
  tartarugas: {
    type: "group",
    prices: [
      { group: "1–2 pessoas", price: 60 },
      { group: "3–4 pessoas", price: 50 },
      { group: "5–7 pessoas", price: 40 },
    ],
  },
  passaros: {
    type: "group",
    prices: [
      { group: "1–2 pessoas", price: 60 },
      { group: "3–4 pessoas", price: 50 },
      { group: "5–7 pessoas", price: 40 },
    ],
  },
  transfers: {
    type: "person",
    price: 2.5,
  },
};

function normalizeText(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, " ")
    .trim();
}

function getPriceInfo(item: {
  slug?: string;
  category?: string;
  title?: string;
}): PriceInfo | null {
  const text = normalizeText(
    `${item.slug ?? ""} ${item.category ?? ""} ${item.title ?? ""}`
  );

  if (text.includes("tartaruga") || text.includes("turtle")) {
    return officialPrices.tartarugas;
  }

  if (
    text.includes("transfer") ||
    text.includes("transporte") ||
    text.includes("transport")
  ) {
    return officialPrices.transfers;
  }

  if (text.includes("areas protegidas") || text.includes("protected areas")) {
    return officialPrices["areas-protegidas"];
  }

  if (text.includes("rota do sal") || text.includes("salt route")) {
    return officialPrices["rota-sal"];
  }

  if (
    text.includes("sabores do campo") ||
    text.includes("countryside walk")
  ) {
    return officialPrices["sabores-campo"];
  }

  if (text.includes("penoso")) {
    return officialPrices["monte-penoso"];
  }

  if (text.includes("queijo") || text.includes("cheese route")) {
    return officialPrices["rota-queijo"];
  }

  if (
    text.includes("passaros") ||
    text.includes("birds") ||
    text.includes("birdwatching")
  ) {
    return officialPrices.passaros;
  }

  return null;
}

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

function getCategoryKey(item: {
  category?: string;
  title?: string;
  slug?: string;
}) {
  const text = normalizeText(
    `${item.category ?? ""} ${item.title ?? ""} ${item.slug ?? ""}`
  );

  for (const [key, aliases] of Object.entries(categoryAliases)) {
    if (aliases.some((alias) => text.includes(normalizeText(alias)))) {
      return key;
    }
  }

  return null;
}

const experienceSlugMap: Record<string, string> = {
  "tour-completo-ilha-maio": "areas-protegidas",
  "observacao-tartarugas": "tartarugas",
  "praias-paisagens": "areas-protegidas",
  "aventura-mar": "monte-penoso",
  "passeios-culturais": "rota-do-sal",
  transfers: "transfers",
};

function getExperienceSlug(slug: string) {
  return experienceSlugMap[slug] ?? slug;
}

export default function ExperiencesSection() {
  const { language } = useLanguage();
  const router = useRouter();
  const content = homeContent[language].experiences;
  const items = content.items;

  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [touchStart, setTouchStart] = useState<{ x: number; y: number } | null>(
    null
  );

  const isEnglish = language === "en";

  const nextSlide = () => {
    setActiveIndex((current) => (current + 1) % items.length);
  };

  const prevSlide = () => {
    setActiveIndex((current) => (current - 1 + items.length) % items.length);
  };

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    setPaused(true);
    const touch = event.touches[0];
    setTouchStart({ x: touch.clientX, y: touch.clientY });
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    setPaused(false);
    if (!touchStart) return;

    const touch = event.changedTouches[0];
    const deltaX = touch.clientX - touchStart.x;
    const deltaY = touch.clientY - touchStart.y;
    setTouchStart(null);

    if (Math.abs(deltaX) > 45 && Math.abs(deltaX) > Math.abs(deltaY)) {
      if (deltaX < 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    }
  };

  useEffect(() => {
    const handleCategorySelection = (event: Event) => {
      const customEvent = event as CustomEvent<{ category: string }>;
      const selectedCategory = customEvent.detail?.category;

      if (!selectedCategory) return;

      const aliases = categoryAliases[selectedCategory] ?? [selectedCategory];

      const matchingIndex = items.findIndex((item) => {
        const searchableText = normalizeText(
          `${item.category ?? ""} ${item.title ?? ""} ${
            item.description ?? ""
          } ${item.slug ?? ""}`
        );

        return aliases.some((alias) =>
          searchableText.includes(normalizeText(alias))
        );
      });

      if (matchingIndex !== -1) {
        setActiveIndex(matchingIndex);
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

  useEffect(() => {
    const activeItem = items[activeIndex];

    if (!activeItem) return;

    window.dispatchEvent(
      new CustomEvent("experience-active-category", {
        detail: { category: getCategoryKey(activeItem) },
      })
    );
  }, [activeIndex, items]);

  useEffect(() => {
    if (paused || items.length <= 1) return;

    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % items.length);
    }, 5000);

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
    <section className="relative overflow-hidden px-4 pb-14 pt-6 sm:px-6 md:px-10 md:pb-28 md:pt-10">
      {/* Background decorativo */}
      <div className="pointer-events-none absolute -right-40 top-20 size-[400px] rounded-full bg-[#d8bd55]/10 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 size-[400px] rounded-full bg-[#103d32]/5 blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-full">
        {/* ================= MOBILE CAROUSEL (< 768px) ================= */}
        <div
          className="mx-auto w-full max-w-[400px] md:hidden"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="overflow-hidden rounded-[26px]">
            <motion.div
              animate={{ x: `-${activeIndex * 100}%` }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-stretch"
            >
              {items.map((item, index) => {
                const priceInfo = getPriceInfo(item);
                const href = `/experiences/${getExperienceSlug(item.slug)}`;

                return (
                  <article
                    key={item.slug}
                    onClick={() => router.push(href)}
                    className="w-full shrink-0 cursor-pointer"
                  >
                    <div className="relative flex min-h-[440px] h-full flex-col justify-between overflow-hidden rounded-[26px] border border-[#e5c45c]/35 bg-[#103d32] p-5 shadow-xl">
                      <Image
                        src={item.image}
                        alt={item.title}
                        draggable={false}
                        fill
                        sizes="(max-width: 767px) 92vw, 420px"
                        className="absolute inset-0 size-full object-cover"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-[#041e19] via-[#072720]/75 via-55% to-black/35" />

                      {/* Topo */}
                      <div className="relative z-10 flex items-center justify-between gap-3">
                        <span className="max-w-[78%] truncate rounded-full border border-white/30 bg-black/30 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-white backdrop-blur-md">
                          {item.category}
                        </span>

                        <span className="font-serif text-xl font-bold text-white/90">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>

                      {/* Espaço para a fotografia respirar */}
                      <div className="min-h-[84px]" />

                      {/* Conteúdo inferior */}
                      <div className="relative z-10">
                        <div className="mb-2 flex items-center gap-1.5 text-[#e5c45c]">
                          <MapPin size={13} />
                          <span className="text-[10px] font-bold uppercase tracking-[0.16em]">
                            Maio Island
                          </span>
                        </div>

                        <h3 className="font-serif text-2xl font-bold leading-tight text-white">
                          {item.title}
                        </h3>

                        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-white/85">
                          {item.description}
                        </p>

                        <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-white/20 pt-3 text-[11px] text-white/85">
                          <span className="flex items-center gap-1.5">
                            <Clock3 size={13} className="text-[#e5c45c]" />
                            {content.duration}
                          </span>

                          <span className="flex items-center gap-1.5">
                            <Users size={13} className="text-[#e5c45c]" />
                            {isEnglish ? "Small groups" : "Grupos reduzidos"}
                          </span>
                        </div>

                        {/* Preço + Ação */}
                        {priceInfo?.type === "group" && priceInfo.prices ? (
                          <div className="mt-3.5 space-y-2.5">
                            <div className="rounded-2xl border border-white/15 bg-black/30 p-2.5 backdrop-blur-md">
                              <div className="mb-1.5 flex items-center gap-1.5 text-[#e5c45c]">
                                <Euro size={12} />
                                <span className="text-[9px] font-bold uppercase tracking-[0.14em]">
                                  {isEnglish
                                    ? "Official price per person"
                                    : "Preço oficial por pessoa"}
                                </span>
                              </div>

                              <div className="grid grid-cols-3 gap-1.5">
                                {priceInfo.prices.map((tier) => (
                                  <div
                                    key={tier.group}
                                    className="rounded-xl bg-white/10 px-1 py-1.5 text-center"
                                  >
                                    <p className="text-[9px] leading-tight text-white/75">
                                      {tier.group}
                                    </p>
                                    <p className="mt-0.5 text-sm font-bold text-[#e5c45c]">
                                      €{tier.price}
                                    </p>
                                  </div>
                                ))}
                              </div>
                            </div>

                            <Link
                              href={href}
                              onClick={(event) => event.stopPropagation()}
                              className="flex w-full items-center justify-between rounded-full bg-[#d8bd55] px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#173d32] transition-colors active:bg-white"
                            >
                              <span>
                                {isEnglish
                                  ? "View experience"
                                  : "Ver experiência"}
                              </span>
                              <ArrowUpRight size={17} />
                            </Link>
                          </div>
                        ) : (
                          <div className="mt-3.5 flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-black/30 p-2 pl-3.5 backdrop-blur-md">
                            {priceInfo?.type === "person" ? (
                              <div className="min-w-0">
                                <p className="text-[9px] font-bold uppercase tracking-wider text-white/75">
                                  {isEnglish
                                    ? "Price per person"
                                    : "Preço por pessoa"}
                                </p>
                                <p className="text-base font-bold text-[#e5c45c]">
                                  €{priceInfo.price?.toFixed(2)}
                                </p>
                              </div>
                            ) : (
                              <p className="text-xs font-semibold leading-snug text-[#e5c45c]">
                                {isEnglish
                                  ? "Contact us for the official price"
                                  : "Consulte-nos para conhecer o preço"}
                              </p>
                            )}

                            <Link
                              href={href}
                              onClick={(event) => event.stopPropagation()}
                              className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#d8bd55] text-[#173d32] transition-colors active:bg-white"
                              aria-label={`Ver ${item.title}`}
                            >
                              <ArrowUpRight size={19} />
                            </Link>
                          </div>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </motion.div>
          </div>

          {/* Controlos Mobile numa única barra */}
          <div className="mt-4 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Experiência anterior"
              className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#173d32] text-white transition-all active:scale-95"
            >
              <ArrowLeft size={17} />
            </button>

            <div className="flex flex-col items-center gap-1.5">
              <div className="flex items-center gap-1.5">
                {items.map((item, index) => (
                  <button
                    key={item.slug}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-label={`Ir para experiência ${index + 1}`}
                    aria-current={activeIndex === index ? "true" : undefined}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      activeIndex === index
                        ? "w-7 bg-[#a68b36]"
                        : "w-2 bg-[#173d32]/25"
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-1.5 font-serif text-xs text-[#173d32]">
                <span className="text-base font-bold">
                  {String(activeIndex + 1).padStart(2, "0")}
                </span>
                <span>/</span>
                <span>{String(items.length).padStart(2, "0")}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={nextSlide}
              aria-label="Próxima experiência"
              className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#173d32] text-white transition-all active:scale-95"
            >
              <ArrowRight size={17} />
            </button>
          </div>
        </div>

        {/* ================= DESKTOP 3D CAROUSEL (>= 768px) ================= */}
        <div className="hidden md:block">
          <div
            className="relative mx-auto h-[600px] w-full overflow-hidden lg:h-[630px]"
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
              const priceInfo = getPriceInfo(item);

              return (
                <motion.article
                  key={item.slug}
                  initial={false}
                  animate={{
                    x: `${position * 76}%`,
                    scale: active ? 1 : 0.78,
                    rotateY: position * -24,
                    rotateZ: position * 2,
                    opacity: visible ? (active ? 1 : 0.55) : 0,
                    zIndex: 10 - Math.abs(position),
                  }}
                  transition={{
                    duration: 0.85,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onClick={() => {
                    if (active) {
                      router.push(
                        `/experiences/${getExperienceSlug(item.slug)}`
                      );
                    } else {
                      setActiveIndex(index);
                    }
                  }}
                  onKeyDown={(event) => {
                    if (
                      !active ||
                      (event.key !== "Enter" && event.key !== " ")
                    ) {
                      return;
                    }

                    event.preventDefault();
                    router.push(
                      `/experiences/${getExperienceSlug(item.slug)}`
                    );
                  }}
                  role={active ? "link" : "button"}
                  tabIndex={active ? 0 : -1}
                  aria-label={
                    active
                      ? `Abrir experiência ${item.title}`
                      : `Selecionar experiência ${item.title}`
                  }
                  style={{
                    transformStyle: "preserve-3d",
                    pointerEvents: visible ? "auto" : "none",
                  }}
                  className="absolute left-1/2 top-1/2 h-[540px] w-[390px] -translate-x-1/2 -translate-y-1/2 cursor-pointer"
                >
                  <div className="group relative h-full overflow-hidden rounded-[28px] border border-white/30 bg-[#103d32] shadow-2xl">
                    <Image
                      src={item.image}
                      alt={item.title}
                      draggable={false}
                      fill
                      sizes="390px"
                      className={`absolute inset-0 size-full object-cover transition-transform duration-[1500ms] ${
                        active ? "group-hover:scale-110" : "scale-110"
                      }`}
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#041e19] via-[#103d32]/30 to-black/10" />

                    {/* Categoria e número */}
                    <div className="absolute left-5 right-5 top-5 flex items-center justify-between">
                      <span className="max-w-[75%] rounded-full border border-white/30 bg-black/25 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-md">
                        {item.category}
                      </span>

                      <span className="font-serif text-3xl font-bold text-white/80">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    {/* Conteúdo */}
                    <div className="absolute inset-x-0 bottom-0 p-7">
                      <div className="mb-4 flex items-center gap-2 text-[#e5c45c]">
                        <MapPin size={14} />
                        <span className="text-[10px] font-bold uppercase tracking-[0.18em]">
                          Maio Island
                        </span>
                      </div>

                      <h3 className="font-serif text-3xl font-bold leading-tight text-white">
                        {item.title}
                      </h3>

                      <p className="mt-3 line-clamp-3 text-sm leading-6 text-white/75">
                        {item.description}
                      </p>

                      <div className="mt-5 border-t border-white/20 pt-4">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-white/75">
                          <span className="flex items-center gap-2 text-xs">
                            <Clock3 size={14} />
                            {content.duration}
                          </span>

                          <span className="flex items-center gap-2 text-xs">
                            <Users size={14} />
                            {isEnglish ? "Small groups" : "Grupos reduzidos"}
                          </span>
                        </div>

                        {/* Preços oficiais */}
                        <div className="mt-4 rounded-2xl border border-white/15 bg-black/20 p-3 backdrop-blur-md">
                          {priceInfo?.type === "group" && priceInfo.prices ? (
                            <>
                              <div className="mb-2 flex items-center gap-2 text-[#e5c45c]">
                                <Euro size={14} />
                                <span className="text-[9px] font-bold uppercase tracking-[0.15em]">
                                  {isEnglish
                                    ? "Official price per person"
                                    : "Preço oficial por pessoa"}
                                </span>
                              </div>

                              <div className="grid grid-cols-3 gap-1">
                                {priceInfo.prices.map((tier) => (
                                  <div
                                    key={tier.group}
                                    className="rounded-xl bg-white/10 px-1 py-2 text-center"
                                  >
                                    <p className="text-[9px] text-white/65">
                                      {tier.group}
                                    </p>
                                    <p className="mt-1 text-base font-bold text-[#e5c45c]">
                                      €{tier.price}
                                    </p>
                                  </div>
                                ))}
                              </div>
                            </>
                          ) : priceInfo?.type === "person" ? (
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[10px] font-bold uppercase tracking-wider text-white/75">
                                {isEnglish
                                  ? "Price per person"
                                  : "Preço por pessoa"}
                              </span>
                              <span className="text-lg font-bold text-[#e5c45c]">
                                €{priceInfo.price?.toFixed(2)}
                              </span>
                            </div>
                          ) : (
                            <p className="text-center text-xs font-semibold text-[#e5c45c]">
                              {isEnglish
                                ? "Contact us for the official price"
                                : "Consulte-nos para conhecer o preço"}
                            </p>
                          )}
                        </div>

                        <div className="mt-4 flex justify-end">
                          <Link
                            href={`/experiences/${getExperienceSlug(item.slug)}`}
                            onClick={(event) => event.stopPropagation()}
                            tabIndex={active ? 0 : -1}
                            className="flex size-11 items-center justify-center rounded-full bg-[#d8bd55] text-[#173d32] transition-all duration-300 hover:rotate-45 hover:bg-white"
                            aria-label={`Ver ${item.title}`}
                          >
                            <ArrowUpRight size={21} />
                          </Link>
                        </div>
                      </div>
                    </div>

                    {active && (
                      <div className="pointer-events-none absolute inset-0 rounded-[28px] border border-[#e5c45c]/40" />
                    )}
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* Controlos Desktop */}
          <div className="relative z-20 mt-3 flex items-center justify-center gap-7">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Experiência anterior"
                className="flex size-10 items-center justify-center rounded-full bg-[#173d32] text-white transition-all hover:bg-[#b69a43]"
              >
                <ArrowLeft size={17} />
              </button>

              <button
                type="button"
                onClick={nextSlide}
                aria-label="Próxima experiência"
                className="flex size-10 items-center justify-center rounded-full bg-[#173d32] text-white transition-all hover:bg-[#b69a43]"
              >
                <ArrowRight size={17} />
              </button>
            </div>

            <div className="flex items-center gap-2">
              {items.map((item, index) => (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Ir para experiência ${index + 1}`}
                  aria-current={activeIndex === index ? "true" : undefined}
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    activeIndex === index
                      ? "w-10 bg-[#a68b36]"
                      : "w-3 bg-[#173d32]/20 hover:bg-[#173d32]/50"
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2 font-serif text-[#173d32]">
              <span className="text-2xl font-bold">
                {String(activeIndex + 1).padStart(2, "0")}
              </span>
              <span>/</span>
              <span className="text-sm">
                {String(items.length).padStart(2, "0")}
              </span>
            </div>
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-8 flex flex-col items-center justify-center gap-3.5 border-t border-[#173d32]/10 pt-6 text-center md:mt-14 md:flex-row md:gap-8 md:pt-8"
        >
          <p className="font-serif text-base italic text-[#52645c] md:text-lg">
            {isEnglish
              ? "Your next adventure starts here."
              : "A tua próxima aventura começa aqui."}
          </p>

          <Link
            href="/booking"
            className="group flex w-full max-w-[320px] items-center justify-center gap-3 rounded-full bg-[#173d32] px-7 py-3.5 text-[10px] font-bold uppercase tracking-[0.2em] text-white transition-all hover:bg-[#b69a43] hover:text-[#173d32] md:w-auto md:py-4"
          >
            {isEnglish ? "Book an experience" : "Reservar experiência"}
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