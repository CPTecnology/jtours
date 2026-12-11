
"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  MapPin,
  MessageCircle,
  Compass,
  CarFront,
  Binoculars,
  Palmtree,
  Sparkles,
} from "lucide-react";

type Language = "pt" | "en";

interface AccommodationPartnerProps {
  language?: Language;
}

const content = {
  pt: {
    badge: "PARCEIRO RECOMENDADO",
    eyebrow: "ONDE FICAR",
    title: "O descanso faz parte",
    highlight: "da viagem.",
    description:
      "Descubra o Residencial Porto Inglês, uma opção de alojamento independente para complementar a sua experiência na Ilha do Maio.",
    location: "Porto Inglês · Ilha do Maio",
    partner: "Alojamento independente recomendado pela JTours",
    servicesTitle: "SERVIÇOS DISPONÍVEIS",
    services: [
      "Serviço de guia",
      "Tours pela ilha",
      "Transfers",
      "Observação de tartarugas",
    ],
    visit: "Visitar alojamento",
    contact: "WhatsApp",
    slogan: "A sua casa longe de casa.",
  },
  en: {
    badge: "RECOMMENDED PARTNER",
    eyebrow: "WHERE TO STAY",
    title: "Rest is part",
    highlight: "of the journey.",
    description:
      "Discover Residencial Porto Inglês, an independent accommodation option to complement your experience on Maio Island.",
    location: "Porto Inglês · Maio Island",
    partner: "Independent accommodation recommended by JTours",
    servicesTitle: "AVAILABLE SERVICES",
    services: [
      "Guide service",
      "Island tours",
      "Transfers",
      "Turtle watching",
    ],
    visit: "Visit accommodation",
    contact: "WhatsApp",
    slogan: "Your home away from home.",
  },
};

const serviceIcons = [Compass, Palmtree, CarFront, Binoculars];

export default function AccommodationPartner({
  language = "pt",
}: AccommodationPartnerProps) {
  const t = content[language];
  const reduceMotion = useReducedMotion();

  const whatsappUrl =
    "https://wa.me/2389577157?text=" +
    encodeURIComponent(
      language === "pt"
        ? "Olá! Gostaria de obter informações sobre o Residencial Porto Inglês."
        : "Hello! I would like information about Residencial Porto Inglês."
    );

  const reveal = {
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : 35,
      scale: reduceMotion ? 1 : 0.985,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: reduceMotion ? 0 : 0.8,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
    exit: {
      opacity: 0,
      y: reduceMotion ? 0 : -20,
      transition: { duration: 0.35 },
    },
  };

  return (
    <section
      id="accommodation-partner"
      aria-labelledby="accommodation-title"
      className="bg-[#f5f3eb] px-4 py-16 sm:px-6 lg:px-10 lg:py-24"
    >
      <div className="mx-auto max-w-[1600px]">
        <motion.article
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          whileHover={
            reduceMotion ? undefined : { y: -5, transition: { duration: 0.3 } }
          }
          className="group relative isolate min-h-[620px] overflow-hidden rounded-[28px] bg-[#103d32] shadow-[0_25px_80px_rgba(16,61,50,0.18)] sm:min-h-[570px] lg:min-h-[560px]"
        >
          {/* Imagem panorâmica como fundo de todo o card */}
          <Image
            src="/images/hero/fundd.jpg"
            alt="Residencial Porto Inglês na Ilha do Maio"
            fill
            priority={false}
            sizes="(max-width: 768px) 100vw, 1600px"
            className="absolute inset-0 -z-20 object-cover object-center transition-transform duration-[1400ms] ease-out group-hover:scale-[1.035]"
          />

          {/* Sobreposição para contraste */}
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#071e18]/90 via-[#103d32]/65 to-[#071e18]/25" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#071e18]/85 via-transparent to-[#071e18]/15" />

          {/* Badge superior */}
          <div className="absolute left-6 top-6 z-10 sm:left-9 sm:top-9">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/90 px-4 py-2.5 text-[9px] font-bold uppercase tracking-[0.2em] text-[#103d32] shadow-lg backdrop-blur-md sm:text-[10px]">
              <Sparkles size={13} className="text-[#b58b35]" />
              {t.badge}
            </span>
          </div>

          {/* Número decorativo */}
          <span className="absolute right-8 top-5 hidden font-serif text-6xl italic text-white/40 md:block">
            01
          </span>

          {/* Conteúdo principal */}
          <div className="relative flex min-h-[620px] flex-col justify-between p-6 pt-24 sm:min-h-[570px] sm:p-10 sm:pt-28 lg:min-h-[560px] lg:p-14">
            <div className="grid flex-1 items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
              {/* Texto principal */}
              <div className="max-w-2xl">
                <div className="mb-5 flex items-center gap-3">
                  <span className="h-px w-9 bg-[#d8bd55]" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.35em] text-[#e4c66b]">
                    {t.eyebrow}
                  </span>
                </div>

                <h2
                  id="accommodation-title"
                  className="font-serif text-4xl leading-[1.08] text-white sm:text-5xl lg:text-6xl xl:text-7xl"
                >
                  {t.title}
                  <br />
                  <span className="italic text-[#e0bd62]">
                    {t.highlight}
                  </span>
                </h2>

                <p className="mt-6 max-w-xl text-sm leading-7 text-white/80 sm:text-base sm:leading-8">
                  {t.description}
                </p>

                <p className="mt-8 font-serif text-xl italic text-white/90 sm:text-2xl">
                  {t.slogan}
                </p>
              </div>

              {/* Painel de informação */}
              <div className="w-full max-w-xl justify-self-end rounded-[22px] border border-white/25 bg-[#f9f7ef]/95 p-5 shadow-2xl backdrop-blur-xl sm:p-7">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#103d32] text-[#e1c15f]">
                    <MapPin size={23} />
                  </div>

                  <div className="min-w-0">
                    <h3 className="font-serif text-lg font-semibold text-[#103d32] sm:text-xl">
                      Residencial Porto Inglês
                    </h3>
                    <p className="mt-1 text-xs text-[#66766f] sm:text-sm">
                      {t.location}
                    </p>
                    <p className="mt-1 text-[10px] text-[#a47b27] sm:text-xs">
                      {t.partner}
                    </p>
                  </div>
                </div>

                <div className="my-6 h-px bg-[#103d32]/10" />

                <p className="mb-4 text-[9px] font-bold uppercase tracking-[0.25em] text-[#a47b27]">
                  {t.servicesTitle}
                </p>

                <div className="grid grid-cols-2 gap-2">
                  {t.services.map((service, index) => {
                    const Icon = serviceIcons[index];

                    return (
                      <motion.div
                        key={service}
                        whileHover={
                          reduceMotion ? undefined : { y: -3, scale: 1.02 }
                        }
                        className="flex min-h-[66px] items-center gap-3 rounded-xl border border-[#103d32]/10 bg-white/70 px-3 py-3"
                      >
                        <Icon
                          size={19}
                          strokeWidth={1.6}
                          className="shrink-0 text-[#b58b35]"
                        />
                        <span className="text-[11px] font-medium leading-4 text-[#24483c]">
                          {service}
                        </span>
                      </motion.div>
                    );
                  })}
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <motion.a
                    href="https://residencialportoingles.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={reduceMotion ? undefined : { scale: 1.025 }}
                    whileTap={reduceMotion ? undefined : { scale: 0.97 }}
                    className="inline-flex min-h-12 flex-1 items-center justify-center gap-3 rounded-full bg-[#103d32] px-5 py-3 text-xs font-bold text-white transition-colors hover:bg-[#195443]"
                  >
                    {t.visit}
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#d8bd55] text-[#103d32]">
                      <ArrowUpRight size={16} />
                    </span>
                  </motion.a>

                  <motion.a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={reduceMotion ? undefined : { scale: 1.025 }}
                    whileTap={reduceMotion ? undefined : { scale: 0.97 }}
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#103d32]/20 px-5 py-3 text-xs font-semibold text-[#103d32] transition-colors hover:bg-[#103d32]/5"
                  >
                    <MessageCircle size={16} />
                    {t.contact}
                  </motion.a>
                </div>
              </div>
            </div>

            {/* Rodapé panorâmico */}
            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/25 pt-5">
              <div className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/75">
                <span className="h-px w-7 bg-[#d8bd55]" />
                ILHA DO MAIO · CABO VERDE
              </div>

              <span className="text-[10px] tracking-wide text-white/65">
                JTours · Discover Maio
              </span>
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
