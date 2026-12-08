
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, Variants } from "motion/react";
import {
  Compass,
  Turtle,
  Waves,
  Mountain,
  Camera,
  CarFront,
  ArrowUpRight,
} from "lucide-react";

import { homeContent } from "@/src/data/home";
import { useLanguage } from "@/src/app/context/LanguageContext";



const categories = [
  {
    key: "tours",
    label: "Tours",
    icon: Compass,
    image:
      "https://res.cloudinary.com/lveanbak/image/upload/v1796770415/site-assets/images/gallery/tour.jpg",
  },
  {
    key: "turtles",
    label: "Turtles",
    icon: Turtle,
    image:
      "https://res.cloudinary.com/lveanbak/image/upload/v1796770365/site-assets/images/gallery/gale17.jpg",
  },
  {
    key: "beaches",
    label: "Beaches",
    icon: Waves,
    image:
      "https://res.cloudinary.com/lveanbak/image/upload/v1796770356/site-assets/images/gallery/gale1.jpg",
  },
  {
    key: "adventure",
    label: "Adventure",
    icon: Mountain,
    image:
      "https://res.cloudinary.com/lveanbak/image/upload/v1796770331/site-assets/images/gallery/aventura.jpg",
  },
  {
    key: "culture",
    label: "Culture",
    icon: Camera,
    image:
      "https://res.cloudinary.com/lveanbak/image/upload/v1796770363/site-assets/images/gallery/gale16.jpg",
  },
  {
    key: "transfers",
    label: "Transfers",
    icon: CarFront,
    image:
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=900&q=85",
  },
];

const labels = {
  pt: [
    "Tours pela ilha",
    "Tartarugas",
    "Praias",
    "Aventura",
    "Cultura",
    "Transfers",
  ],
  en: [
    "Island tours",
    "Turtles",
    "Beaches",
    "Adventure",
    "Culture",
    "Transfers",
  ],
};

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.15,
    },
  },
};

const cardVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 55,
    scale: 0.94,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function ExperienceCategories() {
  const { language } = useLanguage();
  const content = homeContent[language].categories;

  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const activateCategory = (categoryKey: string) => {
    setSelectedCategory(categoryKey);

    window.dispatchEvent(
      new CustomEvent("experience-category-select", {
        detail: { category: categoryKey },
      })
    );

    // Desloca até ao carrossel de experiências
    document.getElementById("experiences-carousel")?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

useEffect(() => {
  const handleActiveCategory = (event: Event) => {
    const customEvent = event as CustomEvent<{
      category: string | null;
    }>;

    if (customEvent.detail.category) {
      setSelectedCategory(customEvent.detail.category);
    }
  };

  window.addEventListener(
    "experience-active-category",
    handleActiveCategory
  );

  return () => {
    window.removeEventListener(
      "experience-active-category",
      handleActiveCategory
    );
  };
}, []);

  return (
    <section className="overflow-hidden bg-[#f5f1e7] px-6 pt-20 md:px-10 md:pt-15">
      <div className="mx-auto max-w-[1460px]">
        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end"
        >
          <div>
            <span className="mb-3 inline-block text-xs font-bold uppercase tracking-[0.25em] text-[#d8bd55] md:text-sm">
              {content.eyebrow}
            </span>
            <h2 className="mt-3 font-serif text-3xl font-bold leading-tight text-[#173d32] md:text-4xl">
              {content.title}
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-[#52645c]">
              {content.description}
            </p>
          </div>

          <Link
            href="/experiences"
            className="group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#0c5a37]"
          >
            {language === "pt"
              ? "Ver todas as experiências"
              : "View all experiences"}

            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>
        </motion.div>

        {/* CATEGORY CARDS */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6"
        >
          {categories.map((category, index) => {
            const Icon = category.icon;
            const isSelected = selectedCategory === category.key;

            return (
              <motion.div
                key={category.key}
                variants={cardVariants}
                className="min-w-0"
              >
                <button
                  type="button"
                  onClick={() => activateCategory(category.key)}
                  aria-pressed={isSelected}
                  className={`group relative flex h-52 w-full overflow-hidden rounded-2xl bg-[#173d32] text-left shadow-md transition-all duration-500 hover:shadow-2xl sm:h-64 lg:h-[280px] ${
                    isSelected
                      ? "ring-2 ring-[#d8bd55] ring-offset-4 ring-offset-[#d8bd55] "
                      : ""
                  }`}
                >
                  {/* IMAGE */}
                  <Image
                    src={category.image}
                    alt={labels[language][index]}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                    className="object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                    unoptimized
                  />

                  {/* OVERLAY */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#062f27] via-[#103d32]/20 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100" />

                  {/* SELECTED EFFECT */}
                  <div
                    className={`absolute inset-0 bg-[#d8bd55]/15 transition-opacity duration-500 ${
                      isSelected ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                    }`}
                  />

                  {/* CONTENT */}
                  <div className="relative z-10 mt-auto flex w-full items-end justify-between p-4 sm:p-5">
                    <div>
                      <div
                        className={`mb-3 flex size-9 items-center justify-center rounded-full border border-[#e5c45c]/50 text-[#e5c45c] backdrop-blur-sm transition-all duration-500 ${
                          isSelected
                            ? "bg-[#e5c45c] text-black"
                            : "bg-[#e5c45c]/10 group-hover:bg-[#e5c45c] group-hover:text-[#173d32]"
                        }`}
                      >
                        <Icon size={22} />
                      </div>

                      <h3 className="font-serif text-base font-bold text-white transition-transform duration-500 group-hover:-translate-y-1 sm:text-lg">
                        {labels[language][index]}
                      </h3>

                      <div
                        className={`mt-2 h-[2px] bg-[#e5c45c] transition-all duration-500 ${
                          isSelected ? "w-13" : "w-0 group-hover:w-10"
                        }`}
                      />
                    </div>

                    <div
                      className={`flex size-8 items-center justify-center rounded-full border border-[#e5c45c] text-[#e5c45c] transition-all duration-500 ${
                        isSelected
                          ? "translate-y-0 opacity-100"
                          : "translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100"
                      }`}
                    >
                      <ArrowUpRight size={22} />
                    </div>
                  </div>
                </button>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
