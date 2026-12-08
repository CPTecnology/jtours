
"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, MapPin, Leaf } from "lucide-react";

import { useLanguage } from "@/src/app/context/LanguageContext";
import { homeContent } from "@/src/data/home";

export default function TurtleSection() {
  const { language } = useLanguage();
  const isEnglish = language === "en";
  const content = homeContent[language].turtles;
  const shouldReduceMotion = useReducedMotion();

  const transition = {
    duration: 0.85,
    ease: [0.22, 1, 0.36, 1] as const,
  };

  return (
    <section className="relative overflow-hidden bg-white px-5 py-20 sm:px-8 md:px-10 md:py-28 lg:px-12">

      {/* DECORAÇÃO DE FUNDO */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-[#d8bd55]/[0.07] blur-[110px]"
      />

      <div className="relative mx-auto grid max-w-[1460px] items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16 xl:gap-20">

        {/* IMAGEM */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, x: -35 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={transition}
          className="relative mx-auto w-full max-w-[680px]"
        >
          {/* Elemento decorativo */}
          <div className="absolute -bottom-5 -left-5 h-32 w-32 rounded-bl-[45px] border-b-2 border-l-2 border-[#d8bd55]/60 sm:-bottom-6 sm:-left-6" />

          <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-[26px] bg-[#103d32] shadow-[0_25px_70px_rgba(16,61,50,0.13)] sm:rounded-[32px]">

            
<motion.div
  initial={{ opacity: 0, x: -35, scale: 0.97 }}
  whileInView={{ opacity: 1, x: 0, scale: 1 }}
  viewport={{ once: true, amount: 0.2 }}
  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
  className="group relative aspect-[4/3] w-full overflow-hidden rounded-[28px] bg-[#103d32] shadow-[0_25px_70px_rgba(16,61,50,0.18)] md:rounded-[32px]"
>
  <video
    autoPlay
    muted
    loop
    playsInline
    preload="metadata"
    poster="video/maio2.mp4"
    className="absolute inset-0 size-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
  >
    <source src="https://res.cloudinary.com/lveanbak/video/upload/v1796770577/site-assets/videos/maio2.mp4" type="video/mp4" />
    O seu navegador não suporta vídeos.
  </video>

  {/* Overlay cinematográfico */}
  <div className="absolute inset-0 bg-gradient-to-t from-[#103d32]/65 via-[#103d32]/5 to-black/10" />

  {/* Localização */}
  <div className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#103d32]/80 px-5 py-3 text-xs font-bold text-white shadow-lg backdrop-blur-md">
    <MapPin size={15} className="text-[#d8bd55]" />
    Ilha do Maio · Cabo Verde
  </div>

  <div className="pointer-events-none absolute inset-3 rounded-[22px] border border-white/20 md:inset-4 md:rounded-[25px]" />
</motion.div>


            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#103d32]/65 via-transparent to-black/5" />

            {/* Etiqueta da localização */}
            <div className="absolute bottom-4 left-4 inline-flex max-w-[calc(100%-2rem)] items-center gap-2 rounded-full border border-white/20 bg-[#103d32]/85 px-4 py-2.5 text-[10px] font-bold uppercase tracking-wide text-white shadow-lg backdrop-blur-md sm:bottom-6 sm:left-6 sm:px-5 sm:text-xs">
              <MapPin size={14} className="shrink-0 text-[#d8bd55]" />
              <span>
                {isEnglish
                  ? "Maio Island · Cape Verde"
                  : "Ilha do Maio · Cabo Verde"}
              </span>
            </div>

            {/* Contorno interior */}
            <div className="pointer-events-none absolute inset-3 rounded-[20px] border border-white/20 sm:inset-4 sm:rounded-[25px]" />
          </div>

          {/* Pequeno elemento decorativo */}
          <div className="absolute -right-3 -top-4 flex size-14 items-center justify-center rounded-2xl  text-[#173d32]  sm:-right-5 sm:-top-5 sm:size-16">
            <Leaf size={45} strokeWidth={1.5} />
          </div>
        </motion.div>

        {/* CONTEÚDO */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, x: 35 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ ...transition, delay: 0.1 }}
          className="relative"
        >
          {/* EYEBROW */}
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#d8bd55]" />

            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#a68b36] sm:text-xs">
              {content.eyebrow}
            </span>
          </div>

          {/* TÍTULO */}
          <h2 className="mt-5 max-w-2xl font-serif text-3xl font-bold leading-[1.13] tracking-tight text-[#173d32] sm:text-4xl md:text-5xl xl:text-[58px]">
            {content.title}
          </h2>

          {/* DESCRIÇÃO */}
          <p className="mt-6 max-w-2xl text-sm leading-7 text-[#65736b] sm:text-base sm:leading-8">
            {content.description}
          </p>

          {/* INDICADORES */}
          <div className="my-8 grid grid-cols-2 gap-5 border-y border-[#e7e7dd] py-6 sm:my-9 sm:gap-8 sm:py-8">

            <div className="group">
              <span className="block font-serif text-2xl font-bold text-[#103d32] transition-colors duration-300 group-hover:text-[#a78336] sm:text-3xl">
                Maio
              </span>

              <span className="mt-2 block text-[11px] leading-5 text-[#7b877f] sm:text-xs">
                {isEnglish
                  ? "Nature and conservation"
                  : "Natureza e conservação"}
              </span>
            </div>

            <div className="group">
              <span className="block font-serif text-2xl font-bold text-[#103d32] transition-colors duration-300 group-hover:text-[#a78336] sm:text-3xl">
                UNESCO
              </span>

              <span className="mt-2 block text-[11px] leading-5 text-[#7b877f] sm:text-xs">
                {isEnglish
                  ? "Biosphere Reserve"
                  : "Reserva da Biosfera"}
              </span>
            </div>
          </div>

          {/* CTA */}
          <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
            <Link
              href="/about"
              className="group inline-flex min-h-13 w-full items-center justify-center gap-4 rounded-full bg-[#103d32] px-7 py-4 text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-[#103d32]/15 transition-all duration-300 hover:-translate-y-1 hover:bg-[#d8bd55] hover:text-[#173d32] sm:w-auto"
            >
              {content.button}

              <ArrowRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

            <span className="flex items-center gap-2 text-xs font-medium text-[#65736b]">
              <ShieldCheckIcon />
              {isEnglish
                ? "Local operator in Maio"
                : "Operador local no Maio"}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ShieldCheckIcon() {
  return (
    <span className="inline-flex size-5 items-center justify-center text-[#d8bd55]">
      <svg
        viewBox="0 0 24 24"
        width="19"
        height="19"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 3l7 3v5c0 5-3.5 8-7 10-3.5-2-7-5-7-10V6l7-3z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    </span>
  );
}
