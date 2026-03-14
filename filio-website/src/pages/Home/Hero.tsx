import React from 'react';
import { Button } from '../../components/ui/Button';
import { homeData } from '../../data/home';

export const Hero: React.FC = () => {
  const { hero } = homeData;

  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-30">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-filio-primary/20 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-filio-secondary/20 rounded-full blur-[120px] animate-pulse delay-700"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-filio-accent/30 text-filio-secondary text-xs font-bold mb-8 animate-fade-in">
          <span className="flex h-2 w-2 rounded-full bg-filio-secondary"></span>
          {hero.badge}
        </div>
        
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 tracking-tight mb-8 leading-[1.1]">
          {hero.title.split(',')[0]}, <br />
          <span className="text-transparent bg-clip-text btn-gradient">
            {hero.title.split(',')[1]}
          </span>
        </h1>
        
        <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-600 mb-12 leading-relaxed">
          {hero.subtitle}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button variant="primary" size="lg" className="w-full sm:w-auto px-10 py-4 text-lg">
            Kostenlos starten
          </Button>
          <Button variant="outline" size="lg" className="w-full sm:w-auto px-10 py-4 text-lg bg-white/50 backdrop-blur-sm">
            Demo ansehen
          </Button>
        </div>

        {/* Platform Indicators */}
        <div className="mt-16 flex flex-wrap justify-center items-center gap-8 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
           <div className="flex items-center gap-2 font-bold text-slate-400">
              <span className="material-symbols-outlined">description</span> Google Drive
           </div>
           <div className="flex items-center gap-2 font-bold text-slate-400">
              <span className="material-symbols-outlined">folder</span> OneDrive
           </div>
           <div className="flex items-center gap-2 font-bold text-slate-400">
              <span className="material-symbols-outlined">cloud</span> Dropbox
           </div>
        </div>
      </div>
    </section>
  );
};
