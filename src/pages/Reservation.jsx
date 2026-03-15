import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CheckCircle2, Loader2, Users, CalendarDays, Clock as ClockIcon } from "lucide-react";

const TIME_SLOTS = [
  "11:00", "11:30", "12:00", "12:30", "13:00", "13:30", "14:00",
  "17:00", "17:30", "18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00"
];

export default function Reservation() {
  const [form, setForm] = useState({
    name: "", email: "", phone: "", date: "", time: "", guests: "", special_requests: ""
  });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    await base44.entities.Reservation.create({
      ...form,
      guests: parseInt(form.guests)
    });
    setSubmitting(false);
    setSuccess(true);
  };

  const updateField = (field, value) => setForm(prev => ({ ...prev, [field]: value }));

  return (
    <div>
      {/* Hero */}
      <section className="relative h-[45vh] min-h-[350px] flex items-center justify-center">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80"
            alt="Reservation"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-[#111111]" />
        </div>
        <div className="relative z-10 text-center">
          <p className="text-[#D4A855] text-xs tracking-[0.4em] uppercase mb-4">Tee Varaus</p>
          <h1 className="font-serif text-5xl md:text-7xl italic text-white" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            Varaa Pöytä
          </h1>
        </div>
      </section>

      <section className="max-w-2xl mx-auto px-6 py-20">
        {success ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-16"
          >
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-500/10 flex items-center justify-center">
              <CheckCircle2 className="w-10 h-10 text-green-500" />
            </div>
            <h2 className="font-serif text-3xl font-bold mb-4">Kiitos varauksestasi!</h2>
            <p className="text-[#8A8A8A] mb-2">Olemme vastaanottaneet varauksesi.</p>
            <p className="text-[#8A8A8A]">Vahvistamme varauksen pian.</p>
            <button
              onClick={() => { setSuccess(false); setForm({ name: "", email: "", phone: "", date: "", time: "", guests: "", special_requests: "" }); }}
              className="mt-8 px-8 py-3 border border-[#D4A855] text-[#D4A855] text-sm tracking-widest uppercase rounded-sm hover:bg-[#D4A855] hover:text-[#111111] transition-all duration-300"
            >
              Uusi Varaus
            </button>
          </motion.div>
        ) : (
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            onSubmit={handleSubmit}
            className="space-y-8"
          >
            <div className="text-center mb-12">
              <p className="text-[#8A8A8A] text-sm">
                Täytä alla oleva lomake ja varaa pöytä ravintolastamme. 
                Voit myös soittaa meille numeroon <a href="tel:09630670" className="text-[#D4A855] hover:underline">09 630670</a>.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                <Label className="text-xs tracking-wider uppercase text-[#8A8A8A]">Sähköposti</Label>
                <Input
                  type="email"
                  value={form.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  className="bg-white/5 border-white/10 text-[#F5F0EB] focus:border-[#D4A855] h-12"
                  placeholder="email@esimerkki.fi"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-xs tracking-wider uppercase text-[#8A8A8A]">Puhelinnumero *</Label>
              <Input
                required
                value={form.phone}
                onChange={(e) => updateField("phone", e.target.value)}
                className="bg-white/5 border-white/10 text-[#F5F0EB] focus:border-[#D4A855] h-12"
                placeholder="+358..."
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <Label className="text-xs tracking-wider uppercase text-[#8A8A8A] flex items-center gap-2">
                  <CalendarDays className="w-3 h-3" /> Päivämäärä *
                </Label>
                <Input
                  required
                  type="date"
                  value={form.date}
                  onChange={(e) => updateField("date", e.target.value)}
                  className="bg-white/5 border-white/10 text-[#F5F0EB] focus:border-[#D4A855] h-12"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-xs tracking-wider uppercase text-[#8A8A8A] flex items-center gap-2">
                  <ClockIcon className="w-3 h-3" /> Aika *
                </Label>
                <Select
                  required
                  value={form.time}
                  onValueChange={(val) => updateField("time", val)}
                >
                  <SelectTrigger className="bg-white/5 border-white/10 text-[#F5F0EB] h-12">
                    <SelectValue placeholder="Valitse aika" />
                  </SelectTrigger>
                  <SelectContent>
                    {TIME_SLOTS.map(t => (
                      <SelectItem key={t} value={t}>{t}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="text-xs tracking-wider uppercase text-[#8A8A8A] flex items-center gap-2">
                  <Users className="w-3 h-3" /> Henkilömäärä *
                </Label>
                <Select
                  required
                  value={form.guests}
                  onValueChange={(val) => updateField("guests", val)}
                >
                  <SelectTrigger className="bg-white/5 border-white/10 text-[#F5F0EB] h-12">
                    <SelectValue placeholder="Valitse" />
                  </SelectTrigger>
                  <SelectContent>
                    {[1,2,3,4,5,6,7,8,9,10].map(n => (
                      <SelectItem key={n} value={String(n)}>{n} {n === 1 ? "henkilö" : "henkilöä"}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-xs tracking-wider uppercase text-[#8A8A8A]">Erityistoiveet</Label>
              <Textarea
                value={form.special_requests}
                onChange={(e) => updateField("special_requests", e.target.value)}
                className="bg-white/5 border-white/10 text-[#F5F0EB] focus:border-[#D4A855] min-h-[100px]"
                placeholder="Allergiat, erityistoiveet..."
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
                "Varaa Pöytä"
              )}
            </Button>
          </motion.form>
        )}
      </section>
    </div>
  );
}