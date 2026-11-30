import React, { useState } from 'react';
import { AGE_GUIDELINES, WARNING_SIGNS } from '../data/content';
import { Icon } from './Icons';

export const AgeGuidelines = () => {
  const [activeTab, setActiveTab] = useState('0-2');

  const selectedData = AGE_GUIDELINES.find(g => g.id === activeTab) || AGE_GUIDELINES[0];

  return (
    <section id="guias-salud" className="py-16 md:py-24 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Encabezado */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-brand-50 border border-brand-200 text-brand-700 text-xs sm:text-sm font-bold uppercase tracking-wider mb-4">
            <Icon name="book" className="w-4 h-4 text-brand-600" />
            Evidencia Pediátrica
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-navy-900 tracking-tight">
            Guía Médica por Edades
          </h2>
          <p className="mt-4 text-slate-600 text-base sm:text-lg leading-relaxed">
            El cerebro infantil cambia a una velocidad vertiginosa. Lo que es inofensivo para un adolescente de 15 años puede alterar el desarrollo neurológico de un niño de 3 años.
          </p>
        </div>

        {/* Pestañas por edad */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {AGE_GUIDELINES.map((guide) => (
            <button
              key={guide.id}
              onClick={() => setActiveTab(guide.id)}
              className={`px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all border ${
                activeTab === guide.id
                  ? 'bg-navy-900 text-white border-navy-900 shadow-md scale-105'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
              }`}
            >
              Etapa: {guide.range}
            </button>
          ))}
        </div>

        {/* Tarjeta detallada de la etapa */}
        <div className="bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-10 shadow-lg mb-20 max-w-4xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
            <div>
              <span className="text-xs uppercase tracking-wider font-extrabold text-brand-600 block">
                Pauta Oficial Recomendada
              </span>
              <h3 className="font-display font-bold text-2xl text-navy-950 mt-1">
                {selectedData.title}
              </h3>
            </div>
            <div className="px-4 py-2 rounded-xl bg-slate-100 text-navy-900 text-sm font-bold shrink-0">
              Máx. {selectedData.maxHours} hrs/día
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-6">
            <div>
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-1.5">
                <Icon name="sparkles" className="w-4 h-4 text-brand-600" />
                Recomendación Pediátrica:
              </h4>
              <p className="text-sm text-slate-700 leading-relaxed">
                {selectedData.recommendation}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-1.5">
                <Icon name="brain" className="w-4 h-4 text-brand-600" />
                Impacto en el Desarrollo Cerebral:
              </h4>
              <p className="text-sm text-slate-700 leading-relaxed">
                {selectedData.scientificFact}
              </p>
            </div>
          </div>

          <div className="bg-brand-50/60 rounded-2xl p-5 border border-brand-100">
            <h4 className="text-xs font-extrabold text-brand-900 uppercase tracking-wider mb-3">
              Hábitos de Oro para esta Etapa:
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {selectedData.healthyHabits.map((habit, i) => (
                <div key={i} className="flex items-start gap-2 text-xs text-brand-950 font-medium bg-white p-3 rounded-xl border border-brand-200/60">
                  <span className="text-brand-600 font-bold">✓</span>
                  <span>{habit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 6 Señales de Alarma */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-coral-500 font-bold uppercase tracking-widest text-xs">
              Prevención Temprana
            </span>
            <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-navy-950 mt-1">
              6 Señales de Alarma de Sobreexposición
            </h3>
            <p className="text-slate-600 text-sm mt-2">
              Si reconoces 3 o más de estas conductas en tu hijo/a, es momento de intervenir y regular los hábitos digitales.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {WARNING_SIGNS.map((sign, idx) => (
              <div
                key={idx}
                className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-coral-50 text-coral-500 flex items-center justify-center mb-4">
                    <Icon name={sign.icon} className="w-5 h-5" />
                  </div>
                  <h4 className="font-display font-bold text-base text-navy-950 mb-2">
                    {sign.title}
                  </h4>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                    {sign.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

