"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock3,
  MapPin,
  Users,
  CalendarDays,
  X,
} from "lucide-react";

import type { Experience } from "@/src/data/experiences";
import { useLanguage } from "@/src/app/context/LanguageContext";
import FinalCTA from "./home/FinalCTA";

type Props = {
  experience: Experience;
};

export default function ExperienceDetails({ experience }: Props) {
  const { language } = useLanguage();
  const isEnglish = language === "en";
  const [activeGalleryIndex, setActiveGalleryIndex] = useState<number | null>(
    null,
  );

  useEffect(() => {
    if (activeGalleryIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveGalleryIndex(null);
      if (event.key === "ArrowRight") {
        setActiveGalleryIndex((index) =>
          index === null ? null : (index + 1) % experience.gallery.length,
        );
      }
      if (event.key === "ArrowLeft") {
        setActiveGalleryIndex((index) =>
          index === null
            ? null
            : (index - 1 + experience.gallery.length) %
              experience.gallery.length,
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeGalleryIndex, experience.gallery.length]);

  const activeGalleryImage =
    activeGalleryIndex === null ? null : experience.gallery[activeGalleryIndex];

  const text = isEnglish
    ? {
        back: "All experiences",
        eyebrow: "DISCOVER THE EXPERIENCE",
        duration: "Duration",
        people: "Participants",
        location: "Location",
        price: "Price",
        perPerson: "per person",
        about: "About this experience",
        highlights: "What you will experience",
        gallery: "Experience gallery",
        booking: "Ready to discover Maio?",
        bookingText:
          "Contact our local team and plan your next experience on the island.",
        reserve: "Request a reservation",
        contact: "Contact our team",
        from: "Local experience",
      }
    : {
        back: "Todas as experiências",
        eyebrow: "DESCOBRE ESTA EXPERIÊNCIA",
        duration: "Duração",
        people: "Participantes",
        location: "Localização",
        price: "Preço",
        perPerson: "por pessoa",
        about: "Sobre esta experiência",
        highlights: "O que vais encontrar",
        gallery: "Galeria da experiência",
        booking: "Pronto para descobrir o Maio?",
        bookingText:
          "Contacta a nossa equipa local e planeia a tua próxima experiência na ilha.",
        reserve: "Solicitar reserva",
        contact: "Contactar a equipa",
        from: "Experiência local",
      };

  const info = [
    {
      icon: Clock3,
      label: text.duration,
      value: experience.duration,
    },
    {
      icon: Users,
      label: text.people,
      value: experience.participants,
    },
    {
      icon: MapPin,
      label: text.location,
      value: experience.location,
    },
  ];

  return (
    <>
      <main className="overflow-hidden bg-[#fbfaf7]">
        {/* HERO */}
        <section className="relative flex min-h-[600px] items-end overflow-hidden bg-[#103d32] md:min-h-[700px]">
          <Image
            src={experience.image}
            alt={experience.title}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#071e18] via-[#071e18]/40 to-black/10" />

          <div className="relative mx-auto w-full max-w-[1320px] px-6 pb-14 pt-36 md:px-10 md:pb-24">
            <motion.div
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-3xl"
            >
              <Link
                href="/experiences"
                className="mb-9 inline-flex items-center gap-2 text-lg font-semibold text-white/80 transition-colors hover:text-[#e6c65c]"
              >
                <ArrowLeft size={25} />
                {text.back}
              </Link>

              <p className="text-base font-bold uppercase tracking-[0.22em] text-[#e6c65c]">
                {text.eyebrow}
              </p>

              <h1 className="mt-4 font-serif text-5xl font-bold leading-tight text-white sm:text-6xl md:text-7xl">
                {experience.title}
              </h1>

              <p className="mt-5 max-w-xl text-base leading-7 text-white/80 md:text-base">
                {experience.subtitle}
              </p>

              <Link
                href={`/booking?experience=${experience.slug}`}
                className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#d8bd55] px-7 py-4 text-lg font-bold uppercase tracking-wider text-[#103d32] transition-all hover:-translate-y-1 hover:bg-white"
              >
                {text.reserve}
                <ArrowRight size={25} />
              </Link>
            </motion.div>
          </div>
        </section>

        {/* INFORMAÇÕES */}
        <section className="relative z-10 mx-auto -mt-7 max-w-[1200px] px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2 }}
            className="grid gap-5 rounded-3xl border border-[#e9e5dc] bg-white p-6 shadow-xl shadow-[#103d32]/[0.06] sm:grid-cols-2 sm:p-8 lg:grid-cols-4"
          >
            {info.map((item) => {
              const Icon = item.icon;

              return (
                <div key={item.label} className="flex items-start gap-3">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl  text-[#a68b36]">
                    <Icon size={30} />
                  </span>

                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#575a57]">
                      {item.label}
                    </p>
                    <p className="mt-2 text-base font-semibold leading-6 text-[#103d32]">
                      {item.value}
                    </p>
                  </div>
                </div>
              );
            })}

            <div className="flex items-start gap-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl  text-[#a68b36]">
                <CalendarDays size={34} />
              </span>

              <div className="min-w-0 flex-1">
                <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#575a57]">
                  {text.price}
                </p>

                <p className="mt-1 text-xs text-[#777a75]">{text.perPerson}</p>

                <div className="mt-3 space-y-3">
                  {experience.prices.map((price, index) => (
                    <div
                      key={`${price.people}-${index}`}
                      className="flex items-center justify-between gap-3 border-b border-[#103d32]/10 pb-2 last:border-0 last:pb-0"
                    >
                      <span className="text-sm font-medium text-[#575a57]">
                        {price.people}
                      </span>

                      <span className="text-lg font-bold tabular-nums text-[#103d32]">
                        €{price.amount}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* DESCRIÇÃO E DESTAQUES */}
        <section className="mx-auto grid max-w-[1200px] gap-12 px-6 py-20 md:grid-cols-2 md:gap-20 md:py-28">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#a68b36]">
              {text.from}
            </p>

            <h2 className="mt-4 font-serif text-3xl font-bold leading-tight text-[#103d32] sm:text-4xl">
              {text.about}
            </h2>

            <p className="mt-6 text-sm leading-8 text-[#68766e] md:text-base">
              {experience.description}
            </p>

            <div className="mt-8 flex items-start gap-3 rounded-2xl bg-[#f0eee5] p-5">
              <MapPin className="mt-1 shrink-0 text-[#a68b36]" size={19} />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#103d32]">
                  {text.location}
                </p>
                <p className="mt-2 text-sm leading-6 text-[#68766e]">
                  {experience.location}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 mt-10">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl  text-[#a68b36]">
                <CalendarDays size={34} />
              </span>

              <div className="min-w-0 flex-1">
                <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#575a57]">
                  {text.price}
                </p>

                <p className="mt-1 text-xs text-[#777a75]">{text.perPerson}</p>

                <div className="mt-3 space-y-3">
                  {experience.prices.map((price, index) => (
                    <div
                      key={`${price.people}-${index}`}
                      className="flex items-center justify-between gap-3 border-b border-[#103d32]/10 pb-2 last:border-0 last:pb-0"
                    >
                      <span className="text-sm font-medium text-[#575a57]">
                        {price.people}
                      </span>

                      <span className="text-lg font-bold tabular-nums text-[#103d32]">
                        €{price.amount}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#a68b36]">
              J&TOUR · MAIO
            </p>

            <h2 className="mt-4 font-serif text-3xl font-bold text-[#103d32] sm:text-4xl">
              {text.highlights}
            </h2>

            <div className="mt-8 space-y-5">
              {experience.highlights.map((highlight, index) => (
                <motion.div
                  key={highlight}
                  initial={{ opacity: 0, x: 15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2
                    size={19}
                    className="mt-0.5 shrink-0 text-[#a68b36]"
                  />
                  <p className="text-sm leading-7 text-[#596a60]">
                    {highlight}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* GALERIA */}
        <section className="bg-white py-10 md:py-14">
          <div className="mx-auto max-w-[1320px] px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-10"
            >
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#a68b36]">
                J&TOUR · CABO VERDE
              </p>
              <h2 className="mt-3 font-serif text-3xl font-bold text-[#103d32] sm:text-4xl">
                {text.gallery}
              </h2>
            </motion.div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {experience.gallery.map((image, index) => (
                <motion.button
                  key={image}
                  type="button"
                  onClick={() => setActiveGalleryIndex(index)}
                  aria-label={
                    isEnglish
                      ? `Enlarge image ${index + 1} from ${experience.title}`
                      : `Ampliar imagem ${index + 1} de ${experience.title}`
                  }
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.55, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className={`relative overflow-hidden rounded-3xl ${
                    index === 0
                      ? "h-[260px] sm:col-span-2 sm:h-[360px] lg:col-span-2"
                      : "h-[260px] sm:h-[360px]"
                  }`}
                >
                  <Image
                    src={image}
                    alt={`${experience.title} - ${index + 1}`}
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <span className="absolute inset-0 bg-black/0 transition-colors hover:bg-black/10" />
                </motion.button>
              ))}
            </div>
          </div>
        </section>

        <AnimatePresence>
          {activeGalleryImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveGalleryIndex(null)}
              className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
              role="dialog"
              aria-modal="true"
              aria-label={text.gallery}
            >
              <button
                type="button"
                onClick={() => setActiveGalleryIndex(null)}
                aria-label={isEnglish ? "Close image" : "Fechar imagem"}
                className="absolute right-4 top-4 z-10 flex size-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 sm:right-6 sm:top-6"
              >
                <X size={22} />
              </button>

              {experience.gallery.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      setActiveGalleryIndex((index) =>
                        index === null
                          ? null
                          : (index - 1 + experience.gallery.length) %
                            experience.gallery.length,
                      );
                    }}
                    aria-label={
                      isEnglish ? "Previous image" : "Imagem anterior"
                    }
                    className="absolute left-3 z-10 flex size-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 sm:left-6"
                  >
                    <ChevronLeft size={26} />
                  </button>
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      setActiveGalleryIndex((index) =>
                        index === null
                          ? null
                          : (index + 1) % experience.gallery.length,
                      );
                    }}
                    aria-label={isEnglish ? "Next image" : "Próxima imagem"}
                    className="absolute right-3 z-10 flex size-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 sm:right-6"
                  >
                    <ChevronRight size={26} />
                  </button>
                </>
              )}

              <motion.div
                key={activeGalleryImage}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.2 }}
                onClick={(event) => event.stopPropagation()}
                className="relative h-[75vh] w-full max-w-5xl"
              >
                <Image
                  src={activeGalleryImage}
                  alt={`${experience.title} - ${(activeGalleryIndex ?? 0) + 1}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 80vw"
                  className="object-contain"
                  priority
                />
                <p className="absolute -bottom-8 left-0 right-0 text-center text-sm text-white/80">
                  {(activeGalleryIndex ?? 0) + 1} / {experience.gallery.length}
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      <FinalCTA />
    </>
  );
}
