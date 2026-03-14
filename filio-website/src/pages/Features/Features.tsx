import React from 'react';
import { Layout } from '../../components/layout/Layout';
import { FeatureCard } from '../../components/ui/FeatureCard';
import { homeData } from '../../data/home';
import { Button } from '../../components/ui/Button';

export const Features: React.FC = () => {
  const { features } = homeData;

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-white body-mesh text-center">
        <div className="max-w-4xl mx-auto px-4">
          <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest text-filio-secondary uppercase bg-filio-accent/30 rounded-full border border-filio-accent/20">
            FUNKTIONALITÄTEN
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-6 tracking-tight">
            Dein <span className="text-filio-primary">digitales Gehirn</span> für Dokumente.
          </h1>
          <p className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed max-w-2xl mx-auto">
            Wir haben Filio mit modernster KI ausgestattet, damit du dich auf das Wesentliche konzentrieren kannst.
          </p>
        </div>
      </section>

      {/* Main Features Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">
            {features.map((feature, index) => (
              <div key={index} className="group">
                 <div className="w-16 h-16 mb-8 bg-slate-50 rounded-2xl flex items-center justify-center text-filio-secondary group-hover:bg-filio-secondary group-hover:text-white group-hover:shadow-2xl transition-all group-hover:-translate-y-2">
                   <span className="material-symbols-outlined text-3xl">{feature.icon}</span>
                 </div>
                 <h3 className="text-2xl font-bold text-slate-900 mb-4">{feature.title}</h3>
                 <p className="text-slate-600 leading-relaxed text-lg mb-6">{feature.description}</p>
                 <ul className="space-y-3">
                   <li className="flex items-center gap-2 text-sm text-slate-500">
                     <span className="material-symbols-outlined text-filio-primary text-sm">check_circle</span>
                     Vollautomatisch
                   </li>
                   <li className="flex items-center gap-2 text-sm text-slate-500">
                     <span className="material-symbols-outlined text-filio-primary text-sm">check_circle</span>
                     Echtzeit-Synchronisierung
                   </li>
                 </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Integration Showcase */}
      <section className="py-24 bg-slate-900 text-white overflow-hidden relative">
        {/* Background Mesh */}
        <div className="absolute top-0 left-0 w-full h-full hero-mesh opacity-20 pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-8">Arbeitet dort, wo du bereits bist.</h2>
          <p className="text-slate-400 text-xl max-w-2xl mx-auto mb-16 px-4 leading-relaxed">
            Filio verbindet sich mit all deinen existierenden Tools wie E-Mail, Cloud-Speicher und ERP-Systemen.
          </p>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {['Google Drive', 'OneDrive', 'Dropbox', 'Slack', 'DATEV', 'LexOffice', 'Adobe', 'Scanner'].map((tool, i) => (
              <div key={i} className="bg-white/5 backdrop-blur-xl border border-white/10 p-10 rounded-3xl hover:bg-white/10 hover:border-white/20 transition-all group shadow-2xl">
                 <div className="w-16 h-16 mx-auto mb-4 bg-white/10 rounded-2xl flex items-center justify-center opacity-40 group-hover:opacity-100 transition-opacity">
                   <span className="material-symbols-outlined text-3xl">hub</span>
                 </div>
                 <span className="font-bold text-lg opacity-60 group-hover:opacity-100 transition-opacity">{tool}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 px-4 text-center">
         <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-12">Noch mehr Features entdecken?</h2>
         <Button variant="primary" size="lg" className="px-12 py-5 text-xl font-bold rounded-2xl shadow-2xl">Kostenlos starten</Button>
      </section>
    </Layout>
  );
};
