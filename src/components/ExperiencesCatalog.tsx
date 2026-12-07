
"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Clock3,
  MapPin,
  Users,
  Sparkles,
} from "lucide-react";

import { experiences } from "@/src/data/experiences";
import { useLanguage } from "@/src/app/context/LanguageContext";

const categories = [
  "Todas",
  "Tours pela ilha",
  "Observação de tartarugas",
  "Aventura e desporto",
  "Natureza e paisagens",
  "Transfers",
  "Campismo e lazer",
];

export default function ExperiencesCatalog() {
  const { language } = useLanguage();
  const isEnglish = language === "en";
  const [activeCategory, setActiveCategory] = useState("Todas");

  const filteredExperiences = useMemo(() => {
    if (activeCategory === "Todas") return experiences;

    return experiences.filter(
      (experience) => experience.category === activeCategory
    );
  }, [activeCategory]);

  const labels = isEnglish
    ? {
        eyebrow: "J&TOUR EXPERIENCES",
        title: "Discover the island your way.",
        description:
          "From authentic cultural journeys to protected nature and ocean adventures, find the experience that suits you.",
        all: "All experiences",
        duration: "Duration",
        people: "People",
        location: "Location",
        price: "Price",
        details: "Explore experience",
        book: "Book now",
        empty: "No experiences found in this category.",
        note: "Your next unforgettable experience starts here.",
      }
    : {
        eyebrow: "EXPERIÊNCIAS J&TOUR",
        title: "Descobre a ilha ao teu ritmo.",
        description:
          "De passeios culturais a experiências na natureza e aventuras no oceano, encontra a experiência ideal para ti.",
        all: "Todas",
        duration: "Duração",
        people: "Pessoas",
        location: "Localização",
        price: "Preço",
        details: "Explorar experiência",
        book: "Reservar",
        empty: "Não existem experiências nesta categoria.",
        note: "A tua próxima experiência inesquecível começa aqui.",
      };

  return (
    <main className="overflow-hidden bg-[#fbfaf7]">
      {/* HERO */}
      <section className="relative flex min-h-[540px] items-end overflow-hidden bg-[#103d32] md:min-h-[650px]">
        <Image
          src="/images/hero/experiences.jpg"
          alt="Paisagem natural da Ilha do Maio"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#071e18]/90 via-[#103d32]/55 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071e18]/65 via-transparent to-black/10" />

        <div className="relative mx-auto w-full max-w-[1320px] px-6 pb-16 pt-36 md:px-10 md:pb-24">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-[#e6c65c]">
              <Sparkles size={15} />
              {labels.eyebrow}
            </span>

            <h1 className="mt-5 font-serif text-4xl font-bold leading-[1.08] text-white sm:text-5xl md:text-6xl lg:text-7xl">
              {labels.title}
            </h1>

            <p className="mt-6 max-w-xl text-sm leading-7 text-white/80 md:text-base md:leading-8">
              {labels.description}
            </p>

            <motion.a
              href="#catalogo"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.97 }}
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#d8bd55] px-7 py-4 text-xs font-bold uppercase tracking-wider text-[#103d32] shadow-xl shadow-black/10 transition-colors hover:bg-white"
            >
              {labels.all}
              <ArrowRight size={17} />
            </motion.a>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-[#d8bd55] via-white/40 to-transparent" />
      </section>

      {/* CATÁLOGO */}
      <section
        id="catalogo"
        className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8 md:py-24"
      >
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-10"
        >
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#a68b36]">
            {isEnglish ? "CHOOSE YOUR ADVENTURE" : "ESCOLHE A TUA EXPERIÊNCIA"}
          </p>

          <div className="mt-3 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <h2 className="max-w-2xl font-serif text-3xl font-bold text-[#103d32] sm:text-4xl md:text-5xl">
              {isEnglish
                ? "Experiences for every kind of traveller."
                : "Experiências para cada tipo de viajante."}
            </h2>

            <p className="max-w-md text-sm leading-7 text-[#68766e]">
              {isEnglish
                ? "Explore the places, traditions and natural beauty that make Maio unique."
                : "Explora os lugares, as tradições e a beleza natural que tornam o Maio especial."}
            </p>
          </div>
        </motion.div>

        {/* FILTROS */}
        <div className="-mx-5 mb-9 overflow-x-auto px-5 pb-3 sm:mx-0 sm:px-0">
          <div className="flex w-max gap-2">
            {categories.map((category) => {
              const active = activeCategory === category;

              return (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full border px-5 py-3 text-[10px] font-bold uppercase tracking-wider transition-all duration-300 ${
                    active
                      ? "border-[#103d32] bg-[#103d32] text-white shadow-lg shadow-[#103d32]/15"
                      : "border-[#e7e3d9] bg-white text-[#53645a] hover:border-[#d8bd55] hover:text-[#103d32]"
                  }`}
                >
                  {category === "Todas" ? labels.all : category}
                </button>
              );
            })}
          </div>
        </div>

        {/* CARTÕES */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filteredExperiences.map((experience, index) => (
              <motion.article
                key={experience.slug}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -7 }}
                className="group overflow-hidden rounded-[26px] border border-[#e9e5dc] bg-white shadow-sm transition-shadow duration-500 hover:shadow-2xl hover:shadow-[#103d32]/10"
              >
                <Link
                  href={`/experiences/${experience.slug}`}
                  className="block"
                >
                  <div className="relative h-[240px] overflow-hidden sm:h-[260px]">
                    <Image
                      src={experience.image}
                      alt={experience.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#071e18]/80 via-transparent to-black/10" />

                    <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-[#103d32]/75 px-3 py-2 text-[9px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
                      {experience.category}
                    </span>

                    <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 text-[10px] font-semibold text-white">
                      <span className="flex items-center gap-1.5">
                        <Clock3 size={13} className="text-[#e6c65c]" />
                        {experience.duration}
                      </span>

                      <span className="rounded-full bg-[#d8bd55] px-3 py-1.5 font-bold text-[#103d32]">
                        {experience.price}
                      </span>
                    </div>
                  </div>
                </Link>

                <div className="p-5 sm:p-6">
                  <p className="flex items-center gap-2 text-[11px] text-[#728077]">
                    <MapPin size={13} className="shrink-0 text-[#a68b36]" />
                    {experience.location}
                  </p>

                  <h3 className="mt-3 font-serif text-xl font-bold leading-snug text-[#103d32] transition-colors group-hover:text-[#a68b36] sm:text-2xl">
                    {experience.title}
                  </h3>

                  <p className="mt-3 min-h-[52px] text-sm leading-6 text-[#6d7971]">
                    {experience.subtitle}
                  </p>

                  <div className="mt-5 flex items-center gap-2 border-t border-[#eeeae2] pt-4 text-[11px] text-[#64736a]">
                    <Users size={14} className="text-[#a68b36]" />
                    {experience.participants}
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3">
                    <Link
                      href={`/experiences/${experience.slug}`}
                      className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-[#103d32] transition-colors hover:text-[#a68b36]"
                    >
                      {labels.details}
                      <ArrowRight size={14} />
                    </Link>

                    <Link
                      href={`/booking?experience=${experience.slug}`}
                      className="rounded-full bg-[#103d32] px-5 py-3 text-[10px] font-bold uppercase tracking-wider text-white transition-all hover:bg-[#d8bd55] hover:text-[#103d32]"
                    >
                      {labels.book}
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>

        {filteredExperiences.length === 0 && (
          <p className="py-16 text-center text-sm text-[#68766e]">
            {labels.empty}
          </p>
        )}
      </section>

      {/* CTA FINAL */}
      <section className="relative overflow-hidden bg-[#103d32] px-6 py-20 text-center">
        <div className="pointer-events-none absolute -left-20 -top-32 size-80 rounded-full bg-[#d8bd55]/10 blur-[100px]" />

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative mx-auto max-w-2xl"
        >
          <Sparkles className="mx-auto text-[#d8bd55]" size={25} />

          <h2 className="mt-5 font-serif text-3xl font-bold text-white sm:text-4xl">
            {labels.note}
          </h2>

          <p className="mt-4 text-sm leading-7 text-white/65">
            {isEnglish
              ? "Let our local team help you plan your visit."
              : "Deixa a nossa equipa local ajudar-te a planear a tua visita."}
          </p>

          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#d8bd55] px-7 py-4 text-xs font-bold uppercase tracking-wider text-[#103d32] transition-all hover:-translate-y-1 hover:bg-white"
          >
            {isEnglish ? "Talk to our team" : "Fala com a nossa equipa"}
            <ArrowRight size={16} />
          </Link>
        </motion.div>
      </section>
    </main>
  );
}
