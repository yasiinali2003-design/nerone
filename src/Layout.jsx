import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Phone, MapPin, Menu, X, ChevronUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { NeroneLogo } from "@/components/home/HeroSection";

const NAV_ITEMS = [
  { label: "Etusivu", page: "Home" },
  { label: "Menu", page: "Menu" },
  { label: "Galleria", page: "Gallery" },
  { label: "Varaa Pöytä", page: "Reservation" },
  { label: "Yhteystiedot", page: "Contact" },
];

// Header CSS styles as specified
const headerStyles = {
  siteHeader: {
    width: '100%',
    background: '#050505',
    borderBottom: '1px solid rgba(255,255,255,0.06)',
    position: 'sticky',
    top: 0,
    zIndex: 50,
  },
  siteHeaderInner: {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 48px',
    minHeight: '88px',
    boxSizing: 'border-box',
  },
  siteHeaderLogo: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-start',
    flex: '0 0 auto',
    margin: 0,
    padding: 0,
  },
  siteHeaderLogoImg: {
    display: 'block',
    height: '42px',
    width: 'auto',
    objectFit: 'contain',
  },
  siteHeaderNav: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: '32px',
    flex: '0 0 auto',
    marginLeft: 'auto',
  },
};

export default function Layout({ children, currentPageName }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowTop(window.scrollY > 600);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll to top when page changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPageName]);

  // Apply snap scroll to html element only on Home page
  useEffect(() => {
    if (currentPageName === "Home") {
      document.documentElement.style.scrollSnapType = 'y proximity';
      document.documentElement.style.scrollBehavior = 'smooth';
    } else {
      document.documentElement.style.scrollSnapType = '';
      document.documentElement.style.scrollBehavior = '';
    }
    return () => {
      document.documentElement.style.scrollSnapType = '';
      document.documentElement.style.scrollBehavior = '';
    };
  }, [currentPageName]);

  return (
    <div className="min-h-screen bg-[#111111] text-[#F5F0EB]">

      {/* Site Header - rebuilt from scratch */}
      <header style={headerStyles.siteHeader}>
        <div style={headerStyles.siteHeaderInner}>
          
          {/* Logo - far left */}
          <Link to={createPageUrl("Home")} style={headerStyles.siteHeaderLogo}>
            <img 
              src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69ab305452da4c6446b043f7/bc8f0175a_Nyttkuva2026-03-12kello23907.png"
              alt="Ristorante Nerone"
              style={{
                display: 'block',
                height: '42px',
                width: 'auto',
                objectFit: 'contain',
              }}
            />
          </Link>

          {/* Desktop Navigation - far right */}
          <nav style={headerStyles.siteHeaderNav} className="hidden md:flex">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.page}
                to={createPageUrl(item.page)}
                className={`text-[13px] tracking-wider uppercase transition-colors duration-300
                  ${currentPageName === item.page 
                    ? "text-[#D4A855]" 
                    : "text-[#F5F0EB]/70 hover:text-[#D4A855]"
                  }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Mobile menu button */}
          <button 
            className="md:hidden p-2 text-[#F5F0EB]"
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{ flex: '0 0 auto', marginLeft: 'auto' }}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

        </div>
      </header>

      {/* Mobile menu dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#050505] border-t border-white/5 fixed top-[88px] left-0 right-0 z-40"
          >
            <div className="px-6 py-4 space-y-1">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.page}
                  to={createPageUrl(item.page)}
                  onClick={() => setMobileOpen(false)}
                  className={`block px-4 py-3 text-sm tracking-wider uppercase rounded-lg transition-all
                    ${currentPageName === item.page 
                      ? "text-[#D4A855] bg-[#D4A855]/5" 
                      : "text-[#F5F0EB]/70 hover:text-[#D4A855] hover:bg-white/5"
                    }`}
                >
                  {item.label}
                </Link>
              ))}
              <div className="pt-4 border-t border-white/10 space-y-2 text-xs text-[#8A8A8A]">
                <a href="tel:09630670" className="flex items-center gap-2">
                  <Phone className="w-3 h-3" /> 09 630670
                </a>
                <span className="flex items-center gap-2">
                  <MapPin className="w-3 h-3" /> Pursimiehenkatu 27, Helsinki
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Page Content */}
      <main>{children}</main>

      {/* Footer */}
      <footer className="bg-[#0a0a0a] border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Brand */}
            <div>
              <NeroneLogo className="h-16 w-auto mb-6" size="small" />
              <p className="text-sm text-[#8A8A8A] leading-relaxed">
                Aito italialainen ravintola Helsingin sydämessä. 
                Tarjoamme aitoja italialaisia makuelämyksiä jo vuodesta 1985.
              </p>
            </div>

            {/* Hours */}
            <div>
              <h4 className="text-[#D4A855] text-xs tracking-[0.25em] uppercase mb-6">Aukioloajat</h4>
              <div className="space-y-3 text-sm text-[#8A8A8A]">
                <div className="flex justify-between">
                  <span>Maanantai – Perjantai</span>
                  <span className="text-[#F5F0EB]">10.30 – 22.00</span>
                </div>
                <div className="flex justify-between">
                  <span>Lauantai – Sunnuntai</span>
                  <span className="text-[#F5F0EB]">12.00 – 22.00</span>
                </div>
                <div className="gold-line my-4" />
                <div className="flex justify-between">
                  <span>Lounas (Ma–Pe)</span>
                  <span className="text-[#F5F0EB]">10.30 – 15.00</span>
                </div>
              </div>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-[#D4A855] text-xs tracking-[0.25em] uppercase mb-6">Yhteystiedot</h4>
              <div className="space-y-3 text-sm text-[#8A8A8A]">
                <p>Pursimiehenkatu 27</p>
                <p>00150 Helsinki, Suomi</p>
                <a href="tel:09630670" className="block text-[#F5F0EB] hover:text-[#D4A855] transition-colors">
                  09 630670
                </a>
              </div>
            </div>
          </div>

          <div className="gold-line mt-12 mb-8" />
          
          <div className="text-center text-xs text-[#8A8A8A]">
            <p>&copy; {new Date().getFullYear()} Ravintola Nerone. Kaikki oikeudet pidätetään.</p>
          </div>
        </div>
      </footer>

      {/* Scroll to top */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-8 right-8 z-50 w-12 h-12 bg-[#D4A855] text-[#111111] rounded-full flex items-center justify-center shadow-lg hover:bg-[#E8C97A] transition-colors"
          >
            <ChevronUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
