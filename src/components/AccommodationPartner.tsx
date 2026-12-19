"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  BedDouble,
  Binoculars,
  CarFront,
  Compass,
  Handshake,
  MapPin,
  Palmtree,
  Sparkles,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

type Language = "pt" | "en";

interface AccommodationPartnerProps {
  language?: Language;
  accommodationUrl?: string;
}

const content = {
  pt: {
    badge: "PARCEIRO RECOMENDADO",
    eyebrow: "ONDE FICAR",
    title: "O descanso faz parte",
    highlight: "da viagem",
    description:
      "No coração de Porto Inglês, perto de tudo o que precisa. Descubra o Residencial Porto Inglês, uma opção de alojamento independente recomendada pela JTours para complementar a sua estadia na Ilha do Maio.",
    tagline: "Conforto · Hospitalidade · Boa localização",
    groupDiscount:
      "5% de desconto no Residencial para grupos com mais de 6 pessoas.",
    location: "Porto Inglês · Ilha do Maio",
    partner: "Alojamento independente recomendado pela JTours",
    roomsTitle: "OS NOSSOS QUARTOS",
    rooms: [
      { name: "Single", detail: "1 pessoa" },
      { name: "Duplo", detail: "2 pessoas" },
      { name: "Triplo", detail: "3 pessoas" },
      { name: "Twin", detail: "2 pessoas" },
    ],
    servicesTitle: "SERVIÇOS DISPONÍVEIS",
    services: [
      "Serviço de guia",
      "Tour volta à ilha",
      "Transfere",
      "Observação de tartarugas",
    ],
    contactsTitle: "CONTACTOS & RESERVAS",
    visit: "Visitar alojamento",
    slogan: "Sinta-se em casa, longe de casa!",
    whatsappMessage:
      "Olá! Gostaria de obter informações sobre disponibilidade no Residencial Porto Inglês.",
  },
  en: {
    badge: "RECOMMENDED PARTNER",
    eyebrow: "WHERE TO STAY",
    title: "Rest is part",
    highlight: "of the journey.",
    description:
      "In the heart of Porto Inglês, close to everything you need. Discover Residencial Porto Inglês, an independent accommodation option recommended by JTours to complement your stay on Maio Island.",
    tagline: "Comfort · Hospitality · Great location",
    groupDiscount:
      "5% discount at the accommodation for groups of more than 6 people.",
    location: "Porto Inglês · Maio Island",
    partner: "Independent accommodation recommended by JTours",
    roomsTitle: "OUR ROOMS",
    rooms: [
      { name: "Single", detail: "1 guest" },
      { name: "Double", detail: "2 guests" },
      { name: "Triple", detail: "3 guests" },
      { name: "Twin", detail: "2 guests" },
    ],
    servicesTitle: "AVAILABLE SERVICES",
    services: ["Guide service", "Island tour", "Transfer", "Turtle watching"],
    contactsTitle: "CONTACTS & BOOKINGS",
    visit: "Visit accommodation",
    slogan: "Feel at home, away from home!",
    whatsappMessage:
      "Hello! I would like information about availability at Residencial Porto Inglês.",
  },
};

const serviceIcons = [Compass, Palmtree, CarFront, Binoculars];

const phoneContacts = [{ label: "WhatsApp", wa: "2389577157" }];

export default function AccommodationPartner({
  language = "pt",
  accommodationUrl,
}: AccommodationPartnerProps) {
  const t = content[language];
  const reduceMotion = useReducedMotion();

  const buildWhatsappUrl = (phone: string) =>
    `https://wa.me/${phone}?text=${encodeURIComponent(t.whatsappMessage)}`;

  const reveal = {
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : 28,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceMotion ? 0 : 0.75,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  return (
    <section
      id="accommodation-partner"
      aria-labelledby="accommodation-title"
      className="w-full overflow-hidden  py-10 sm:py-14 lg:py-24"
    >
      <motion.article
        variants={reveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="group relative isolate mx-auto px-2 w-full overflow-hidden bg-[#103d32] shadow-[0_25px_80px_rgba(16,61,50,0.18)]"
      >
        {/* Imagem de fundo */}
        <Image
          src="/images/hero/fundd.jpg"
          alt="Residencial Porto Inglês na Ilha do Maio"
          fill
          priority={false}
          sizes="100vw"
          className="absolute inset-0 -z-20 object-cover object-center transition-transform duration-[1400ms] ease-out group-hover:scale-[1.03]"
        />

        {/* Overlay */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#061914]/95 via-[#0b2a22]/70 to-[#061914]/45" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#061914]/70 via-transparent to-[#061914]/25" />

        <div className="relative mx-auto flex min-h-[auto] w-full max-w-[1530px] flex-col px-4 py-6 sm:px-7 sm:py-9 md:px-10 lg:min-h-[640px] lg:px-12 lg:py-12">
          {/* Badge */}
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex max-w-[90%] items-center gap-2.5 rounded-full border border-[#d8bd55]/50 bg-white/95 px-3.5 py-2 text-[9px] font-extrabold uppercase tracking-[0.14em] text-[#103d32] shadow-lg shadow-black/10 backdrop-blur-md transition-all duration-300 hover:border-[#d8bd55] hover:bg-white sm:px-4 sm:py-2.5 sm:text-[10px] sm:tracking-[0.18em]">
              <Handshake
                size={25}
                className="text-[#b58b35]"
                strokeWidth={2.2}
              />
              <span className="truncate text-[#b58b35]">{t.badge}</span>
            </span>

            <span
              aria-hidden="true"
              className="hidden select-none font-serif text-5xl italic leading-none text-white/35 md:block lg:text-6xl"
            >
              #01
            </span>
          </div>

          {/* Conteúdo principal */}
          <div className="my-8 grid w-full grid-cols-1 items-center gap-8 sm:my-10 sm:gap-10 lg:my-auto lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:py-12">
            {/* Texto editorial */}
            <div className="w-full min-w-0 max-w-2xl">
              <div className="mb-4 flex items-center gap-3 sm:mb-5">
                <span className="h-px w-9 shrink-0 bg-[#d8bd55]" />
                <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#e4c66b] sm:text-[11px] sm:tracking-[0.35em]">
                  {t.eyebrow}
                </span>
              </div>

              <h2
                id="accommodation-title"
                className="font-serif text-[clamp(2.1rem,7vw,4.5rem)] leading-[1.08] text-white drop-shadow-sm"
              >
                {t.title}
                <br />
                <span className="italic text-[#e4c267]">{t.highlight}</span>
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-white/85 sm:mt-6 sm:text-base sm:leading-8">
                {t.description}
              </p>

              <p className="mt-4 text-[9px] font-semibold uppercase tracking-[0.15em] text-[#e4c66b]/90 sm:text-[11px] sm:tracking-[0.22em]">
                {t.tagline}
              </p>

              <p className="mt-5 flex max-w-xl items-center gap-2 rounded-xl border border-[#e4c267]/35 bg-white/10 px-4 py-3 text-sm font-semibold leading-6 text-[#f3d982] backdrop-blur-sm">
                <Sparkles size={18} className="shrink-0" />
                {t.groupDiscount}
              </p>

              <div className="mt-6 flex items-start gap-3 sm:mt-7">
                <span className="mt-1 h-5 w-0.5 shrink-0 rounded-full bg-[#e4c267]/80" />
                <p className="font-serif text-lg italic text-white/95 sm:text-xl md:text-2xl">
                  {t.slogan}
                </p>
              </div>
            </div>

            {/* Cartão do parceiro */}
            <div className="w-full min-w-0 rounded-2xl border border-white/50 bg-white p-4 shadow-2xl sm:rounded-[24px] sm:p-6 md:p-7 lg:justify-self-end">
              {/* Cabeçalho */}
              <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                <div className="relative size-14 shrink-0 overflow-hidden rounded-xl sm:size-16 md:size-20">
                  <Image
                    src="/images/hero/resi.jpeg"
                    alt="Logótipo Residencial Porto Inglês"
                    fill
                    sizes="80px"
                    className="object-contain p-1"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="font-serif text-lg font-semibold leading-tight text-[#103d32] sm:text-xl md:text-2xl">
                    Residencial Porto Inglês
                  </h3>

                  <p className="mt-1 flex items-start gap-1.5 text-xs font-medium text-[#52635c] sm:text-sm">
                    <MapPin
                      size={14}
                      className="mt-0.5 shrink-0 text-[#b58b35]"
                    />
                    <span>{t.location}</span>
                  </p>

                  <p className="mt-1 text-[10px] font-medium leading-relaxed text-[#9b7320] sm:text-xs">
                    {t.partner}
                  </p>
                </div>
              </div>

              <div className="my-4 h-px bg-[#103d32]/10" />

              {/* Quartos */}
              <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#9b7320]">
                {t.roomsTitle}
              </p>

              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
                {t.rooms.map((room) => (
                  <div
                    key={room.name}
                    className="flex min-w-0 flex-col gap-1 rounded-xl border border-[#103d32]/10 bg-[#103d32]/[0.025] px-2.5 py-3 sm:px-3"
                  >
                    <div className="flex items-center gap-1.5 text-[#103d32]">
                      <BedDouble
                        size={17}
                        className="shrink-0 text-[#b58b35]"
                      />
                      <span className="text-xs font-semibold">{room.name}</span>
                    </div>
                    <span className="pl-6 text-[10px] text-[#52635c]">
                      {room.detail}
                    </span>
                  </div>
                ))}
              </div>

              {/* Serviços */}
              <p className="mb-3 mt-5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#9b7320]">
                {t.servicesTitle}
              </p>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {t.services.map((service, index) => {
                  const Icon = serviceIcons[index];

                  return (
                    <motion.div
                      key={service}
                      whileHover={
                        reduceMotion ? undefined : { y: -2, scale: 1.01 }
                      }
                      transition={{ duration: 0.2 }}
                      className="flex min-w-0 items-center gap-3 rounded-xl border border-[#103d32]/10 bg-white px-3 py-2.5 shadow-sm transition-colors hover:border-[#b58b35]/40"
                    >
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg text-[#b58b35]">
                        <Icon size={21} strokeWidth={1.75} />
                      </span>
                      <span className="text-xs font-medium leading-snug text-[#1c3e33]">
                        {service}
                      </span>
                    </motion.div>
                  );
                })}
              </div>

              {/* Contactos */}
              <div className="mt-5 border-t border-[#103d32]/10 pt-4">
                <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#9b7320]">
                  {t.contactsTitle}
                </p>

                <div className="flex flex-col gap-2 sm:flex-row">
                  {phoneContacts.map((phone) => (
                    <a
                      key={phone.wa}
                      href={buildWhatsappUrl(phone.wa)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-[#103d32] px-4 py-3 text-xs font-semibold tracking-wide text-white shadow-sm transition-all hover:bg-[#175244] active:scale-[0.99]"
                    >
                      <FaWhatsapp
                        size={21}
                        className="shrink-0 text-[#e4c267]"
                      />
                      <span>{phone.label}</span>
                    </a>
                  ))}

                  {accommodationUrl && (
                    <a
                      href={accommodationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={t.visit}
                      title={t.visit}
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#103d32]/20 bg-white px-4 py-3 text-xs font-semibold text-[#103d32] transition-all hover:border-[#103d32]/40 hover:bg-[#103d32]/5"
                    >
                      <span>{t.visit}</span>
                      <ArrowUpRight size={16} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.article>
    </section>
  );
}
