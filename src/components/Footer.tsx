/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Sprout, Linkedin, Twitter, Facebook, Instagram, Shield, Award, MapPin, Mail, PhoneCall } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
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

  const quickLinks = [
    { label: "Inicio", id: "inicio" },
    { label: "Nosotros", id: "nosotros" },
    { label: "Oportunidades", id: "inversiones" },
    { label: "Proyectos en Curso", id: "proyectos" },
    { label: "Beneficios de Socios", id: "beneficios" },
    { label: "Contacto", id: "contacto" },
  ];

  return (
    <footer className="bg-brand-dark border-t border-white/15 text-slate-400 font-sans">
      {/* Top Footer Widgets */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          
          {/* Column 1 - Brand Info */}
          <div className="md:col-span-5 space-y-6">
            <button
              onClick={() => handleNavClick("inicio")}
              className="flex items-center gap-2 text-white font-display text-2xl font-bold tracking-tight hover:opacity-90 transition-opacity"
            >
              <div className="bg-brand-accent p-1.5 rounded-lg text-brand-dark">
                <Sprout className="w-6 h-6" />
              </div>
              <span>
                Agro<span className="text-brand-accent">Capital</span>
              </span>
            </button>
            <p className="text-sm leading-relaxed text-slate-350 max-w-sm">
              Cosechando rentabilidad y cultivando confianza. AgroCapital es un holding de inversión agrícola que combina activos reales, sostenibilidad y tecnología satelital para asegurar el futuro agroalimentario.
            </p>
            {/* Regulatory seal text to resemble real funds */}
            <div className="flex gap-2 text-[10px] text-slate-500 max-w-sm">
              <Shield className="w-5 h-5 text-brand-accent shrink-0" />
              <span>
                Todas las operaciones de AgroCapital Investments están debidamente respaldadas por el registro de parcelamiento legal y fideicomisos fiduciarios auditados anualmente.
              </span>
            </div>
          </div>

          {/* Column 2 - Navigation Quicklinks */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-white font-display font-bold text-sm tracking-widest uppercase">
              Enlaces Rápidos
            </h4>
            <ul className="space-y-2 text-sm">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => handleNavClick(link.id)}
                    className="hover:text-brand-accent transition-colors cursor-pointer text-left py-0.5"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - Social Channels & Hours */}
          <div className="md:col-span-4 space-y-6">
            <div className="space-y-4">
              <h4 className="text-white font-display font-bold text-sm tracking-widest uppercase">
                Síguenos en Redes
              </h4>
              <div className="flex gap-3">
                <a
                  href="#"
                  className="w-10 h-10 rounded-xl bg-white/5 hover:bg-brand-accent hover:text-brand-dark border border-white/10 text-white flex items-center justify-center transition-all duration-300"
                  aria-label="LinkedIn de AgroCapital"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-xl bg-white/5 hover:bg-brand-accent hover:text-brand-dark border border-white/10 text-white flex items-center justify-center transition-all duration-300"
                  aria-label="Twitter de AgroCapital"
                >
                  <Twitter className="w-4 h-4" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-xl bg-white/5 hover:bg-brand-accent hover:text-brand-dark border border-white/10 text-white flex items-center justify-center transition-all duration-300"
                  aria-label="Facebook de AgroCapital"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-xl bg-white/5 hover:bg-brand-accent hover:text-brand-dark border border-white/10 text-white flex items-center justify-center transition-all duration-300"
                  aria-label="Instagram de AgroCapital"
                >
                  <Instagram className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="space-y-2 text-xs border-t border-white/10 pt-4">
              <span className="text-slate-500 block uppercase tracking-wider font-semibold font-mono">Horarios de Atención</span>
              <p className="text-slate-350 font-sans">Lunes a Viernes: 09:00 AM - 06:00 PM (GMT-5)</p>
              <p className="text-slate-350 font-sans">Sábados: 09:00 AM - 01:00 PM</p>
            </div>
          </div>

        </div>
      </div>

      {/* Under Footer Bottom Bar */}
      <div className="bg-brand-dark/95 border-t border-white/10 text-xs py-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p className="text-slate-500 font-sans">
            &copy; {currentYear} AgroCapital Investments. Todos los derechos reservados. Diseñado con estándares internacionales de accesibilidad.
          </p>
          <div className="flex gap-6 text-slate-500 font-sans">
            <a href="#" className="hover:text-amber-500 transition-colors">Términos de Servicio</a>
            <span>|</span>
            <a href="#" className="hover:text-amber-500 transition-colors">Política de Privacidad</a>
            <span>|</span>
            <a href="#" className="hover:text-amber-500 transition-colors">Mapa del Sitio</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
