import React, { useState, useEffect } from 'react';
import { KID_MISSIONS } from '../data/content';
import { Icon } from './Icons';

export const KidMissions = () => {
  const [completedMissions, setCompletedMissions] = useState(() => {
    try {
      const saved = localStorage.getItem('domina_completed_missions');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [points, setPoints] = useState(() => {
    try {
      const saved = localStorage.getItem('domina_guardian_points');
      return saved ? parseInt(saved, 10) : 0;
    } catch {
      return 0;
    }
  });

  const [showCelebration, setShowCelebration] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem('domina_completed_missions', JSON.stringify(completedMissions));
      localStorage.setItem('domina_guardian_points', points.toString());
    } catch (e) {
      console.error(e);
    }
  }, [completedMissions, points]);

  const toggleMission = (mission) => {
    const isAlreadyCompleted = completedMissions.includes(mission.id);

    if (isAlreadyCompleted) {
      setCompletedMissions(prev => prev.filter(id => id !== mission.id));
      setPoints(prev => Math.max(0, prev - mission.points));
    } else {
      setCompletedMissions(prev => [...prev, mission.id]);
      setPoints(prev => prev + mission.points);
      setShowCelebration(true);
      setTimeout(() => setShowCelebration(false), 2500);
    }
  };

  const resetAllMissions = () => {
    if (window.confirm('¿Deseas reiniciar tus misiones de hoy para comenzar un nuevo reto diario?')) {
      setCompletedMissions([]);
      setPoints(0);
    }
  };

  // Cálculo de Rango de Guardián
  let rank = { name: 'Explorador Novato', icon: 'smile', min: 0, next: 100, color: 'text-amber-500 bg-amber-50 border-amber-200' };
  if (points >= 250) {
    rank = { name: 'Maestro Supremo de la Tecnología', icon: 'trophy', min: 250, next: 350, color: 'text-purple-600 bg-purple-50 border-purple-200' };
  } else if (points >= 120) {
    rank = { name: 'Defensor del Mundo Real', icon: 'shield', min: 120, next: 250, color: 'text-brand-600 bg-brand-50 border-brand-200' };
  }

  const progressPercent = Math.min(100, Math.round((points / 310) * 100));

  return (
    <section id="misiones" className="py-16 md:py-24 bg-slate-900 text-white relative overflow-hidden">
      
      {/* Fondo con luces decorativas */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Encabezado */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-brand-400 text-xs sm:text-sm font-bold uppercase tracking-wider mb-4 backdrop-blur-sm">
            <Icon name="gamepad" className="w-4 h-4 text-brand-400" />
            Zona Interactiva Infantil
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight">
            Misiones del <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-teal-300">Guardián Digital</span>
          </h2>
          <p className="mt-4 text-slate-300 text-base sm:text-lg leading-relaxed">
            ¡Demuestra que tú dominas la tecnología y que no eres un esclavo de la pantalla! Cumple retos diarios, suma puntos y sube de rango.
          </p>
        </div>

        {/* Panel de Estado del Guardián */}
        <div className="bg-slate-800/90 border border-white/15 rounded-3xl p-6 sm:p-8 mb-12 backdrop-blur-md shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            
            {/* Rango */}
            <div className="md:col-span-4 flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-500 to-teal-600 flex items-center justify-center text-navy-950 shadow-lg text-2xl font-black">
                <Icon name={rank.icon} className="w-8 h-8 text-navy-950" />
              </div>
              <div>
                <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold block">Tu Rango Actual</span>
                <h3 className="font-display font-bold text-lg sm:text-xl text-white">
                  {rank.name}
                </h3>
              </div>
            </div>

            {/* Puntos y Barra de Progreso */}
            <div className="md:col-span-6 space-y-2">
              <div className="flex justify-between items-baseline text-sm">
                <span className="text-slate-300 font-medium">Progreso de Superpoder:</span>
                <span className="font-display font-extrabold text-brand-400 text-lg">
                  {points} <span className="text-xs text-slate-400 font-normal">/ 310 pts</span>
                </span>
              </div>
              <div className="w-full bg-slate-700 h-3 rounded-full overflow-hidden p-0.5">
                <div
                  className="bg-gradient-to-r from-brand-400 to-teal-400 h-full rounded-full transition-all duration-500 shadow-sm"
                  style={{ width: `${progressPercent}%` }}
                ></div>
              </div>
              <div className="flex justify-between text-[11px] text-slate-400">
                <span>{completedMissions.length} de {KID_MISSIONS.length} misiones cumplidas</span>
                <span>{progressPercent}% dominado</span>
              </div>
            </div>

            {/* Botón Reiniciar */}
            <div className="md:col-span-2 flex md:justify-end">
              <button
                onClick={resetAllMissions}
                className="w-full md:w-auto px-4 py-2.5 rounded-xl bg-slate-700/80 hover:bg-slate-700 border border-slate-600 text-slate-300 text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
                title="Reiniciar retos para un nuevo día"
              >
                <Icon name="refresh" className="w-3.5 h-3.5" />
                Reiniciar Día
              </button>
            </div>

          </div>
        </div>

        {/* Notificación flotante de celebración */}
        {showCelebration && (
          <div className="fixed bottom-6 right-6 z-50 bg-brand-500 text-navy-950 px-6 py-4 rounded-2xl shadow-2xl font-bold flex items-center gap-3 animate-bounce border-2 border-white">
            <Icon name="sparkles" className="w-6 h-6" />
            <span>¡Poder desbloqueado! Puntos sumados al Guardián. 🎉</span>
          </div>
        )}

        {/* Cuadrícula de Misiones */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {KID_MISSIONS.map((mission) => {
            const isDone = completedMissions.includes(mission.id);

            return (
              <div
                key={mission.id}
                className={`rounded-3xl p-6 border transition-all duration-300 flex flex-col justify-between ${
                  isDone
                    ? 'bg-brand-950/40 border-brand-500/60 shadow-lg shadow-brand-500/10'
                    : 'bg-slate-800/60 border-white/10 hover:border-white/20 hover:bg-slate-800'
                }`}
              >
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-[11px] uppercase tracking-wider font-bold px-3 py-1 rounded-full bg-white/10 text-brand-300">
                      {mission.category}
                    </span>
                    <span className="text-xs font-extrabold px-2.5 py-1 rounded-lg bg-brand-500/20 text-brand-300 flex items-center gap-1">
                      +{mission.points} pts
                    </span>
                  </div>

                  <div className="flex items-center gap-3 mb-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      isDone ? 'bg-brand-500 text-navy-950' : 'bg-slate-700 text-slate-300'
                    }`}>
                      <Icon name={mission.icon} className="w-5 h-5" />
                    </div>
                    <h4 className="font-display font-bold text-lg text-white">
                      {mission.title}
                    </h4>
                  </div>

                  <p className="text-slate-300 text-sm leading-relaxed mb-6">
                    {mission.desc}
                  </p>
                </div>

                <div>
                  <div className="text-xs font-semibold text-slate-400 mb-3 flex items-center gap-1.5">
                    <Icon name="star" className="w-3.5 h-3.5 text-amber-400" />
                    <span>Insignia: {mission.badge}</span>
                  </div>

                  <button
                    onClick={() => toggleMission(mission)}
                    className={`w-full py-3 px-4 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all active:scale-95 ${
                      isDone
                        ? 'bg-brand-500 text-navy-950 shadow-md hover:bg-brand-400'
                        : 'bg-slate-700 hover:bg-slate-600 text-white border border-white/10'
                    }`}
                  >
                    <Icon name={isDone ? 'check' : 'shield'} className="w-4 h-4" />
                    {isDone ? '¡Misión Cumplida! (Desmarcar)' : 'Marcar como Cumplida'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

