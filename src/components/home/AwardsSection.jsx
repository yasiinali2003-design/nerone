import React from "react";
import { motion } from "framer-motion";

const awards = [
  {
    img: "https://ravintolanerone.com/wp-content/uploads/2025/09/Nerone-trip-advisor-award-2025.jpg",
    title: "TripAdvisor Award",
    year: "2025",
  },
  {
    img: "https://ravintolanerone.com/wp-content/uploads/2021/08/TC_2021_L_GREEN_BG_RGB-01.png",
    title: "Travelers' Choice",
    year: "2021",
  },
  {
    img: "https://ravintolanerone.com/wp-content/uploads/2025/09/Restaurant-Guru-Ravintola-Nerone-Best-Tiramisu-2025.jpeg",
    title: "Best Tiramisu",
    year: "2025",
  },
  {
    img: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69ab305452da4c6446b043f7/4b7a52455_Nyttkuva2026-03-12kello34543.png",
    title: "Best Pizza Helsinki",
    year: "2021",
  }
];

export default function AwardsSection() {
  return (
    <section className="py-24 bg-[#0a0a0a] px-6">
      <div className="max-w-6xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-[#D4A855] text-[10px] tracking-[0.45em] uppercase mb-5">Tunnustukset</p>
          <h2 className="font-serif text-4xl md:text-5xl italic font-normal text-[#F5F0EB]">
            Palkinnot & Kiitokset
          </h2>
          <div className="flex items-center justify-center gap-4 mt-7">
            <div className="h-px w-20 bg-gradient-to-r from-transparent to-[#D4A855]/50" />
            <div className="w-1 h-1 rounded-full bg-[#D4A855]" />
            <div className="h-px w-20 bg-gradient-to-l from-transparent to-[#D4A855]/50" />
          </div>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5">
          {awards.map((award, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="bg-[#0a0a0a] flex flex-col items-center justify-center p-10 text-center group hover:bg-[#111111] transition-colors duration-500"
            >
              <div className="h-20 flex items-center justify-center mb-5">
                {award.img ? (
                  <img
                    src={award.img}
                    alt={award.title}
                    className="max-h-20 max-w-[120px] object-contain opacity-80 group-hover:opacity-100 transition-opacity duration-500"
                  />
                ) : (
                  <span className="font-serif text-4xl text-[#D4A855]/50 group-hover:text-[#D4A855] transition-colors duration-500">
                    {award.label}
                  </span>
                )}
              </div>
              <p className="text-[#D4A855] font-serif text-lg mb-1">{award.year}</p>
              <p className="text-[#F5F0EB]/60 text-xs tracking-wide">{award.title}</p>
              {award.source && <p className="text-[#8A8A8A] text-[10px] mt-1">{award.source}</p>}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}