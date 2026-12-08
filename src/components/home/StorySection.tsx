"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

import { useLanguage } from "@/src/app/context/LanguageContext";
import { homeContent } from "@/src/data/home";

export default function StorySection() {
  const { language } = useLanguage();
  const isEnglish = language === "en";
  const content = homeContent[language].story;

  // Divide automaticamente o título para destacar as últimas palavras em serif itálico
  const words = content.title.trim().split(/\s+/);
  const splitCount = words.length >= 4 ? 2 : words.length > 1 ? 1 : 0;
  const mainTitle =
    splitCount > 0 ? words.slice(0, -splitCount).join(" ") : content.title;
  const accentTitle = splitCount > 0 ? words.slice(-splitCount).join(" ") : "";

  return (
    <section className="relative flex min-h-[480px] items-center justify-center overflow-hidden bg-[#0b2a22] px-6 py-24 text-center md:min-h-[560px] md:px-10 md:py-32">
      {/* IMAGEM DE FUNDO COM ZOOM SUAVE */}
      <motion.img
        src="https://res.cloudinary.com/lveanbak/image/upload/v1796770424/site-assets/images/hero/maio.jpg"
        alt={content.title}
        initial={{ scale: 1.08 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 size-full object-cover object-center"
      />

      {/* OVERLAY CINEMATOGRÁFICO (mantém a foto viva mas garante leitura perfeita) */}
      <div
        className="absolute inset-0 bg-gradient-to-b"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(7,31,25,0.68)_0%,rgba(7,31,25,0.25)_65%,rgba(7,31,25,0.6)_100%)]"
        aria-hidden="true"
      />

      {/* CONTEÚDO CENTRAL */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto max-w-3xl"
      >
       

        {/* TÍTULO DE ALTO IMPACTO (SANS + SERIF ITÁLICO) */}
        <h2 className="text-4xl font-extrabold leading-[1.06] tracking-tight text-white drop-shadow-sm sm:text-5xl md:text-5xl lg:text-[64px]">
          <span>{mainTitle}</span>
          {accentTitle && (
            <span className="mt-1 block font-serif font-medium italic text-[#e5c45c]">
              {accentTitle}
            </span>
          )}
        </h2>

        {/* DESCRIÇÃO */}
        <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base md:text-[17px]">
          {content.description}
        </p>

        {/* BOTÕES EM PÍLULA */}
        <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row sm:gap-4">
          <Link
            href="/booking"
            className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#d8bd55] px-7 py-3.5 text-sm font-bold text-[#0e3229] shadow-lg shadow-black/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#ebd477] hover:shadow-xl sm:w-auto"
          >
            <span>{isEnglish ? "Reserve now" : "Reservar agora"}</span>
            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>

          <Link
            href="/experiences"
            className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-white/25 bg-black/35 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#e5c45c]/65 hover:bg-[#103d32]/75 sm:w-auto"
          >
            
            <span>
              {isEnglish ? "Explore experiences" : "Explorar experiências"}
            </span>
          </Link>
        </div>
      </motion.div>
    </section>
  );
}