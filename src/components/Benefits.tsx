/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ShieldCheck, Layers, Leaf, Award, Compass } from "lucide-react";
import { motion } from "motion/react";

export default function Benefits() {
  const benefitsList = [
    {
      id: "ben-security",
      title: "Seguridad Financiera",
      description: "Tus aportaciones están sólidamente garantizadas. El capital se respalda directamente en activos tangibles reales, incluyendo tierras agrícolas fértiles tituladas bajo tu nombre o fideicomiso legal estructurado.",
      icon: <ShieldCheck className="w-8 h-8 text-white" />,
      bgGradient: "from-emerald-500 to-teal-600",
    },
    {
      id: "ben-div",
      title: "Diversificación Inteligente",
      description: "Minimiza las volatilidades tradicionales de las acciones de bolsa. Te permitimos distribuir de manera balanceada tu capital en diversas tipologías de cosechas, ubicaciones climáticas y ventanas de venta anual.",
      icon: <Layers className="w-8 h-8 text-white" />,
      bgGradient: "from-amber-400 to-orange-500",
    },
    {
      id: "ben-green",
      title: "Sostenibilidad Real",
      description: "Participa de forma proactiva en la restauración del planeta. Promovemos el riego de ultra-precisión por goteo, la captación de aguas pluviales y la fertilización biológica de bajo impacto en el 100% de los huertos.",
      icon: <Leaf className="w-8 h-8 text-white" />,
      bgGradient: "from-green-400 to-emerald-600",
    },
    {
      id: "ben-yield",
      title: "Retorno Competitivo",
      description: "Accede a utilidades significativamente superiores a las tasas de renta fija bancaria o bienes raíces comerciales, gracias a la incesante valorización del suelo fértil y la explosión de precios de cosechas premium.",
      icon: <Award className="w-8 h-8 text-white" />,
      bgGradient: "from-blue-500 to-indigo-600",
    },
  ];

  return (
    <section id="beneficios" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative vector background */}
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-brand-accent/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-brand-light font-semibold text-xs uppercase tracking-wider font-mono">
            <Compass className="w-3.5 h-3.5" />
            <span>Beneficios para Socios</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-brand-dark tracking-tight">
            ¿Por qué Invertir en el Sector Agrícola?
          </h2>
          <p className="text-slate-600 text-lg">
            La agricultura inteligente es un activo seguro que combina rentabilidad comprobada, resiliencia inflacionaria e impacto ecológico positivo.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefitsList.map((benefit, idx) => (
            <motion.div
              key={benefit.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-slate-50 border border-slate-100 p-8 rounded-3xl hover:shadow-lg hover:bg-white transition-all duration-350 flex flex-col justify-between group"
            >
              <div className="space-y-6">
                <div className={`bg-gradient-to-br ${benefit.bgGradient} p-4 rounded-2xl w-fit shadow-md group-hover:scale-110 transition-transform duration-300`}>
                  {benefit.icon}
                </div>
                <h3 className="font-display font-bold text-xl text-brand-dark group-hover:text-brand-light transition-colors">
                  {benefit.title}
                </h3>
                <p className="text-slate-500 text-xs leading-relaxed font-sans">
                  {benefit.description}
                </p>
              </div>
              
              <div className="pt-6 mt-6 border-t border-slate-100/60 flex items-center justify-between text-xs text-brand-dark/70 font-semibold font-mono">
                <span>VER DETALLES</span>
                <span className="w-6 h-6 rounded-full bg-slate-150 group-hover:bg-brand-accent/20 flex items-center justify-center text-brand-dark transition-colors">&rarr;</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
