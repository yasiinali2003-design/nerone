import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Phone, MapPin, Clock, Mail, CheckCircle2, Loader2 } from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    await base44.entities.ContactMessage.create(form);
    setSubmitting(false);
    setSuccess(true);
  };

  const updateField = (field, value) => setForm(prev => ({ ...prev, [field]: value }));

  const contactInfo = [
    { icon: Phone, label: "Puhelin", value: "09 630670", href: "tel:09630670" },
    { icon: MapPin, label: "Osoite", value: "Pursimiehenkatu 27, 00150 Helsinki", href: "https://maps.google.com/?q=Pursimiehenkatu+27+00150+Helsinki" },
    { icon: Clock, label: "Aukioloajat", value: "Ma–Pe: 10.30–22.00 | La–Su: 12.00–22.00" },
    { icon: Mail, label: "Sähköposti", value: "info@ravintolanerone.com", href: "mailto:info@ravintolanerone.com" },
  ];

  return (
    <div>
      {/* Header */}
      <section className="pt-20 pb-12 text-center bg-[#111111]">
        <p className="text-[#D4A855] text-xs tracking-[0.4em] uppercase mb-4">Ota Yhteyttä</p>
        <h1 className="font-serif text-5xl md:text-7xl italic text-white" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
          Yhteystiedot
        </h1>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div>
            <h2 className="font-serif text-3xl font-bold mb-8">Tule käymään</h2>
            <p className="text-[#8A8A8A] mb-10 leading-relaxed">
              Olemme Helsingin Punavuoressa, aivan kaupungin sydämessä. 
              Ota yhteyttä tai tule suoraan käymään. Olet aina tervetullut!
            </p>

            <div className="space-y-6">
              {contactInfo.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-start gap-5 group"
                >
                  <div className="w-12 h-12 rounded-full bg-[#D4A855]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#D4A855]/20 transition-colors">
                    <item.icon className="w-5 h-5 text-[#D4A855]" />
                  </div>
                  <div>
                    <p className="text-xs text-[#8A8A8A] tracking-wider uppercase mb-1">{item.label}</p>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.href.startsWith("http") ? "_blank" : undefined}
                        rel="noopener noreferrer"
                        className="text-[#F5F0EB] hover:text-[#D4A855] transition-colors"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-[#F5F0EB]">{item.value}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Map */}
            <div className="mt-12 rounded-sm overflow-hidden border border-white/5">
              <iframe
                title="Ravintola Nerone sijainti"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1985.1!2d24.9384!3d60.1599!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x46920bcc8c5e5b33%3A0x1234567890!2sPursimiehenkatu+27%2C+00150+Helsinki!5e0!3m2!1sfi!2sfi!4v1234567890"
                width="100%"
                height="300"
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
                allowFullScreen
                loading="lazy"
              />
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h2 className="font-serif text-3xl font-bold mb-8">Lähetä viesti</h2>

            {success ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-16 border border-white/5 rounded-sm"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-500/10 flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8 text-green-500" />
                </div>
                <h3 className="font-serif text-2xl font-bold mb-2">Kiitos viestistäsi!</h3>
                <p className="text-[#8A8A8A] text-sm">Vastaamme mahdollisimman pian.</p>
                <button
                  onClick={() => { setSuccess(false); setForm({ name: "", email: "", message: "" }); }}
                  className="mt-6 text-[#D4A855] text-sm tracking-wider uppercase hover:underline"
                >
                  Lähetä uusi viesti
                </button>
              </motion.div>
            ) : (
              <motion.form
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                <div className="space-y-2">
                  <Label className="text-xs tracking-wider uppercase text-[#8A8A8A]">Nimi *</Label>
                  <Input
                    required
                    value={form.name}
                    onChange={(e) => updateField("name", e.target.value)}
                    className="bg-white/5 border-white/10 text-[#F5F0EB] focus:border-[#D4A855] h-12"
                    placeholder="Nimesi"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs tracking-wider uppercase text-[#8A8A8A]">Sähköposti *</Label>
                  <Input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    className="bg-white/5 border-white/10 text-[#F5F0EB] focus:border-[#D4A855] h-12"
                    placeholder="email@esimerkki.fi"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs tracking-wider uppercase text-[#8A8A8A]">Viesti *</Label>
                  <Textarea
                    required
                    value={form.message}
                    onChange={(e) => updateField("message", e.target.value)}
                    className="bg-white/5 border-white/10 text-[#F5F0EB] focus:border-[#D4A855] min-h-[180px]"
                    placeholder="Kirjoita viestisi tähän..."
                  />
                </div>
                <Button
                  type="submit"
                  disabled={submitting}
                  className="w-full h-14 bg-[#D4A855] text-[#111111] text-sm tracking-widest uppercase font-semibold rounded-sm hover:bg-[#E8C97A] transition-all duration-300 disabled:opacity-50"
                >
                  {submitting ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    "Lähetä Viesti"
                  )}
                </Button>
              </motion.form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}