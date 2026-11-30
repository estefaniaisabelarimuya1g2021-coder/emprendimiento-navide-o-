import React, { useState } from 'react';
import { BOREDOM_BUSTER_IDEAS } from '../data/content';
import { Icon } from './Icons';

export const BoredomBuster = () => {
  const [selectedIdea, setSelectedIdea] = useState(BOREDOM_BUSTER_IDEAS[0]);
  const [isSpinning, setIsSpinning] = useState(false);

  const getRandomIdea = () => {
    setIsSpinning(true);
    let counter = 0;
    const interval = setInterval(() => {
      const randomIndex = Math.floor(Math.random() * BOREDOM_BUSTER_IDEAS.length);
      setSelectedIdea(BOREDOM_BUSTER_IDEAS[randomIndex]);
      counter++;
      if (counter > 8) {
        clearInterval(interval);
        setIsSpinning(false);
      }
    }, 90);
  };

  return (
    <section id="antidoto" className="py-16 md:py-24 bg-gradient-to-b from-slate-900 to-navy-950 text-white relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Encabezado */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-brand-400 text-xs sm:text-sm font-bold uppercase tracking-wider mb-4 backdrop-blur-sm">
            <Icon name="dice" className="w-4 h-4 text-brand-400" />
            El Antídoto del Aburrimiento
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight">
            ¿Aburrido sin internet? <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-amber-300">
              ¡Gira la ruleta de aventuras reales!
            </span>
          </h2>
          <p className="mt-4 text-slate-300 text-sm sm:text-base leading-relaxed">
            El aburrimiento es la chispa de la creatividad infantil. En lugar de encender una tablet, pulsa el botón y descubre una misión real para hoy.
          </p>
        </div>

        {/* Tarjeta de la Misión Aleatoria */}
        <div className="bg-slate-800/90 border border-white/15 rounded-3xl p-8 sm:p-12 max-w-2xl mx-auto text-center shadow-2xl backdrop-blur-md relative overflow-hidden">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-500/20 text-brand-300 text-xs font-bold uppercase tracking-wider mb-6">
            <Icon name="sparkles" className="w-3.5 h-3.5" />
            Categoría: {selectedIdea.category}
          </div>

          <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-brand-400 to-teal-600 flex items-center justify-center text-navy-950 mx-auto mb-6 shadow-xl transform transition-transform duration-300 hover:rotate-6">
            <Icon name={selectedIdea.icon} className="w-10 h-10" />
          </div>

          <h3 className="font-display font-bold text-2xl sm:text-3xl text-white mb-3">
            {selectedIdea.title}
          </h3>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-md mx-auto mb-8">
            {selectedIdea.desc}
          </p>

          <button
            onClick={getRandomIdea}
            disabled={isSpinning}
            className="px-8 py-4 rounded-2xl bg-gradient-to-r from-brand-500 to-teal-500 hover:from-brand-400 hover:to-teal-400 text-navy-950 font-extrabold text-base shadow-lg shadow-brand-500/30 flex items-center justify-center gap-3 mx-auto transition-all active:scale-95 disabled:opacity-50"
          >
            <Icon name="refresh" className={`w-5 h-5 ${isSpinning ? 'animate-spin' : ''}`} />
            <span>{isSpinning ? 'Buscando aventura...' : '¡Dame otra misión sin pantalla!'}</span>
          </button>

        </div>

      </div>
    </section>
  );
};

