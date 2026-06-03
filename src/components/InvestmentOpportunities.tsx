/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { TrendingUp, Shield, Sprout, Cpu, Leaf, Globe, CircleCheck, BarChart3, AlertCircle } from "lucide-react";
import { motion } from "motion/react";

export default function InvestmentOpportunities() {
  const [activeTab, setActiveTab] = useState<"opportunities" | "active-pools">("opportunities");

  const coreModels = [
    {
      id: "export",
      title: "Cultivos de Exportación",
      category: "Alta Demanda Global",
      description: "Inversión en frutos premium de alto rendimiento como arándanos, aguacates y cerezas dirigidos a mercados exigentes en Europa, Norteamérica y Asia.",
      yieldRate: "12% - 15%",
      imageUrl: "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=800&q=80",
      icon: <Globe className="w-5 h-5 text-brand-accent" />,
      tagColor: "bg-amber-500/10 text-amber-600 border-amber-500/20",
    },
    {
      id: "sust",
      title: "Agricultura Sostenible",
      category: "Impacto Regenerativo",
      description: "Proyectos enfocados en la recuperación de suelos, huertos biodinámicos y optimización de recursos hídricos mediante sistemas de goteo presurizado.",
      yieldRate: "10% - 12%",
      imageUrl: "https://images.unsplash.com/photo-1500673922987-e212871fec22?auto=format&fit=crop&w=800&q=80",
      icon: <Sprout className="w-5 h-5 text-emerald-500" />,
      tagColor: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
    },
    {
      id: "tech",
      title: "Tecnología Agrícola",
      category: "Ag-Tech Operativa",
      description: "Inversión en el desarrollo y despliegue de drones de aspersión autónoma, sensores IoT subterráneos e inteligencia artificial para la predicción de cosechas.",
      yieldRate: "18% - 22%",
      imageUrl: "https://images.unsplash.com/photo-1586771107445-d3ca888129ff?auto=format&fit=crop&w=800&q=80",
      icon: <Cpu className="w-5 h-5 text-indigo-500" />,
      tagColor: "bg-indigo-500/10 text-indigo-600 border-indigo-500/20",
    },
    {
      id: "org",
      title: "Producción Orgánica",
      category: "Consumo Saludable",
      description: "Cultivos libres de pesticidas sintéticos y certificados internacionalmente, atendiendo a un nicho premium en constante y sólido crecimiento global.",
      yieldRate: "13% - 16%",
      imageUrl: "https://images.unsplash.com/photo-1615485244981-443833d39bc3?auto=format&fit=crop&w=800&q=80",
      icon: <Leaf className="w-5 h-5 text-teal-500" />,
      tagColor: "bg-teal-500/10 text-teal-600 border-teal-500/20",
    },
  ];

  const activePools = [
    {
      id: "pool-1",
      name: "Fideicomiso Aguacates Hass - Exportación",
      location: "Michoacán, México",
      progress: 88,
      minInvestment: "US$ 5,000",
      avgTerm: "5 Años",
      estimatedYield: "14.5% anual",
      status: "Fase de Cierre",
      statusColor: "bg-red-500/10 text-red-600 border-red-500/25",
    },
    {
      id: "pool-2",
      name: "Invernadero de Alta Densidad - Berries Orgánicas",
      location: "Valle de Colchagua, Chile",
      progress: 62,
      minInvestment: "US$ 2,500",
      avgTerm: "3 Años",
      estimatedYield: "12.8% anual",
      status: "Activo",
      statusColor: "bg-emerald-500/10 text-emerald-600 border-emerald-500/25",
    },
    {
      id: "pool-3",
      name: "AgAg Tech IoT & Drones Hub Fund III",
      location: "São Paulo, Brasil",
      progress: 41,
      minInvestment: "US$ 10,000",
      avgTerm: "4 Años",
      estimatedYield: "19.2% anual",
      status: "Fase Temprana",
      statusColor: "bg-blue-500/10 text-blue-600 border-blue-500/25",
    },
  ];

  const handleConsult = () => {
    const el = document.getElementById("contacto");
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  return (
    <div className="bg-slate-50">
      {/* 1. SECCIÓN OPORTUNIDADES ("Inversiones" ID) */}
      <section id="inversiones" className="py-24 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-150 text-brand-accent font-semibold text-xs uppercase tracking-wider font-mono border border-brand-accent/25">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Oportunidades de Inversión</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-brand-dark tracking-tight">
              Modelos de Negocio en AgroCapital
            </h2>
            <p className="text-slate-600 text-lg">
              Diversifica tu cartera de inversiones respaldándote en activos tangibles y proyectos diseñados con metodologías rigurosas.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {coreModels.map((model, idx) => (
              <motion.div
                key={model.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-md border border-slate-150 flex flex-col sm:flex-row transition-all duration-300 group"
              >
                <div className="sm:w-2/5 h-48 sm:h-auto relative overflow-hidden">
                  <img
                    src={model.imageUrl}
                    alt={model.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-white/95 backdrop-blur shadow-sm px-3 py-1.5 rounded-xl flex items-center gap-1.5 text-xs font-bold text-brand-dark">
                    {model.icon}
                    <span>{model.title.split(" ")[0]}</span>
                  </div>
                </div>
                <div className="p-6 sm:w-3/5 flex flex-col justify-between">
                  <div className="space-y-3">
                    <span className={`inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${model.tagColor}`}>
                      {model.category}
                    </span>
                    <h3 className="text-xl font-display font-bold text-brand-dark group-hover:text-brand-light transition-colors">
                      {model.title}
                    </h3>
                    <p className="text-slate-500 text-xs leading-relaxed font-sans">
                      {model.description}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between mt-4">
                    <div>
                      <span className="text-[10px] text-slate-400 block font-mono">Retorno Estimado</span>
                      <span className="text-lg font-mono font-bold text-brand-light">{model.yieldRate}</span>
                    </div>
                    <button
                      onClick={handleConsult}
                      className="text-xs font-semibold text-brand-accent hover:text-brand-accent-hover flex items-center gap-1 cursor-pointer"
                    >
                      Solicitar Dossier &rarr;
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. SECCIÓN PROYECTOS ("Proyectos" ID) */}
      <section id="proyectos" className="py-24 bg-gradient-to-b from-white to-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-brand-light font-semibold text-xs uppercase tracking-wider font-mono">
              <BarChart3 className="w-3.5 h-3.5" />
              <span>Convocatorias Abiertas</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-brand-dark tracking-tight">
              Huertos & Proyectos en Curso
            </h2>
            <p className="text-slate-600 text-lg">
              Invierte hoy de forma directa en fideicomisos agrícolas activos. Monitorea el progreso de financiamiento en tiempo real.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {activePools.map((pool, idx) => (
              <motion.div
                key={pool.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm relative flex flex-col justify-between hover:shadow-md transition-shadow group"
              >
                <div className="absolute top-6 right-6">
                  <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${pool.statusColor}`}>
                    {pool.status}
                  </span>
                </div>

                <div className="space-y-4">
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block font-mono">{pool.location}</span>
                    <h3 className="font-display font-bold text-lg text-brand-dark pr-16 leading-snug group-hover:text-brand-light transition-colors">
                      {pool.name}
                    </h3>
                  </div>

                  <div className="space-y-2 pt-2">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-500 font-sans">Meta de Financiamiento</span>
                      <span className="font-bold text-brand-dark font-mono">{pool.progress}%</span>
                    </div>
                    <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-emerald-500 to-brand-accent h-full rounded-full transition-all duration-1000"
                        style={{ width: `${pool.progress}%` }}
                      ></div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 py-4 border-y border-slate-100 text-xs">
                    <div>
                      <span className="text-slate-400 block font-mono text-[10px]">Inversión Mínima</span>
                      <span className="font-semibold text-slate-800">{pool.minInvestment}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block font-mono text-[10px]">Plazo de Retorno</span>
                      <span className="font-semibold text-slate-800">{pool.avgTerm}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-6 flex justify-between items-center">
                  <div>
                    <span className="text-[10px] text-slate-400 block font-mono">Retorno Estimado</span>
                    <span className="text-brand-light font-bold font-mono text-base">{pool.estimatedYield}</span>
                  </div>
                  <button
                    onClick={handleConsult}
                    className="bg-brand-medium hover:bg-brand-dark text-white px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer active:scale-95 transition-all"
                  >
                    Participar
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 bg-emerald-55/40 border border-emerald-100/60 rounded-2xl p-6 flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-emerald-500 text-white p-2.5 rounded-xl shrink-0">
                <AlertCircle className="w-5 h-5 animate-bounce" />
              </div>
              <div>
                <h4 className="font-display font-semibold text-brand-dark text-sm">¿Deseas una estructuración personalizada?</h4>
                <p className="text-slate-500 text-xs font-sans mt-0.5">Para montos a partir de US$ 50,000 creamos carteras y parcelas tituladas directas adaptadas a tu perfil tributario.</p>
              </div>
            </div>
            <button
              onClick={handleConsult}
              className="bg-brand-accent hover:bg-brand-accent-hover text-brand-dark text-xs font-bold px-5 py-3 rounded-xl whitespace-nowrap transition-colors"
            >
              Consultar Asesor Privado
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
