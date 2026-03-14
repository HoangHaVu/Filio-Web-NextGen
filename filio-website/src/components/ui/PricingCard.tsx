import React from 'react';
import { Button } from './Button';

interface PricingCardProps {
  name: string;
  price: string;
  period: string;
  features: string[];
  isPopular?: boolean;
}

export const PricingCard: React.FC<PricingCardProps> = ({ name, price, period, features, isPopular }) => {
  return (
    <div className={`p-8 rounded-2xl flex flex-col items-center text-center transition-all ${
      isPopular 
        ? 'border-2 border-filio-accent bg-filio-accent/20 scale-105 shadow-lg' 
        : 'border border-slate-100 bg-white hover:shadow-md'
    }`}>
      <p className={`text-xs font-bold uppercase tracking-widest mb-4 ${
        isPopular ? 'text-filio-secondary' : 'text-slate-400'
      }`}>
        {name}
      </p>
      <div className="text-3xl font-extrabold text-slate-900 mb-6">
        {price} <span className="text-sm font-normal text-slate-400">{period}</span>
      </div>
      <ul className="text-sm text-slate-600 space-y-3 mb-8 flex-1">
        {features.map((feature, index) => (
          <li key={index} className="flex items-center justify-center gap-2">
            <span className="material-symbols-outlined text-filio-secondary text-sm">check</span>
            {feature}
          </li>
        ))}
      </ul>
      <Button variant={isPopular ? 'primary' : 'outline'} className="w-full">
        {price === '0€' ? 'Kostenlos starten' : 'Auswählen'}
      </Button>
    </div>
  );
};
