import React from 'react';
import { Layout } from '../../components/layout/Layout';
import { Button } from '../../components/ui/Button';
import { aboutData } from '../../data/about';

export const About: React.FC = () => {
  const { hero, story, values, team } = aboutData;

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-white body-mesh">
        <div className="max-w-4xl mx-auto text-center px-4">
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
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="primary" size="lg">Jetzt entdecken</Button>
            <Button variant="outline" size="lg">Unsere Vision</Button>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-8">{story.title}</h2>
              <div className="space-y-6 text-slate-600 leading-relaxed text-lg">
                {story.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-slate-100 bg-slate-100 group">
                <div className="absolute inset-0 bg-gradient-to-tr from-filio-primary/20 to-transparent z-10"></div>
                <div className="w-full h-full bg-slate-200 animate-pulse"></div>
                {/* Image placeholder behavior */}
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-filio-accent rounded-full -z-10 animate-blob"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900">Unsere Werte</h2>
            <p className="text-slate-500 mt-2">Das Fundament, auf dem wir Filio bauen.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-filio-accent/30 text-filio-secondary rounded-xl flex items-center justify-center mb-6">
                  <span className="material-symbols-outlined">{value.icon}</span>
                </div>
                <h3 className="font-bold text-xl text-slate-900 mb-3">{value.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12 items-start">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">{team.title}</h2>
              <p className="text-slate-600">{team.subtitle}</p>
            </div>
            <div className="lg:col-span-2 grid sm:grid-cols-2 gap-8">
              {team.members.map((member, index) => (
                <div key={index} className="group">
                  <div className="aspect-square overflow-hidden rounded-2xl bg-slate-100 mb-6 border border-slate-100 relative">
                     <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                     <div className="w-full h-full bg-slate-200"></div>
                  </div>
                  <h4 className="font-bold text-xl text-slate-900">{member.name}</h4>
                  <p className="text-filio-primary text-sm font-medium mb-3">{member.role}</p>
                  <p className="text-slate-500 text-sm leading-relaxed">{member.bio}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};
