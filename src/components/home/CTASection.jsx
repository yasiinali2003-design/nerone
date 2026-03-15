import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { motion } from "framer-motion";

export default function CTASection() {
  return (
    <section className="relative min-h-[60vh] py-20 overflow-hidden flex items-center justify-center">
      <div className="absolute inset-0">
        <img
          src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69ab305452da4c6446b043f7/8a840dee0_image.png"
          alt="Ravintola Nerone"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/75" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
        >
          <div className="flex items-center justify-center gap-5 mb-8">
            <div className="h-px w-14 bg-[#D4A855]/40" />
            <p className="text-[#D4A855] text-[10px] tracking-[0.45em] uppercase">Benvenuti</p>
            <div className="h-px w-14 bg-[#D4A855]/40" />
          </div>

          <h2 className="font-serif text-4xl md:text-5xl font-normal italic mb-6 leading-tight">
            Varaa pöytä ja koe aito<br />italialainen illallinen
          </h2>

          <p className="text-[#F5F0EB]/50 text-sm leading-relaxed mb-12 max-w-md mx-auto">
            Avoinna maanantaista sunnuntaihin. Suosittelemme varaamaan pöydän etukäteen.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to={createPageUrl("Reservation")}
              className="px-10 py-4 bg-[#D4A855] text-[#111111] text-[11px] tracking-[0.25em] uppercase font-semibold hover:bg-[#E8C97A] transition-all duration-300"
            >
              Varaa Pöytä
            </Link>
            <a
              href="tel:09630670"
              className="px-10 py-4 border border-[#F5F0EB]/20 text-[#F5F0EB]/70 text-[11px] tracking-[0.25em] uppercase hover:border-[#D4A855]/50 hover:text-[#D4A855] transition-all duration-300"
            >
              09 630 670
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}