
"use client";

import { motion } from "motion/react";
import { MessageCircle, MapPin, Sparkles } from "lucide-react";

export default function ContactIntro() {
  return (
    <div className="relative mx-auto max-w-[1000px] px-4 sm:px-6">
      {/* Elementos decorativos */}
      <div className="pointer-events-none absolute -left-10 top-10 -z-10 size-40 rounded-full bg-[#d8bd55]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-10 bottom-0 -z-10 size-48 rounded-full bg-[#103d32]/10 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative mb-10 overflow-hidden rounded-[30px] border border-[#103d32]/10 bg-gradient-to-br from-[#f5f8f3] via-white to-[#f8f3e5] px-6 py-10 text-center shadow-[0_15px_50px_rgba(16,61,50,0.06)] sm:px-10 sm:py-12 md:px-16"
      >
        {/* Decoração */}
        <div className="pointer-events-none absolute -right-12 -top-16 size-48 rounded-full border border-[#d8bd55]/20" />
        <div className="pointer-events-none absolute -right-5 -top-9 size-32 rounded-full border border-[#d8bd55]/20" />
        <div className="pointer-events-none absolute -bottom-20 -left-12 size-44 rounded-full bg-[#103d32]/[0.035]" />

        <div className="relative z-10">
          {/* Etiqueta */}
          <span className="inline-flex items-center gap-2 rounded-full border border-[#d8bd55]/40 bg-white/80 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#94782d] shadow-sm backdrop-blur-sm sm:text-[11px]">
            <MessageCircle size={14} />
            Estamos aqui para ajudar
          </span>

          {/* Título */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="mx-auto mt-6 max-w-3xl font-serif text-3xl font-bold leading-[1.15] tracking-tight text-[#103d32] sm:text-4xl md:text-5xl"
          >
            A sua viagem ao Maio
            <span className="mt-1 block text-[#b99a38]">
              começa com uma conversa.
            </span>
          </motion.h1>

          {/* Descrição */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.35, duration: 0.7 }}
            className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#65756c] sm:text-base sm:leading-8"
          >
            Tem dúvidas ou pretende organizar uma experiência na Ilha do Maio?
            Entre em contacto connosco. Estamos disponíveis para ajudar
            a planear cada detalhe da sua visita.
          </motion.p>

          {/* Separador */}
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            whileInView={{ width: "72px", opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mx-auto mt-7 h-[2px] rounded-full bg-gradient-to-r from-transparent via-[#d8bd55] to-transparent"
          />

          {/* Informações */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#52675c] sm:text-xs"
          >
            <span className="inline-flex items-center gap-2">
              <MapPin size={15} className="text-[#b99a38]" />
              Porto Inglês · Ilha do Maio
            </span>

            <span className="hidden h-4 w-px bg-[#d8bd55]/40 sm:block" />

            <span className="inline-flex items-center gap-2">
              <Sparkles size={15} className="text-[#b99a38]" />
              Atendimento personalizado
            </span>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
