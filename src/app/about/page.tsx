"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Award,
  Compass,
  Heart,
  Leaf,
  ShieldCheck,
  Users,
} from "lucide-react";

import { useLanguage } from "@/src/app/context/LanguageContext";
import FinalCTA from "@/src/components/home/FinalCTA";
const IMAGES = {
  story: "https://res.cloudinary.com/lveanbak/image/upload/v1796770425/site-assets/images/hero/sobre.jpg",
  turtles: "/images/experiences/tartarugas.jpg",
};

export default function AboutPage() {
  const { language } = useLanguage();
  const isEn = language === "en";

  const [activeTab, setActiveTab] = useState<"mission" | "community" | "eco">(
    "mission",
  );

  const pillars = [
    {
      icon: Leaf,
      title: isEn ? "Conservation & Respect" : "Conservação & Respeito",
      desc: isEn
        ? "We protect sea-turtle nesting beaches, salt flats and every ecosystem of the Biosphere Reserve."
        : "Protegemos as praias de nidificação das tartarugas, as salinas e cada ecossistema da Reserva da Biosfera.",
    },
    {
      icon: Compass,
      title: isEn ? "Local Knowledge" : "Conhecimento Local",
      desc: isEn
        ? "Our guides were born and raised in Maio, sharing stories, traditions and hidden spots off the beaten track."
        : "Os nossos guias nasceram e vivem no Maio, partilhando histórias, tradições e recantos fora das rotas comuns.",
    },
    {
      icon: ShieldCheck,
      title: isEn ? "Safety & Punctuality" : "Segurança & Pontualidade",
      desc: isEn
        ? "Verified vehicles, attentive guidance and schedules aligned with flights, ferries and sea conditions."
        : "Transporte verificado, acompanhamento dedicado e horários alinhados com voos, ferries e condições do mar.",
    },
    {
      icon: Heart,
      title: isEn ? "Community Impact" : "Impacto Comunitário",
      desc: isEn
        ? "We partner with local fishermen, artisans and families so tourism directly benefits the island."
        : "Trabalhamos em parceria com pescadores, artesãos e famílias maienses para que o turismo beneficie a ilha.",
    },
  ];

  const tabs = [
    {
      id: "mission" as const,
      label: isEn ? "Our Mission" : "A Nossa Missão",
      title: isEn
        ? "Authentic Morabeza on every kilometre"
        : "Morabeza autêntica em cada quilómetro",
      body: isEn
        ? "We believe visiting Maio should never feel rushed. Every itinerary is tailored around tides, sunlight and your personal curiosity — whether you want wildlife, quiet beaches or cultural encounters."
        : "Acreditamos que visitar o Maio nunca deve ser apressado. Cada roteiro adapta-se às marés, à luz do dia e à sua curiosidade — entre vida selvagem, praias serenas e encontros com a cultura local.",
    },
    {
      id: "community" as const,
      label: isEn ? "Community" : "Comunidade",
      title: isEn
        ? "Keeping value inside the island"
        : "Valor que fica na nossa ilha",
      body: isEn
        ? "From traditional meals prepared by local families to artisanal crafts in Calheta and Morrinho, every J&Tour route directly supports Maio's small businesses."
        : "Das refeições tradicionais preparadas por famílias locais ao artesanato em Calheta e Morrinho, cada rota J&Tour fortalece os pequenos empreendedores do Maio.",
    },
    {
      id: "eco" as const,
      label: isEn ? "Sustainability" : "Sustentabilidade",
      title: isEn
        ? "Zero-disturbance nature guiding"
        : "Guiamento com zero perturbação",
      body: isEn
        ? "We strictly follow Biosphere Reserve practices: small groups, zero single-use plastics during tours, and certified red-light observation during turtle nesting season."
        : "Seguimos rigorosamente as boas práticas da Reserva da Biosfera: grupos reduzidos, zero plásticos descartáveis nos passeios e observação noturna certificada das tartarugas.",
    },
  ];

  const currentTab = tabs.find((t) => t.id === activeTab) ?? tabs[0];

  return (
    <>
    <main className="min-h-screen bg-[#faf7f0] text-[#103d32] px-6 py-14 md:px-15">
      {/* HERO ÚNICO: EDITORIAL SPLIT-SCREEN COM CARTÃO FLUTUANTE */}
      <section className="px-5 pb-16 pt-28 sm:px-6 md:px-10 md:pb-24 md:pt-36">
        <div className="mx-auto grid max-w-[1380px] items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#a68b36]">
              <span className="h-[2px] w-7 bg-[#d8bd55]" />
              {isEn ? "Our Story" : "A Nossa História"}
            </span>

            <h1 className="mt-4 font-serif text-4xl font-bold leading-[1.08] text-[#103d32] sm:text-5xl md:text-[54px]">
              {isEn
                ? "Born in Maio to share its true essence with the world."
                : "Nascidos no Maio para mostrar ao mundo a sua essência."}
            </h1>

            <p className="mt-6 max-w-xl text-sm leading-8 text-[#5c6b63] sm:text-base">
              {isEn
                ? "J&Tour was born from our deep love for Maio Island and the desire to welcome every guest with Cabo Verde's unmistakable morabeza. From your first airport transfer to Morrinho dunes, salt flats and turtle-watching nights, we take care of every detail."
                : "A J&Tour nasceu da paixão pela Ilha do Maio e do desejo de receber cada visitante com a morabeza que define Cabo Verde. Do primeiro transfer à chegada ao aeroporto até às expedições pelas dunas de Morrinho, salinas e noites de observação de tartarugas, cuidamos de cada detalhe para que viva o extraordinário com tranquilidade."}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#d8bd55] px-7 py-4 text-xs font-bold uppercase tracking-[0.12em] text-[#103d32] shadow-md transition-all hover:-translate-y-0.5 hover:bg-[#e7cf72]"
              >
                <span>{isEn ? "Plan my trip" : "Planear a minha viagem"}</span>
                <ArrowRight
                  size={15}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/experiences"
                className="inline-flex items-center rounded-full border border-[#103d32]/15 bg-white px-7 py-4 text-xs font-bold uppercase tracking-[0.12em] text-[#103d32] transition-all hover:-translate-y-0.5 hover:border-[#103d32]"
              >
                {isEn ? "View experiences" : "Ver experiências"}
              </Link>
            </div>
          </motion.div>

          {/* FOTO EMOLDURADA COM BADGE FLUTUANTE */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-lg lg:max-w-none"
          >
            <div className="relative h-[380px] overflow-hidden rounded-[30px] bg-[#103d32] shadow-2xl sm:h-[470px]">
              <Image
                src={IMAGES.story}
                alt="Porto Inglês - Ilha do Maio"
                fill
                sizes="(max-width: 1024px) 100vw, 620px"
                className="size-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b2b23]/40 via-transparent to-transparent" />
            </div>

            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -bottom-5 left-4 z-20 flex items-center gap-3 rounded-2xl border border-[#103d32]/10 bg-white px-5 py-3.5 shadow-xl sm:-left-6"
            >
              <div className="flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-xl">
                <Image
                  src="https://res.cloudinary.com/lveanbak/image/upload/v1796770428/site-assets/images/logo/logoo.png"
                  alt="Logótipo J&Tour"
                  width={56}
                  height={56}
                  className="size-full object-contain"
                />
              </div>

              <div>
                <p className="font-serif text-lg font-bold text-[#103d32]">
                  J&Tour
                </p>

                <p className="whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.16em] text-[#a68b36]">
                  Porto Inglês · Maio
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* OS NOSSOS PILARES */}
      <section className="mx-auto max-w-[1380px] px-5 py-12 sm:px-6 md:px-10 md:py-16">
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-serif text-3xl font-bold text-[#103d32] md:text-4xl"
        >
          {isEn ? "Our Pillars" : "Os Nossos Pilares"}
        </motion.h2>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.article
                key={pillar.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                whileHover={{ y: -5 }}
                className="rounded-3xl border border-[#103d32]/10 bg-white p-7 shadow-xs transition-shadow hover:border-[#d8bd55] hover:shadow-lg"
              >
                <span className="inline-flex size-11 items-center justify-center rounded-2xl  text-[#2b6a4d]">
                  <Icon size={40} />
                </span>
                <h3 className="mt-5 font-serif text-xl font-bold text-[#103d32]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#5c6b63]">
                  {pillar.desc}
                </p>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* SECÇÃO INTERATIVA COM TABS (ENTRADA E SAÍDA DE CONTEÚDO) */}
      <section className="mx-auto max-w-[1380px] px-5 pb-20 pt-8 sm:px-6 md:px-10 md:pb-24">
        <div className="overflow-hidden rounded-[32px] bg-[#103d32] p-7 text-white shadow-xl sm:p-10 lg:grid lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-12 lg:p-14">
          <div>
            <div className="flex flex-wrap gap-2">
              {tabs.map((tab) => {
                const active = tab.id === activeTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all ${
                      active
                        ? "bg-[#d8bd55] text-[#103d32]"
                        : "border border-white/15 bg-white/[0.06] text-white/75 hover:text-white"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-7 min-h-[160px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTab.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25 }}
                >
                  <h3 className="font-serif text-2xl font-bold text-white sm:text-3xl">
                    {currentTab.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-white/80 sm:text-base">
                    {currentTab.body}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 lg:mt-0">
            {[
              {
                icon: Award,
                val: "UNESCO",
                lbl: isEn ? "Biosphere Island" : "Ilha da Biosfera",
              },
              {
                icon: Users,
                val: "100%",
                lbl: isEn ? "Local Team" : "Equipa Nativa",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.val}
                  className="rounded-2xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur-sm"
                >
                  <Icon size={30} className="text-[#d8bd55]" />
                  <p className="mt-3 font-serif text-2xl font-bold text-white">
                    {item.val}
                  </p>
                  <p className="mt-1 text-xs text-white/70">{item.lbl}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      
    </main>
    <FinalCTA/>
    </>
  );
}
