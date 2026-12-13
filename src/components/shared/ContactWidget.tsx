"use client";

import { useEffect, useState } from "react";
import { MessageCircle, Phone, Mail, X, ArrowUpRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
interface ContactWidgetProps {
  phone: string;
  whatsapp: string;
  email: string;
  title?: string;
  subtitle?: string;
  whatsappMessage?: string;
  position?: "right" | "left";
}

export default function ContactWidget({
  phone,
  whatsapp,
  email,

  whatsappMessage = "Olá! Gostaria de obter mais informações.",
  position = "right",
}: ContactWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);

  // Fechar com a tecla ESC
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const whatsappUrl = `https://wa.me/${whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
    whatsappMessage,
  )}`;

  const positionClass = position === "right" ? "right-5" : "left-5";

  return (
    <div
      className={`fixed bottom-5 ${positionClass} z-[9999] flex flex-col items-end gap-3`}
    >
      {/* Contact panel */}
      <div
        aria-hidden={!isOpen}
        className={`
          
          origin-bottom-right
rounded-2xl



backdrop-blur-xl
transition-all duration-300 ease-out
          ${
            isOpen
              ? "translate-y-0 scale-100 opacity-100"
              : "pointer-events-none translate-y-4 scale-95 opacity-0"
          }
        `}
      >
        <div className="space-y-2">
          {/* Phone */}
          <a
            href={`tel:${phone}`}
            tabIndex={isOpen ? 0 : -1}
            className="group flex items-center gap-3 rounded-xl p-3 transition "
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full  text-blue-600">
              <Phone size={40} />
            </div>
          </a>

          {/* WhatsApp */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={isOpen ? 0 : -1}
            className="group flex items-center gap-3 rounded-xl p-3 transition "
          >
            <div className="flex  shrink-0 items-center justify-center rounded-full text-green-600">
             <FaWhatsapp size={48} color="#25D366" />
            </div>
          </a>

          {/* Email */}
          <a
            href={`mailto:${email}`}
            tabIndex={isOpen ? 0 : -1}
            className="group flex items-center gap-3 rounded-xl p-3 transition "
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full  text-pink-600">
              <Mail size={40} />
            </div>
          </a>
        </div>
      </div>

      {/* Floating button */}
      <button
        type="button"
        onClick={() => setIsOpen((previous) => !previous)}
        aria-label={isOpen ? "Fechar contactos" : "Abrir contactos"}
        aria-expanded={isOpen}
        className="
          flex h-16 w-16 items-center justify-center
          rounded-full bg-green-500 text-white
          shadow-lg shadow-green-500/30
          transition-all duration-300
          hover:scale-110 hover:bg-green-600
          active:scale-95
          focus-visible:outline-none
          focus-visible:ring-4
          focus-visible:ring-green-300
        "
      >
        {isOpen ? (
          <X size={45} className="animate-in spin-in-90 duration-300" />
        ) : (
          <MessageCircle
            size={40}
            className="animate-in zoom-in duration-300"
          />
        )}
      </button>
    </div>
  );
}
