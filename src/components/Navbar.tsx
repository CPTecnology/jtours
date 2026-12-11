"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  CalendarCheck,
  Menu,
  X,
} from "lucide-react";

import { useLanguage } from "../app/context/LanguageContext";

const NAV_LINKS = [
  { href: "/", pt: "Início", en: "Home" },
  { href: "/experiences", pt: "Experiências", en: "Experiences" },
  { href: "/destinations", pt: "Explorar Maio", en: "Explore Maio" },
  { href: "/about", pt: "Sobre nós", en: "About us" },
  { href: "/gallery", pt: "Galeria", en: "Gallery" },
  { href: "/contact", pt: "Contactos", en: "Contact" },
];

function FlagIcon({
  lang,
  className = "h-4 w-4",
}: {
  lang: "pt" | "en";
  className?: string;
}) {
  if (lang === "pt") {
    return (
      <span
        className={`inline-flex shrink-0 overflow-hidden rounded-full ring-1 ring-black/15 ${className}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="h-full w-full">
          <rect x="0" y="0" width="9.6" height="24" fill="#046A38" />
          <rect x="9.6" y="0" width="14.4" height="24" fill="#DA291C" />
          <circle cx="9.6" cy="12" r="4.2" fill="#FFE900" />
          <path
            d="M7.6 9.8h4v2.6c0 1.3-.9 2.2-2 2.6-1.1-.4-2-1.3-2-2.6V9.8z"
            fill="#FFFFFF"
            stroke="#DA291C"
            strokeWidth="0.6"
          />
          <rect x="9.1" y="10.8" width="1" height="2.2" rx="0.2" fill="#002D72" />
          <rect x="8.5" y="11.4" width="2.2" height="1" rx="0.2" fill="#002D72" />
        </svg>
      </span>
    );
  }

  return (
    <span
      className={`inline-flex shrink-0 overflow-hidden rounded-full ring-1 ring-black/15 ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 24 24" className="h-full w-full">
        <rect width="24" height="24" fill="#012169" />
        <path d="M0 0L24 24M24 0L0 24" stroke="#FFFFFF" strokeWidth="4.2" />
        <path d="M0 0L24 24M24 0L0 24" stroke="#C8102E" strokeWidth="2.2" />
        <path d="M12 0V24M0 12H24" stroke="#FFFFFF" strokeWidth="6.4" />
        <path d="M12 0V24M0 12H24" stroke="#C8102E" strokeWidth="3.8" />
      </svg>
    </span>
  );
}

export default function Navbar() {
  const pathname = usePathname() ?? "/";
  const router = useRouter();

  const { language, setLanguage } = useLanguage();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isEnglish = language === "en";

  const isHeroPage =
    pathname === "/" ||
    pathname === "/experiences" ||
    pathname.startsWith("/experiences/");

  const isSolid = scrolled || !isHeroPage;

  // Detectar scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 45);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Fechar menu com a tecla Escape
  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  // Verificar página ativa
  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  // Trocar idioma
  const toggleLang = () => {
    setLanguage(isEnglish ? "pt" : "en");
  };

  // Navegar para reservas
  const handleBooking = () => {
    setMobileOpen(false);

    if (pathname === "/residencial") {
      const message = isEnglish
        ? "Hello, I would like to ask about room availability and rates at Residencial Porto Inglês."
        : "Olá, gostaria de saber a disponibilidade e os preços dos quartos no Residencial Porto Inglês.";
      window.open(
        `https://wa.me/2389577157?text=${encodeURIComponent(message)}`,
        "_blank",
        "noopener,noreferrer",
      );
      return;
    }

    router.push("/booking");
  };

  const headerClass = isSolid
    ? "border-[#66422f]/10 bg-[#fffdf9]/95 text-[#26352d] shadow-md rounded-b-4xl backdrop-blur-2xl"
    : "border-[#66422f]/10 bg-[#fffdf9]/95 text-[#26352d] shadow-md rounded-b-4xl backdrop-blur-2xl";

  return (
    <>
      {/* HEADER */}
      <motion.header
        initial={{ y: -25, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          duration: 0.7,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-500 ${headerClass}`}
      >
        <div className="mx-auto flex h-[72px] max-w-[1530px] items-center justify-between px-4 sm:px-6 md:h-[78px] md:px-10 xl:px-14">

          {/* LOGOTIPO */}
          <Link
            href="/"
            aria-label="J&Tour - Página inicial"
            className="group relative z-50 flex shrink-0 items-center"
          >
            
              <Image
                src="https://res.cloudinary.com/lveanbak/image/upload/v1796770428/site-assets/images/logo/logoo.png"
                alt="J&Tour"
                width={140}
                height={48}
                priority
                className="h-12 w-auto object-contain sm:h-18 md:h-18 ml-15"
              />
          </Link>

          {/* NAVEGAÇÃO DESKTOP */}
          <nav className="hidden items-center gap-6 lg:flex xl:gap-8">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`group relative py-3 text-[12px] font-semibold uppercase tracking-[0.09em] transition-colors duration-300 ${
                    active
                      ? isSolid
                        ? "text-[#A78339]"
                        : "text-[#A78339]"
                      : isSolid
                        ? "text-[#26352d]/75 hover:text-[#A78339]"
                        : "text-[#26352d]/75 hover:text-[#A78339]"
                  }`}
                >
                  {isEnglish ? item.en : item.pt}

                  <motion.span
                    initial={false}
                    animate={{
                      scaleX: active ? 1 : 0,
                      opacity: active ? 1 : 0,
                    }}
                    transition={{
                      duration: 0.3,
                      ease: "easeOut",
                    }}
                    className={`absolute bottom-0 left-0 h-[2px] w-full origin-left ${
                      isSolid
                        ? "bg-[#B18A4A]"
                        : "bg-[#B18A4A]"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* AÇÕES DESKTOP */}
          <div className="hidden items-center gap-5 lg:flex">
            <button
              type="button"
              onClick={toggleLang}
              aria-label={isEnglish ? "Mudar para Português" : "Switch to English"}
              className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-bold transition-all duration-300 hover:border-[#D8BD55] hover:text-[#D8BD55] ${
                isSolid
                  ? "border-[#66422f]/15 bg-[#66422f]/5 text-[#26352d]"
                  : "border-[#66422f]/15 bg-[#66422f]/5 text-[#26352d]"
              }`}
            >
              <FlagIcon lang={isEnglish ? "en" : "pt"} className="h-[18px] w-[18px]" />
              <span>{isEnglish ? "EN" : "PT"}</span>
            </button>

            {/* RESERVAR */}
            <button
              type="button"
              onClick={handleBooking}
              className="group inline-flex items-center gap-3 rounded-full bg-[#D8BD55] px-7 py-3.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#26352d] shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#E9D17A] hover:shadow-xl"
            >
              <CalendarCheck size={16} />

              {isEnglish ? "Book now" : "Reservar agora"}
            </button>
          </div>

          {/* AÇÕES MOBILE */}
          <div className="relative z-50 flex items-center gap-2.5 lg:hidden">
            <button
              type="button"
              onClick={toggleLang}
              aria-label={isEnglish ? "Mudar para Português" : "Switch to English"}
              className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[11px] font-bold transition-all ${
                isSolid
                  ? "border-[#66422f]/15 bg-[#66422f]/5 text-[#26352d]"
                  : "border-[#66422f]/15 bg-[#66422f]/5 text-[#26352d]"
              }`}
            >
              <FlagIcon lang={isEnglish ? "en" : "pt"} className="h-4 w-4" />
              <span>{isEnglish ? "EN" : "PT"}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              className={`flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-300 ${
                isSolid
                  ? "border-[#66422f]/15 bg-[#66422f]/5 text-[#26352d]"
                  : "border-[#66422f]/15 bg-[#66422f]/5 text-[#26352d]"
              }`}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={mobileOpen ? "close" : "open"}
                  initial={{
                    opacity: 0,
                    rotate: -90,
                    scale: 0.7,
                  }}
                  animate={{
                    opacity: 1,
                    rotate: 0,
                    scale: 1,
                  }}
                  exit={{
                    opacity: 0,
                    rotate: 90,
                    scale: 0.7,
                  }}
                  transition={{ duration: 0.2 }}
                >
                  {mobileOpen ? <X size={19} /> : <Menu size={19} />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </div>
      </motion.header>

      {/* MENU MOBILE SUBTIL (DROPDOWN FLUTUANTE) */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Fundo clicável para fechar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-[#183c32]/20 backdrop-blur-[2px] lg:hidden"
              aria-hidden="true"
            />

            {/* Painel compacto */}
            <motion.div
              id="mobile-navigation"
              initial={{ opacity: 0, y: -12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.97 }}
              transition={{
                duration: 0.24,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="fixed inset-x-4 top-[70px] z-50 mx-auto max-w-full rounded-3xl border border-[#66422f]/10 bg-white backdrop-blur-lg p-4 text-[#26352d]/75 shadow-2xl shadow-black/15 sm:inset-x-auto sm:right-6 sm:w-80 lg:hidden"
            >
              <nav className="flex flex-col gap-1">
                {NAV_LINKS.map((item) => {
                  const active = isActive(item.href);

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={`flex items-center justify-between rounded-2xl px-3 py-2.5 text-[14px] transition-colors ${
                        active
                          ? "bg-[#D8BD55]/20 font-semibold text-[#26352d]/75"
                          : " text-[#26352d]/75 hover:bg-[#66422f]/5 hover:text-[#A78339]"
                      }`}
                    >
                      <span>{isEnglish ? item.en : item.pt}</span>
                      
                    </Link>
                  );
                })}
              </nav>

              <div className="mt-3 border-t border-[#66422f]/10 pt-3">
                <button
                  type="button"
                  onClick={handleBooking}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#D8BD55] py-3 text-xs font-bold uppercase tracking-[0.1em] text-[#26352d] shadow-md shadow-black/5 transition-all hover:bg-[#E9D17A]"
                >
                  <CalendarCheck size={15} />
                  <span>
                    {isEnglish ? "Book now" : "Reservar agora"}
                  </span>
                  
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}