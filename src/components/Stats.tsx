/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from "react";
import { Coins, Map, Users, TrendingUp } from "lucide-react";
import { motion } from "motion/react";

interface CounterProps {
  target: number;
  suffix?: string;
  duration?: number;
}

function Counter({ target, suffix = "", duration = 1500 }: CounterProps) {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLSpanElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;

    let start = 0;
    const end = target;
    const totalFrames = Math.round((duration / 1000) * 60);
    let frame = 0;

    const counterInterval = () => {
      frame++;
      const progress = frame / totalFrames;
      // Ease out quad formula
      const easeProgress = progress * (2 - progress);
      const currentVal = Math.round(easeProgress * end);

      setCount(currentVal);

      if (frame < totalFrames) {
        requestAnimationFrame(counterInterval);
      } else {
        setCount(end);
      }
    };

    requestAnimationFrame(counterInterval);
  }, [hasStarted, target, duration]);

  // Format big numbers gracefully with thousand commas
  const formatNumber = (num: number) => {
    return num.toLocaleString("es-ES");
  };

  return (
    <span ref={elementRef} className="font-mono font-bold tracking-tight">
      {formatNumber(count)}
      {suffix}
    </span>
  );
}

export default function Stats() {
  const statsList = [
    {
      id: "stat-cap",
      target: 250,
      suffix: "M+ USD",
      label: "Capital Invertido",
      icon: <Coins className="w-6 h-6 text-brand-accent" />,
      text: "Fondos inyectados para el apalancamiento agrícola global."
    },
    {
      id: "stat-ha",
      target: 15000,
      suffix: "",
      label: "Hectáreas Activas",
      icon: <Map className="w-6 h-6 text-brand-accent" />,
      text: "Tierras fértiles gestionadas bajo rigurosa supervisión satelital."
    },
    {
      id: "stat-inv",
      target: 1200,
      suffix: "+",
      label: "Inversionistas Satisfechos",
      icon: <Users className="w-6 h-6 text-brand-accent" />,
      text: "Hombres y mujeres diversificando de forma segura su patrimonio."
    },
    {
      id: "stat-yield",
      target: 18,
      suffix: "% Anual",
      label: "Rendimiento Promedio",
      icon: <TrendingUp className="w-6 h-6 text-brand-accent" />,
      text: "Retorno neto anual histórico de nuestras cosechas premium."
    }
  ];

  return (
    <section className="relative bg-brand-dark py-20 text-white overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-brand-light/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-brand-accent/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {statsList.map((stat, idx) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="bg-white/5 border border-white/10 p-6 rounded-2xl flex flex-col justify-between hover:bg-white/10 transition-colors duration-300"
            >
              <div className="space-y-4">
                <div className="bg-brand-medium p-3 rounded-xl w-fit">
                  {stat.icon}
                </div>
                <div className="space-y-1">
                  <div className="text-3xl sm:text-4xl font-display font-semibold text-white">
                    <Counter target={stat.target} suffix={stat.suffix} />
                  </div>
                  <h4 className="text-brand-accent text-sm font-semibold tracking-wider font-display uppercase">
                    {stat.label}
                  </h4>
                </div>
              </div>
              <p className="text-slate-400 text-xs mt-4 leading-relaxed font-sans">
                {stat.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
