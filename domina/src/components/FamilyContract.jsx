import React, { useState } from 'react';
import { CONTRACT_PRESET_RULES } from '../data/content';
import { Icon } from './Icons';

export const FamilyContract = () => {
  const [familyName, setFamilyName] = useState('Familia Pérez García');
  const [kidName, setKidName] = useState('Mateo');
  const [selectedRules, setSelectedRules] = useState(
    CONTRACT_PRESET_RULES.map(r => r.id)
  );
  const [customRule, setCustomRule] = useState('');
  const [extraRules, setExtraRules] = useState([]);

  const toggleRule = (id) => {
    setSelectedRules(prev =>
      prev.includes(id) ? prev.filter(r => r !== id) : [...prev, id]
    );
  };

  const handleAddCustomRule = (e) => {
    e.preventDefault();
    if (!customRule.trim()) return;
    const newRule = {
      id: `custom-${Date.now()}`,
      text: customRule.trim(),
      icon: 'sparkles'
    };
    setExtraRules(prev => [...prev, newRule]);
    setSelectedRules(prev => [...prev, newRule.id]);
    setCustomRule('');
  };

  const handlePrint = () => {
    window.print();
  };

  const allRules = [...CONTRACT_PRESET_RULES, ...extraRules];

  return (
    <section id="pacto" className="py-16 md:py-24 bg-white relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Encabezado */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-brand-50 border border-brand-200 text-brand-700 text-xs sm:text-sm font-bold uppercase tracking-wider mb-4">
            <Icon name="shield" className="w-4 h-4 text-brand-600" />
            Herramienta Práctica para el Hogar
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-navy-900 tracking-tight">
            Pacto Digital Familiar
          </h2>
          <p className="mt-4 text-slate-600 text-base sm:text-lg leading-relaxed">
            Las reglas claras dan tranquilidad. Personaliza este acuerdo entre padres e hijos, fírmenlo juntos y péguenlo en la nevera o el área de estudio.
          </p>
        </div>

        {/* Formulario y Configuración */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          
          <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-7 space-y-6">
            <h3 className="font-display font-bold text-lg text-navy-950 flex items-center gap-2">
              <Icon name="users" className="w-5 h-5 text-brand-600" />
              1. Datos del Acuerdo
            </h3>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                Nombre de la Familia
              </label>
              <input
                type="text"
                value={familyName}
                onChange={(e) => setFamilyName(e.target.value)}
                placeholder="Ej. Familia Rodríguez"
                className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-300 text-sm focus:outline-none focus:border-brand-500 font-semibold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                Nombre del Niño o Niña
              </label>
              <input
                type="text"
                value={kidName}
                onChange={(e) => setKidName(e.target.value)}
                placeholder="Ej. Sofía"
                className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-300 text-sm focus:outline-none focus:border-brand-500 font-semibold"
              />
            </div>

            <form onSubmit={handleAddCustomRule} className="pt-2 border-t border-slate-200">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                Agregar una regla propia:
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={customRule}
                  onChange={(e) => setCustomRule(e.target.value)}
                  placeholder="Ej. Los domingos jugamos en el parque..."
                  className="flex-1 px-3 py-2 rounded-xl bg-white border border-slate-300 text-xs focus:outline-none focus:border-brand-500"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-navy-900 text-white font-bold text-xs hover:bg-navy-800 transition-colors"
                >
                  Agregar
                </button>
              </div>
            </form>

            <button
              onClick={handlePrint}
              className="w-full py-3.5 rounded-2xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
            >
              <Icon name="printer" className="w-4 h-4" />
              Imprimir o Guardar en PDF
            </button>
          </div>

          {/* Selector de Reglas */}
          <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-7">
            <h3 className="font-display font-bold text-lg text-navy-950 mb-4 flex items-center gap-2">
              <Icon name="check" className="w-5 h-5 text-brand-600" />
              2. Elige los acuerdos que aplicarán:
            </h3>

            <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
              {allRules.map((rule) => {
                const isChecked = selectedRules.includes(rule.id);
                return (
                  <label
                    key={rule.id}
                    className={`flex items-start gap-3 p-3.5 rounded-2xl border cursor-pointer transition-all ${
                      isChecked
                        ? 'bg-white border-brand-500 shadow-xs'
                        : 'bg-white/60 border-slate-200 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => toggleRule(rule.id)}
                      className="mt-1 w-4 h-4 rounded text-brand-600 focus:ring-brand-500 cursor-pointer"
                    />
                    <span className="text-xs sm:text-sm font-semibold text-slate-800 leading-snug">
                      {rule.text}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

        </div>

        {/* Certificado Imprimible / Vista Previa */}
        <div
          id="printable-contract"
          className="bg-amber-50/50 border-4 border-dashed border-amber-300 rounded-3xl p-8 sm:p-12 shadow-sm text-slate-800 relative overflow-hidden"
        >
          {/* Sello de agua decorativo */}
          <div className="absolute right-6 top-6 opacity-10 pointer-events-none">
            <Icon name="shield" className="w-48 h-48 text-navy-900" />
          </div>

          <div className="text-center pb-6 border-b-2 border-amber-200/80 mb-8">
            <div className="w-14 h-14 rounded-2xl bg-brand-500 text-white flex items-center justify-center mx-auto mb-3 shadow-md">
              <Icon name="shield" className="w-8 h-8" />
            </div>
            <h3 className="font-display font-black text-2xl sm:text-3xl text-navy-950 uppercase tracking-wide">
              Pacto de Honor Digital
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 font-medium italic">
              "Domina la tecnología, no dejes que ella te domine a ti"
            </p>
          </div>

          <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-6">
            Nosotros, los miembros de la <strong>{familyName || 'Familia'}</strong>, junto con <strong>{kidName || 'nuestro hijo/a'}</strong>, nos comprometemos a usar las pantallas como una herramienta mágica para aprender y crear, cuidando siempre nuestro cuerpo, sueño y tiempo en familia.
          </p>

          <div className="space-y-3 mb-10">
            <h4 className="text-xs font-bold uppercase tracking-wider text-navy-900">
              Nuestros 5 Compromisos de Oro:
            </h4>
            <div className="grid grid-cols-1 gap-2.5">
              {allRules
                .filter(r => selectedRules.includes(r.id))
                .slice(0, 7)
                .map((r, i) => (
                  <div key={r.id} className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-800 bg-white/70 p-2.5 rounded-xl border border-amber-200">
                    <span className="w-5 h-5 rounded-full bg-brand-500 text-white flex items-center justify-center text-[10px] font-extrabold shrink-0">
                      {i + 1}
                    </span>
                    <span className="font-medium">{r.text}</span>
                  </div>
                ))}
            </div>
          </div>

          {/* Firmas */}
          <div className="pt-8 border-t-2 border-amber-200/80 grid grid-cols-2 gap-8 text-center">
            <div>
              <div className="h-14 border-b-2 border-slate-400 mb-2 flex items-end justify-center font-cursive text-slate-500 italic text-sm">
                Firma de los Padres / Tutores
              </div>
              <span className="text-xs font-bold uppercase text-slate-600">Padres / Tutores</span>
            </div>
            <div>
              <div className="h-14 border-b-2 border-slate-400 mb-2 flex items-end justify-center font-cursive text-slate-500 italic text-sm">
                Firma del Guardián Digital
              </div>
              <span className="text-xs font-bold uppercase text-slate-600">{kidName || 'Niño/a'}</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

