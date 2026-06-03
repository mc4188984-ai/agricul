/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, MessageSquareQuote, Quote, Star } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Testimonial } from "../types";

export default function Testimonials() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const list: Testimonial[] = [
    {
      id: "test-carlos",
      name: "Carlos Mendoza",
      role: "Inversionista Senior",
      text: "Invertir con AgroCapital ha sido la mejor decisión financiera de mi última década. La transparencia en los reportes mensuales de cosecha es excepcional y los dividendos trimestrales se depositan puntualmente en mi cuenta.",
      rating: 5,
      imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
    },
    {
      id: "test-elena",
      name: "Elena Rodríguez",
      role: "Empresaria Agroindustrial",
      text: "El enfoque tecnológico que aplican en los cultivos garantiza que mi capital esté trabajando de la manera más eficiente. El uso de drones y sensores satelitales eleva la rentabilidad de forma contundente.",
      rating: 5,
      imageUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80",
    },
    {
      id: "test-roberto",
      name: "Roberto Gómez",
      role: "Rentista & Inversionista Privado",
      text: "La solidez de AgroCapital y la garantía de poseer parcelas tituladas directas en el fideicomiso legal fue lo que me dio la confianza definitiva para diversificar el patrimonio de mi familia lejos de la volatilidad bursátil.",
      rating: 5,
      imageUrl: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=300&q=80",
    },
    {
      id: "test-marina",
      name: "Dra. Marina Silva",
      role: "Consultora Financiera Internacional",
      text: "He auditado y recomendado múltiples vehículos alternativos de inversión. AgroCapital Investments sobresale notablemente por su rigor fiscal, la calidad de su equipo gestor de campo y un histórico limpio de dividendos anuales.",
      rating: 5,
      imageUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80",
    },
  ];

  const triggerNext = () => {
    setCurrentIdx((prev) => (prev + 1) % list.length);
  };

  const triggerPrev = () => {
    setCurrentIdx((prev) => (prev - 1 + list.length) % list.length);
  };

  useEffect(() => {
    if (!isPaused) {
      timerRef.current = setInterval(triggerNext, 5000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused]);

  return (
    <section className="py-24 bg-slate-100 flex items-center justify-center relative overflow-hidden">
      {/* Absolute decorative design elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none"></div>
      
      <div className="max-w-4xl mx-auto px-6 w-full">
        {/* Section Header */}
        <div className="text-center mb-12 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-brand-accent font-semibold text-xs uppercase tracking-wider font-mono border border-brand-accent/20">
            <MessageSquareQuote className="w-3.5 h-3.5" />
            <span>Testimoniales Reales</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-brand-dark tracking-tight">
            Nuestros Socios Comparten su Experiencia
          </h2>
        </div>

        {/* Carousel Window */}
        <div 
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-150 relative min-h-[380px] sm:min-h-[320px] flex flex-col justify-between"
        >
          {/* Top layout Quote overlay icon */}
          <div className="absolute top-6 right-8 text-slate-150 pointer-events-none">
            <Quote className="w-24 h-24 transform rotate-180 opacity-45" />
          </div>

          <div className="relative z-10 flex-grow flex flex-col justify-center">
            {/* Active testimonial content with fluid animations */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIdx}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35 }}
                className="space-y-6"
              >
                {/* 5 stars */}
                <div className="flex gap-1">
                  {[...Array(list[currentIdx].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-brand-accent text-brand-accent" />
                  ))}
                </div>

                {/* Quote description */}
                <p className="text-slate-700 text-base sm:text-lg leading-relaxed font-sans italic font-medium">
                  "{list[currentIdx].text}"
                </p>

                {/* Account details */}
                <div className="flex items-center gap-4 pt-4">
                  <img
                    src={list[currentIdx].imageUrl}
                    alt={list[currentIdx].name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-brand-accent shadow-sm"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="font-display font-bold text-brand-dark text-base">
                      {list[currentIdx].name}
                    </h4>
                    <p className="text-xs text-brand-light font-mono font-semibold uppercase tracking-wider mt-0.5">
                      {list[currentIdx].role}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Carousel footer actions and dots */}
          <div className="mt-8 border-t border-slate-100 pt-6 flex items-center justify-between z-10 relative">
            {/* Navigation Dots */}
            <div className="flex gap-2">
              {list.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIdx(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    currentIdx === idx ? "w-8 bg-brand-light" : "w-2 bg-slate-200 hover:bg-slate-350"
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                ></button>
              ))}
            </div>

            {/* Slider triggers */}
            <div className="flex gap-3">
              <button
                onClick={triggerPrev}
                className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-150 text-slate-600 hover:bg-brand-medium hover:text-white hover:border-brand-medium active:scale-95 transition-all text-sm flex items-center justify-center cursor-pointer"
                aria-label="Anterior"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={triggerNext}
                className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-150 text-slate-600 hover:bg-brand-medium hover:text-white hover:border-brand-medium active:scale-95 transition-all text-sm flex items-center justify-center cursor-pointer"
                aria-label="Siguiente"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
