import React from "react";
import { motion } from "framer-motion";
import { UtensilsCrossed, Wine, Heart } from "lucide-react";

const PILLARS = [
  {
    icon: UtensilsCrossed,
    title: "Aito italialainen keittiö",
    desc: "Perinteiset italialaiset reseptit ja huolella valitut raaka-aineet. Jokainen annos valmistetaan tilauksesta intohimolla ja ammattitaidolla.",
  },
  {
    icon: Wine,
    title: "Laadukas viinivalikoima",
    desc: "Monipuolinen viinikarta, joka täydentää ruokalistaamme. Henkilökuntamme auttaa löytämään sopivan viinin ateriallesi.",
  },
  {
    icon: Heart,
    title: "Lämmin tunnelma",
    desc: "Punavuoren sydämessä, lämpimässä ja tunnelmallisessa ympäristössä. Yli 40 vuotta vieraanvaraisuutta.",
  },
];

export default function HighlightsSection() {
  return (
    <section className="min-h-[80vh] py-20 px-6 bg-[#0a0a0a] flex items-center">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p className="text-[#D4A855] text-[10px] tracking-[0.5em] uppercase mb-4">Dal 1985</p>
          <h2 className="font-serif text-4xl md:text-5xl italic text-[#F5F0EB]">Miksi Nerone?</h2>
          <div className="flex items-center justify-center gap-4 mt-6">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#D4A855]/60" />
            <div className="w-1.5 h-1.5 rounded-full bg-[#D4A855]" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#D4A855]/60" />
          </div>
        </motion.div>

        {/* Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
          {PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: idx * 0.15 }}
              className={`text-center px-10 py-10 ${idx < 2 ? "md:border-r border-white/8" : ""}`}
            >
              <pillar.icon className="w-7 h-7 text-[#D4A855] mx-auto mb-6" strokeWidth={1.5} />
              <h3 className="font-serif text-xl italic text-[#F5F0EB] mb-4">{pillar.title}</h3>
              <div className="w-8 h-px bg-[#D4A855]/50 mx-auto mb-4" />
              <p className="text-[#8A8A8A] text-sm leading-relaxed">{pillar.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}