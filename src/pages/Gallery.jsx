import React, { useState } from "react";
// Gallery: interior photos only
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

const images = [
  { src: "https://www.ravintolanerone.com/wp-content/uploads/2014/12/Nerone-inside-1.jpeg", alt: "Nerone sisätila" },
  { src: "https://www.ravintolanerone.com/wp-content/uploads/2014/12/Nerone-inside-2.jpeg", alt: "Nerone sali" },
  { src: "https://www.ravintolanerone.com/wp-content/uploads/2014/12/Nerone-inside-3.jpeg", alt: "Nerone tunnelma" },
  { src: "https://www.ravintolanerone.com/wp-content/uploads/2014/12/Nerone-inside-4.jpeg", alt: "Nerone ravintolasali" },

];

export default function Gallery() {
  const [lightbox, setLightbox] = useState(null);

  return (
    <div>
      {/* Hero */}
      <section className="relative h-[45vh] min-h-[320px] flex items-center justify-center">
        <div className="absolute inset-0">
          <img
            src="https://www.ravintolanerone.com/wp-content/uploads/2014/12/Nerone-inside-1.jpeg"
            alt="Gallery"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-[#111111]" />
        </div>
        <div className="relative z-10 text-center px-6">
          <p className="text-[#D4A855] text-[11px] tracking-[0.5em] uppercase mb-5">Ravintola Nerone</p>
          <h1 className="text-5xl md:text-7xl italic text-white" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500 }}>
            Galleria
          </h1>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-20">
        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence>
            {images.map((img, idx) => (
              <motion.div
                key={img.src}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="group relative overflow-hidden rounded-sm cursor-pointer aspect-[4/3]"
                onClick={() => setLightbox(img)}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-500 flex items-end">
                  <p className="p-6 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-500 translate-y-4 group-hover:translate-y-0">
                    {img.alt}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-6"
            onClick={() => setLightbox(null)}
          >
            <button
              className="absolute top-6 right-6 p-2 text-white/60 hover:text-white transition-colors"
              onClick={() => setLightbox(null)}
            >
              <X className="w-8 h-8" />
            </button>
            <motion.img
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              src={lightbox.src}
              alt={lightbox.alt}
              className="max-w-full max-h-[85vh] object-contain rounded-sm"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}