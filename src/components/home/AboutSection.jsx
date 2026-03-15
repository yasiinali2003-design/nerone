import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

export default function AboutSection() {
  return (
    <section className="min-h-[90vh] py-20 px-6 overflow-hidden bg-[#111111] flex items-center">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="relative order-2 lg:order-1"
          >
            <img
              src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69ab305452da4c6446b043f7/1b210c426_Nyttkuva2026-03-12kello23622.png"
              alt="Ravintola Nerone"
              className="w-full h-[520px] object-cover"
            />
            {/* Accent frame */}
            <div className="absolute -bottom-5 -right-5 w-40 h-40 border border-[#D4A855]/20 -z-10" />
            <div className="absolute -top-5 -left-5 w-40 h-40 border border-[#D4A855]/10 -z-10" />
            {/* Year badge */}
            <div className="absolute bottom-6 left-6 bg-[#111111]/90 backdrop-blur-sm border border-[#D4A855]/20 px-6 py-4">
              <span className="font-serif text-3xl text-[#D4A855] block">1985</span>
              <span className="text-[9px] tracking-[0.3em] text-[#8A8A8A] uppercase">Perustettu</span>
            </div>
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="order-1 lg:order-2"
          >
            <p className="text-[#D4A855] text-[10px] tracking-[0.45em] uppercase mb-6">La Nostra Storia</p>
            <h2 className="font-serif text-4xl md:text-5xl font-normal leading-tight mb-8">
              Neljä vuosikymmentä<br />
              <em>aitoa Italiaa</em>
            </h2>
            <div className="space-y-5 text-[#F5F0EB]/55 text-[15px] leading-[1.9]">
              <p>
                Ravintola Nerone avasi ovensa Helsingin Punavuoressa vuonna 1985. Siitä lähtien 
                olemme tarjonneet aitoja italialaisia makuelämyksiä sukupolvesta toiseen.
              </p>
              <p>
                Ruokamme pohjautuu perinteisiin resepteihin, tuoreisiin raaka-aineisiin ja 
                intohimoon, samaan joka on pitänyt meidät avoinna yli neljän vuosikymmenen ajan.
              </p>
              <p>
                Jokainen asiakas on meille tärkeä. Tulette syömään, mutta toivomme että 
                lähdette ystävinä.
              </p>
            </div>

            <div className="gold-line my-10" />

            <div className="flex items-center gap-12 mb-10">
              <div>
                <span className="font-serif text-3xl text-[#D4A855]">40+</span>
                <p className="text-[10px] text-[#8A8A8A] tracking-widest uppercase mt-1">Vuotta</p>
              </div>
              <div className="w-px h-10 bg-white/10" />
              <div>
                <span className="font-serif text-3xl text-[#D4A855]">100%</span>
                <p className="text-[10px] text-[#8A8A8A] tracking-widest uppercase mt-1">Italialainen</p>
              </div>
            </div>

            <Link
              to={createPageUrl("Reservation")}
              className="inline-block px-9 py-3.5 border border-[#D4A855]/40 text-[#D4A855] text-[11px] tracking-[0.25em] uppercase hover:bg-[#D4A855] hover:text-[#111111] transition-all duration-300"
            >
              Varaa Pöytä
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}