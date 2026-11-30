import React from 'react';
import { Icon } from './Icons';

const PROBLEM_POINTS = [
  {
    stat: '+4 horas',
    title: 'Sobreexposición diaria',
    desc: 'Muchos niños y niñas pasan más de 4 horas al día frente a pantallas de ocio, superando hasta 3 veces el límite recomendado por la OMS.',
    icon: 'clock',
    accent: 'bg-rose-50 text-rose-600 border-rose-200',
  },
  {
    stat: '-88%',
    title: 'Alteración del sueño infantil',
    desc: 'La luz azul de tablets y celulares antes de dormir frena la melatonina, provocando insomnio, cansancio escolar e irritabilidad.',
    icon: 'moon',
    accent: 'bg-amber-50 text-amber-600 border-amber-200',
  },
  {
    stat: '1 de cada 3',
    title: 'Menos juego real y movimiento',
    desc: 'El entretenimiento pasivo con videos rápidos reemplaza el juego físico, la lectura y la socialización cara a cara.',
    icon: 'brain',
    accent: 'bg-indigo-50 text-indigo-600 border-indigo-200',
  },
  {
    stat: 'Algoritmos',
    title: 'Pérdida de autocontrol',
    desc: 'Las plataformas están diseñadas para captar la atención infantil sin pausas, generando berrinches y frustración al apagar el dispositivo.',
    icon: 'alert',
    accent: 'bg-coral-50 text-coral-600 border-coral-200',
  },
];

export const ProblemSection = () => {
  return (
    <section id="problematica" className="py-16 md:py-20 bg-slate-50 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-xs sm:text-sm font-bold uppercase tracking-wider mb-4">
            <Icon name="alert" className="w-4 h-4 text-rose-600" />
            La Problemática
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-navy-900 tracking-tight">
            ¿Por qué es urgente actuar hoy?
          </h2>
          <p className="mt-4 text-slate-600 text-base sm:text-lg leading-relaxed">
            La tecnología no es mala por sí sola, pero el <strong>uso excesivo y sin límites en la infancia</strong> está afectando la salud física, el descanso, la atención y la convivencia familiar.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROBLEM_POINTS.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-11 h-11 rounded-2xl border flex items-center justify-center ${item.accent}`}>
                    <Icon name={item.icon} className="w-5 h-5" />
                  </div>
                  <span className="font-display font-extrabold text-xl text-navy-900">
                    {item.stat}
                  </span>
                </div>
                <h3 className="font-display font-bold text-lg text-navy-950 mb-2">
                  {item.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 bg-navy-900 text-white rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-lg">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-brand-500/20 text-brand-400 flex items-center justify-center shrink-0">
              <Icon name="shield" className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-display font-bold text-lg sm:text-xl text-white">
                Nuestra solución: educación digital con equilibrio
              </h3>
              <p className="text-slate-300 text-sm mt-1 leading-relaxed">
                No se trata de prohibir la tecnología, sino de enseñar a niños y familias a usarla con límites claros, creatividad y hábitos saludables.
              </p>
            </div>
          </div>
          <a
            href="#calculadora"
            className="w-full md:w-auto px-6 py-3.5 rounded-2xl bg-brand-500 hover:bg-brand-400 text-navy-950 font-extrabold text-sm text-center shrink-0 transition-colors"
          >
            Evaluar mi caso ahora
          </a>
        </div>
      </div>
    </section>
  );
};

