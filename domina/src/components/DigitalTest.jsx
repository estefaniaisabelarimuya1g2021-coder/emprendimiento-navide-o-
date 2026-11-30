import React, { useState } from 'react';
import { QUIZ_QUESTIONS } from '../data/content';
import { Icon } from './Icons';

export const DigitalTest = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isFinished, setIsFinished] = useState(false);

  const handleSelectOption = (questionId, score) => {
    setAnswers(prev => ({ ...prev, [questionId]: score }));

    if (currentStep < QUIZ_QUESTIONS.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      setIsFinished(true);
    }
  };

  const resetQuiz = () => {
    setAnswers({});
    setCurrentStep(0);
    setIsFinished(false);
  };

  const totalScore = Object.values(answers).reduce((acc, curr) => acc + curr, 0);
  const maxScore = QUIZ_QUESTIONS.length * 2; // 10 puntos máx

  let result = {
    title: '¡Maestro de la Tecnología! 🏆',
    desc: '¡Felicidades! Tú mandas sobre tus dispositivos. Sabes cuándo disfrutar de la tecnología para aprender y divertirte, y sabes cuándo apagarla para vivir el mundo real.',
    badge: 'Autocontrol Nivel Experto',
    bg: 'from-emerald-500 to-teal-700',
    color: 'text-emerald-700 bg-emerald-50 border-emerald-200'
  };

  if (totalScore <= 4) {
    result = {
      title: '¡La Pantalla Te Está Atrapando! 🚨',
      desc: '¡Alerta roja! Los algoritmos y los juegos están decidiendo tu tiempo por ti. Te está costando desconectar, lo que puede afectar tu sueño y tu buen humor. ¡Hora de activar el pacto familiar!',
      badge: 'Alerta de Dependencia',
      bg: 'from-rose-500 to-red-700',
      color: 'text-rose-700 bg-rose-50 border-rose-200'
    };
  } else if (totalScore <= 7) {
    result = {
      title: 'Equilibrista Digital ⚖️',
      desc: 'Vas por buen camino, pero a veces la tentación de "5 minutos más" te vence. Con pequeños ajustes en las comidas y antes de dormir, serás un maestro total.',
      badge: 'En Camino al Dominio',
      bg: 'from-amber-500 to-orange-600',
      color: 'text-amber-700 bg-amber-50 border-amber-200'
    };
  }

  const currentQ = QUIZ_QUESTIONS[currentStep];

  return (
    <section id="test" className="py-16 md:py-24 bg-slate-50 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Encabezado */}
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-brand-50 border border-brand-200 text-brand-700 text-xs sm:text-sm font-bold uppercase tracking-wider mb-4">
            <Icon name="brain" className="w-4 h-4 text-brand-600" />
            Autoevaluación Familiar
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-navy-900 tracking-tight">
            Test: ¿Quién domina a quién?
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            Responde con sinceridad estas 5 situaciones cotidianas y descubre tu nivel de libertad digital.
          </p>
        </div>

        {/* Tarjeta del Quiz */}
        <div className="bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-10 shadow-lg">
          {!isFinished ? (
            <div>
              {/* Progreso */}
              <div className="flex justify-between items-center mb-6 text-xs sm:text-sm font-bold text-slate-500">
                <span>Pregunta {currentStep + 1} de {QUIZ_QUESTIONS.length}</span>
                <span className="text-brand-600">{Math.round(((currentStep + 1) / QUIZ_QUESTIONS.length) * 100)}%</span>
              </div>
              
              <div className="w-full bg-slate-100 h-2.5 rounded-full mb-8 overflow-hidden">
                <div
                  className="bg-brand-500 h-full rounded-full transition-all duration-300"
                  style={{ width: `${((currentStep + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
                ></div>
              </div>

              {/* Pregunta */}
              <h3 className="font-display font-bold text-xl sm:text-2xl text-navy-950 mb-8 leading-snug">
                {currentQ.question}
              </h3>

              {/* Opciones */}
              <div className="space-y-4">
                {currentQ.options.map((opt, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSelectOption(currentQ.id, opt.score)}
                    className="w-full text-left p-4 sm:p-5 rounded-2xl border border-slate-200 hover:border-brand-500 hover:bg-brand-50/50 transition-all flex items-center justify-between group active:scale-[0.99]"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="w-9 h-9 rounded-xl bg-slate-100 group-hover:bg-brand-500 group-hover:text-white flex items-center justify-center text-slate-600 transition-colors">
                        <Icon name={opt.icon} className="w-5 h-5" />
                      </div>
                      <span className="text-sm sm:text-base font-semibold text-slate-800">
                        {opt.text}
                      </span>
                    </div>
                    <Icon name="arrowRight" className="w-4 h-4 text-slate-400 group-hover:text-brand-600 group-hover:translate-x-1 transition-all" />
                  </button>
                ))}
              </div>

            </div>
          ) : (
            <div className="text-center py-4 space-y-6">
              <div className={`inline-block p-4 sm:p-6 rounded-3xl bg-gradient-to-br ${result.bg} text-white shadow-xl mb-2`}>
                <Icon name="trophy" className="w-16 h-16 mx-auto mb-2" />
                <span className="text-xs uppercase tracking-widest font-extrabold opacity-90 block">
                  Puntaje Obtenido: {totalScore} / {maxScore} pts
                </span>
              </div>

              <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-navy-950">
                {result.title}
              </h3>

              <div className="max-w-xl mx-auto">
                <span className={`inline-block px-4 py-1.5 rounded-full text-xs font-bold border mb-4 ${result.color}`}>
                  {result.badge}
                </span>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  {result.desc}
                </p>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  onClick={resetQuiz}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <Icon name="refresh" className="w-4 h-4" />
                  Repetir Test
                </button>
                <a
                  href="#pacto"
                  className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors shadow"
                >
                  <Icon name="shield" className="w-4 h-4" />
                  Firmar Pacto Familiar
                </a>
              </div>
            </div>
          )}
        </div>

      </div>
    </section>
  );
};

