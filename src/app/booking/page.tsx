
"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  CalendarDays,
  Users,
  MessageCircle,
  Sparkles,
  MapPin,
  ArrowRight,
  Leaf,
} from "lucide-react";

const WHATSAPP_NUMBER = "2389261128";

const experiences = [
  "Tour Completo pela Ilha do Maio",
  "Observação Responsável de Tartarugas",
  "Expedição Dunas de Morrinho e Salinas",
  "Aventura no Mar e Atividades Desportivas",
  "Campismo e Lazer sob as Estrelas",
  "Transfers Privados – Aeroporto e Porto",
];

export default function BookingForm() {
  const [form, setForm] = useState({
    experience: experiences[0],
    date: "",
    participants: "2",
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const updateField = (
    field: keyof typeof form,
    value: string
  ) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  useEffect(() => {
    const localToday = new Date();
    const year = localToday.getFullYear();
    const month = String(localToday.getMonth() + 1).padStart(2, "0");
    const day = String(localToday.getDate()).padStart(2, "0");
    const dateInput = document.getElementById("date");

    dateInput?.setAttribute("min", `${year}-${month}-${day}`);
  }, []);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const message = `
Olá J&Tours! Gostaria de solicitar uma reserva.

*Experiência:* ${form.experience}
*Data preferencial:* ${form.date}
*Participantes:* ${form.participants}
*Nome:* ${form.name}
*Email:* ${form.email}
*WhatsApp:* ${form.phone}

*Informações adicionais:*
${form.message || "Sem informações adicionais."}
    `;

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="relative isolate overflow-hidden bg-[#f7f6f0] px-4 py-20 sm:px-6 md:py-28">
      {/* Fundo decorativo */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-32 top-10 size-[380px] rounded-full bg-[#d8bd55]/15 blur-[100px]" />
        <div className="absolute -right-32 top-1/3 size-[420px] rounded-full bg-[#103d32]/10 blur-[110px]" />
        <div className="absolute bottom-0 left-1/3 size-[300px] rounded-full bg-[#d8bd55]/10 blur-[100px]" />

        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "radial-gradient(#103d32 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
      </div>

      {/* Elementos decorativos */}
      <div className="pointer-events-none absolute left-[-80px] top-1/2 hidden -translate-y-1/2 opacity-[0.06] lg:block">
        <MapPin size={300} strokeWidth={0.5} />
      </div>

      <div className="pointer-events-none absolute right-[-50px] top-20 hidden rotate-12 opacity-[0.07] lg:block">
        <Sparkles size={220} strokeWidth={0.6} />
      </div>
<div className="pointer-events-none absolute right-[-50px] top-20 hidden rotate-12 opacity-[0.07] lg:block">
        <Sparkles size={220} strokeWidth={0.6} />
      </div>

      

      <div className="relative mx-auto max-w-[900px]">
        <div className="relative mx-auto max-w-[900px]">
  {/* Elementos decorativos de fundo */}
  <div className="pointer-events-none absolute -left-16 top-10 -z-10 size-40 rounded-full bg-[#d8bd55]/10 blur-3xl" />
  <div className="pointer-events-none absolute -right-16 bottom-0 -z-10 size-48 rounded-full bg-[#103d32]/10 blur-3xl" />

  {/* Introdução */}
  <motion.div
    initial={{ opacity: 0, y: 35 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.3 }}
    transition={{
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    }}
    className="relative mb-10 overflow-hidden rounded-[32px] border border-[#103d32]/10 bg-gradient-to-br from-[#f5f8f3] via-white to-[#f8f3e5] px-6 py-10 text-center shadow-[0_15px_50px_rgba(16,61,50,0.06)] sm:px-10 sm:py-12 md:px-16"
  >
    {/* Círculos decorativos */}
    <div className="pointer-events-none absolute -right-12 -top-16 size-48 rounded-full border border-[#d8bd55]/20" />
    <div className="pointer-events-none absolute -right-5 -top-9 size-32 rounded-full border border-[#d8bd55]/20" />
    <div className="pointer-events-none absolute -bottom-20 -left-12 size-44 rounded-full bg-[#103d32]/[0.035]" />

    <div className="relative z-10">
      {/* Etiqueta */}
      <motion.span
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="inline-flex items-center gap-2 rounded-full border border-[#d8bd55]/40 bg-white/80 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#94782d] shadow-sm backdrop-blur-sm sm:text-[11px]"
      >
        <Sparkles size={14} className="text-[#c5a43c]" />
        Planeie a sua experiência
      </motion.span>

      {/* Título */}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, duration: 0.7 }}
        className="mx-auto mt-6 max-w-3xl font-serif text-3xl font-bold leading-[1.15] tracking-tight text-[#103d32] sm:text-4xl md:text-5xl"
      >
        A sua próxima aventura
        <span className="mt-1 block text-[#b99a38]">
          começa aqui
        </span>
      </motion.h2>

      {/* Descrição */}
      <motion.p
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.45, duration: 0.7 }}
        className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#65756c] sm:text-base sm:leading-8"
      >
        A equipa J&Tour
        está pronta para ajudar a organizar uma experiência
        autêntica, segura e inesquecível na Ilha do Maio.
      </motion.p>

      {/* Separador decorativo */}
      <motion.div
        initial={{ width: 0, opacity: 0 }}
        whileInView={{ width: "72px", opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.6, duration: 0.8 }}
        className="mx-auto mt-7 h-[2px] rounded-full bg-gradient-to-r from-transparent via-[#d8bd55] to-transparent"
      />

      {/* Informação complementar */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.7, duration: 0.6 }}
        className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#52675c] sm:text-xs"
      >
        <span className="inline-flex items-center gap-2">
          <Leaf size={15} className="text-[#b99a38]" />
          Experiências autênticas
        </span>

        <span className="hidden h-4 w-px bg-[#d8bd55]/40 sm:block" />

        <span className="inline-flex items-center gap-2">
          <Sparkles size={15} className="text-[#b99a38]" />
          Ilha do Maio · Cabo Verde
        </span>
      </motion.div>
    </div>
  </motion.div>
</div>
        {/* Cartão do formulário */}
        <motion.div
          initial={{ opacity: 0, y: 35, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: 0.75,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative rounded-[26px] border border-[#e8e5dc] bg-white p-5 shadow-[0_25px_70px_rgba(16,61,50,0.10)] sm:rounded-[32px] sm:p-8 md:p-10"
        >
          

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Experiência */}
            <div>
              <label
                htmlFor="experience"
                className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-[#52645a]"
              >
                Experiência *
              </label>

              <select
                id="experience"
                required
                value={form.experience}
                onChange={(e) =>
                  updateField("experience", e.target.value)
                }
                className="booking-input"
              >
                {experiences.map((experience) => (
                  <option key={experience} value={experience}>
                    {experience}
                  </option>
                ))}
              </select>
            </div>

            {/* Data e participantes */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="date"
                  className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#52645a]"
                >
                  <CalendarDays size={14} className="text-[#103d32]" />
                  Data preferencial *
                </label>

                <input
                  id="date"
                  type="date"
                  required
                  value={form.date}
                  onChange={(e) => updateField("date", e.target.value)}
                  className="booking-input"
                />
              </div>

              <div>
                <label
                  htmlFor="participants"
                  className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#52645a]"
                >
                  <Users size={15} className="text-[#103d32]" />
                  Participantes *
                </label>

                <input
                  id="participants"
                  type="number"
                  min="1"
                  max="100"
                  required
                  value={form.participants}
                  onChange={(e) =>
                    updateField("participants", e.target.value)
                  }
                  className="booking-input"
                />
              </div>
            </div>

            {/* Nome e email */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-[#52645a]"
                >
                  Nome completo *
                </label>

                <input
                  id="name"
                  type="text"
                  required
                  placeholder="Ex: Maria Silva"
                  value={form.name}
                  onChange={(e) => updateField("name", e.target.value)}
                  className="booking-input"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-[#52645a]"
                >
                  Email *
                </label>

                <input
                  id="email"
                  type="email"
                  required
                  placeholder="nome@email.com"
                  value={form.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  className="booking-input"
                />
              </div>
            </div>

            {/* WhatsApp */}
            <div>
              <label
                htmlFor="phone"
                className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-[#52645a]"
              >
                Número WhatsApp *
              </label>

              <input
                id="phone"
                type="tel"
                required
                placeholder="+238 9XX XX XX"
                value={form.phone}
                onChange={(e) => updateField("phone", e.target.value)}
                className="booking-input"
              />
            </div>

            {/* Informações adicionais */}
            <div>
              <label
                htmlFor="message"
                className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-[#52645a]"
              >
                Informações adicionais
              </label>

              <textarea
                id="message"
                rows={4}
                placeholder="Alojamento, horário preferido ou pedidos especiais..."
                value={form.message}
                onChange={(e) => updateField("message", e.target.value)}
                className="booking-input min-h-[110px] resize-y py-4"
              />
            </div>

            {/* Botão */}
            <motion.button
              type="submit"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="flex w-full items-center justify-center gap-3 rounded-full bg-[#103d32] px-6 py-4 text-xs font-bold uppercase tracking-[0.12em] text-white shadow-[0_12px_25px_rgba(16,61,50,0.18)] transition-colors duration-300 hover:bg-[#d8bd55] hover:text-[#103d32] sm:py-5"
            >
              <MessageCircle size={18} />
              Solicitar reserva via WhatsApp
              <ArrowRight size={16} />
            </motion.button>

            <p className="flex flex-wrap items-center justify-center gap-2 text-center text-[11px] leading-5 text-[#89948d]">
              <Sparkles size={13} className="shrink-0 text-[#d8bd55]" />
              Pedido sujeito a confirmação de disponibilidade pela
              J&Tour (+238 926 11 28).
            </p>
          </form>
        </motion.div>

        {/* Nota inferior */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="mt-7 flex items-center justify-center gap-2 text-center text-xs text-[#78847d]"
        >
          <MapPin size={14} className="shrink-0 text-[#b99a38]" />
          Porto Inglês · Ilha do Maio · Cabo Verde
        </motion.div>
      </div>

      <style jsx>{`
        .booking-input {
          width: 100%;
          min-width: 0;
          min-height: 48px;
          border: 1px solid #dedfd7;
          border-radius: 16px;
          background: #fff;
          padding: 12px 16px;
          color: #103d32;
          font-size: 14px;
          outline: none;
          transition: border-color 0.25s ease, box-shadow 0.25s ease;
        }

        .booking-input::placeholder {
          color: #a0aaa3;
        }

        .booking-input:focus {
          border-color: #103d32;
          box-shadow: 0 0 0 3px rgba(16, 61, 50, 0.08);
        }

        select.booking-input {
          cursor: pointer;
        }
      `}</style>
    </section>
  );
}
