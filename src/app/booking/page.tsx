
"use client";

import { startTransition, useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowLeft,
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
  UserRound,
  ClipboardCheck,
  Phone,
} from "lucide-react";

import FinalCTA from "@/src/components/home/FinalCTA";
import { useLanguage } from "@/src/app/context/LanguageContext";

const WHATSAPP_NUMBER = "2389261128";

const experiences = [
  {
    title: "Tour Completo pela Ilha do Maio",
    titleEn: "Complete Maio Island Tour",
    description: "Descubra os principais pontos de interesse da ilha.",
    descriptionEn: "Discover the island's main attractions.",
    duration: "A combinar",
    icon: Compass,
  },
  {
    title: "Observação Responsável de Tartarugas",
    titleEn: "Responsible Turtle Watching",
    description: "Uma experiência de contacto responsável com a natureza.",
    descriptionEn: "A responsible nature and wildlife experience.",
    duration: "A combinar",
    icon: Leaf,
  },
  {
    title: "Expedição Dunas de Morrinho e Salinas",
    titleEn: "Morrinho Dunes and Salt Pans Expedition",
    description: "Explore paisagens naturais e tradições locais.",
    descriptionEn: "Explore natural landscapes and local traditions.",
    duration: "A combinar",
    icon: Waves,
  },
  {
    title: "Aventura no Mar e Atividades Desportivas",
    titleEn: "Ocean Adventure and Sports Activities",
    description: "Descubra o Atlântico através de atividades no mar.",
    descriptionEn: "Discover the Atlantic through ocean activities.",
    duration: "A combinar",
    icon: Waves,
  },
  {
    title: "Campismo e Lazer sob as Estrelas",
    titleEn: "Camping and Leisure under the Stars",
    description: "Desfrute de momentos especiais ao ar livre.",
    descriptionEn: "Enjoy special moments in the great outdoors.",
    duration: "A combinar",
    icon: Sparkles,
  },
  {
    title: "Transfers Privados – Aeroporto e Porto",
    titleEn: "Private Transfers – Airport and Port",
    description: "Transporte privado para uma chegada tranquila.",
    descriptionEn: "Private transport for a smooth arrival.",
    duration: "A combinar",
    icon: MapPin,
  },
];

const bookingCopy = {
  pt: {
    duration: "A combinar",
    header: "Pedido de reserva",
    headerDescription: "Prepare a sua próxima experiência na Ilha do Maio.",
    process: "Processo de reserva",
    experiencesSection: "EXPERIÊNCIAS",
    steps: ["Experiência", "Os seus dados", "Revisão"],
    chooseExperience: "Que experiência quer reservar?",
    chooseExperienceDescription:
      "Pode selecionar várias experiências para a mesma reserva.",
    travelDate: "Quando pretende viajar?",
    travelDateDescription: "Indique a data e o número de participantes.",
    preferredDate: "Data preferencial",
    participants: "Participantes",
    decreaseParticipants: "Diminuir participantes",
    increaseParticipants: "Aumentar participantes",
    continue: "Continuar",
    customerDetails: "Os seus dados",
    customerDetailsDescription:
      "Precisamos de algumas informações para entrar em contacto consigo e confirmar a reserva.",
    fullName: "Nome completo",
    namePlaceholder: "Ex: Maria Silva",
    whatsappNumber: "Número WhatsApp",
    countryCallingCode: "Indicativo do país",
    countryPrompt: "Selecione o país e introduza o seu número de WhatsApp.",
    specialRequests: "Pedidos especiais",
    optional: "opcional",
    specialRequestsPlaceholder:
      "Alojamento, horários preferidos, necessidades especiais ou outras informações...",
    back: "Voltar",
    reviewBooking: "Rever reserva",
    reviewTitle: "Revise a sua reserva",
    reviewDescription:
      "Confirme se todos os dados estão corretos antes de enviar o pedido.",
    selectedExperiences: "Experiências selecionadas",
    edit: "Editar",
    dateAndParticipants: "Data e participantes",
    customerData: "Dados do cliente",
    name: "Nome",
    email: "Email",
    whatsapp: "WhatsApp",
    specialRequestsSection: "Pedidos especiais",
    noAdditionalInfo: "Sem informações adicionais.",
    requestNotice:
      "O envio deste pedido não representa uma confirmação automática da reserva. A equipa J&Tour entrará em contacto para confirmar a disponibilidade e o orçamento.",
    sendWhatsapp: "Enviar pedido pelo WhatsApp",
    requestSubjectToConfirmation: "Pedido sujeito a confirmação",
    directSupport: "Atendimento direto",
    errors: {
      selectExperience: "Seleciona pelo menos uma experiência.",
      selectDate: "Seleciona uma data preferencial.",
      dateInPast: "A data não pode ser anterior a hoje.",
      invalidParticipants: "Indica um número de participantes válido.",
      enterName: "Introduz o teu nome completo.",
      enterEmail: "Introduz o teu email.",
      invalidEmail: "Introduz um endereço de email válido.",
      enterPhone: "Introduz o teu número de telefone.",
      invalidPhone: "Verifica o número de telefone introduzido.",
    },
    requestMessage: "Olá J&Tour! Gostaria de solicitar uma reserva.",
    reservationDetails: "DETALHES DA RESERVA",
    customerSection: "DADOS DO CLIENTE",
    additionalRequests: "PEDIDOS ESPECIAIS",
    preferredDateLabel: "Data preferencial",
    participantsLabel: "Participantes",
    additionalInfo: "Sem informações adicionais.",
    confirmationRequest:
      "Aguardo a confirmação da disponibilidade e do orçamento total.",
    thankYou: "Obrigado!",
    countries: {
      "Cabo Verde": "Cabo Verde",
      Portugal: "Portugal",
      Brasil: "Brasil",
      Angola: "Angola",
      Senegal: "Senegal",
      França: "França",
      Espanha: "Espanha",
      Alemanha: "Alemanha",
      "Reino Unido": "Reino Unido",
      "Estados Unidos": "Estados Unidos",
      Canadá: "Canadá",
      Itália: "Itália",
      "Países Baixos": "Países Baixos",
      Luxemburgo: "Luxemburgo",
      Marrocos: "Marrocos",
      "Guiné-Bissau": "Guiné-Bissau",
      Moçambique: "Moçambique",
    },
  },
  en: {
    duration: "To be arranged",
    header: "Booking Request",
    headerDescription: "Plan your next experience on Maio Island.",
    process: "Booking process",
    experiencesSection: "EXPERIENCES",
    steps: ["Experience", "Your details", "Review"],
    chooseExperience: "Which experience would you like to book?",
    chooseExperienceDescription:
      "You can select multiple experiences for the same booking.",
    travelDate: "When would you like to travel?",
    travelDateDescription: "Choose your preferred date and group size.",
    preferredDate: "Preferred date",
    participants: "Participants",
    decreaseParticipants: "Decrease participants",
    increaseParticipants: "Increase participants",
    continue: "Continue",
    customerDetails: "Your details",
    customerDetailsDescription:
      "We need a few details to contact you and confirm your booking.",
    fullName: "Full name",
    namePlaceholder: "e.g. Maria Silva",
    whatsappNumber: "WhatsApp number",
    countryCallingCode: "Country calling code",
    countryPrompt: "Select your country and enter your WhatsApp number.",
    specialRequests: "Special requests",
    optional: "optional",
    specialRequestsPlaceholder:
      "Accommodation, preferred times, special requirements or other information...",
    back: "Back",
    reviewBooking: "Review booking",
    reviewTitle: "Review your booking",
    reviewDescription: "Check that all details are correct before submitting.",
    selectedExperiences: "Selected experiences",
    edit: "Edit",
    dateAndParticipants: "Date and participants",
    customerData: "Customer details",
    name: "Name",
    email: "Email",
    whatsapp: "WhatsApp",
    specialRequestsSection: "Special requests",
    noAdditionalInfo: "No additional information.",
    requestNotice:
      "Submitting this request does not automatically confirm your booking. The J&Tour team will contact you to confirm availability and the total price.",
    sendWhatsapp: "Send request via WhatsApp",
    requestSubjectToConfirmation: "Request subject to confirmation",
    directSupport: "Direct assistance",
    errors: {
      selectExperience: "Please select at least one experience.",
      selectDate: "Please select a preferred date.",
      dateInPast: "The date cannot be earlier than today.",
      invalidParticipants: "Please enter a valid number of participants.",
      enterName: "Please enter your full name.",
      enterEmail: "Please enter your email address.",
      invalidEmail: "Please enter a valid email address.",
      enterPhone: "Please enter your phone number.",
      invalidPhone: "Please check the phone number you entered.",
    },
    requestMessage: "Hello J&Tour! I would like to request a booking.",
    reservationDetails: "BOOKING DETAILS",
    customerSection: "CUSTOMER DETAILS",
    additionalRequests: "SPECIAL REQUESTS",
    preferredDateLabel: "Preferred date",
    participantsLabel: "Participants",
    additionalInfo: "No additional information.",
    confirmationRequest:
      "I look forward to confirmation of availability and the total price.",
    thankYou: "Thank you!",
    countries: {
      "Cabo Verde": "Cape Verde",
      Portugal: "Portugal",
      Brasil: "Brazil",
      Angola: "Angola",
      Senegal: "Senegal",
      França: "France",
      Espanha: "Spain",
      Alemanha: "Germany",
      "Reino Unido": "United Kingdom",
      "Estados Unidos": "United States",
      Canadá: "Canada",
      Itália: "Italy",
      "Países Baixos": "Netherlands",
      Luxemburgo: "Luxembourg",
      Marrocos: "Morocco",
      "Guiné-Bissau": "Guinea-Bissau",
      Moçambique: "Mozambique",
    },
  },
} as const;

type BookingError = keyof (typeof bookingCopy)["pt"]["errors"];
type BookingErrors = {
  experiences: BookingError | "";
  date: BookingError | "";
  participants: BookingError | "";
  name: BookingError | "";
  email: BookingError | "";
  phone: BookingError | "";
};

const COUNTRY_CODES = [
  { country: "Cabo Verde", flag: "🇨🇻", code: "+238" },
  { country: "Portugal", flag: "🇵🇹", code: "+351" },
  { country: "Brasil", flag: "🇧🇷", code: "+55" },
  { country: "Angola", flag: "🇦🇴", code: "+244" },
  { country: "Senegal", flag: "🇸🇳", code: "+221" },
  { country: "França", flag: "🇫🇷", code: "+33" },
  { country: "Espanha", flag: "🇪🇸", code: "+34" },
  { country: "Alemanha", flag: "🇩🇪", code: "+49" },
  { country: "Reino Unido", flag: "🇬🇧", code: "+44" },
  { country: "Estados Unidos", flag: "🇺🇸", code: "+1" },
  { country: "Canadá", flag: "🇨🇦", code: "+1" },
  { country: "Itália", flag: "🇮🇹", code: "+39" },
  { country: "Países Baixos", flag: "🇳🇱", code: "+31" },
  { country: "Luxemburgo", flag: "🇱🇺", code: "+352" },
  { country: "Marrocos", flag: "🇲🇦", code: "+212" },
  { country: "Guiné-Bissau", flag: "🇬🇼", code: "+245" },
  { country: "Moçambique", flag: "🇲🇿", code: "+258" },
  { country: "Estados Unidos", flag: "🇺🇸", code: "+1" },
] as const;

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
  const { language } = useLanguage();
  const isEnglish = language === "en";
  const text = bookingCopy[language];
  const dateInputRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState<FormData>(initialForm);
  const [currentStep, setCurrentStep] = useState(1);
  const [phoneCountryCode, setPhoneCountryCode] = useState("+238");

  const [errors, setErrors] = useState<BookingErrors>({
    experiences: "",
    date: "",
    participants: "",
    name: "",
    email: "",
    phone: "",
  });

  const selectedExperiences = useMemo(
    () =>
      experiences.filter((item) =>
        form.experiences.includes(item.title)
      ),
    [form.experiences]
  );
  const getExperienceTitle = (experience: (typeof experiences)[number]) =>
    isEnglish ? experience.titleEn : experience.title;

  useEffect(() => {
    dateInputRef.current?.setAttribute("min", getTodayDateValue());

    // Pré-selecionar experiência recebida pela URL
    const params = new URLSearchParams(window.location.search);
    const requestedSlug = params.get("experience");

    if (requestedSlug) {
      const matched = experiences.find(
        (item) => slugify(item.title) === requestedSlug
      );

      if (matched) {
        startTransition(() => {
          setForm((previous) => ({
            ...previous,
            experiences: [matched.title],
          }));
        });
      }
    }
  }, []);

  const updateField = (field: keyof FormData, value: string) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [field]: "",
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

  // Validar a primeira etapa
  const validateExperienceStep = () => {
    const nextErrors: BookingErrors = {
      experiences:
        form.experiences.length === 0
          ? "selectExperience"
          : "",
      date: !form.date
        ? "selectDate"
        : form.date < getTodayDateValue()
          ? "dateInPast"
          : "",
      participants:
        !form.participants ||
        Number(form.participants) < 1 ||
        Number(form.participants) > 100
          ? "invalidParticipants"
          : "",
      name: "",
      email: "",
      phone: "",
    };

    setErrors(nextErrors);

    return (
      !nextErrors.experiences &&
      !nextErrors.date &&
      !nextErrors.participants
    );
  };

  // Validar a segunda etapa
  const validateContactStep = () => {
    const cleanPhone = form.phone.replace(/\D/g, "");

    const nextErrors: BookingErrors = {
      experiences: "",
      date: "",
      participants: "",
      name: !form.name.trim()
        ? "enterName"
        : "",
      email: !form.email.trim()
        ? "enterEmail"
        : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
          ? "invalidEmail"
          : "",
      phone:
        !cleanPhone
          ? "enterPhone"
          : cleanPhone.length < 5 || cleanPhone.length > 15
            ? "invalidPhone"
            : "",
    };

    setErrors(nextErrors);

    return (
      !nextErrors.name &&
      !nextErrors.email &&
      !nextErrors.phone
    );
  };

  const scrollToBooking = () => {
    document.getElementById("booking")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const goToNextStep = () => {
    if (currentStep === 1 && !validateExperienceStep()) {
      document
        .getElementById("booking-experiences")
        ?.scrollIntoView({ behavior: "smooth", block: "center" });

      return;
    }

    if (currentStep === 2 && !validateContactStep()) {
      return;
    }

    setCurrentStep((previous) => Math.min(3, previous + 1));

    setTimeout(scrollToBooking, 100);
  };

  const goToPreviousStep = () => {
    setCurrentStep((previous) => Math.max(1, previous - 1));

    setTimeout(scrollToBooking, 100);
  };

  // Enviar reserva para WhatsApp
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!validateExperienceStep()) {
      setCurrentStep(1);
      return;
    }

    if (!validateContactStep()) {
      setCurrentStep(2);
      return;
    }

    const fullPhone = `${phoneCountryCode}${form.phone.replace(/\D/g, "")}`;

    const message = `
${text.requestMessage}

━━━━━━━━━━━━━━━━━━
*${text.experiencesSection}*
━━━━━━━━━━━━━━━━━━

${form.experiences
  .map((experience, index) => {
    const selectedExperience = experiences.find(
      (item) => item.title === experience,
    );

    return `${index + 1}. ${
      selectedExperience ? getExperienceTitle(selectedExperience) : experience
    }`;
  })
  .join("\n")}

━━━━━━━━━━━━━━━━━━
*${text.reservationDetails}*
━━━━━━━━━━━━━━━━━━

*${text.preferredDateLabel}:* ${form.date}
*${text.participantsLabel}:* ${form.participants}

━━━━━━━━━━━━━━━━━━
*${text.customerSection}*
━━━━━━━━━━━━━━━━━━

*${text.name}:* ${form.name}
*Email:* ${form.email}
*WhatsApp:* ${fullPhone}

━━━━━━━━━━━━━━━━━━
*${text.additionalRequests}*
━━━━━━━━━━━━━━━━━━

${form.message.trim() || text.additionalInfo}

${text.confirmationRequest}

${text.thankYou}
    `.trim();

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const steps = [
    { number: 1, label: text.steps[0] },
    { number: 2, label: text.steps[1] },
    { number: 3, label: text.steps[2] },
  ];

  return (
    <>
      <section
        id="booking"
        className="relative isolate overflow-hidden bg-white px-4 py-16 sm:px-6 sm:py-20 md:py-28"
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

        <div className="relative mx-auto max-w-[1000px]">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.7 }}
            className="overflow-hidden rounded-3xl bg-white shadow-xl shadow-[#103d32]/5"
          >
            {/* CABEÇALHO */}
            <div className="border-b border-[#103d32]/10 px-5 py-6 sm:px-9">
              <div className="flex items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-xl  text-[#d8bd55]">
                  <CalendarDays size={40} />
                </span>

                <div>
                  <h2 className="font-serif text-2xl font-bold text-[#d8bd55]">
                    {text.header}
                  </h2>

                  <p className="mt-1 text-xs text-[#464b48]">
                    {text.headerDescription}
                  </p>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="p-5 sm:p-8 md:p-9">
              {/* INDICADOR DE PROGRESSO */}
              <div className="mb-10">
                <div className="mb-5 flex items-center justify-between gap-3">
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#103d32] sm:text-[11px]">
                    {text.process}
                  </span>

                  <span className="text-xs font-bold tabular-nums text-[#78847d]">
                    0{currentStep} / 03
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2.5">
                  {steps.map((step) => (
                    <div
                      key={step.number}
                      className={`h-1.5 rounded-full transition-all duration-500 ${
                        currentStep >= step.number
                          ? "bg-[#103d32]"
                          : "bg-[#e8ece8]"
                      }`}
                    />
                  ))}
                </div>

                <div className="mt-4 grid grid-cols-3 text-[10px] font-bold sm:text-sm">
                  {steps.map((step) => (
                    <span
                      key={step.number}
                      className={`${
                        step.number === 2
                          ? "text-center"
                          : step.number === 3
                            ? "text-right"
                            : "text-left"
                      } ${
                        currentStep >= step.number
                          ? "text-[#103d32]"
                          : "text-[#7f8881]"
                      }`}
                    >
                      {step.label}
                    </span>
                  ))}
                </div>
              </div>

              <AnimatePresence mode="wait">
                {/* ================================================== */}
                {/* ETAPA 1 - EXPERIÊNCIA */}
                {/* ================================================== */}

                {currentStep === 1 && (
                  <motion.div
                    key="step-1"
                    initial={{ opacity: 0, x: 25 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -25 }}
                    transition={{ duration: 0.25 }}
                  >
                    <div id="booking-experiences">
                      <div className="mb-6 flex items-start gap-4">
                        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#d8bd55] text-lg font-bold text-[#103d32]">
                          01
                        </span>

                        <div>
                          <h3 className="font-serif text-xl font-bold text-[#103d32]">
                            {text.chooseExperience}
                          </h3>

                          <p className="mt-1 text-sm leading-5 text-[#89948d]">
                            {text.chooseExperienceDescription}
                          </p>
                        </div>
                      </div>

                      {/* EXPERIÊNCIAS */}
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
                              onClick={() =>
                                toggleExperience(experience.title)
                              }
                              whileTap={{ scale: 0.985 }}
                              aria-pressed={selected}
                              className={`group relative flex min-h-[120px] items-start gap-3 rounded-2xl border p-4 text-left transition-all duration-300 ${
                                selected
                                  ? "border-[#d8bd55] bg-[#faf8ed] shadow-md shadow-[#103d32]/5 ring-1 ring-[#d8bd55]/40"
                                  : "border-[#cfcfca] bg-white hover:border-[#d8bd55]/70 hover:bg-[#fafaf7]"
                              }`}
                            >
                              <span
                                className={`flex size-11 shrink-0 items-center justify-center rounded-xl transition-all ${
                                  selected
                                    ? " text-[#d8bd55]"
                                    : " text-[#103d32] "
                                }`}
                              >
                                <Icon size={35} />
                              </span>

                              <span className="min-w-0 flex-1">
                                <span className="block pr-4 text-xs font-bold leading-5 text-[#103d32]">
                                  {getExperienceTitle(experience)}
                                </span>

                                <span className="mt-1.5 block text-[12px] leading-5 text-[#585e5a]">
                                  {isEnglish
                                    ? experience.descriptionEn
                                    : experience.description}
                                </span>

                                <span className="mt-2 flex items-center gap-1 text-[11px] font-semibold text-[#a68b36]">
                                  <Clock3 size={15} />
                                  {text.duration}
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

                      {errors.experiences && (
                        <p className="mt-3 text-xs font-medium text-red-600">
                          {text.errors[errors.experiences]}
                        </p>
                      )}

                    </div>

                    {/* DATA E PARTICIPANTES */}
                    <div className="mt-10 border-t border-[#103d32]/10 pt-8">
                      <div className="mb-6 flex items-start gap-4">
                        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#d8bd55] text-lg font-bold text-[#103d32]">
                          02
                        </span>

                        <div>
                          <h3 className="font-serif text-xl font-bold text-[#103d32]">
                            {text.travelDate}
                          </h3>

                          <p className="mt-1 text-sm text-[#89948d]">
                            {text.travelDateDescription}
                          </p>
                        </div>
                      </div>

                      <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="date"
                            className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-[#52645a]"
                          >
                            <CalendarDays
                              size={14}
                              className="text-[#a68b36]"
                            />
                            {text.preferredDate} *
                          </label>

                          <input
                            ref={dateInputRef}
                            id="date"
                            type="date"
                            required
                            value={form.date}
                            onChange={(e) =>
                              updateField("date", e.target.value)
                            }
                            className="booking-input"
                          />

                          {errors.date && (
                            <p className="mt-2 text-xs text-red-600">
                              {text.errors[errors.date]}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="participants"
                            className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-[#52645a]"
                          >
                            <Users
                              size={14}
                              className="text-[#a68b36]"
                            />
                            {text.participants} *
                          </label>

                          <div className="flex min-h-[50px] items-center justify-between rounded-2xl border border-[#dedfd7] px-3">
                            <button
                              type="button"
                              onClick={() => changeParticipants(-1)}
                              disabled={Number(form.participants) <= 1}
                              aria-label={text.decreaseParticipants}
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
                              aria-label={text.increaseParticipants}
                              className="flex size-8 items-center justify-center rounded-full bg-[#f5f3ec] text-[#103d32] transition hover:bg-[#d8bd55] disabled:opacity-30"
                            >
                              <Plus size={14} />
                            </button>
                          </div>

                          {errors.participants && (
                            <p className="mt-2 text-xs text-red-600">
                              {text.errors[errors.participants]}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* CONTINUAR */}
                    <button
                      type="button"
                      onClick={goToNextStep}
                      className="group mt-9 flex w-full items-center justify-center gap-3 rounded-full bg-[#103d32] px-6 py-5 text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-[#103d32]/10 transition hover:bg-[#d8bd55] hover:text-[#103d32]"
                    >
                      {text.continue}
                      <ArrowRight
                        size={17}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </button>
                  </motion.div>
                )}

                {/* ================================================== */}
                {/* ETAPA 2 - DADOS DO CLIENTE */}
                {/* ================================================== */}

                {currentStep === 2 && (
                  <motion.div
                    key="step-2"
                    initial={{ opacity: 0, x: 25 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -25 }}
                    transition={{ duration: 0.25 }}
                  >
                    <div className="mb-8 flex items-start gap-4">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#d8bd55] text-lg font-bold text-[#103d32]">
                        <UserRound size={21} />
                      </span>

                      <div>
                        <h3 className="font-serif text-xl font-bold text-[#103d32]">
                          {text.customerDetails}
                        </h3>

                        <p className="mt-1 text-sm leading-5 text-[#89948d]">
                          {text.customerDetailsDescription}
                        </p>
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      {/* NOME */}
                      <div className="sm:col-span-2">
                        <label
                          htmlFor="name"
                          className="mb-2 block text-[10px] font-bold uppercase tracking-wider text-[#52645a]"
                        >
                          {text.fullName} *
                        </label>

                        <input
                          id="name"
                          type="text"
                          required
                          autoComplete="name"
                          placeholder={text.namePlaceholder}
                          value={form.name}
                          onChange={(e) =>
                            updateField("name", e.target.value)
                          }
                          className="booking-input"
                        />

                        {errors.name && (
                          <p className="mt-2 text-xs text-red-600">
                            {text.errors[errors.name]}
                          </p>
                        )}
                      </div>

                      {/* EMAIL */}
                      <div className="sm:col-span-2">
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
                          onChange={(e) =>
                            updateField("email", e.target.value)
                          }
                          className="booking-input"
                        />

                        {errors.email && (
                          <p className="mt-2 text-xs text-red-600">
                            {text.errors[errors.email]}
                          </p>
                        )}
                      </div>

                      {/* TELEFONE */}
                      <div className="sm:col-span-2">
                        <label
                          htmlFor="phone"
                          className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-[#52645a]"
                        >
                          <Phone size={13} className="text-[#a68b36]" />
                          {text.whatsappNumber} *
                        </label>

                        <div className="flex min-h-[54px] w-full overflow-hidden rounded-2xl border border-[#dedfd7] bg-white transition focus-within:border-[#103d32] focus-within:ring-4 focus-within:ring-[#103d32]/5">
                          <select
                            aria-label={text.countryCallingCode}
                            value={phoneCountryCode}
                            onChange={(e) =>
                              setPhoneCountryCode(e.target.value)
                            }
                            className="max-w-[145px] shrink-0 border-r border-[#dedfd7] bg-[#fafaf7] px-2 text-xs font-semibold text-[#103d32] outline-none sm:max-w-[190px] sm:px-3"
                          >
                            {COUNTRY_CODES.map((country, index) => (
                              <option
                                key={`${country.country}-${country.code}-${index}`}
                                value={country.code}
                              >
                                {country.flag}{" "}
                                {text.countries[country.country]}{" "}
                                ({country.code})
                              </option>
                            ))}
                          </select>

                          <input
                            id="phone"
                            type="tel"
                            required
                            autoComplete="tel-national"
                            inputMode="tel"
                            placeholder="9XX XX XX"
                            value={form.phone}
                            onChange={(e) =>
                              updateField("phone", e.target.value)
                            }
                            className="min-w-0 flex-1 border-0 bg-transparent px-3 py-3 text-sm text-[#103d32] outline-none"
                          />
                        </div>

                        {errors.phone && (
                          <p className="mt-2 text-xs text-red-600">
                            {text.errors[errors.phone]}
                          </p>
                        )}

                        <p className="mt-2 text-[10px] text-[#89948d]">
                          {text.countryPrompt}
                        </p>
                      </div>

                      {/* PEDIDOS ESPECIAIS */}
                      <div className="sm:col-span-2">
                        <label
                          htmlFor="message"
                          className="mb-2 block text-[10px] font-bold uppercase tracking-wider text-[#52645a]"
                        >
                          {text.specialRequests} ({text.optional})
                        </label>

                        <textarea
                          id="message"
                          rows={4}
                          placeholder={text.specialRequestsPlaceholder}
                          value={form.message}
                          onChange={(e) =>
                            updateField("message", e.target.value)
                          }
                          className="booking-input min-h-[130px] resize-y py-4"
                        />
                      </div>
                    </div>

                    {/* NAVEGAÇÃO */}
                    <div className="mt-9 flex flex-col-reverse gap-3 sm:flex-row">
                      <button
                        type="button"
                        onClick={goToPreviousStep}
                        className="flex w-full items-center justify-center gap-2 rounded-full border border-[#103d32]/20 px-6 py-4 text-xs font-bold uppercase tracking-wider text-[#103d32] transition hover:bg-[#f5f3ec] sm:w-1/3"
                      >
                        <ArrowLeft size={16} />
                        {text.back}
                      </button>

                      <button
                        type="button"
                        onClick={goToNextStep}
                        className="group flex w-full items-center justify-center gap-3 rounded-full bg-[#103d32] px-6 py-5 text-xs font-bold uppercase tracking-wider text-white shadow-lg transition hover:bg-[#d8bd55] hover:text-[#103d32] sm:flex-1"
                      >
                        {text.reviewBooking}
                        <ArrowRight
                          size={17}
                          className="transition-transform group-hover:translate-x-1"
                        />
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* ================================================== */}
                {/* ETAPA 3 - REVISÃO */}
                {/* ================================================== */}

                {currentStep === 3 && (
                  <motion.div
                    key="step-3"
                    initial={{ opacity: 0, x: 25 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -25 }}
                    transition={{ duration: 0.25 }}
                  >
                    <div className="mb-8 flex items-start gap-4">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl  text-[#103d32]">
                        <ClipboardCheck size={32} />
                      </span>

                      <div>
                        <h3 className="font-serif text-xl font-bold text-[#103d32]">
                          {text.reviewTitle}
                        </h3>

                        <p className="mt-1 text-sm leading-5 text-[#4f5250]">
                          {text.reviewDescription}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-5 rounded-2xl border border-[#d8bd55]/30 bg-[#faf8ef] p-5 sm:p-7">
                      {/* EXPERIÊNCIAS */}
                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-black">
                            {text.selectedExperiences}
                          </p>

                          <button
                            type="button"
                            onClick={() => {
                              setCurrentStep(1);
                              setTimeout(scrollToBooking, 100);
                            }}
                            className="text-[12px] font-bold text-[#a68b36] hover:underline"
                          >
                            {text.edit}
                          </button>
                        </div>

                        <div className="mt-3 space-y-2">
                          {selectedExperiences.map((item) => (
                            <div
                              key={item.title}
                              className="flex items-start gap-2 text-sm font-semibold text-[#103d32]"
                            >
                              <CheckCircle2
                                size={15}
                                className="mt-0.5 shrink-0 text-[#b58b35]"
                              />
                              {getExperienceTitle(item)}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* DATA E PARTICIPANTES */}
                      <div className="border-t border-[#103d32]/10 pt-4">
                        <div className="flex items-center justify-between gap-3">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-black">
                            {text.dateAndParticipants}
                          </p>

                          <button
                            type="button"
                            onClick={() => {
                              setCurrentStep(1);
                              setTimeout(scrollToBooking, 100);
                            }}
                            className="text-[12px] font-bold text-[#a68b36] hover:underline"
                          >
                            {text.edit}
                          </button>
                        </div>

                        <div className="mt-3 grid gap-3 sm:grid-cols-2">
                          <div>
                            <p className="text-[10px] text-black">
                              {text.preferredDate}
                            </p>

                            <p className="mt-1 text-sm font-bold text-[#103d32]">
                              {form.date}
                            </p>
                          </div>

                          <div>
                            <p className="text-[10px] text-black">
                              {text.participants}
                            </p>

                            <p className="mt-1 text-sm font-bold text-[#103d32]">
                              {form.participants}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* DADOS DO CLIENTE */}
                      <div className="border-t border-[#103d32]/10 pt-4">
                        <div className="flex items-center justify-between gap-3">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-black">
                            {text.customerData}
                          </p>

                          <button
                            type="button"
                            onClick={() => {
                              setCurrentStep(2);
                              setTimeout(scrollToBooking, 100);
                            }}
                            className="text-[12px] font-bold text-[#a68b36] hover:underline"
                          >
                            {text.edit}
                          </button>
                        </div>

                        <div className="mt-3 space-y-2 text-sm text-[#103d32]">
                          <p>
                            {text.name}: <strong>{form.name}</strong>
                          </p>

                          <p>
                            Email: <strong>{form.email}</strong>
                          </p>

                          <p>
                            {text.whatsapp}:{" "}
                            <strong>
                              {phoneCountryCode}{" "}
                              {form.phone}
                            </strong>
                          </p>
                        </div>
                      </div>

                      {/* PEDIDOS ESPECIAIS */}
                      <div className="border-t border-[#103d32]/10 pt-4">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-black">
                          {text.specialRequestsSection}
                        </p>

                        <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-[#103d32]">
                          {form.message.trim() ||
                            text.noAdditionalInfo}
                        </p>
                      </div>
                    </div>

                    {/* INFORMAÇÃO */}
                    <div className="mt-5 flex items-start gap-3 rounded-2xl border border-[#103d32]/10 bg-[#f7f8f5] p-4">
                      <ShieldCheck
                        size={19}
                        className="mt-0.5 shrink-0 text-[#a68b36]"
                      />

                      <p className="text-[11px] leading-5 text-[#78847d]">
                        {text.requestNotice}
                      </p>
                    </div>

                    {/* BOTÕES FINAIS */}
                    <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row">
                      <button
                        type="button"
                        onClick={goToPreviousStep}
                        className="flex w-full items-center justify-center gap-2 rounded-full border border-[#103d32]/20 px-6 py-4 text-xs font-bold uppercase tracking-wider text-[#103d32] transition hover:bg-[#f5f3ec] sm:w-1/3"
                      >
                        <ArrowLeft size={16} />
                        {text.back}
                      </button>

                      <motion.button
                        type="submit"
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.985 }}
                        className="group flex w-full items-center justify-center gap-3 rounded-full bg-[#103d32] px-6 py-5 text-xs font-bold uppercase tracking-wider text-white shadow-xl shadow-[#103d32]/15 transition-all duration-300 hover:bg-[#d8bd55] hover:text-[#103d32] sm:flex-1"
                      >
                        <MessageCircle size={18} />

                        {text.sendWhatsapp}

                        <ArrowRight
                          size={16}
                          className="transition-transform group-hover:translate-x-1"
                        />
                      </motion.button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* RODAPÉ */}
              <div className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-[#103d32]/10 pt-5 text-center text-[10px] text-[#89948d]">
                <span className="flex items-center gap-1.5 text-xs">
                  <ShieldCheck size={20} className="text-[#a68b36]" />
                  {text.requestSubjectToConfirmation}
                </span>

                <span className="flex items-center gap-1.5 text-xs">
                  <MessageCircle size={20} className="text-[#a68b36]" />
                  {text.directSupport}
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
            transition:
              border-color 0.25s ease,
              box-shadow 0.25s ease;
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

      <FinalCTA />
    </>
  );
}
