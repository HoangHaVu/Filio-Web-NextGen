import React, { useState } from 'react';
import { Layout } from '../../components/layout/Layout';
import { Button } from '../../components/ui/Button';
import { pricingData } from '../../data/pricing';

export const Pricing: React.FC = () => {
  const { hero, plans, comparison } = pricingData;
  const [isYearly, setIsYearly] = useState(false);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-white body-mesh text-center">
        <div className="max-w-4xl mx-auto px-4">
          <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest text-filio-secondary uppercase bg-filio-accent/30 rounded-full border border-filio-accent/20">
            {hero.badge}
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-6 tracking-tight">
            Transparent. Fair. <span className="text-filio-primary">Kein Kleingedrucktes.</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed max-w-2xl mx-auto">
            {hero.subtitle}
          </p>

          {/* Toggle */}
          <div className="flex items-center justify-center gap-4 mb-4">
            <span className={`text-sm font-medium ${!isYearly ? 'text-slate-900' : 'text-slate-500'}`}>Monatlich</span>
            <button 
              onClick={() => setIsYearly(!isYearly)}
              className="relative inline-flex h-6 w-12 items-center rounded-full bg-slate-200 transition-colors focus:outline-none"
            >
              <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${isYearly ? 'translate-x-7' : 'translate-x-1'}`} />
            </button>
            <span className={`text-sm font-medium ${isYearly ? 'text-slate-900' : 'text-slate-500'}`}>Jährlich</span>
            <span className="bg-filio-accent/30 text-filio-secondary text-xs font-bold px-2 py-1 rounded-full">-20% Rabatt</span>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="max-w-7xl mx-auto px-4 pb-24 -mt-12">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {plans.map((plan, idx) => (
            <div 
              key={idx} 
              className={`p-8 rounded-[2rem] border transition-all duration-300 flex flex-col ${
                plan.isPopular 
                  ? 'bg-white border-filio-primary shadow-2xl scale-105 z-10' 
                  : plan.isDark 
                  ? 'bg-slate-900 text-white border-slate-800 shadow-xl' 
                  : 'bg-white border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1'
              }`}
            >
              {plan.isPopular && (
                <div className="bg-filio-primary text-white text-[10px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-full w-fit mx-auto -mt-12 mb-8">
                  Beliebt
                </div>
              )}
              <div className="mb-6">
                <h3 className="font-bold text-2xl">{plan.name}</h3>
                <p className={`text-xs mt-1 ${plan.isDark ? 'text-slate-400' : 'text-slate-500'}`}>{plan.subtitle}</p>
              </div>
              <div className="mb-8">
                <span className="text-4xl font-extrabold">
                  {typeof plan.priceMonthly === 'number' 
                    ? `${isYearly ? plan.priceYearly : plan.priceMonthly}€` 
                    : plan.priceMonthly}
                </span>
                {typeof plan.priceMonthly === 'number' && (
                  <span className={`text-sm ml-1 ${plan.isDark ? 'text-slate-400' : 'text-slate-500'}`}>/ Monat</span>
                )}
              </div>
              <ul className="space-y-4 mb-10 text-sm flex-grow">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className={`material-symbols-outlined text-[18px] ${plan.isDark ? 'text-filio-accent' : 'text-filio-primary'}`}>check_circle</span>
                    <span className={plan.isDark ? 'text-slate-300' : 'text-slate-700'}>{feature}</span>
                  </li>
                ))}
              </ul>
              <Button 
                variant={plan.isPopular ? 'primary' : plan.isDark ? 'secondary' : 'outline'} 
                size="md" 
                className="w-full py-4 rounded-xl font-bold"
              >
                {plan.cta}
              </Button>
            </div>
          ))}
        </div>
      </section>

      {/* Comparison Table */}
      <section className="bg-white py-24 px-4 overflow-x-auto">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-slate-900 mb-16">{comparison.title}</h2>
          <table className="w-full min-w-[800px] text-left border-collapse">
            <thead>
              <tr className="border-b-2 border-slate-100">
                <th className="py-6 px-6 font-semibold text-slate-400 uppercase text-xs tracking-wider">Feature</th>
                <th className="py-6 px-6 font-bold text-slate-900">Free</th>
                <th className="py-6 px-6 font-bold text-slate-900">Personal</th>
                <th className="py-6 px-6 font-bold text-slate-900">Starter</th>
                <th className="py-6 px-6 font-bold text-slate-900">Pro</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {comparison.features.map((feature, i) => (
                <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                  <td className="py-6 px-6 font-bold text-slate-700">{feature.name}</td>
                  {feature.values.map((val, j) => (
                    <td key={j} className="py-6 px-6 text-slate-500">
                      {val === 'check' ? (
                        <span className="material-symbols-outlined text-filio-primary text-xl">check_circle</span>
                      ) : val === null ? (
                        <span className="material-symbols-outlined text-slate-200 text-xl">cancel</span>
                      ) : (
                        val
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* FAQ Placeholder / Enterprise CTA */}
      <section className="py-24 px-4 bg-slate-50">
        <div className="max-w-7xl mx-auto">
           <div className="grid lg:grid-cols-2 gap-12">
              <div className="bg-white p-12 rounded-[2.5rem] shadow-xl border border-slate-100">
                 <h2 className="text-3xl font-bold text-slate-900 mb-6">Hast du Fragen?</h2>
                 <p className="text-slate-600 mb-8">Wir helfen dir gerne dabei, den richtigen Plan für dich oder dein Unternehmen zu finden.</p>
                 <Button variant="outline" size="lg" className="px-8 border-2">FAQ ansehen</Button>
              </div>
              <div className="btn-gradient p-12 rounded-[2.5rem] shadow-xl text-white">
                 <h2 className="text-3xl font-bold mb-6">Speziell für Kanzleien</h2>
                 <p className="text-filio-accent/90 mb-8">Arbeitest du in einer Kanzlei oder Steuerberatung? Wir haben spezielle Versionen für Profis.</p>
                 <Button variant="secondary" size="lg" className="px-8 bg-white text-filio-primary border-none">Expertise anfordern</Button>
              </div>
           </div>
        </div>
      </section>
    </Layout>
  );
};
