/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, Loader2, CheckCircle2, User, FileText } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface FormFields {
  name: string;
  email: string;
  phone: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

export default function ContactForm() {
  const [formData, setFormData] = useState<FormFields>({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const validate = (): boolean => {
    const tempErrors: FormErrors = {};
    let isValid = true;

    // Name check
    if (!formData.name.trim()) {
      tempErrors.name = "Por favor, ingresa tu nombre completo.";
      isValid = false;
    } else if (formData.name.trim().length < 3) {
      tempErrors.name = "El nombre debe tener al menos 3 caracteres.";
      isValid = false;
    }

    // Email check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      tempErrors.email = "El correo electrónico es obligatorio.";
      isValid = false;
    } else if (!emailRegex.test(formData.email.trim())) {
      tempErrors.email = "Por favor, ingresa un formato de correo válido.";
      isValid = false;
    }

    // Optional phone length check
    if (formData.phone.trim() && formData.phone.trim().length < 6) {
      tempErrors.phone = "Por favor, ingresa un número de teléfono válido.";
      isValid = false;
    }

    setErrors(tempErrors);
    return isValid;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    
    // Clear errors as user types
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate server ingestion
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({ name: "", email: "", phone: "", message: "" });
      
      // Clear success banner dynamically after some seconds
      setTimeout(() => {
        setSubmitSuccess(false);
      }, 5000);
    }, 1500);
  };

  return (
    <section id="contacto" className="py-24 bg-brand-dark text-white relative overflow-hidden">
      {/* Decorative backdrop blobs */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-brand-light/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-brand-accent/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Block - General Contact details */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <span className="text-brand-accent text-xs font-bold uppercase tracking-widest font-mono block">
                Comienza Hoy
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white tracking-tight leading-tight">
                ¿Listo para Sembrar tu Futuro Financiero?
              </h2>
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed font-sans">
                Completa el formulario de postulación privada. Uno de nuestros asesores de capital agroindustrial se pondrá en contacto contigo en menos de 24 horas para guiarte en el portafolio disponible.
              </p>
            </div>

            <hr className="border-white/10" />

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-brand-medium p-3.5 rounded-xl border border-white/5 text-brand-accent shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-display font-semibold text-white text-sm">Oficina Central de Fondos</h4>
                  <p className="text-slate-450 text-xs sm:text-sm font-sans mt-0.5">Av. Reforma 123, Ciudad Empresarial</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-brand-medium p-3.5 rounded-xl border border-white/5 text-brand-accent shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-display font-semibold text-white text-sm">Canal Telefónico Directo</h4>
                  <p className="text-slate-450 text-xs sm:text-sm font-sans mt-0.5">+1 800 AGRO CAP (2476_227)</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-brand-medium p-3.5 rounded-xl border border-white/5 text-brand-accent shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-display font-semibold text-white text-sm">Buzón Institucional</h4>
                  <p className="text-slate-450 text-xs sm:text-sm font-sans mt-0.5">inversiones@agrocapital.com</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Block - Interactive contact form */}
          <div className="lg:col-span-7 bg-white/5 border border-white/10 rounded-3xl p-8 sm:p-12 shadow-2xl relative">
            <h3 className="text-2xl font-display font-bold text-white mb-8">
              Solicitud de Información Estratégica
            </h3>

            <AnimatePresence mode="wait">
              {submitSuccess ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-brand-light/20 border border-brand-light/40 text-white rounded-2xl p-8 text-center space-y-4"
                >
                  <div className="bg-brand-light p-3 rounded-full w-fit mx-auto text-white">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="text-xl font-display font-bold">¡Solicitud Procesada con Éxito!</h4>
                  <p className="text-slate-200 text-sm leading-relaxed max-w-md mx-auto font-sans">
                    Muchas gracias por tu interés en AgroCapital Investments. Te hemos asignado el folio de atención <strong className="text-brand-accent font-mono font-bold">AC-2026-{Math.floor(Math.random() * 9000 + 1000)}</strong>. Un asesor privado te enviará el folleto de inversiones y te llamará a la brevedad.
                  </p>
                  <button
                    onClick={() => setSubmitSuccess(false)}
                    className="text-brand-accent hover:text-brand-accent-hover text-xs font-semibold underline mt-2"
                  >
                    Enviar otro mensaje
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  {/* Name field */}
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-xs font-semibold tracking-wider font-mono uppercase text-slate-300 block">
                      Nombre Completo
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                        <User className="w-4 h-4" />
                      </div>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="ej. Alejandro Silva"
                        className={`w-full bg-white/5 border rounded-xl pl-11 pr-4 py-3.5 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:bg-white/10 transition-all ${
                          errors.name ? "border-red-500 focus:ring-red-500/50" : "border-white/15 focus:ring-brand-accent/50"
                        }`}
                      />
                    </div>
                    {errors.name && (
                      <p className="text-red-400 text-xs font-sans flex items-center gap-1">
                        <span>⚠️</span> {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Dual Grid - Email and Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Email field */}
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-xs font-semibold tracking-wider font-mono uppercase text-slate-300 block">
                        Correo Electrónico
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                          <Mail className="w-4 h-4" />
                        </div>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="alejandro@ejemplo.com"
                          className={`w-full bg-white/5 border rounded-xl pl-11 pr-4 py-3.5 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:bg-white/10 transition-all ${
                            errors.email ? "border-red-500 focus:ring-red-500/50" : "border-white/15 focus:ring-brand-accent/50"
                          }`}
                        />
                      </div>
                      {errors.email && (
                        <p className="text-red-400 text-xs font-sans flex items-center gap-1">
                          <span>⚠️</span> {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Phone field */}
                    <div className="space-y-2">
                      <label htmlFor="phone" className="text-xs font-semibold tracking-wider font-mono uppercase text-slate-300 block">
                        Teléfono (Opcional)
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                          <Phone className="w-4 h-4" />
                        </div>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="+56 9 1234 5678"
                          className={`w-full bg-white/5 border rounded-xl pl-11 pr-4 py-3.5 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:bg-white/10 transition-all ${
                            errors.phone ? "border-red-500 focus:ring-red-500/50" : "border-white/15 focus:ring-brand-accent/50"
                          }`}
                        />
                      </div>
                      {errors.phone && (
                        <p className="text-red-400 text-xs font-sans flex items-center gap-1">
                          <span>⚠️</span> {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Message field */}
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-xs font-semibold tracking-wider font-mono uppercase text-slate-300 block">
                      Mensaje Adicional Podgario
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 pt-3.5 pointer-events-none text-slate-400">
                        <FileText className="w-4 h-4" />
                      </div>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="Cuéntanos un poco sobre tus objetivos de inversión, montos de interés, etc..."
                        className="w-full bg-white/5 border border-white/15 rounded-xl pl-11 pr-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-accent/50 focus:bg-white/10 transition-all resize-none"
                      />
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    id="submit-contact-form-btn"
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-brand-accent hover:bg-brand-accent-hover text-brand-dark font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 transform active:scale-95 disabled:scale-100 disabled:opacity-50 cursor-pointer text-base shadow-lg shadow-brand-accent/10"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span>Validando Solicitud...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Enviar Solicitud Financiera</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
