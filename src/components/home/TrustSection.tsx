"use client";

import { useRef, useState } from "react";
import { motion } from "motion/react";
import { Compass, HeartHandshake, Leaf, ShieldCheck } from "lucide-react";

import { useLanguage } from "@/src/app/context/LanguageContext";
import { homeContent } from "@/src/data/home";

const icons = [Compass, HeartHandshake, Leaf, ShieldCheck];

export default function TrustSection() {
  const { language } = useLanguage();
  const isEnglish = language === "en";
  const content = homeContent[language].trust;

  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) return;

    const progress = el.scrollLeft / maxScroll;
    const index = Math.round(progress * (content.items.length - 1));
    setActiveIndex(Math.min(content.items.length - 1, Math.max(0, index)));
  };

  const scrollToCard = (index: number) => {
    const el = scrollRef.current;
    if (!el) return;
    const card = el.children[index] as HTMLElement | undefined;
    if (card) {
      el.scrollTo({
        left: Math.max(0, card.offsetLeft - 24),
        behavior: "smooth",
      });
    }
    setActiveIndex(index);
  };

  return (
    <section className="relative overflow-hidden bg-white px-6 py-10 md:px-30 md:py-15">
      {/* Brilho ambiente muito sutil */}
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-64 w-[520px] -translate-x-1/2 rounded-full bg-[#d8bd55]/[0.06] blur-[100px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1460px]">
        {/* CABEÇALHO ANIMADO */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 text-center md:mb-12"
        >
          <div className="inline-flex items-center gap-3">
            <motion.span
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              className="h-[2px] w-6 origin-right bg-[#d8bd55]"
            />
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#a68b36]">
              {content.eyebrow}
            </span>
            <motion.span
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              className="h-[2px] w-6 origin-left bg-[#d8bd55]"
            />
          </div>

          <h2 className="mt-3 font-serif text-3xl font-bold text-[#173d32] md:text-4xl lg:text-[42px]">
            {content.title}
          </h2>
        </motion.div>

        {/* MOBILE: SCROLL HORIZONTAL | TABLET/DESKTOP: GRELHA */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 scroll-pl-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4"
        >
          {content.items.map((item, index) => {
            const Icon = icons[index % icons.length];

            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 28, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.09,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -6 }}
                className="group relative flex w-[80vw] max-w-[310px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-3xl  bg-[#f7f5ef] p-7 transition-all duration-300  border border-[#d8bd55]/70 hover:bg-white hover:shadow-xl hover:shadow-[#103d32]/[0.07] sm:w-auto sm:max-w-none"
              >
                {/* Número editorial discreto + ícone */}
                <div>
                  <div className="flex items-start justify-between">
                    <div className="flex size-12 items-center justify-center rounded-2xl  text-[#e5c45c]  transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 ">
                      <Icon size={42} strokeWidth={1.9} />
                    </div>

                    <span className="font-serif text-2xl font-bold text-[#103d32] transition-colors duration-300 group-hover:text-[#a68b36]/40">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 font-serif text-xl font-bold text-[#173d32] transition-colors group-hover:text-[#103d32]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#65736b]">
                    {item.description}
                  </p>
                </div>

                {/* Linha dourada animada no rodapé do cartão */}
                <div
                  className="mt-6 h-[2px] w-full origin-left scale-x-0 rounded-full bg-gradient-to-r from-[#d8bd55] to-[#103d32]/40 transition-transform duration-500 group-hover:scale-x-100"
                  aria-hidden="true"
                />
              </motion.article>
            );
          })}
        </div>

        {/* INDICADORES DE SCROLL (apenas no mobile) */}
        <div className="mt-4 flex items-center justify-between sm:hidden">
          <div className="flex items-center gap-2">
            {content.items.map((item, index) => {
              const active = index === activeIndex;
              return (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => scrollToCard(index)}
                  aria-label={`${isEnglish ? "Go to card" : "Ir para cartão"} ${index + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    active ? "w-6 bg-[#103d32]" : "w-2 bg-[#103d32]/20"
                  }`}
                />
              );
            })}
          </div>

          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#a68b36]">
            {isEnglish ? "Swipe →" : "Deslize →"}
          </span>
        </div>
      </div>
    </section>
  );
}