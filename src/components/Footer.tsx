"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import {
  MapPin,
  Phone,
  MessageCircle,
  Mail,
  ArrowUpRight,
} from "lucide-react";

import { useLanguage } from "../app/context/LanguageContext";
import { FaWhatsapp } from "react-icons/fa";

const footerLinks = [
  { label: "experiences", href: "/experiences" },
  { label: "explore", href: "/destinations" },
  { label: "residence", href: "/residencial" },
  { label: "about", href: "/about" },
  { label: "contact", href: "/contact" },
] as const;

export default function Footer() {
  const { t, language } = useLanguage();
  const isEnglish = language === "en";

  const experienceLinks = [
    { label: t.footer.tours, href: "/experiences" },
    { label: t.footer.turtles, href: "/experiences" },
    { label: t.footer.adventure, href: "/experiences" },
    { label: t.footer.nature, href: "/experiences" },
    { label: t.footer.transfers, href: "/experiences" },
    { label: t.footer.leisure, href: "/experiences" },
  ];

  const year = 2026;

  return (
    <motion.footer
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative bg-transparent text-[#103d32]"
    >
      {/* CORPO BRANCO */}
      <div className="relative overflow-hidden bg-white">
        {/* Marca d'água sutil de bússola no canto inferior direito */}
        <svg
          viewBox="0 0 200 200"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 -right-16 h-[320px] w-[320px] text-[#103d32]/[0.035]"
        >
          <circle
            cx="100"
            cy="100"
            r="90"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <circle
            cx="100"
            cy="100"
            r="62"
            stroke="currentColor"
            strokeWidth="1"
          />
          <path
            d="M100 8L112 88L192 100L112 112L100 192L88 112L8 100L88 88L100 8Z"
            stroke="currentColor"
            strokeWidth="1.2"
          />
        </svg>

        <div className="relative mx-auto max-w-[1530px] px-5 pb-8 pt-8 sm:px-6 md:px-10 md:pt-12 xl:px-12">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_1.25fr_1.15fr] lg:gap-12">
            {/* MARCA & PROPOSTA */}
            <div className="flex flex-col items-start">
              <Link
                href="/"
                className="group mb-4 inline-flex items-center gap-3"
                aria-label={
                  isEnglish ? "J&Tour - Home" : "J&Tour - Página inicial"
                }
              >
                <Image
                  src="https://res.cloudinary.com/lveanbak/image/upload/v1796770428/site-assets/images/logo/logoo.png"
                  alt="J&Tour"
                  width={160}
                  height={68}
                  priority
                  className="h-25 w-auto md:ml-5 object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-[1.03] sm:h-30"
                />
              </Link>

              <p className="font-serif text-xl font-medium italic leading-snug text-[#103d32] sm:text-2xl">
                {isEnglish
                  ? "Maio Island at your own pace"
                  : "Ilha do Maio ao seu ritmo"}
              </p>

              <p className="mt-3 max-w-sm text-sm leading-7 text-[#103d32]/65">
                {t.footer.description}
              </p>

              {/* Botões CTA */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href="/booking"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[#103d32] px-6 py-3 text-xs font-bold uppercase tracking-[0.12em] text-white shadow-md shadow-[#103d32]/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#d8bd55] hover:text-[#103d32]"
                >
                  <span>{t.footer.reserve}</span>
                  <ArrowUpRight
                    size={15}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </div>
            </div>

            {/* NAVEGAÇÃO + EXPERIÊNCIAS (2 colunas mesmo no mobile) */}
            <div className="grid grid-cols-2 gap-8 sm:gap-10">
              {/* NAVIGATION */}
              <div>
                <h3 className="mb-2 text-[13px] font-bold uppercase tracking-[0.22em] text-[#574b21]">
                  {t.footer.navigation}
                </h3>
                <div className="mb-5 h-[1.5px] w-7 bg-[#5c5023]" />

                <ul className="space-y-3.5">
                  {footerLinks.map((item) => (
                    <li key={item.href + item.label}>
                      <Link
                        href={item.href}
                        className="group inline-flex items-center gap-2 text-sm font-medium text-[#103d32]/75 transition-all duration-200 hover:translate-x-1 hover:text-[#103d32]"
                      >
                        <span>{t.nav[item.label]}</span>
                        <ArrowUpRight
                          size={13}
                          className="text-[#a78339] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* EXPERIENCES */}
              <div>
                <h3 className="mb-2 text-[13px] font-bold uppercase tracking-[0.22em] text-[#574b21]">
                  {t.footer.experiences}
                </h3>
                <div className="mb-5 h-[1.5px] w-7 bg-[#5c5023]" />

                <ul className="space-y-3.5">
                  {experienceLinks.map((item, index) => (
                    <li key={`${item.label}-${index}`}>
                      <Link
                        href={item.href}
                        className="group inline-flex items-center gap-2 text-sm text-[#103d32]/75 transition-all duration-200 hover:translate-x-1 hover:text-[#103d32]"
                      >
                        <span>{item.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* CARTÃO AREIA DE CONTACTOS OFICIAIS */}
            <div className="">
              <h3 className="mb-2 text-[13px] font-bold uppercase tracking-[0.22em] text-[#574b21]">
                {t.footer.contacts}
              </h3>
              <div className="mb-5 h-[1.5px] w-7 bg-[#5c5023]" />

              <ul className="space-y-3.5">
                <li className="flex items-center gap-3 text-sm text-[#103d32]/80">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-xl  text-[#5c5023] ">
                    <MapPin size={20} />
                  </span>
                  <span>{t.common.location}</span>
                </li>

                <li>
                  <a
                    href="tel:+2389708809"
                    className="group flex items-center gap-3 text-sm text-[#103d32]/80 transition-colors hover:text-[#a78339]"
                  >
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-xl  text-[#5c5023] ">
                      <Phone size={20} />
                    </span>
                    <span className="font-medium">+238 970 88 09</span>
                  </a>
                </li>

                <li>
                  <a
                    href="https://wa.me/2389261128"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 text-sm text-[#103d32]/80 transition-colors hover:text-[#a78339]"
                  >
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-xl  text-[#5c5023] ">
                                            <FaWhatsapp size={25}  />
                      
                    </span>
                    <span className="font-medium">+238 926 11 28</span>
                  </a>
                </li>

                <li>
                  <a
                    href="mailto:jtourmaio@gmail.com"
                    className="group flex items-center gap-3 break-all text-sm text-[#103d32]/80 transition-colors hover:text-[#a78339]"
                  >
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-xl  text-[#5c5023] ">
                      <Mail size={20} />
                    </span>
                    <span>jtourmaio@gmail.com</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* BARRA INFERIOR */}
          <div className="mt-14 flex flex-col gap-4 border-t border-[#103d32]/10 pt-7 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-col gap-1">
              <p className="text-xs leading-6 text-[#103d32]">
                © {year} J&amp;Tour ·{" "}
                {isEnglish
                  ? "Maio Island, Cape Verde"
                  : "Ilha do Maio, Cabo Verde"}{" "}
                {t.footer.copyright}
              </p>
            </div>

            <div className="flex items-center justify-between gap-5 md:justify-end">
              <a
                href="https://cristianypires.cv"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-[#103d32] transition-colors hover:text-[#103d32]"
              >
                Desenvolvido por{" "}
                <span className="font-semibold text-[#103d32] underline decoration-[#d8bd55] underline-offset-4 transition-colors hover:text-[#a78339]">
                  Cristiany Pires
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </motion.footer>
  );
}
