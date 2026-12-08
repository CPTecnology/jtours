
"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowRight,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock3,
  Compass,
  Leaf,
  Mail,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  Sparkles,
  Users,
  Waves,
  X,
} from "lucide-react";
import FinalCTA from "@/src/components/home/FinalCTA";

const WHATSAPP_NUMBER = "2389261128";

const experiences = [
  {
    title: "Tour Completo pela Ilha do Maio",
    description: "Descubra os principais pontos de interesse da ilha.",
    duration: "A combinar",
    icon: Compass,
  },
  {
    title: "Observação Responsável de Tartarugas",
    description: "Uma experiência de contacto responsável com a natureza.",
    duration: "A combinar",
    icon: Leaf,
  },
  {
    title: "Expedição Dunas de Morrinho e Salinas",
    description: "Explore paisagens naturais e tradições locais.",
    duration: "A combinar",
    icon: Waves,
  },
  {
    title: "Aventura no Mar e Atividades Desportivas",
    description: "Descubra o Atlântico através de atividades no mar.",
    duration: "A combinar",
    icon: Waves,
  },
  {
    title: "Campismo e Lazer sob as Estrelas",
    description: "Desfrute de momentos especiais ao ar livre.",
    duration: "A combinar",
    icon: Sparkles,
  },
  {
    title: "Transfers Privados – Aeroporto e Porto",
    description: "Transporte privado para uma chegada tranquila.",
    duration: "A combinar",
    icon: MapPin,
  },
];

type FormData = {
  experiences: string[];
  date: string;
  participants: string;
  name: string;
  email: string;
  phone: string;
  message: string;
};

const initialForm: FormData = {
  experiences: [],
  date: "",
  participants: "2",
  name: "",
  email: "",
  phone: "",
  message: "",
};

function slugify(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function getTodayDateValue() {
  const now = new Date();
  return [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
  ].join("-");
}

export default function BookingForm() {
  const dateInputRef = useRef<HTMLInputElement>(null);
  const [form, setForm] = useState<FormData>(initialForm);
  const [errors, setErrors] = useState({
    experiences: "",
    date: "",
  });

  useEffect(() => {
    let preselectTimeout: number | undefined;
    dateInputRef.current?.setAttribute("min", getTodayDateValue());

    // Pré-selecionar experiência recebida pela URL
    const params = new URLSearchParams(window.location.search);
    const requestedSlug = params.get("experience");

    if (requestedSlug) {
      const matched = experiences.find(
        (item) => slugify(item.title) === requestedSlug
      );

      if (matched) {
        preselectTimeout = window.setTimeout(() => {
          setForm((previous) => ({
            ...previous,
            experiences: [matched.title],
          }));
        }, 0);
      }
    }

    return () => {
      if (preselectTimeout !== undefined) {
        window.clearTimeout(preselectTimeout);
      }
    };
  }, []);

  const selectedExperiences = useMemo(
    () =>
      experiences.filter((item) =>
        form.experiences.includes(item.title)
      ),
    [form.experiences]
  );

  const updateField = (
    field: keyof FormData,
    value: string
  ) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const toggleExperience = (title: string) => {
    setForm((previous) => {
      const exists = previous.experiences.includes(title);

      return {
        ...previous,
        experiences: exists
          ? previous.experiences.filter((item) => item !== title)
          : [...previous.experiences, title],
      };
    });

    setErrors((previous) => ({
      ...previous,
      experiences: "",
    }));
  };

  const changeParticipants = (amount: number) => {
    const current = Number(form.participants) || 1;
    const next = Math.min(100, Math.max(1, current + amount));

    updateField("participants", String(next));
  };

  const validateForm = () => {
    const nextErrors = {
      experiences:
        form.experiences.length === 0
          ? "Seleciona pelo menos uma experiência."
          : "",
      date: !form.date
        ? "Seleciona uma data preferencial."
        : form.date < getTodayDateValue()
          ? "A data não pode ser anterior a hoje."
          : "",
    };

    setErrors(nextErrors);

    return !nextErrors.experiences && !nextErrors.date;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!validateForm()) {
      document
        .getElementById("booking-experiences")
        ?.scrollIntoView({ behavior: "smooth", block: "center" });

      return;
    }

    const message = `
Olá J&Tour! Gostaria de solicitar uma reserva.

━━━━━━━━━━━━━━━━━━
*EXPERIÊNCIAS*
━━━━━━━━━━━━━━━━━━

${form.experiences
  .map((experience, index) => `${index + 1}. ${experience}`)
  .join("\n")}

━━━━━━━━━━━━━━━━━━
*DETALHES DA RESERVA*
━━━━━━━━━━━━━━━━━━

*Data preferencial:* ${form.date}
*Participantes:* ${form.participants}

━━━━━━━━━━━━━━━━━━
*DADOS DO CLIENTE*
━━━━━━━━━━━━━━━━━━

*Nome:* ${form.name}
*Email:* ${form.email}
*WhatsApp:* ${form.phone}

━━━━━━━━━━━━━━━━━━
*PEDIDOS ESPECIAIS*
━━━━━━━━━━━━━━━━━━

${form.message.trim() || "Sem informações adicionais."}

Aguardo a confirmação da disponibilidade e do orçamento total.

Obrigado!
    `.trim();

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <>
    <section
      id="booking"
      className="relative isolate overflow-hidden bg-white px-4 py-20 sm:px-6 md:py-28"
    >
      {/* BACKGROUND */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 top-20 size-[400px] rounded-full bg-[#d8bd55]/15 blur-[120px]" />
        <div className="absolute -right-40 top-1/3 size-[450px] rounded-full bg-[#103d32]/10 blur-[130px]" />
        <div className="absolute bottom-0 left-1/3 size-[300px] rounded-full bg-[#d8bd55]/10 blur-[100px]" />

        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "radial-gradient(#103d32 1px, transparent 1px)",
            backgroundSize: "25px 25px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-[1100px]">

        

        {/* FORMULÁRIO */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.7 }}
          className="overflow-hidden  bg-white "
        >

          {/* CABEÇALHO */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#103d32]/10 px-6 py-6 sm:px-9">
            <div>
              
              <h2 className="mt-1 font-serif text-2xl font-bold text-[#103d32]">
                Pedido de reserva
              </h2>
            </div>

           
          </div>

          <form onSubmit={handleSubmit} className="p-5 sm:p-8 md:p-9">

            {/* PASSO 01 */}
            <div id="booking-experiences">
              <div className="mb-5 flex items-start gap-4">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-xl text-[#103d32]  text-lg font-bold bg-[#d8bd55]">
                  01
                </span>

                <div>
                  <h3 className="font-serif text-lg font-bold text-[#103d32]">
                    Que Experiencia quer Reservar?
                  </h3>
                  <p className="mt-1 text-base leading-5 text-[#89948d]">
                    Pode selecionar várias experiências para a mesma reserva
                  </p>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {experiences.map((experience) => {
                  const selected = form.experiences.includes(
                    experience.title
                  );
                  const Icon = experience.icon;

                  return (
                    <motion.button
                      key={experience.title}
                      type="button"
                      onClick={() => toggleExperience(experience.title)}
                      whileTap={{ scale: 0.985 }}
                      aria-pressed={selected}
                      className={`group relative flex min-h-[112px] items-start gap-4 rounded-2xl border p-4 text-left transition-all duration-300 ${
                        selected
                          ? "border-[#d8bd55] bg-[#faf8ed] shadow-md shadow-[#103d32]/5 ring-1 ring-[#d8bd55]/40"
                          : "border-[#e9e8e1] bg-white hover:border-[#d8bd55]/70 hover:bg-[#fafaf7]"
                      }`}
                    >
                      <span
                        className={`flex size-11 shrink-0 items-center justify-center rounded-xl transition-all ${
                          selected
                            ? "text-[#d8bd55]"
                            : " text-[#103d32] group-hover:bg-[#d8bd55]/20"
                        }`}
                      >
                        <Icon size={30} />
                      </span>

                      <span className="min-w-0 flex-1">
                        <span className="block pr-5 text-xs font-bold leading-5 text-[#103d32]">
                          {experience.title}
                        </span>

                        <span className="mt-1.5 block text-[10px] leading-5 text-[#89948d]">
                          {experience.description}
                        </span>

                        <span className="mt-2 flex items-center gap-1 text-[9px] font-semibold text-[#a68b36]">
                          <Clock3 size={11} />
                          {experience.duration}
                        </span>
                      </span>

                      <span
                        className={`absolute right-3 top-3 flex size-5 items-center justify-center rounded-full border transition-all ${
                          selected
                            ? "border-[#103d32] bg-[#103d32] text-white"
                            : "border-[#d9ddd7] bg-white text-transparent"
                        }`}
                      >
                        <Check size={12} strokeWidth={3} />
                      </span>
                    </motion.button>
                  );
                })}
              </div>

              <AnimatePresence>
                {errors.experiences && (
                  <motion.p
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-3 text-xs font-medium text-red-600"
                  >
                    {errors.experiences}
                  </motion.p>
                )}
              </AnimatePresence>

              {/* RESUMO DAS EXPERIÊNCIAS */}
              <AnimatePresence>
                {selectedExperiences.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, height: 0, y: 10 }}
                    animate={{ opacity: 1, height: "auto", y: 0 }}
                    exit={{ opacity: 0, height: 0, y: 10 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-5 rounded-2xl bg-[#103d32] p-5 text-white">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 size={17} className="text-[#d8bd55]" />
                          <span className="text-xs font-bold">
                            A sua seleção
                          </span>
                        </div>

                        <span className="rounded-full bg-white/10 px-3 py-1.5 text-[9px] font-bold text-[#e9d37e]">
                          {selectedExperiences.length} selecionada(s)
                        </span>
                      </div>

                      <div className="mt-4 space-y-2">
                        {selectedExperiences.map((item) => (
                          <div
                            key={item.title}
                            className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.05] px-3 py-2.5"
                          >
                            <span className="text-[11px] leading-5 text-white/90">
                              {item.title}
                            </span>

                            <button
                              type="button"
                              onClick={() => toggleExperience(item.title)}
                              aria-label={`Remover ${item.title}`}
                              className="flex size-7 shrink-0 items-center justify-center rounded-full text-white/50 transition hover:bg-white/10 hover:text-white"
                            >
                              <X size={14} />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* DIVISOR */}
            <div className="my-9 border-t border-[#103d32]/10" />

            {/* PASSO 02 */}
            <div>
              <div className="mb-5 flex items-start gap-4">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-xl text-[#103d32]  text-lg font-bold bg-[#d8bd55]">
                  02
                </span>

                <div>
                  <h3 className="font-serif text-xl font-bold text-[#103d32]">
                    Quando pretende viajar?
                  </h3>
                  <p className="mt-1 text-xs text-[#89948d]">
                    Indique a data e o número de participantes.
                  </p>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="date"
                    className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-[#52645a]"
                  >
                    <CalendarDays size={14} className="text-[#a68b36]" />
                    Data preferencial *
                  </label>

                  <input
                    ref={dateInputRef}
                    id="date"
                    type="date"
                    required
                    value={form.date}
                    onChange={(e) => {
                      updateField("date", e.target.value);
                      setErrors((previous) => ({
                        ...previous,
                        date: "",
                      }));
                    }}
                    className="booking-input"
                  />

                  {errors.date && (
                    <p className="mt-2 text-xs text-red-600">
                      {errors.date}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="participants"
                    className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-[#52645a]"
                  >
                    <Users size={14} className="text-[#a68b36]" />
                    Participantes *
                  </label>

                  <div className="flex min-h-[50px] items-center justify-between rounded-2xl border border-[#dedfd7] px-3">
                    <button
                      type="button"
                      onClick={() => changeParticipants(-1)}
                      disabled={Number(form.participants) <= 1}
                      aria-label="Diminuir participantes"
                      className="flex size-8 items-center justify-center rounded-full bg-[#f5f3ec] text-[#103d32] transition hover:bg-[#d8bd55] disabled:opacity-30"
                    >
                      <Minus size={14} />
                    </button>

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
                      className="w-16 bg-transparent text-center text-sm font-bold text-[#103d32] outline-none"
                    />

                    <button
                      type="button"
                      onClick={() => changeParticipants(1)}
                      disabled={Number(form.participants) >= 100}
                      aria-label="Aumentar participantes"
                      className="flex size-8 items-center justify-center rounded-full bg-[#f5f3ec] text-[#103d32] transition hover:bg-[#d8bd55] disabled:opacity-30"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* DIVISOR */}
            <div className="my-9 border-t border-[#103d32]/10" />

            {/* PASSO 03 */}
            <div>
              <div className="mb-5 flex items-start gap-4">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-xl text-[#103d32]  text-lg font-bold bg-[#d8bd55]">
                  03
                </span>

                <div>
                  <h3 className="font-serif text-xl font-bold text-[#103d32]">
                    Como podemos contactá-lo?
                  </h3>
                  <p className="mt-1 text-xs text-[#89948d]">
                    Precisamos dos seus dados para confirmar o pedido.
                  </p>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-[10px] font-bold uppercase tracking-wider text-[#52645a]"
                  >
                    Nome completo *
                  </label>

                  <input
                    id="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Ex: Maria Silva"
                    value={form.name}
                    onChange={(e) => updateField("name", e.target.value)}
                    className="booking-input"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-[#52645a]"
                  >
                    <Mail size={13} className="text-[#a68b36]" />
                    Email *
                  </label>

                  <input
                    id="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="nome@email.com"
                    value={form.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    className="booking-input"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="phone"
                    className="mb-2 block text-[10px] font-bold uppercase tracking-wider text-[#52645a]"
                  >
                    Número WhatsApp *
                  </label>

                  <input
                    id="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    placeholder="+238 9XX XX XX"
                    value={form.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    className="booking-input"
                  />

                  <p className="mt-2 text-[10px] text-[#89948d]">
                    Inclua o indicativo do seu país.
                  </p>
                </div>
              </div>
            </div>

            {/* DIVISOR */}
            <div className="my-9 border-t border-[#103d32]/10" />

            {/* PASSO 04 */}
            <div>
              <div className="mb-5 flex items-start gap-4">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-xl text-[#103d32]  text-lg font-bold bg-[#d8bd55]">
                  04
                </span>

                <div>
                  <h3 className="font-serif text-xl font-bold text-[#103d32]">
                    Algum pedido especial?
                  </h3>
                  <p className="mt-1 text-xs text-[#89948d]">
                    Partilhe informações que nos ajudem a preparar a sua visita.
                  </p>
                </div>
              </div>

              <textarea
                id="message"
                rows={4}
                placeholder="Alojamento, horários preferidos, necessidades especiais ou outras informações..."
                value={form.message}
                onChange={(e) => updateField("message", e.target.value)}
                className="booking-input min-h-[125px] resize-y py-4"
              />
            </div>

            {/* RESUMO FINAL */}
            <div className="mt-9 rounded-2xl border border-[#d8bd55]/30 bg-[#faf8ef] p-5">
              <div className="flex items-center gap-2">
                <Sparkles size={16} className="text-[#a68b36]" />
                <h4 className="text-xs font-bold text-[#103d32]">
                  Resumo do pedido
                </h4>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-wider text-[#89948d]">
                    Experiências
                  </p>
                  <p className="mt-1 text-lg font-serif font-bold text-[#103d32]">
                    {form.experiences.length}
                  </p>
                </div>

                <div>
                  <p className="text-[9px] font-bold uppercase tracking-wider text-[#89948d]">
                    Participantes
                  </p>
                  <p className="mt-1 text-lg font-serif font-bold text-[#103d32]">
                    {form.participants || "—"}
                  </p>
                </div>
              </div>

              <p className="mt-4 border-t border-[#103d32]/10 pt-3 text-[10px] leading-5 text-[#78847d]">
                Os valores, horários e disponibilidade serão confirmados
                diretamente pela equipa J&Tour.
              </p>
            </div>

            {/* SUBMISSÃO */}
            <motion.button
              type="submit"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.985 }}
              className="group mt-7 flex w-full items-center justify-center gap-3 rounded-full bg-[#103d32] px-6 py-5 text-[11px] font-bold uppercase tracking-[0.13em] text-white shadow-xl shadow-[#103d32]/15 transition-all duration-300 hover:bg-[#d8bd55] hover:text-[#103d32]"
            >
              <MessageCircle size={18} />
              Solicitar reserva via WhatsApp
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </motion.button>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-center text-[10px] text-[#89948d]">
              <span className="flex items-center gap-1.5">
                <ShieldCheck size={13} className="text-[#a68b36]" />
                Pedido sujeito a confirmação
              </span>

              <span className="flex items-center gap-1.5">
                <MessageCircle size={13} className="text-[#a68b36]" />
                Atendimento direto
              </span>
            </div>
          </form>
        </motion.div>

        
      </div>

      {/* ESTILOS */}
      <style jsx>{`
        .booking-input {
          width: 100%;
          min-width: 0;
          min-height: 50px;
          border: 1px solid #dedfd7;
          border-radius: 15px;
          background: #fff;
          padding: 13px 16px;
          color: #103d32;
          font-size: 13px;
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

        .booking-input:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        textarea.booking-input {
          line-height: 1.7;
        }

        input[type="date"].booking-input {
          cursor: pointer;
        }
      `}</style>
    </section>
    <FinalCTA/>
    </>
  );
}
