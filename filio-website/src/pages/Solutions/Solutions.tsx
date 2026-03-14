import React from 'react';
import { Layout } from '../../components/layout/Layout';
import { Button } from '../../components/ui/Button';
import { solutionsData } from '../../data/solutions';

export const Solutions: React.FC = () => {
  const { hero, categories, details, datev } = solutionsData;

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-white body-mesh text-center">
        <div className="max-w-4xl mx-auto px-4">
          <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest text-filio-secondary uppercase bg-filio-accent/30 rounded-full border border-filio-accent/20">
            {hero.badge}
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-6 tracking-tight">
            {hero.title.split(' ').slice(0, -1).join(' ')}{' '}
            <span className="text-filio-primary">{hero.title.split(' ').pop()}</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed max-w-2xl mx-auto">
            {hero.subtitle}
          </p>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-12 bg-white px-4 -mt-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 lg:gap-6">
            {categories.map((cat, i) => (
              <a 
                key={i} 
                href={`#${cat.id}`}
                className="flex flex-col items-center p-6 bg-white rounded-2xl border border-slate-100 text-center hover:shadow-xl hover:-translate-y-1 transition-all group"
              >
                <div className="w-12 h-12 mb-4 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 group-hover:bg-filio-secondary group-hover:text-white transition-colors">
                  <span className="material-symbols-outlined">{cat.icon}</span>
                </div>
                <span className="font-bold text-slate-900">{cat.label}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Details Sections */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 space-y-32">
          {details.map((detail, idx) => (
            <div key={idx} id={detail.id} className={`grid lg:grid-cols-2 gap-16 items-center ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
              <div className={idx % 2 !== 0 ? 'lg:order-last' : ''}>
                <h2 className="text-3xl font-bold text-slate-900 mb-6">{detail.title}</h2>
                <div className="space-y-6">
                  <div className="bg-white p-6 rounded-2xl border-l-4 border-filio-primary shadow-sm">
                    <h4 className="font-bold text-filio-primary mb-2 italic">Das Problem:</h4>
                    <p className="text-slate-600">{detail.problem}</p>
                  </div>
                  <div className="space-y-4">
                    {detail.features.map((f, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <div className="mt-1 bg-filio-accent/30 p-1 rounded-full text-filio-secondary">
                          <span className="material-symbols-outlined text-sm">check</span>
                        </div>
                        <p className="text-slate-700"><strong>{f.title}:</strong> {f.description}</p>
                      </div>
                    ))}
                  </div>
                  <div className="pt-6">
                    <div className="inline-flex items-center gap-2 mb-6 bg-slate-200/50 px-4 py-1.5 rounded-full text-sm font-bold text-slate-600">
                      Empfohlener Tarif: <span className="text-filio-primary">{detail.recommendedPlan}</span>
                    </div>
                    <Button variant="primary" size="lg">{detail.cta}</Button>
                  </div>
                </div>
              </div>
              <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl bg-white border border-slate-100 group">
                <div className="absolute inset-0 bg-gradient-to-br from-filio-primary/5 to-transparent"></div>
                <div className="w-full h-full bg-slate-100 flex items-center justify-center text-slate-300">
                   <span className="material-symbols-outlined text-6xl">image</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* DATEV Comparison Section */}
      <section className="py-24 bg-white px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">{datev.title}</h2>
            <p className="text-slate-500 max-w-2xl mx-auto italic">{datev.subtitle}</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-100">
              <thead>
                <tr className="btn-gradient text-white">
                  <th className="p-8 font-bold text-lg">Dein Alltag mit Filio</th>
                  <th className="p-8 font-bold text-lg">Der Export für DATEV</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {datev.table.map((row, i) => (
                  <tr key={i} className="hover:bg-slate-50 transition-colors">
                    <td className="p-8">
                       <div className="flex gap-4">
                         <div className="text-filio-secondary bg-filio-accent/30 p-2 rounded-lg h-fit font-bold">{i + 1}</div>
                         <div>
                           <span className="font-bold block text-slate-900 mb-1">{row.filio.title}</span>
                           <span className="text-sm text-slate-500">{row.filio.desc}</span>
                         </div>
                       </div>
                    </td>
                    <td className="p-8">
                       <div className="flex gap-4">
                         <div className="text-blue-600 bg-blue-50 p-2 rounded-lg h-fit font-bold">{String.fromCharCode(65 + i)}</div>
                         <div>
                           <span className="font-bold block text-slate-900 mb-1">{row.datev.title}</span>
                           <span className="text-sm text-slate-500">{row.datev.desc}</span>
                         </div>
                       </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="relative bg-filio-primary rounded-[3rem] p-12 lg:p-20 text-center text-white overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-96 h-96 bg-filio-secondary/20 rounded-full blur-[100px] -mr-48 -mt-48"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-filio-accent/10 rounded-full blur-[100px] -ml-48 -mb-48"></div>
            
            <div className="relative z-10">
              <h2 className="text-3xl md:text-5xl font-extrabold mb-8 tracking-tight">Bereit für eine neue Ordnung?</h2>
              <p className="text-xl text-filio-accent/80 mb-12 max-w-2xl mx-auto">Schließe dich über 500.000 Nutzern an, die ihre Dokumente bereits mit Filio automatisieren.</p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                <Button variant="outline" size="lg" className="bg-white text-filio-primary hover:bg-filio-accent transition-all px-12 py-5 text-xl font-bold rounded-2xl shadow-2xl border-none">
                  Kostenlos testen
                </Button>
                <span className="text-sm text-filio-accent/60 italic">Keine Kreditkarte erforderlich. 14 Tage kostenlos.</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};
