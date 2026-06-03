/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import InvestmentOpportunities from "./components/InvestmentOpportunities";
import Stats from "./components/Stats";
import Benefits from "./components/Benefits";
import Testimonials from "./components/Testimonials";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Premium Agriculture Navigation */}
      <Header />

      {/* Main Single Page Sections */}
      <main className="flex-grow">
        {/* Hero Section */}
        <Hero />

        {/* About the Company */}
        <About />

        {/* Statistics Metric Counters */}
        <Stats />

        {/* Investment Options and active investment projects */}
        <InvestmentOpportunities />

        {/* Investor Partner benefits */}
        <Benefits />

        {/* Auto Carousel Testimonial sliding views */}
        <Testimonials />

        {/* Validation Form */}
        <ContactForm />
      </main>

      {/* Footer info panels */}
      <Footer />
    </div>
  );
}
