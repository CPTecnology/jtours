"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/src/app/context/LanguageContext";
import { homeContent } from "@/src/data/home";


export default function FinalCTA() {
  const { language } = useLanguage();
  const content = homeContent[language].cta;

  return (
<section className="relative isolate overflow-hidden px-6 pb-36 pt-24 text-center md:px-10 md:pb-40 md:pt-32">
      <Image
        src="https://res.cloudinary.com/lveanbak/image/upload/v1796770423/site-assets/images/hero/fund1.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-white/30 to-[white/40" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="relative z-10 mx-auto max-w-3xl"
      >
        <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#574b21]">
          {content.eyebrow}
        </span>

        <h2 className="mt-5 font-serif text-4xl font-bold text-[#574b21] md:text-6xl">
          {content.title}
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-white/75 md:text-base">
          {content.description}
        </p>

        <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
          <Link
            href="/booking"
            className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-[#d8bd55] px-8 text-xs font-bold uppercase tracking-wide text-[#17372e] transition-all hover:-translate-y-1 hover:bg-[#ebd477]"
          >
            {content.primary}
            <ArrowRight size={18} />
          </Link>

          <a
            href="https://wa.me/23892611128"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-14 items-center justify-center rounded-full border border-[#574b21] px-8 text-xs font-bold uppercase tracking-wide text-white transition-all hover:border-[#d8bd55] hover:bg-white/10"
          >
            {content.secondary}
          </a>
        </div>
      </motion.div>
     
{/* CURVA ORGÂNICA — TRANSIÇÃO CTA → FOOTER */}
<div className="pointer-events-none absolute bottom-[-1px] left-0 z-20 w-full overflow-hidden">
  <svg
    viewBox="0 0 1440 120"
    fill="none"
    preserveAspectRatio="none"
    className="block h-20 w-full sm:h-24 md:h-32"
    aria-hidden="true"
  >
    <defs>
      <linearGradient
        id="cta-footer-gradient"
        x1="0"
        y1="0"
        x2="1440"
        y2="0"
        gradientUnits="userSpaceOnUse"
      >
        <stop offset="0%" stopColor="#103d32" />
        <stop offset="25%" stopColor="#6f713d" />
        <stop offset="50%" stopColor="#d8bd55" />
        <stop offset="75%" stopColor="#6f713d" />
        <stop offset="100%" stopColor="#103d32" />
      </linearGradient>
    </defs>

    {/* Fundo branco com curva suave */}
    <path
      d="M0 76 C260 48 480 22 720 22 C960 22 1180 48 1440 76 L1440 120 L0 120 Z"
      fill="#ffffff"
    />

    {/* Contorno principal verde e dourado */}
    <path
      d="M0 76 C260 48 480 22 720 22 C960 22 1180 48 1440 76"
      stroke="url(#cta-footer-gradient)"
      strokeWidth="5"
      strokeLinecap="round"
      fill="none"
    />

    {/* Linha dourada fina de acabamento */}
    <path
      d="M0 80 C260 52 480 26 720 26 C960 26 1180 52 1440 80"
      stroke="#d8bd55"
      strokeWidth="1"
      strokeOpacity="0.65"
      fill="none"
    />
  </svg>
</div>

    </section>
  );
}