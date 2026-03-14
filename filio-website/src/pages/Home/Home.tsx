import React from 'react';
import { Layout } from '../../components/layout/Layout';
import { Hero } from './Hero';
import { FeatureCard } from '../../components/ui/FeatureCard';
import { PricingCard } from '../../components/ui/PricingCard';
import { Button } from '../../components/ui/Button';
import { homeData } from '../../data/home';
import dashboardImg from '../../assets/dashboard-mockup.png';

export const Home: React.FC = () => {
  const { features, pricing, testimonials } = homeData;

  return (
    <Layout>
      {/* Hero Section */}
      <Hero />

      {/* Features Overview */}
      <section id="features" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6">
              Features für Profis und Privat
            </h2>
            <p className="text-slate-500 text-lg max-w-2xl mx-auto">
              Smarte Tools, die dir helfen, Ordnung in dein digitales Leben zu bringen.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <FeatureCard key={index} {...feature} />
            ))}
          </div>
        </div>
      </section>

      {/* Product Showcase */}
      <section className="py-24 bg-filio-primary text-white overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-10 left-10 w-64 h-64 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-filio-accent rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-8 tracking-tight">
            Alles im Griff – auf einen Blick
          </h2>
          <p className="text-filio-accent/80 text-lg max-w-2xl mx-auto mb-16 leading-relaxed">
            Die Benutzeroberfläche ist so intuitiv gestaltet, dass du keine Anleitung brauchst. 
            Verwalte all deine Dokumente zentral in einer wunderschönen Umgebung.
          </p>
          <div className="relative max-w-5xl mx-auto group">
            <div className="absolute -inset-1 bg-gradient-to-r from-filio-secondary to-filio-accent rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10 glass-card">
              <img 
                src={dashboardImg} 
                alt="Filio Dashboard UI" 
                className="w-full h-auto transform group-hover:scale-[1.01] transition-transform duration-700" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {testimonials.map((t, i) => (
              <div key={i} className="p-10 rounded-3xl bg-white shadow-sm border border-slate-100 flex flex-col justify-between">
                <div className="mb-8">
                  <div className="flex gap-1 text-amber-400 mb-6">
                    {[...Array(t.rating)].map((_, idx) => (
                      <span key={idx} className="material-symbols-outlined fill-1">star</span>
                    ))}
                  </div>
                  <p className="text-xl text-slate-700 font-medium italic leading-relaxed">
                    "{t.quote}"
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-slate-200 to-slate-300 border-2 border-white shadow-sm"></div>
                  <div>
                    <p className="font-bold text-slate-900">{t.author}</p>
                    <p className="text-sm text-slate-500">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-4">
              Einfache Preise für jeden Bedarf
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {pricing.map((plan, index) => (
              <PricingCard key={index} {...plan} />
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 btn-gradient -z-10"></div>
        <div className="max-w-4xl mx-auto px-4 text-center text-white relative z-10">
          <h2 className="text-4xl md:text-6xl font-extrabold mb-8 tracking-tight leading-tight">
            Bereit für ein <br /> papierloses Leben?
          </h2>
          <p className="text-filio-accent text-xl mb-12 opacity-90 max-w-xl mx-auto">
            Schließe dich hunderten von Nutzern an, die bereits Zeit und Nerven sparen.
          </p>
          <Button variant="outline" size="lg" className="bg-white text-filio-primary hover:bg-filio-accent transition-all px-12 py-5 text-xl font-bold rounded-2xl shadow-2xl border-none">
            Jetzt kostenlos testen
          </Button>
          <p className="mt-8 text-sm opacity-60">Keine Kreditkarte erforderlich. Jederzeit kündbar.</p>
        </div>
      </section>
    </Layout>
  );
};
