
import React from 'react';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({ title, subtitle }) => {
  return (
    <div className="mb-12">
      <div className="flex items-center gap-4 mb-2">
        <div className="h-px w-12 bg-emerald-500/50"></div>
        <span className="mono text-sm uppercase tracking-widest text-emerald-400">Section</span>
      </div>
      <h2 className="text-3xl md:text-4xl font-bold mb-4">{title}</h2>
      {subtitle && <p className="text-slate-400 max-w-2xl text-lg">{subtitle}</p>}
    </div>
  );
};
