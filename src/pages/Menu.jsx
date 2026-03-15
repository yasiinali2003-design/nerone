import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const CATEGORIES = [
  { id: "antipasti", label: "Antipasti", subtitle: "Alkuruoat" },
  { id: "primi", label: "Primi", subtitle: "Pasta & Risotto" },
  { id: "secondi", label: "Secondi", subtitle: "Pääruoat" },
  { id: "pizza", label: "Pizza", subtitle: "Pizzat" },
  { id: "dolci", label: "Dolci", subtitle: "Jälkiruoat" },
];

const MENU = {
  antipasti: [
    { name: "Arancini", desc: "Täytettyjä risottopalloja, tomaattikastiketta, juustoa", price: "12,00" },
    { name: "Polpo", desc: "Mustekalaa, yrttiperunaa, tuoretta pinaattia, inkivääriä", price: "12,00" },
    { name: "Burrata", desc: "Burrata-juustoa, fenkolia, salaattia, appelsiinikastiketta", price: "14,00" },
    { name: "Vongole", desc: "Sydänsimpukoita, sinisimpukoita, valkosipulia ja valkoviiniä", price: "14,00" },
    { name: "Antipasto all'italiana", desc: "Iso tarjotin italialaisia alkupaloja. Neljälle 55€, kuudelle 75€", price: "55,00 / 75,00" },
  ],
  primi: [
    { name: "Spaghetti vongole & cozze", desc: "Spaghettia, sydänsimpukoita, sinisimpukoita, valkosipulia, valkoviiniä", price: "19,00" },
    { name: "Pasta con salsiccia e funghi", desc: "Pastaa tuoreella makkaralla, kermaa, tomaattikastiketta, portobello-sieniä ja parmesaania", price: "19,00" },
    { name: "Risotto alla zucca", desc: "Kurpitsarisottoa, paahdettuja kurpitsasiemeniä, parmesaania, kermaa", price: "18,00" },
    { name: "Pasta con le melanzane", desc: "Pastaa paahdetuilla munakoisoilla, kapriksia, salottisipulia, tomaattikastiketta", price: "17,00" },
    { name: "Lasagne alla Nerone", desc: "Tuore kananmunapastaa, jauhelihatomaattikastiketta, juustoa ja kermaa", price: "16,00", special: true },
    { name: "Pasta aglio, olio e peperoncino", desc: "Spaghettia, valkosipulia, chiliä, parmesaania", price: "17,00" },
    { name: "Risotto alla contadina", desc: "Kanarisottoa, portobello-sieniä, kermaa, valkoviiniä, kurkumaa", price: "18,00" },
    { name: "Risotto ai gamberoni", desc: "Risotto ravunpyrstöillä, kerma-valkoviinikastiketta", price: "20,00" },
    { name: "Spaghetti alla carbonara", desc: "Spaghettia, pekonia, kermaa, parmesaania, kananmunaa, mustapippuria", price: "19,00" },
    { name: "Pasta all'amatriciana", desc: "Spaghettia, pekonia, sipulia, tomaattikastiketta", price: "19,00" },
    { name: "Pasta alla bolognese", desc: "Spaghettia jauhelihatomaattikastikkeella, parmesaania", price: "17,00" },
    { name: "Pasta alla bolognese (bambino)", desc: "Spaghettia jauhelihatomaattikastikkeella (lasten annos)", price: "12,00" },
    { name: "Spaghetti rucola e gamberoni", desc: "Spaghettia, rucolaa ja ravunpyrstöjä", price: "21,00" },
    { name: "Spaghetti con polpo", desc: "Spaghettia, mustekalaa ja tomaatti-valkoviinikastiketta", price: "21,00" },
    { name: "Risotto al polpo", desc: "Risotto, mustekalaa ja tomaatti-valkoviinikastiketta", price: "20,00" },
  ],
  secondi: [
    { name: "Grigliata di polpo", desc: "Gremolata-yrttiseoksella maustettua ja grillattua mustekalaa, salaattisekoitus", price: "21,00" },
    { name: "Orata al forno (20 min)", desc: "Uunissa paistettua ahventa, kesäkurpitsaa, sipulia, tomattia, fenkolia ja minttua", price: "24,00" },
    { name: "Tagliata di manzo", desc: "Ohueksi leikattua ja balsamietikalla maustettua naudan ulkofileepihviä, burrata-juustoa ja salaattia", price: "28,00" },
    { name: "Pollo al forno", desc: "Uunissa valmistettu maalaiskananpaistia, tomaattia, sipulia, paprikaa, oliiveja ja perunasalaattia", price: "24,00" },
    { name: "Salsiccia al forno", desc: "Uunissa paistettua italialaista tuoremakkaraa, lämmin perunasalaattia, rucolaa, kirsikkatomaatteja ja majoneesia", price: "22,00" },
    { name: "Polpette vegetariane", desc: "Friteerattuja kasvispyöryköitä (ricotta-juustoa, kesäkurpitsaa, pinaattia), munakoisoa, salaattia", price: "22,00" },
  ],
  pizza: [
    { name: "Margherita", desc: "Tomaattikastiketta, mozzarella, tuoretta basilikaa", price: "14,00" },
    { name: "Rucola", desc: "Tomaattikastiketta, mozzarellaa, ilmankuivattukinkkua ja rucolaa", price: "18,00" },
    { name: "Quattro formaggi", desc: "Valkoinen pizza juustoilla: mozzarellaa, gorgonzolaa, parmigianoa, burrataa", price: "22,00" },
    { name: "Spianata piccante", desc: "Tomattikastiketta, mozzarellaa, tulista spianata-salamia, sipulia", price: "18,00" },
    { name: "Polpo e patate", desc: "Tomaattikastiketta, mozzarella, perunaa, mustekalaa, kirsikkatomaatteja", price: "18,00" },
    { name: "Funghi, zucca e tartufo", desc: "Valkoinen pizza mozzarellaa, Portobello-sieniä, tryffeli öljyllä maustettua kurpitsaa", price: "19,00" },
    { name: "Salsiccia", desc: "Tomaattikastiketta, mozzarella, tuoremakkaraa, punasalaattia ja gorgonzola-juustoa", price: "18,00" },
    { name: "Ortolana", desc: "Munakoisoa, tuoreita sieniä, kirsikkatomaatteja, mozzarellaa ja tomaattikastiketta", price: "20,00" },
    { name: "Calzone alla napoletana", desc: "Täytetty pizzatasku: kinkkua, mozzarella-juustoa, kananmunaa, tuoreita herkkusieniä", price: "19,00" },
    { name: "Pizza al prosciutto (bambino)", desc: "Pieni pizza: palvikinkkua, tomaattikastiketta, mozzarella-juustoa", price: "12,00" },
    { name: "Pizza al salame (bambino)", desc: "Pieni pizza: salamia, tomaattikastiketta, mozzarella-juustoa", price: "12,00" },
  ],
  dolci: [
    { name: "Torta al cioccolato", desc: "Talon suklaakakku", price: "11,00" },
    { name: "Tiramisù", desc: "Perinteinen italialainen jälkiruoka, sisältää mascarpone-juustoa, kananmunia, espressokahvia, savoiardi-keksejä, kaakaojauhetta", price: "13,00", special: true },
    { name: "Gelato della casa (3 palloa)", desc: "Talon jäätelöannos, vanilia, suklaa, mansikka", price: "10,00" },
  ],
};

export default function Menu() {
  const [active, setActive] = useState("antipasti");

  return (
    <div>
      {/* Hero */}
      <section className="relative h-[55vh] min-h-[400px] flex items-center justify-center">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1612874742237-6526221588e3?w=1920&q=80"
            alt="Ruokalista"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-[#111111]" />
        </div>
        <div className="relative z-10 text-center px-6">
          <p className="text-[#D4A855] text-[11px] tracking-[0.5em] uppercase mb-5">Est. 1985</p>
          <h1 className="text-5xl md:text-7xl lg:text-8xl text-white" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500 }}>
            La Nostra Cucina
          </h1>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 py-16">

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-1 mb-16">
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActive(cat.id)}
              className={`px-5 py-2.5 text-[11px] tracking-[0.2em] uppercase transition-all duration-300 rounded-sm
                ${active === cat.id
                  ? "bg-[#D4A855] text-[#111111] font-semibold"
                  : "border border-white/10 text-[#8A8A8A] hover:border-[#D4A855]/40 hover:text-[#D4A855]"
                }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Menu Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35 }}
          >
            {/* Section Header */}
            <div className="text-center mb-14">
              <p className="text-[#D4A855] text-[10px] tracking-[0.4em] uppercase mb-2">
                {CATEGORIES.find(c => c.id === active)?.subtitle}
              </p>
              <h2 className="font-serif text-4xl md:text-5xl italic text-[#F5F0EB]">
                {CATEGORIES.find(c => c.id === active)?.label}
              </h2>
              <div className="flex items-center justify-center gap-4 mt-6">
                <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#D4A855]/60" />
                <div className="w-1.5 h-1.5 rounded-full bg-[#D4A855]" />
                <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#D4A855]/60" />
              </div>
            </div>

            {/* Menu Items */}
            <div className="space-y-0">
              {MENU[active]?.map((item, idx) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  className="group"
                >
                  <div className="flex items-baseline justify-between gap-4 py-5 border-b border-white/5 group-hover:border-[#D4A855]/20 transition-colors duration-300">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-1.5">
                        <h3 className={`font-serif text-lg md:text-xl font-medium transition-colors duration-300 group-hover:text-[#D4A855] ${item.special ? "text-[#D4A855]" : "text-[#F5F0EB]"}`}>
                          {item.name}
                        </h3>
                        {item.special && (
                          <span className="text-[9px] tracking-[0.2em] uppercase border border-[#D4A855]/40 text-[#D4A855] px-2 py-0.5 rounded-sm">
                            Erikoisuus
                          </span>
                        )}
                      </div>
                      <p className="text-[#8A8A8A] text-sm leading-relaxed italic">{item.desc}</p>
                    </div>
                    {/* Dotted line */}
                    <div className="hidden md:block flex-shrink-0 w-24 border-b border-dotted border-white/10 mb-1 mx-4" />
                    <div className="flex-shrink-0 font-serif text-[#D4A855] text-lg">
                      {item.price}€
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Footer note */}
            <div className="mt-16 text-center space-y-2 text-[#8A8A8A] text-xs">
              <div className="flex items-center justify-center gap-4 mb-6">
                <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#D4A855]/40" />
                <div className="w-1 h-1 rounded-full bg-[#D4A855]/40" />
                <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#D4A855]/40" />
              </div>
              <p className="italic">Allergia-tiedot ja erikoisruokavaliot: kysy henkilökunnaltamme</p>
              <p>Hinnat sisältävät ALV:n</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </section>
    </div>
  );
}