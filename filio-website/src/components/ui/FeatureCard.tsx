import React from 'react';

interface FeatureCardProps {
  title: string;
  description: string;
  icon: string;
}

export const FeatureCard: React.FC<FeatureCardProps> = ({ title, description, icon }) => {
  return (
    <div className="p-8 rounded-2xl border border-slate-100 hover:border-filio-primary/20 hover:shadow-xl transition-all group bg-white">
      <div className="w-12 h-12 rounded-xl bg-filio-accent text-filio-secondary flex items-center justify-center mb-6 group-hover:bg-filio-primary group-hover:text-white transition-colors">
        <span className="material-symbols-outlined text-2xl">{icon}</span>
      </div>
      <h3 className="text-lg font-bold text-slate-900 mb-2">{title}</h3>
      <p className="text-sm text-slate-600 leading-relaxed">{description}</p>
    </div>
  );
};
