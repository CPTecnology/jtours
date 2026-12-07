"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { homeContent } from "@/src/data/home";
import { useLanguage } from "@/src/app/context/LanguageContext";


export default function GallerySection() {
  const { language } = useLanguage();
  const content = homeContent[language].gallery;

  return (
    <section className="bg-[#f5f1e7] px-6 py-24 md:px-25">
      <div className="mx-auto max-w-[1460px]">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#a68b36]">
              {content.eyebrow}
            </span>
            <h2 className="mt-3 font-serif text-4xl font-bold text-[#173d32] md:text-5xl">
              {content.title}
            </h2>
            <p className="mt-3 text-sm text-[#65736b]">
              {content.description}
            </p>
          </div>

          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0d603d] hover:text-[#a68b36]"
          >
            {content.button}
            <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:grid-rows-2">
          {content.images.map((image, index) => (
            <motion.div
              key={image.src}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className={`group relative overflow-hidden rounded-2xl bg-[#d8dfd7] ${
                index === 0 || index === 4
                  ? "col-span-2 min-h-64 md:row-span-2"
                  : "min-h-48"
              }`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#103d32]/50 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}