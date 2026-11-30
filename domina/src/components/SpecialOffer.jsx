import React, { useState, useEffect } from 'react';
import { Icon } from './Icons';

export const SpecialOffer = ({ products, formatPrice, onAddToCart }) => {
  const combo = products.find((p) => p.id === 99);
  const [selectedSize, setSelectedSize] = useState(combo?.sizes[0] || 'M');
  const [timeLeft, setTimeLeft] = useState({ days: '00', hours: '00', minutes: '00', seconds: '00' });

  useEffect(() => {
    const updateTimer = () => {
      const now = new Date();
      let christmas = new Date(now.getFullYear(), 11, 25, 0, 0, 0);
      if (now > christmas) {
        christmas = new Date(now.getFullYear() + 1, 11, 25, 0, 0, 0);
      }
      const diff = christmas - now;
      setTimeLeft({
        days: String(Math.floor(diff / (1000 * 60 * 60 * 24))).padStart(2, '0'),
        hours: String(Math.floor((diff / (1000 * 60 * 60)) % 24)).padStart(2, '0'),
        minutes: String(Math.floor((diff / 1000 / 60) % 60)).padStart(2, '0'),
        seconds: String(Math.floor((diff / 1000) % 60)).padStart(2, '0'),
      });
    };
    updateTimer();
    const timer = setInterval(updateTimer, 1000);
    return () => clearInterval(timer);
  }, []);

  if (!combo) return null;

  return (
    <section id="ofertas" className="py-16 sm:py-20 bg-forest-dark text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-80 h-80 bg-gold/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-crimson/20 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-forest/80 border border-gold/30 rounded-3xl p-6 sm:p-10 lg:p-12 shadow-2xl backdrop-blur-md">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Detalles del Combo */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-crimson text-white text-xs font-bold uppercase tracking-wider">
                <Icon name="tag" className="w-3.5 h-3.5 text-gold" />
                <span>Oferta Especial • 30% DTO</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                {combo.name}
              </h2>

              <p className="text-cream/85 text-sm sm:text-base leading-relaxed">
                {combo.description}
              </p>

              {/* Talla del Combo */}
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase text-gold-light">Elige talla:</span>
                {combo.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-3 py-1 rounded-lg text-xs font-bold border transition-all ${
                      selectedSize === size
                        ? 'bg-gold text-forest-dark border-gold'
                        : 'bg-white/10 text-white border-white/20 hover:bg-white/20'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>

              {/* Precio */}
              <div className="flex items-baseline gap-4">
                <span className="text-3xl sm:text-4xl font-extrabold text-gold">
                  {formatPrice(combo.pricePEN)}
                </span>
                <span className="text-lg text-cream/50 line-through">
                  {formatPrice(combo.oldPricePEN)}
                </span>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => onAddToCart(combo.id, selectedSize)}
                  className="w-full sm:w-auto px-8 py-4 rounded-2xl gold-shimmer text-forest-dark font-extrabold text-base shadow-lg hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3"
                >
                  <Icon name="cartPlus" className="w-5 h-5" />
                  <span>Agregar Combo al Carrito</span>
                </button>
              </div>
            </div>

            {/* Cuenta Regresiva */}
            <div className="lg:col-span-5">
              <div className="bg-forest-dark/90 border border-gold/40 rounded-3xl p-6 sm:p-8 text-center shadow-inner">
                <Icon name="gift" className="w-9 h-9 text-gold mx-auto mb-3" />
                <h3 className="font-festive text-3xl text-gold-light mb-1">
                  Cuenta Regresiva para Navidad
                </h3>
                <p className="text-xs text-cream/70 mb-6">
                  ¡Aprovecha los precios especiales antes del 25 de diciembre!
                </p>

                <div className="grid grid-cols-4 gap-2 sm:gap-3">
                  <div className="bg-forest border border-white/10 rounded-2xl p-3">
                    <span className="block text-2xl sm:text-3xl font-extrabold text-white">
                      {timeLeft.days}
                    </span>
                    <span className="text-[11px] uppercase tracking-wider text-gold">Días</span>
                  </div>
                  <div className="bg-forest border border-white/10 rounded-2xl p-3">
                    <span className="block text-2xl sm:text-3xl font-extrabold text-white">
                      {timeLeft.hours}
                    </span>
                    <span className="text-[11px] uppercase tracking-wider text-gold">Horas</span>
                  </div>
                  <div className="bg-forest border border-white/10 rounded-2xl p-3">
                    <span className="block text-2xl sm:text-3xl font-extrabold text-white">
                      {timeLeft.minutes}
                    </span>
                    <span className="text-[11px] uppercase tracking-wider text-gold">Min</span>
                  </div>
                  <div className="bg-forest border border-white/10 rounded-2xl p-3">
                    <span className="block text-2xl sm:text-3xl font-extrabold text-crimson-light">
                      {timeLeft.seconds}
                    </span>
                    <span className="text-[11px] uppercase tracking-wider text-gold">Seg</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

