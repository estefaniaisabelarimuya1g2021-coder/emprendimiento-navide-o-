import React, { useState } from 'react';
import { CATEGORIES } from '../data/content';
import { Icon } from './Icons';

export const Footer = ({ onSelectCategory, onShowToast }) => {
  const [email, setEmail] = useState('');

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    onShowToast('¡Gracias por suscribirte! Cupón de descuento: NAVIDAD20');
    setEmail('');
  };

  return (
    <footer
      id="contacto"
      className="bg-cream-dark border-t border-stone-200 pt-16 pb-8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-stone-300/70">
          {/* Marca */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-crimson flex items-center justify-center text-gold">
                <Icon name="sparkles" className="w-5 h-5" />
              </div>
              <span className="font-festive text-2xl font-bold text-crimson">
                Navidad con Estilo
              </span>
            </div>
            <p className="text-stone-600 text-sm leading-relaxed">
              Tu tienda especializada en ropa navideña para toda la familia: calzones, pijamas, blusas, vestidos, pantalones y medias con la mejor calidad.
            </p>
          </div>

          {/* Categorías */}
          <div>
            <h4 className="font-serif font-bold text-forest text-lg mb-4">
              Categorías
            </h4>
            <ul className="space-y-2 text-sm text-stone-600">
              {CATEGORIES.filter((c) => c !== 'Todos').map((cat) => (
                <li key={cat}>
                  <a
                    href="#catalogo"
                    onClick={() => onSelectCategory && onSelectCategory(cat)}
                    className="hover:text-crimson transition-colors"
                  >
                    {cat}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h4 className="font-serif font-bold text-forest text-lg mb-4">
              Atención al Cliente
            </h4>
            <ul className="space-y-3 text-sm text-stone-600">
              <li>Av. Los Pinos Navideños 425, Galería Festiva</li>
              <li>+51 (01) 555-2412</li>
              <li>ventas@navidadconestilo.com</li>
              <li>Lun - Dom: 9:00 AM - 9:00 PM</li>
            </ul>
          </div>

          {/* Boletín */}
          <div>
            <h4 className="font-serif font-bold text-forest text-lg mb-4">
              Boletín de Ofertas
            </h4>
            <p className="text-stone-600 text-sm mb-4">
              Suscríbete y recibe un 20% de descuento en tu primera compra navideña.
            </p>
            <form onSubmit={handleNewsletter} className="space-y-2.5">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Tu correo electrónico..."
                className="w-full px-4 py-3 rounded-xl bg-white border border-stone-300 text-sm focus:outline-none focus:border-crimson focus:ring-2 focus:ring-crimson/20"
              />
              <button
                type="submit"
                className="w-full py-3 px-4 rounded-xl bg-forest hover:bg-forest-light text-white font-semibold text-sm transition-colors shadow"
              >
                Suscribirme
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-4">
          <p>© 2026 Navidad con Estilo. Todos los derechos reservados.</p>
          <p>Moda festiva pensada para ti</p>
        </div>
      </div>
    </footer>
  );
};
