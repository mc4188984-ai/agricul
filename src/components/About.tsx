/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Target, Eye, ShieldCheck, Landmark } from "lucide-react";
import { motion } from "motion/react";

export default function About() {
  return (
    <section id="nosotros" className="py-24 bg-white overflow-hidden relative">
      {/* Decorative background element */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-brand-light/5 rounded-full blur-3xl pointer-events-none -translate-y-1/2"></div>
      
      <div className="max-w-7xl mx-auto px-6">
        {/* Core Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Block - Content */}
          <div className="lg:col-span-6">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-brand-light font-semibold text-xs uppercase tracking-wider font-mono">
                <Landmark className="w-3.5 h-3.5" />
                <span>Sobre Nosotros</span>
              </div>
              
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-brand-dark tracking-tight leading-tight">
                Líderes en Capital y Desarrollo Agroindustrial
              </h2>
              
              <p className="text-slate-600 text-lg leading-relaxed font-sans">
                En <strong>AgroCapital Investments</strong>, transformamos el sector agroindustrial conectando a inversionistas globales con proyectos de alto valor agrícola. Fomentamos una economía del cultivo eficiente, integrando tecnología de vanguardia y prácticas de cultivo inteligente para alimentar al mundo de forma sostenible y rentable.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                <div className="border-l-4 border-brand-accent pl-4">
                  <h4 className="font-display font-bold text-brand-dark text-lg mb-1">Tecnología de Punta</h4>
                  <p className="text-sm text-slate-500 font-sans">Optimizamos la producción de hectáreas con monitoreo por satélites e IoT.</p>
                </div>
                <div className="border-l-4 border-brand-light pl-4">
                  <h4 className="font-display font-bold text-brand-dark text-lg mb-1">Agricultura Limpia</h4>
                  <p className="text-sm text-slate-500 font-sans">Compromiso real con la regeneración de suelos y optimización hídrica.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Block - Mission, Vision, Values Bento cards */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6 relative">
            <div className="space-y-6">
              {/* Mission Card */}
              <motion.div
                whileHover={{ y: -5 }}
                className="bg-slate-50 border border-slate-100 p-8 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 group"
              >
                <div className="bg-emerald-500 text-white p-3 rounded-xl w-fit mb-6 shadow-sm group-hover:scale-110 transition-transform">
                  <Target className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-xl text-brand-dark mb-3">Misión</h3>
                <p className="text-sm text-slate-600 leading-relaxed font-sans">
                  Conectar a inversionistas con la productividad agrícola real, promoviendo la seguridad alimentaria mundial y generando retornos competitivos y predecibles.
                </p>
              </motion.div>

              {/* Values Card */}
              <motion.div
                whileHover={{ y: -5 }}
                className="bg-brand-dark text-white p-8 rounded-2xl shadow-xl border border-white/5 relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-brand-accent/5 rounded-full blur-xl"></div>
                <div className="bg-brand-accent text-brand-dark p-3 rounded-xl w-fit mb-6 shadow-sm group-hover:scale-110 transition-transform">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-xl text-white mb-3">Valores</h3>
                <p className="text-sm text-slate-300 leading-relaxed font-sans">
                  Integridad inquebrantable, transparencia financiera absoluta, innovación agro-tecnológica constante y profunda responsabilidad medioambiental.
                </p>
              </motion.div>
            </div>

            <div className="sm:pt-12 space-y-6">
              {/* Vision Card */}
              <motion.div
                whileHover={{ y: -5 }}
                className="bg-slate-50 border border-slate-100 p-8 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 group"
              >
                <div className="bg-brand-accent text-white p-3 rounded-xl w-fit mb-6 shadow-sm group-hover:scale-110 transition-transform">
                  <Eye className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-xl text-brand-dark mb-3">Visión</h3>
                <p className="text-sm text-slate-600 leading-relaxed font-sans">
                  Consolidarnos como el holding de agroinversiones inteligentes más confiable de Latinoamérica, liderando la modernización del campo para el 2030.
                </p>
              </motion.div>
              
              {/* Extra visual statistics detail */}
              <div className="p-8 rounded-2xl bg-gradient-to-br from-brand-medium to-brand-dark text-white flex flex-col justify-end min-h-[160px] relative overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=600&q=80"
                  alt="Cultivo verde"
                  className="absolute inset-0 w-full h-full object-cover opacity-20 hover:scale-110 transition-transform duration-700"
                />
                <div className="relative z-10">
                  <span className="text-brand-accent text-3xl font-bold font-mono">100%</span>
                  <p className="text-xs text-slate-300 font-sans mt-1 uppercase font-semibold tracking-wider">Activos Reales Titulados</p>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
