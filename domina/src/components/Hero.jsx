import React from 'react';
import { Icon } from './Icons';

export const Hero = ({ onSelectCategory }) => {
  return (
    <section id="inicio" className="relative bg-forest overflow-hidden text-white">
      {/* Decoración de fondo */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-gold blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-[30rem] h-[30rem] rounded-full bg-crimson blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Texto Hero */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-gold/40 text-gold-light text-sm font-medium backdrop-blur-sm">
              <Icon name="sparkles" className="w-4 h-4 text-gold" />
              <span>Colección de Moda Navideña 2026</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Viste la{' '}
              <span className="text-gold italic font-festive text-5xl sm:text-6xl lg:text-7xl tracking-wide block sm:inline">
                magia de la Navidad
              </span>{' '}
              en cada prenda
            </h1>

            <p className="text-cream/85 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Encuentra todo para lucir increíble y sentirte cómodo estas fiestas: desde{' '}
              <strong>calzones de la suerte</strong> y <strong>ropa de dormir polar</strong> hasta{' '}
              <strong>blusas, vestidos de gala, pantalones y medias térmicas</strong>.
            </p>

            {/* Accesos rápidos a categorías */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-1">
              {['Calzones', 'Ropa de Dormir', 'Blusas', 'Vestidos', 'Pantalones', 'Medias'].map((cat) => (
                <a
                  key={cat}
                  href="#catalogo"
                  onClick={() => onSelectCategory && onSelectCategory(cat)}
                  className="px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-gold hover:text-forest-dark border border-white/20 text-xs font-semibold transition-all"
                >
                  {cat}
                </a>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href="#catalogo"
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-crimson hover:bg-crimson-light text-white font-bold text-base shadow-xl shadow-crimson-dark/40 transition-all flex items-center justify-center gap-3 group"
              >
                <span>Ver Catálogo Completo</span>
                <Icon name="arrowRight" className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#ofertas"
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold text-base backdrop-blur-sm transition-all flex items-center justify-center gap-2"
              >
                <Icon name="gift" className="w-5 h-5 text-gold" />
                <span>Combo Especial (-30%)</span>
              </a>
            </div>

            {/* Garantías rápidas */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10 max-w-lg mx-auto lg:mx-0 text-cream/80 text-xs sm:text-sm">
              <div className="flex items-center justify-center lg:justify-start gap-2">
                <Icon name="truck" className="w-4 h-4 text-gold shrink-0" />
                <span>Envío Rápido</span>
              </div>
              <div className="flex items-center justify-center lg:justify-start gap-2">
                <Icon name="shield" className="w-4 h-4 text-gold shrink-0" />
                <span>Telas Suaves</span>
              </div>
              <div className="flex items-center justify-center lg:justify-start gap-2">
                <Icon name="gift" className="w-4 h-4 text-gold shrink-0" />
                <span>Empaque Regalo</span>
              </div>
            </div>
          </div>

          {/* Tarjeta Visual Hero */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-gold/40 bg-forest-dark aspect-[4/4] max-w-md mx-auto group">
              <img
                src="./images/vestido-gala.jpg"
                alt="Vestido rojo navideño elegante para fiestas"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                onError={(e) => {
                  e.target.src = 'https://placehold.co/800x800/163A28/D4AF37?text=Moda+Navide%C3%B1a';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-dark/90 via-transparent to-transparent"></div>

              <div className="absolute bottom-5 left-5 right-5 bg-cream/95 backdrop-blur-md p-4 rounded-2xl shadow-lg border border-gold/40 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-crimson">
                    Favorito de Nochebuena
                  </span>
                  <h3 className="font-serif font-bold text-forest text-base">
                    Vestido Gala Rojo Vino
                  </h3>
                </div>
                <a
                  href="#catalogo"
                  onClick={() => onSelectCategory && onSelectCategory('Vestidos')}
                  className="px-3.5 py-2 rounded-xl bg-forest text-gold text-xs font-bold hover:bg-crimson hover:text-white transition-colors"
                >
                  Ver más
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
