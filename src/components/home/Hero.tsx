"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { useLanguage } from "../../app/context/LanguageContext";
import { homeContent } from "../../data/home";

export default function Hero() {
  const { language } = useLanguage();
  const content = homeContent[language].hero;

  return (
    <section className="relative flex min-h-[750px] items-center overflow-hidden bg-[#103d32] md:min-h-[850px]">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-40 bg-gradient-to-t from-[#f5f1e7] to-transparent" />

      <video
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        poster="https://res.cloudinary.com/lveanbak/image/upload/f_auto,q_auto/jtours/images/maio-poster"
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source
          src="https://res.cloudinary.com/lveanbak/video/upload/f_auto,q_auto,vc_auto,w_1920,so_0/jtours/videos/maio.mp4"
          type="video/mp4"
        />
        O teu navegador não suporta a reprodução de vídeos.
      </video>
      <div className="absolute inset-0 bg-gradient-to-r from-white/30 via-white/15 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-white/40 via-transparent to-black/20" />

      <div className="relative z-10 mx-auto w-full max-w-[1530px] md:px-15 px-10 py-40 md:py-2">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-[850px]"
        >
          <span className="mb-8 inline-block text-xs font-bold uppercase tracking-[0.25em] text-[#e5c45c] md:text-sm">
            {content.eyebrow}
          </span>

          <h1 className="max-w-[950px] font-serif text-6xl font-semibold leading-[0.98] tracking-[-0.045em] text-white sm:text-7xl md:text-8xl lg:text-[112px]">
            {content.title}
          </h1>

          <p className="mt-8 max-w-[700px] text-base leading-8 text-white/85 md:text-xl md:leading-9">
            {content.description}
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/experiences"
              className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-[#d8bd55] px-8 text-sm font-bold uppercase tracking-wide text-[#17372e] transition-all duration-300 hover:-translate-y-1 hover:bg-[#ebd477]"
            >
              {content.primary}
            </Link>

            <Link
              href="/booking"
              className="inline-flex min-h-14 items-center justify-center rounded-full border border-[#d8bd55] bg-white/10 px-8 text-sm font-bold uppercase tracking-wide text-white backdrop-blur-sm transition-all duration-300 hover:border-[#d8bd55] hover:bg-white/20"
            >
              {content.secondary}
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
