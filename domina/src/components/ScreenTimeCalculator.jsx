import React, { useState } from 'react';
import { AGE_GUIDELINES } from '../data/content';
import { Icon } from './Icons';

export const ScreenTimeCalculator = () => {
  const [selectedAge, setSelectedAge] = useState('6-12');
  const [games, setGames] = useState(1);
  const [videos, setVideos] = useState(1);
  const [tv, setTv] = useState(0.5);
  const [school, setSchool] = useState(1);

  const currentGuideline = AGE_GUIDELINES.find(g => g.id === selectedAge) || AGE_GUIDELINES[2];
  
  // Tiempo de ocio pasivo frente a pantalla (no escolar)
  const totalLeisure = games + videos + tv;
  const maxRecommended = currentGuideline.maxHours;

  let status = 'healthy'; // healthy | warning | danger
  if (totalLeisure > maxRecommended + 1.5) {
    status = 'danger';
  } else if (totalLeisure > maxRecommended) {
    status = 'warning';
  }

  const statusConfig = {
    healthy: {
      title: '¡En Zona Saludable!',
      subtitle: '¡Excelente! Estás dominando la tecnología y reservando tiempo para tu cuerpo, mente y familia.',
      color: 'bg-emerald-500 text-white',
      badgeBg: 'bg-emerald-50 border-emerald-200 text-emerald-800',
      icon: 'check',
      progressColor: 'bg-emerald-500'
    },
    warning: {
      title: '¡Alerta de Equilibrio!',
      subtitle: 'Estás superando el tiempo recomendado por los pediatras. Es momento de compensar con juegos al aire libre.',
      color: 'bg-amber-500 text-white',
      badgeBg: 'bg-amber-50 border-amber-200 text-amber-800',
      icon: 'alert',
      progressColor: 'bg-amber-500'
    },
    danger: {
      title: '¡Sobrecarga Digital Detectada!',
      subtitle: '¡Cuidado! Las pantallas te están quitando horas de sueño, creatividad y conexión real. ¡Toma el control!',
      color: 'bg-rose-500 text-white',
      badgeBg: 'bg-rose-50 border-rose-200 text-rose-800',
      icon: 'alert',
      progressColor: 'bg-rose-500'
    }
  };

  const currentStatus = statusConfig[status];

  return (
    <section id="calculadora" className="py-16 md:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Encabezado */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-brand-50 border border-brand-200 text-brand-700 text-xs sm:text-sm font-bold uppercase tracking-wider mb-4">
            <Icon name="clock" className="w-4 h-4 text-brand-600" />
            El Termómetro de Pantallas
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-navy-900 tracking-tight">
            ¿Quién tiene el control en tu día?
          </h2>
          <p className="mt-4 text-slate-600 text-base sm:text-lg leading-relaxed">
            Basado en las pautas científicas de la <strong>Organización Mundial de la Salud (OMS)</strong> y la <strong>Academia Americana de Pediatría (AAP)</strong>. Ajusta tus horas diarias y descubre tu diagnóstico.
          </p>
        </div>

        {/* Tarjeta interactiva */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Columna Izquierda: Controles y Sliders */}
          <div className="lg:col-span-7 bg-slate-50 border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-sm space-y-7">
            
            {/* 1. Selector de Grupo de Edad */}
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-3 flex items-center gap-2">
                <Icon name="smile" className="w-4 h-4 text-brand-600" />
                1. Selecciona el rango de edad:
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {AGE_GUIDELINES.map((age) => (
                  <button
                    key={age.id}
                    onClick={() => setSelectedAge(age.id)}
                    className={`px-3 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all text-center border ${
                      selectedAge === age.id
                        ? 'bg-navy-900 text-white border-navy-900 shadow-md scale-[1.02]'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-100'
                    }`}
                  >
                    {age.range}
                  </button>
                ))}
              </div>
              <p className="text-xs text-slate-500 mt-2.5 italic">
                * Recomendación oficial: <strong>{currentGuideline.maxHours}h máximo</strong> de ocio al día.
              </p>
            </div>

            {/* 2. Sliders de Tiempo */}
            <div className="space-y-6 pt-4 border-t border-slate-200">
              <label className="block text-sm font-bold text-slate-700 flex items-center gap-2">
                <Icon name="gamepad" className="w-4 h-4 text-brand-600" />
                2. Horas estimadas al día por actividad:
              </label>

              {/* Slider 1: Videojuegos */}
              <div className="bg-white p-4 rounded-2xl border border-slate-200/80">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-semibold text-slate-800 flex items-center gap-2">
                    🎮 Consolas y Videojuegos
                  </span>
                  <span className="font-display font-bold text-base text-navy-900 px-2.5 py-0.5 bg-slate-100 rounded-lg">
                    {games} h
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="6"
                  step="0.5"
                  value={games}
                  onChange={(e) => setGames(parseFloat(e.target.value))}
                  className="w-full accent-brand-600 cursor-pointer"
                />
              </div>

              {/* Slider 2: Redes / TikTok / YouTube */}
              <div className="bg-white p-4 rounded-2xl border border-slate-200/80">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-semibold text-slate-800 flex items-center gap-2">
                    📱 Videos Cortos (YouTube, TikTok, Reels)
                  </span>
                  <span className="font-display font-bold text-base text-navy-900 px-2.5 py-0.5 bg-slate-100 rounded-lg">
                    {videos} h
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="6"
                  step="0.5"
                  value={videos}
                  onChange={(e) => setVideos(parseFloat(e.target.value))}
                  className="w-full accent-brand-600 cursor-pointer"
                />
              </div>

              {/* Slider 3: Televisión / Series */}
              <div className="bg-white p-4 rounded-2xl border border-slate-200/80">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-semibold text-slate-800 flex items-center gap-2">
                    📺 Televisión, Películas y Streaming
                  </span>
                  <span className="font-display font-bold text-base text-navy-900 px-2.5 py-0.5 bg-slate-100 rounded-lg">
                    {tv} h
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="6"
                  step="0.5"
                  value={tv}
                  onChange={(e) => setTv(parseFloat(e.target.value))}
                  className="w-full accent-brand-600 cursor-pointer"
                />
              </div>

              {/* Slider 4: Tareas Escolares (Informativo) */}
              <div className="bg-white p-4 rounded-2xl border border-slate-200/80 opacity-90">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                    💻 Tareas escolares y estudio digital
                  </span>
                  <span className="font-display font-bold text-base text-slate-700 px-2.5 py-0.5 bg-slate-100 rounded-lg">
                    {school} h
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="5"
                  step="0.5"
                  value={school}
                  onChange={(e) => setSchool(parseFloat(e.target.value))}
                  className="w-full accent-blue-600 cursor-pointer"
                />
                <span className="text-[11px] text-slate-400 block mt-1">
                  * Las tareas activas no computan igual que el ocio pasivo, pero requieren descansos visuales.
                </span>
              </div>

            </div>

          </div>

          {/* Columna Derecha: Diagnóstico y Semáforo */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Tarjeta de Resultado */}
            <div className={`rounded-3xl border p-6 sm:p-8 shadow-lg transition-all ${currentStatus.badgeBg}`}>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  Diagnóstico en Tiempo Real
                </span>
                <span className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 shadow-sm ${currentStatus.color}`}>
                  <Icon name={currentStatus.icon} className="w-3.5 h-3.5" />
                  {currentStatus.title}
                </span>
              </div>

              <div className="my-5">
                <div className="flex items-baseline gap-2">
                  <span className="font-display font-extrabold text-5xl sm:text-6xl text-navy-950">
                    {totalLeisure}
                  </span>
                  <span className="text-xl font-bold text-slate-600">horas de ocio digital / día</span>
                </div>
                <div className="mt-3 w-full bg-slate-200 h-3 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-500 rounded-full ${currentStatus.progressColor}`}
                    style={{ width: `${Math.min(100, (totalLeisure / (maxRecommended || 1)) * 50)}%` }}
                  ></div>
                </div>
                <div className="flex justify-between text-xs text-slate-500 mt-2 font-medium">
                  <span>0 hrs</span>
                  <span>Límite OMS: {maxRecommended} hrs</span>
                  <span>6+ hrs</span>
                </div>
              </div>

              <p className="text-sm sm:text-base font-medium leading-relaxed mb-6">
                {currentStatus.subtitle}
              </p>

              {/* Recomendaciones específicas para esta edad */}
              <div className="bg-white/80 rounded-2xl p-4 border border-slate-200 space-y-2.5">
                <h4 className="text-xs font-extrabold text-navy-900 uppercase tracking-wider flex items-center gap-1.5">
                  <Icon name="sparkles" className="w-4 h-4 text-brand-600" />
                  Pautas recomendadas para {currentGuideline.range}:
                </h4>
                <ul className="text-xs sm:text-sm text-slate-700 space-y-2">
                  {currentGuideline.healthyHabits.map((habit, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-brand-600 font-bold">✓</span>
                      <span>{habit}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

            {/* Hecho científico */}
            <div className="bg-navy-900 text-white rounded-3xl p-6 shadow-md border border-navy-800">
              <div className="flex items-center gap-2.5 text-brand-400 font-bold text-sm mb-2">
                <Icon name="brain" className="w-5 h-5" />
                <span>¿Sabías qué? (Dato Médico)</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {currentGuideline.scientificFact}
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

