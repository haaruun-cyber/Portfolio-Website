
import React, { useState, useEffect } from 'react';

export const Terminal: React.FC = () => {
  const [text, setText] = useState('');
  const fullText = '> npx create-portfolio haaruun-hassan\n\nInitializing project...\nStack: MERN & LAMP\nStatus: Open for Internships\nLocation: Software Engineering Student\n\n_';

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) clearInterval(interval);
    }, 40);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="rounded-xl overflow-hidden shadow-2xl border border-slate-800 bg-slate-900/80 backdrop-blur-md">
      <div className="bg-slate-800/50 px-4 py-2 flex items-center gap-2">
        <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
        <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
        <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
        <span className="ml-2 text-xs mono text-slate-500">bash — 80x24</span>
      </div>
      <div className="p-6 mono text-sm md:text-base leading-relaxed text-emerald-400 min-h-[220px]">
        {text.split('\n').map((line, idx) => (
          <div key={idx} className="min-h-[1.5em]">
            {line === '_' ? <span className="inline-block w-2 h-4 bg-emerald-400 cursor-blink"></span> : line}
          </div>
        ))}
      </div>
    </div>
  );
};
