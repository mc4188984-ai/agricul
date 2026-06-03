/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowRight, Info } from "lucide-react";
import { motion } from "motion/react";

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // header height
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center bg-brand-dark overflow-hidden pt-20"
    >
      {/* Background with elegant dark overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1600&q=80"
          alt="Agricultura tecnificada moderna"
          className="w-full h-full object-cover scale-105 filter brightness-45 animate-pulse"
          style={{ animationDuration: "12s" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/60 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/85 via-transparent to-brand-dark/40"></div>
      </div>

      {/* Decorative floating grids/patterns */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay z-0 bg-[radial-gradient(#d4af37_1px,transparent_1px)] [background-size:16px_16px]"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 text-center md:text-left w-full md:grid md:grid-cols-12 md:gap-8 items-center">
        {/* Texts and Actions */}
        <div className="md:col-span-8 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-2 self-center md:self-start mb-6 px-4 py-1.5 rounded-full bg-brand-accent/10 border border-brand-accent/20 text-brand-accent text-xs font-semibold uppercase tracking-wider"
          >
            <span className="w-2 h-2 rounded-full bg-brand-accent animate-ping"></span>
            <span>Plataforma Líder de Agroinversiones</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="text-4xl sm:text-5xl lg:text-7xl font-display font-bold text-white leading-tight tracking-tight mb-6"
          >
            Invirtiendo en el Futuro de la{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-emerald-400">
              Agricultura
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-lg sm:text-xl text-slate-300 max-w-2xl mb-10 leading-relaxed font-sans"
          >
            Potenciamos la tierra más productiva a través de cultivos premium de exportación,
            tecnología de monitoreo de precisión y agricultura inteligente. Obtén retornos anuales competitivos mientras apoyas un ecosistema sostenible.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start"
          >
            <button
              id="hero-cta-explore"
              onClick={() => scrollToSection("nosotros")}
              className="w-full sm:w-auto bg-brand-accent hover:bg-brand-accent-hover text-brand-dark px-8 py-4 rounded-xl font-bold transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-xl hover:shadow-brand-accent/20 flex items-center justify-center gap-2 cursor-pointer active:scale-95 text-base"
            >
              Conocer Más
              <ArrowRight className="w-5 h-5" />
            </button>

            <button
              id="hero-cta-info"
              onClick={() => scrollToSection("contacto")}
              className="w-full sm:w-auto bg-white/5 border border-white/20 hover:bg-white/10 text-white px-8 py-4 rounded-xl font-bold transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer active:scale-95 text-base"
            >
              Solicitar Información
              <Info className="w-5 h-5" />
            </button>
          </motion.div>
        </div>

        {/* Floating Quick Summary for Extra Style */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, x: 20 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="hidden lg:flex lg:col-span-4 flex-col gap-4 bg-brand-dark/60 backdrop-blur-xl border border-white/10 p-6 rounded-2xl shadow-2xl relative"
        >
          <div className="absolute top-0 right-0 p-3 text-brand-accent">
            <span className="text-xl">🌟</span>
          </div>
          <h3 className="font-display font-semibold text-white text-lg">Última Convocatoria</h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Nuestros cultivos orgánicos de exportación han alcanzado el 85% de financiamiento en esta temporada de cosecha.
          </p>
          <hr className="border-white/10 my-1" />
          <div className="flex justify-between items-center text-xs">
            <span className="text-slate-400">Rendimiento Estimado</span>
            <span className="text-brand-accent font-bold font-mono text-sm">14% - 18% anual</span>
          </div>
          <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden mt-1">
            <div className="bg-gradient-to-r from-emerald-500 to-brand-accent h-full w-[85%] rounded-full animate-pulse"></div>
          </div>
          <div className="flex justify-between text-[10px] text-slate-400 font-mono">
            <span>85% Financiado</span>
            <span>15% Disponible</span>
          </div>
        </motion.div>
      </div>

      {/* Elegant Wave / Angle transition at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-slate-50 relative z-10 shadow-inner [clip-path:polygon(0_100%,100%_100%,100%_0)] md:[clip-path:polygon(0_100%,100%_100%,100%_30%)]"></div>
    </section>
  );
}
