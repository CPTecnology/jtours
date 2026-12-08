"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { useLanguage } from "@/src/app/context/LanguageContext";
import FinalCTA from "@/src/components/home/FinalCTA";

const WHATSAPP_NUMBER = "2385864379";

const CONTACTS = [
  {
    icon: Phone,
    labelPt: "Telefone",
    labelEn: "Phone",
    value: "+238 970 88 09",
    href: "tel:+2389708809",
  },
  {
    icon: MessageCircle,
    labelPt: "WhatsApp",
    labelEn: "WhatsApp",
    value: "+238 926 11 28",
    href: `https://wa.me/${WHATSAPP_NUMBER}`,
    external: true,
  },
  {
    icon: Mail,
    labelPt: "Email",
    labelEn: "Email",
    value: "jtourmaio@gmail.com",
    href: "mailto:jtourmaio@gmail.com",
  },
  {
    icon: Globe,
    labelPt: "Website",
    labelEn: "Website",
    value: "www.jtour.cv",
    href: "https://www.jtour.cv",
    external: true,
  },
];

const FAQS = [
  {
    qPt: "Como posso entrar em contacto com a J&Tour?",
    qEn: "How can I contact J&Tour?",
    aPt: "Pode contactar-nos através do formulário desta página, WhatsApp, telefone ou email. A nossa equipa terá todo o gosto em ajudar.",
    aEn: "You can contact us through this page's form, WhatsApp, phone or email. Our team will be happy to help.",
  },
  {
    qPt: "Como funciona a confirmação de uma reserva?",
    qEn: "How does booking confirmation work?",
    aPt: "Depois de recebermos o seu pedido, verificamos a disponibilidade e entramos em contacto para confirmar os detalhes da experiência.",
    aEn: "After receiving your request, we check availability and contact you to confirm the experience details.",
  },
  {
    qPt: "Posso personalizar uma experiência?",
    qEn: "Can I customize an experience?",
    aPt: "Sim. Pode partilhar as suas preferências e necessidades através do formulário ou WhatsApp. A nossa equipa analisará o seu pedido.",
    aEn: "Yes. You can share your preferences and requirements through the form or WhatsApp. Our team will review your request.",
  },
  {
    qPt: "Qual é o horário de atendimento?",
    qEn: "What are your opening hours?",
    aPt: "Estamos disponíveis todos os dias, das 08:00 às 21:00, hora de Cabo Verde.",
    aEn: "We are available every day, from 08:00 to 21:00, Cape Verde time.",
  },
];

export default function ContactPage() {
  const { language } = useLanguage();
  const isEn = language === "en";

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const inputClass =
    "w-full rounded-xl border border-[#103d32]/15 bg-[#faf9f5] px-4 py-4 text-sm text-[#103d32] outline-none transition placeholder:text-[#9aa49d] focus:border-[#103d32] focus:bg-white focus:ring-2 focus:ring-[#103d32]/10";

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    const cleanMessage = message.trim();

    if (!cleanName || !cleanPhone || !cleanMessage) return;

    const whatsappMessage = isEn
      ? [
          "Hello J&Tour!",
          "",
          "*NEW CONTACT MESSAGE*",
          "",
          `*Name:* ${cleanName}`,
          `*Phone:* ${cleanPhone}`,
          "",
          "*Message:*",
          cleanMessage,
          "",
          "Thank you!",
        ].join("\n")
      : [
          "Olá, J&Tour!",
          "",
          "*NOVA MENSAGEM DE CONTACTO*",
          "",
          `*Nome:* ${cleanName}`,
          `*Telefone:* ${cleanPhone}`,
          "",
          "*Mensagem:*",
          cleanMessage,
          "",
          "Obrigado(a)!",
        ].join("\n");

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      whatsappMessage,
    )}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  const resetForm = () => {
    setName("");
    setPhone("");
    setMessage("");
    setSubmitted(false);
  };

  return (
    <>
      <main className="min-h-screen overflow-hidden bg-white text-[#103d32]">
        {/* HERO */}
        <section className="relative isolate overflow-hidden bg-[#103d32] px-5 pb-24 pt-28 text-white sm:px-8 sm:pb-28 sm:pt-32">
          <div className="pointer-events-none absolute -right-32 -top-40 h-[500px] w-[500px] rounded-full border border-white/[0.08]" />
          <div className="pointer-events-none absolute -right-12 -top-20 h-[340px] w-[340px] rounded-full border border-white/[0.08]" />
          <div className="pointer-events-none absolute -bottom-48 -left-24 h-[400px] w-[400px] rounded-full bg-[#d8bd55]/10 blur-3xl" />

          <div className="relative mx-auto max-w-5xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-[#d8bd55]/40 bg-white/[0.06] px-5 py-2.5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#e7d58d]">
                <Sparkles size={13} />
                {isEn
                  ? "We would love to hear from you"
                  : "Gostaríamos de ouvir de si"}
              </span>

              <h1 className="mx-auto mt-8 max-w-4xl font-serif text-4xl font-semibold leading-[1.15] sm:text-5xl md:text-6xl">
                {isEn ? (
                  <>
                    Let&apos;s talk about
                    <span className="mt-2 block italic text-[#d8bd55]">
                      your next adventure
                    </span>
                  </>
                ) : (
                  <>
                    Vamos conversar sobre
                    <span className="mt-2 block italic text-[#d8bd55]">
                      a sua próxima aventura
                    </span>
                  </>
                )}
              </h1>

              <p className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-white/65 sm:text-base">
                {isEn
                  ? "Have a question, need more information or want to plan a special experience on Maio Island? Get in touch with us."
                  : "Tem alguma dúvida, precisa de mais informações ou deseja preparar uma experiência especial na Ilha do Maio? Entre em contacto connosco."}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.6 }}
              className="mt-9 flex flex-wrap items-center justify-center gap-3 text-xs text-white/60"
            >
              <span className="flex items-center gap-2">
                <MapPin size={14} className="text-[#d8bd55]" />
                Porto Inglês, Ilha do Maio
              </span>
            </motion.div>
          </div>
        </section>

        {/* CONTACTOS E FORMULÁRIO */}
        <section className="relative z-10 mx-auto -mt-10 max-w-[1340px] px-5 pb-20 sm:px-8 lg:px-10">
          <div className="grid items-stretch gap-7 lg:grid-cols-[0.82fr_1.18fr]">
            {/* CONTACTOS */}
            <motion.aside
              initial={{ opacity: 0, x: -25 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              className="relative overflow-hidden rounded-[28px] bg-[#3d1113] p-7 text-white shadow-xl sm:p-9"
            >
              <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white" />
              <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white" />

              <div className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-[#d8bd55]/40 blur-3xl" />
              <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white" />

              <div className="relative">
                <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#d8bd55]">
                  {isEn ? "Contact information" : "Informações de contacto"}
                </span>

                <h2 className="mt-4 max-w-sm font-serif text-3xl font-semibold leading-tight sm:text-4xl">
                  {isEn
                    ? "We're always happy to help"
                    : "Estamos sempre disponíveis para ajudar"}
                </h2>

                <p className="mt-5 text-sm leading-7 text-white/65">
                  {isEn
                    ? "Reach out to our team. We will be happy to answer your questions and help you discover Maio Island."
                    : "Fale com a nossa equipa. Teremos todo o gosto em esclarecer as suas dúvidas e ajudar a descobrir a Ilha do Maio."}
                </p>

                <div className="mt-9 space-y-6">
                  {CONTACTS.map((contact) => {
                    const Icon = contact.icon;

                    return (
                      <a
                        key={contact.labelPt}
                        href={contact.href}
                        target={contact.external ? "_blank" : undefined}
                        rel={
                          contact.external ? "noopener noreferrer" : undefined
                        }
                        className="group flex items-center gap-4"
                      >
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl  text-[#d8bd55] transition duration-300 group-hover:border-[#d8bd55]/50  ">
                          <Icon size={25} />
                        </div>

                        <div className="min-w-0 flex-1">
                          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/60">
                            {isEn ? contact.labelEn : contact.labelPt}
                          </p>
                          <p className="mt-1 break-all text-sm font-medium text-white/90 transition group-hover:text-[#d8bd55]">
                            {contact.value}
                          </p>
                        </div>

                        <ArrowUpRight
                          size={16}
                          className="shrink-0 text-white/30 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#d8bd55]"
                        />
                      </a>
                    );
                  })}
                </div>

                <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.05] p-5">
                  <div className="flex items-center gap-2 text-[#d8bd55]">
                    <Clock3 size={17} />
                    <span className="text-xs font-bold uppercase tracking-wider">
                      {isEn ? "Opening hours" : "Horário de atendimento"}
                    </span>
                  </div>

                  <p className="mt-3 text-sm text-white/85">
                    {isEn
                      ? "Every day · 08:00 – 21:00 (CVT)"
                      : "Todos os dias · 08:00 – 21:00 (CVT)"}
                  </p>
                </div>

                <div className="mt-7 flex items-center gap-2 text-xs text-white/50">
                  <ShieldCheck size={15} className="text-[#d8bd55]" />
                  {isEn
                    ? "Personalized assistance from our team"
                    : "Acompanhamento personalizado pela nossa equipa"}
                </div>
              </div>
            </motion.aside>

            {/* FORMULÁRIO */}
            <motion.div
              initial={{ opacity: 0, x: 25 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              className="rounded-[28px] border border-[#103d32]/10 bg-white p-6 shadow-xl sm:p-9 lg:p-10"
            >
              <div>
                

                <h2 className="mt-3 font-serif text-3xl font-semibold text-[#103d32] sm:text-4xl">
                  {isEn ? "Send us a message" : "Envie-nos uma mensagem"}
                </h2>

                <p className="mt-3 max-w-lg text-sm leading-7 text-[#5b615d]">
                  {isEn
                    ? "Fill in the short form below. Your message will be prepared and opened directly in WhatsApp"
                    : "Preencha o pequeno formulário abaixo. A sua mensagem será preparada e aberta diretamente no WhatsApp"}
                </p>
              </div>

              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="mt-9 rounded-2xl border border-[#2b6a4d]/20 bg-[#f3faf6] p-7 text-center sm:p-10"
                  >
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#2b6a4d]/10 text-[#2b6a4d]">
                      <CheckCircle2 size={34} />
                    </div>

                    <h3 className="mt-5 font-serif text-2xl font-bold text-[#103d32]">
                      {isEn
                        ? "Your message is ready!"
                        : "A sua mensagem está preparada!"}
                    </h3>

                    <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[#68766d]">
                      {isEn
                        ? "WhatsApp should have opened with your message. Press Send in WhatsApp to deliver it to the J&Tour team."
                        : "O WhatsApp deverá ter aberto com a sua mensagem. Carregue em Enviar no WhatsApp para a fazer chegar à equipa da J&Tour."}
                    </p>

                    <div className="mt-5 rounded-xl bg-white p-4 text-left">
                      <p className="text-xs leading-6 text-[#68766d]">
                        {isEn
                          ? "Please remember: your message is only delivered after you press Send in WhatsApp."
                          : "Atenção: a mensagem só é enviada depois de carregar em Enviar no WhatsApp."}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={resetForm}
                      className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-[#103d32] px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#d8bd55] hover:text-[#103d32]"
                    >
                      {isEn ? "Send another message" : "Enviar outra mensagem"}
                      <ArrowUpRight size={15} />
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="mt-9 space-y-6"
                  >
                    {/* NOME */}
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-2.5 block text-xs font-bold uppercase tracking-wider text-[#103d32]"
                      >
                        {isEn ? "Full name" : "Nome completo"}
                        <span className="ml-1 text-[#a68b36]">*</span>
                      </label>

                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        required
                        minLength={2}
                        maxLength={100}
                        autoComplete="name"
                        placeholder={
                          isEn
                            ? "Enter your full name"
                            : "Introduza o seu nome completo"
                        }
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className={inputClass}
                      />
                    </div>

                    {/* TELEFONE */}
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="mb-2.5 block text-xs font-bold uppercase tracking-wider text-[#103d32]"
                      >
                        {isEn ? "Phone / WhatsApp" : "Telefone / WhatsApp"}
                        <span className="ml-1 text-[#a68b36]">*</span>
                      </label>

                      <input
                        id="contact-phone"
                        type="tel"
                        name="phone"
                        required
                        maxLength={25}
                        autoComplete="tel"
                        placeholder="+238 9XX XX XX"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className={inputClass}
                      />
                    </div>

                    {/* MENSAGEM */}
                    <div>
                      <div className="mb-2.5 flex items-center justify-between gap-3 ">
                        <label
                          htmlFor="contact-message"
                          className="text-xs font-bold uppercase tracking-wider text-[#103d32]"
                        >
                          {isEn ? "Your message" : "A sua mensagem"}
                          <span className="ml-1 text-[#a68b36]">*</span>
                        </label>

                        <span className="text-[10px] text-[#9aa49d]">
                          {message.length}/1000
                        </span>
                      </div>

                      <textarea
                        id="contact-message"
                        name="message"
                        required
                        minLength={5}
                        maxLength={1000}
                        rows={6}
                        placeholder={
                          isEn
                            ? "Write your message here. How can we help you?"
                            : "Escreva aqui a sua mensagem. Como podemos ajudá-lo?"
                        }
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className={`${inputClass} resize-y`}
                      />
                    </div>

                    {/* BOTÃO */}
                    <button
                      type="submit"
                      className="group flex w-full items-center justify-center gap-3 rounded-full bg-[#103d32] px-6 py-4 text-xs font-bold uppercase tracking-[0.13em] text-white shadow-lg shadow-[#103d32]/15 transition duration-300 hover:-translate-y-0.5 hover:bg-[#1b533b] hover:shadow-xl"
                    >
                      <MessageCircle size={18} />

                      <span>
                        {isEn
                          ? "Send message via WhatsApp"
                          : "Enviar mensagem pelo WhatsApp"}
                      </span>

                      <Send
                        size={16}
                        className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                      />
                    </button>

                    <p className="flex items-start justify-center gap-2 text-center text-[10px] leading-5 text-[#89948c]">
                      <ShieldCheck
                        size={14}
                        className="mt-0.5 shrink-0 text-[#a68b36]"
                      />
                      <span>
                        {isEn
                          ? "Your message will open in WhatsApp. You must press Send to deliver it to J&Tour."
                          : "A mensagem será aberta no WhatsApp. Terá de carregar em Enviar para a fazer chegar à J&Tour."}
                      </span>
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>
          </div>

          {/* FAQ */}
          <motion.section
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65 }}
            className="mt-20 rounded-[28px] border border-[#103d32]/10 bg-white px-6 py-10 shadow-sm sm:px-10 sm:py-14"
          >
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#a68b36]">
                FAQ
              </span>

              <h2 className="mt-3 font-serif text-3xl font-semibold text-[#103d32] sm:text-4xl">
                {isEn ? "Frequently asked questions" : "Perguntas frequentes"}
              </h2>

              <p className="mt-4 text-sm leading-7 text-[#78847c]">
                {isEn
                  ? "Find answers to some common questions before getting in touch."
                  : "Encontre respostas a algumas dúvidas frequentes antes de entrar em contacto connosco."}
              </p>
            </div>

            <div className="mx-auto mt-10 max-w-3xl divide-y divide-[#103d32]/10">
              {FAQS.map((faq, index) => {
                const isOpen = openFaq === index;

                return (
                  <div key={faq.qPt} className="py-5">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      className="flex w-full items-center justify-between gap-5 text-left"
                    >
                      <span className="text-sm font-semibold leading-6 text-[#103d32] sm:text-base">
                        {isEn ? faq.qEn : faq.qPt}
                      </span>

                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition ${
                          isOpen
                            ? "bg-[#103d32] text-white"
                            : "bg-[#f5f1e7] text-[#103d32]"
                        }`}
                      >
                        <ChevronDown
                          size={17}
                          className={`transition-transform duration-300 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <p className="max-w-2xl pt-4 text-sm leading-7 text-[#78847c]">
                            {isEn ? faq.aEn : faq.aPt}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </motion.section>
        </section>
      </main>
      <FinalCTA />
    </>
  );
}
