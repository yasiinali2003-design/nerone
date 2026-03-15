import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { motion } from "framer-motion";

// Original Nerone logo with SVG threshold filter for clean transparency
export const NeroneLogo = ({ className = "", size = "large" }) => {
  const logoUrl = "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69ab305452da4c6446b043f7/030eb6680_Nyttkuva2026-03-12kello23913.png";
  const isLarge = size === "large";
  const filterId = isLarge ? "threshold-hero" : "threshold-nav";
  
  return (
    <div className={className}>
      {/* SVG filter to threshold the image - makes dark areas transparent, light areas white */}
      <svg width="0" height="0" style={{ position: 'absolute' }}>
        <defs>
          <filter id={filterId} colorInterpolationFilters="sRGB">
            {/* Increase contrast dramatically */}
            <feComponentTransfer>
              <feFuncR type="linear" slope="3" intercept="-0.8" />
              <feFuncG type="linear" slope="3" intercept="-0.8" />
              <feFuncB type="linear" slope="3" intercept="-0.8" />
              <feFuncA type="linear" slope="3" intercept="-0.8" />
            </feComponentTransfer>
            {/* Use luminance as alpha channel */}
            <feColorMatrix type="matrix" 
              values="0 0 0 0 1
                      0 0 0 0 1
                      0 0 0 0 1
                      0.2126 0.7152 0.0722 0 0" />
          </filter>
        </defs>
      </svg>
      
      <img 
        src={logoUrl}
        alt="Ristorante Nerone"
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'contain',
          filter: `url(#${filterId}) ${isLarge ? 'drop-shadow(0 4px 20px rgba(0,0,0,0.5)) drop-shadow(0 2px 10px rgba(0,0,0,0.3))' : 'drop-shadow(0 2px 8px rgba(0,0,0,0.4))'}`,
        }}
      />
    </div>
  );
};

export default function HeroSection() {
  return (
    <section className="relative h-[100vh] min-h-[600px] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://www.ravintolanerone.com/wp-content/uploads/2014/12/Nerone-inside-1.jpeg"
          alt="Ravintola Nerone"
          className="w-full h-full object-cover"
          style={{ filter: 'brightness(0.75)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/25 to-[#111111]/95" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto flex flex-col items-center -mt-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="mb-10 w-full"
        >
          <NeroneLogo className="w-full max-w-md mx-auto h-28" size="large" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="flex items-center gap-5 mb-10"
        >
          <div className="h-px w-16 bg-[#D4A855]/50" />
          <p className="text-[#D4A855]/80 text-[10px] tracking-[0.45em] uppercase">
            Punavuori · Helsinki · 1985
          </p>
          <div className="h-px w-16 bg-[#D4A855]/50" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            to={createPageUrl("Menu")}
            className="px-9 py-3.5 bg-[#D4A855] text-[#111111] text-[11px] tracking-[0.25em] uppercase font-semibold hover:bg-[#E8C97A] transition-all duration-300"
          >
            Menu
          </Link>
          <Link
            to={createPageUrl("Reservation")}
            className="px-9 py-3.5 border border-[#F5F0EB]/25 text-[#F5F0EB]/80 text-[11px] tracking-[0.25em] uppercase hover:border-[#D4A855]/60 hover:text-[#D4A855] transition-all duration-300"
          >
            Varaa Pöytä
          </Link>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
          className="w-px h-10 bg-gradient-to-b from-[#D4A855]/60 to-transparent mx-auto"
        />
      </motion.div>
    </section>
  );
}