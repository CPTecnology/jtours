"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Calendar,
  CheckCircle2,
  ChevronDown,
  Clock,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
  Users,
} from "lucide-react";

import { useLanguage } from "@/src/app/context/LanguageContext";
import ContactIntro from "@/src/components/ContactIntro";

const EXPERIENCE_OPTIONS = [
  {
    pt: "Tour Completo pela Ilha do Maio",
    en: "Full Maio Island Guided Tour",
  },
  {
    pt: "Observação Responsável de Tartarugas",
    en: "Responsible Sea Turtle Watching",
  },
  {
    pt: "Expedição Dunas de Morrinho & Salinas",
    en: "Morrinho Dunes & Salt Flats Expedition",
  },
  {
    pt: "Aventura no Mar & Atividades Desportivas",
    en: "Ocean Adventure & Water Sports",
  },
  {
    pt: "Campismo & Lazer sob as Estrelas",
    en: "Coastal Camping Under the Stars",
  },
  {
    pt: "Transfers Privados · Aeroporto & Porto",
    en: "Private Airport & Harbour Transfers",
  },
];

export default function ContactPage() {
  const { language } = useLanguage();
  const isEn = language === "en";

  const [experience, setExperience] = useState(
    isEn ? EXPERIENCE_OPTIONS[0].en : EXPERIENCE_OPTIONS[0].pt
  );
  const [date, setDate] = useState("");
  const [participants, setParticipants] = useState("2");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      qPt: "Como funciona a confirmação da reserva?",
      qEn: "How does booking confirmation work?",
      aPt: "Assim que enviar o pedido pelo formulário ou WhatsApp, confirmamos a disponibilidade e o horário exato de recolha no seu alojamento.",
      aEn: "Once you send your request via the form or WhatsApp, we confirm availability and your exact pick-up time at your stay.",
    },
    {
      qPt: "Fazem recolha no Aeroporto do Maio ou Porto Inglês?",
      qEn: "Do you pick up from Maio Airport or Porto Inglês?",
      aPt: "Sim! Monitorizamos os horários de voos e ferries para garantir receção pontual no aeroporto, porto ou diretamente no seu hotel/casa.",
      aEn: "Yes! We monitor flight and ferry schedules to ensure punctual pick-up at the airport, harbour or directly at your accommodation.",
    },
    {
      qPt: "Os passeios podem ser personalizados?",
      qEn: "Can tours be customized?",
      aPt: "Totalmente. Adaptamos o ritmo, paragens de praia, refeições tradicionais e duração consoante o seu grupo.",
      aEn: "Absolutely. We tailor the pace, beach stops, traditional meals and timing to match your group.",
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const message = isEn
      ? `Hello J&Tour! I would like to request a booking:\n• Experience: ${experience}\n• Preferred Date: ${date}\n• Participants: ${participants}\n• Name: ${name}\n• Email: ${email}\n• WhatsApp: ${whatsapp}${
          notes ? `\n• Notes: ${notes}` : ""
        }`
      : `Olá J&Tour! Gostaria de solicitar uma reserva:\n• Experiência: ${experience}\n• Data preferencial: ${date}\n• Participantes: ${participants}\n• Nome: ${name}\n• Email: ${email}\n• WhatsApp: ${whatsapp}${
          notes ? `\n• Informações adicionais: ${notes}` : ""
        }`;

    window.open(
      `https://wa.me/2389261128?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-[#faf7f0] text-[#103d32]">
      {/* HERO ÚNICO DE CONTACTOS */}
      <section className="border-b border-[#103d32]/10 bg-white px-5 pb-12 pt-28 sm:px-6 md:px-10 md:pt-36">
        <ContactIntro/>
      </section>

      {/* CARTÃO DE CANAIS + FORMULÁRIO */}
      <section className="mx-auto max-w-[1340px] px-5 py-12 sm:px-6 md:px-10 md:py-16">
        <div className="grid gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:items-start">
          {/* CANAIS OFICIAIS */}
          <motion.aside
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65 }}
            className="rounded-3xl bg-[#3d1113] p-7 text-white shadow-xl sm:p-9"
          >
            <h2 className="font-serif text-2xl font-bold sm:text-3xl">
              {isEn ? "Official J&Tour Channels" : "Canais Oficiais J&Tour"}
            </h2>

            <ul className="mt-7 space-y-5 text-sm">
              <li className="flex items-start gap-3.5 text-white/90">
                <MapPin size={18} className="mt-0.5 shrink-0 text-[#d8bd55]" />
                <span>Porto Inglês, Ilha do Maio, Cabo Verde</span>
              </li>
              <li>
                <a
                  href="tel:+2389708809"
                  className="flex items-center gap-3.5 text-white/90 transition hover:text-[#d8bd55]"
                >
                  <Phone size={18} className="shrink-0 text-[#d8bd55]" />
                  <span>+238 970 88 09</span>
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/2389261128"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 font-semibold text-white transition hover:text-[#d8bd55]"
                >
                  <MessageCircle size={18} className="shrink-0 text-[#d8bd55]" />
                  <span>WhatsApp: +238 926 11 28</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:jtourmaio@gmail.com"
                  className="flex items-center gap-3.5 break-all text-white/90 transition hover:text-[#d8bd55]"
                >
                  <Mail size={18} className="shrink-0 text-[#d8bd55]" />
                  <span>jtourmaio@gmail.com</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.jtour.cv"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 text-white/90 transition hover:text-[#d8bd55]"
                >
                  <Globe size={18} className="shrink-0 text-[#d8bd55]" />
                  <span>www.jtour.cv</span>
                </a>
              </li>
              <li className="flex items-center gap-3.5 text-white/85">
                <Clock size={18} className="shrink-0 text-[#d8bd55]" />
                <span>
                  {isEn
                    ? "Daily · 08:00 to 21:00 (CVT)"
                    : "Todos os dias · 08:00 às 21:00 (CVT)"}
                </span>
              </li>
            </ul>

            <div className="mt-8 flex flex-wrap gap-3 border-t border-white/15 pt-6">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-medium text-white transition hover:border-[#d8bd55] hover:text-[#d8bd55]"
              >
                @Jtourdjarmai4
              </a>
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-medium text-white transition hover:border-[#d8bd55] hover:text-[#d8bd55]"
              >
                J &amp; Tour Maio
              </a>
            </div>
          </motion.aside>

          {/* FORMULÁRIO */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65 }}
            className="rounded-3xl border border-[#103d32]/10 bg-white p-6 shadow-xl sm:p-9"
          >
            <h2 className="font-serif text-2xl font-bold text-[#103d32] sm:text-3xl">
              {isEn
                ? "Request Booking or Information"
                : "Solicitar Reserva ou Informações"}
            </h2>
            <p className="mt-2 text-sm text-[#5c6b63]">
              {isEn
                ? "Fill in your details to send your request directly to our WhatsApp."
                : "Preencha os seus dados para enviar o pedido diretamente para o nosso WhatsApp."}
            </p>

            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="submitted"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  className="mt-8 rounded-2xl border border-[#2b6a4d]/20 bg-[#f3faf6] p-6 text-center"
                >
                  <CheckCircle2 size={36} className="mx-auto text-[#2b6a4d]" />
                  <h3 className="mt-3 font-serif text-xl font-bold text-[#103d32]">
                    {isEn ? "Request prepared!" : "Pedido preparado!"}
                  </h3>
                  <p className="mt-2 text-sm text-[#5c6b63]">
                    {isEn
                      ? "Your booking details have been opened in WhatsApp. Our team will confirm shortly."
                      : "Os dados da sua reserva foram abertos no WhatsApp. A nossa equipa irá confirmar em breve."}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-5 rounded-full bg-[#103d32] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#d8bd55] hover:text-[#103d32]"
                  >
                    {isEn ? "Send another request" : "Enviar novo pedido"}
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="mt-7 space-y-5"
                >
                  <div>
                    <label className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-[#103d32]/80">
                      {isEn ? "Experience *" : "Experiência *"}
                    </label>
                    <select
                      value={experience}
                      onChange={(e) => setExperience(e.target.value)}
                      className="w-full rounded-2xl border border-[#103d32]/15 bg-white px-4 py-3 text-sm text-[#103d32] outline-none transition focus:border-[#103d32]"
                    >
                      {EXPERIENCE_OPTIONS.map((opt) => {
                        const label = isEn ? opt.en : opt.pt;
                        return (
                          <option key={label} value={label}>
                            {label}
                          </option>
                        );
                      })}
                    </select>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#103d32]/80">
                        <Calendar size={13} />
                        <span>{isEn ? "Preferred Date *" : "Data Preferencial *"}</span>
                      </label>
                      <input
                        type="date"
                        required
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full rounded-2xl border border-[#103d32]/15 px-4 py-3 text-sm text-[#103d32] outline-none transition focus:border-[#103d32]"
                      />
                    </div>

                    <div>
                      <label className="mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#103d32]/80">
                        <Users size={13} />
                        <span>{isEn ? "Participants *" : "Participantes *"}</span>
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={20}
                        required
                        value={participants}
                        onChange={(e) => setParticipants(e.target.value)}
                        className="w-full rounded-2xl border border-[#103d32]/15 px-4 py-3 text-sm text-[#103d32] outline-none transition focus:border-[#103d32]"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-[#103d32]/80">
                        {isEn ? "Full Name *" : "Nome Completo *"}
                      </label>
                      <input
                        type="text"
                        required
                        placeholder={isEn ? "Ex: Maria Silva" : "Ex: Maria Silva"}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full rounded-2xl border border-[#103d32]/15 px-4 py-3 text-sm text-[#103d32] outline-none transition focus:border-[#103d32]"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-[#103d32]/80">
                        Email *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="nome@email.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full rounded-2xl border border-[#103d32]/15 px-4 py-3 text-sm text-[#103d32] outline-none transition focus:border-[#103d32]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-[#103d32]/80">
                      {isEn ? "WhatsApp Number *" : "Número WhatsApp *"}
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+238 9XX XX XX"
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      className="w-full rounded-2xl border border-[#103d32]/15 px-4 py-3 text-sm text-[#103d32] outline-none transition focus:border-[#103d32]"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-[#103d32]/80">
                      {isEn ? "Additional Information" : "Informações Adicionais"}
                    </label>
                    <textarea
                      rows={3}
                      placeholder={
                        isEn
                          ? "Accommodation, preferred schedule or special requests..."
                          : "Alojamento, horário preferido ou pedidos especiais..."
                      }
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full rounded-2xl border border-[#103d32]/15 px-4 py-3 text-sm text-[#103d32] outline-none transition focus:border-[#103d32]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2.5 rounded-full bg-[#123d2a] py-4 text-xs font-bold uppercase tracking-[0.14em] text-white shadow-lg transition hover:bg-[#1b533b]"
                  >
                    <MessageCircle size={16} />
                    <span>
                      {isEn
                        ? "Request Booking via WhatsApp"
                        : "Solicitar Reserva via WhatsApp"}
                    </span>
                  </button>

                  <p className="flex items-center justify-center gap-1.5 text-center text-[11px] text-[#6d7a72]">
                    <Sparkles size={12} className="text-[#d8bd55]" />
                    <span>
                      {isEn
                        ? "Request subject to availability confirmation by J&Tour (+238 926 11 28)."
                        : "Pedido sujeito a confirmação de disponibilidade pela J&Tour (+238 926 11 28)."}
                    </span>
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* FAQ RÁPIDO COM ENTRADA & SAÍDA */}
        <div className="mt-14 rounded-3xl border border-[#103d32]/10 bg-white p-6 sm:p-9">
          <h3 className="font-serif text-2xl font-bold text-[#103d32]">
            {isEn ? "Frequently Asked Questions" : "Perguntas Frequentes"}
          </h3>
          <div className="mt-5 divide-y divide-[#103d32]/10">
            {faqs.map((faq, idx) => {
              const open = openFaq === idx;
              return (
                <div key={faq.qPt} className="py-4">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 text-left font-semibold text-[#103d32]"
                  >
                    <span>{isEn ? faq.qEn : faq.qPt}</span>
                    <ChevronDown
                      size={18}
                      className={`shrink-0 transition-transform duration-300 ${
                        open ? "rotate-180 text-[#a68b36]" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="pt-3 text-sm leading-relaxed text-[#5c6b63]">
                          {isEn ? faq.aEn : faq.aPt}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}