
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock3,
  MapPin,
  Users,
  CalendarDays,
} from "lucide-react";

import type { Experience } from "@/src/data/experiences";
import { useLanguage } from "@/src/app/context/LanguageContext";

type Props = {
  experience: Experience;
};

export default function ExperienceDetails({ experience }: Props) {
  const { language } = useLanguage();
  const isEnglish = language === "en";

  const text = isEnglish
    ? {
        back: "All experiences",
        eyebrow: "DISCOVER THE EXPERIENCE",
        duration: "Duration",
        people: "Participants",
        location: "Location",
        price: "Price",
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
    <main className="overflow-hidden bg-[#fbfaf7]">
      {/* HERO */}
      <section className="relative flex min-h-[570px] items-end overflow-hidden bg-[#103d32] md:min-h-[690px]">
        <Image
          src={experience.image}
          alt={experience.title}
          fill
          priority
          sizes="100vw"
          className="object-cover"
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
              className="mb-9 inline-flex items-center gap-2 text-xs font-semibold text-white/80 transition-colors hover:text-[#e6c65c]"
            >
              <ArrowLeft size={15} />
              {text.back}
            </Link>

            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#e6c65c]">
              {text.eyebrow}
            </p>

            <h1 className="mt-4 font-serif text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl">
              {experience.title}
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-7 text-white/80 md:text-base">
              {experience.subtitle}
            </p>

            <Link
              href={`/booking?experience=${experience.slug}`}
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#d8bd55] px-7 py-4 text-xs font-bold uppercase tracking-wider text-[#103d32] transition-all hover:-translate-y-1 hover:bg-white"
            >
              {text.reserve}
              <ArrowRight size={16} />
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
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#f4f1e8] text-[#a68b36]">
                  <Icon size={19} />
                </span>

                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#8b948d]">
                    {item.label}
                  </p>
                  <p className="mt-2 text-sm font-semibold leading-6 text-[#103d32]">
                    {item.value}
                  </p>
                </div>
              </div>
            );
          })}

          <div className="flex items-start gap-3">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#f4f1e8] text-[#a68b36]">
              <CalendarDays size={19} />
            </span>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#8b948d]">
                {text.price}
              </p>
              <p className="mt-2 text-sm font-semibold text-[#103d32]">
                {experience.price}
              </p>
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
      <section className="bg-white py-20 md:py-24">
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
              <motion.div
                key={image}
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
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-[#103d32] px-6 py-20 text-center md:py-24">
        <div className="pointer-events-none absolute -right-20 -top-28 size-80 rounded-full bg-[#d8bd55]/10 blur-[100px]" />

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative mx-auto max-w-2xl"
        >
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#e6c65c]">
            J&TOUR · ILHA DO MAIO
          </p>

          <h2 className="mt-4 font-serif text-3xl font-bold text-white sm:text-4xl md:text-5xl">
            {text.booking}
          </h2>

          <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-white/70">
            {text.bookingText}
          </p>

          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href={`/booking?experience=${experience.slug}`}
              className="inline-flex items-center justify-center gap-3 rounded-full bg-[#d8bd55] px-7 py-4 text-xs font-bold uppercase tracking-wider text-[#103d32] transition-all hover:-translate-y-1 hover:bg-white"
            >
              {text.reserve}
              <ArrowRight size={16} />
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full border border-white/30 px-7 py-4 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:border-[#d8bd55] hover:text-[#d8bd55]"
            >
              {text.contact}
            </Link>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
