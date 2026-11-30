import React, { useState } from 'react';
import { Icon } from './Icons';

export const Navbar = ({
  currency,
  setCurrency,
  cartCount,
  onOpenCart,
  onSelectCategory,
  currentUser,
  onOpenAuth,
  onLogout,
  onOpenAdmin,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavCategory = (cat) => {
    if (onSelectCategory) onSelectCategory(cat);
    setMobileOpen(false);
  };

  return (
    <>
      {/* Barra de anuncio superior */}
      <div className="bg-forest text-cream text-xs sm:text-sm py-2 px-4 text-center font-medium border-b border-gold/30">
        <span className="inline-flex items-center gap-2">
          <Icon name="gift" className="w-4 h-4 text-gold" />
          <span>
            ¡Envío gratis en compras mayores a{' '}
            <strong className="text-gold">{currency === 'PEN' ? 'S/ 150' : '$ 40'}</strong>! Estrena tu look navideño.
          </span>
        </span>
      </div>

      {/* Navegación Principal */}
      <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur-md border-b border-stone-200/80 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <a href="#inicio" className="flex items-center gap-3 group">
              <div className="w-11 h-11 rounded-2xl bg-crimson flex items-center justify-center text-gold shadow-md group-hover:scale-105 transition-transform">
                <Icon name="sparkles" className="w-6 h-6" />
              </div>
              <div>
                <span className="font-festive text-2xl sm:text-3xl font-bold text-crimson tracking-wide block leading-none">
                  Navidad con Estilo
                </span>
                <span className="text-[11px] uppercase tracking-widest text-forest font-semibold">
                  Moda & Ropa Navideña
                </span>
              </div>
            </a>

            {/* Enlaces Desktop */}
            <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-stone-700">
              <a href="#inicio" className="hover:text-crimson transition-colors">
                Inicio
              </a>
              <a href="#catalogo" className="hover:text-crimson transition-colors">
                Catálogo
              </a>
              <a
                href="#ofertas"
                className="hover:text-crimson transition-colors flex items-center gap-1.5"
              >
                <span>Ofertas</span>
                <span className="bg-crimson/10 text-crimson text-[10px] font-bold px-2 py-0.5 rounded-full">
                  -30%
                </span>
              </a>
              <a href="#contacto" className="hover:text-crimson transition-colors">
                Contacto
              </a>
            </nav>

            {/* Controles: Moneda, Usuario, Carrito y Móvil */}
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="bg-cream-dark p-1 rounded-xl border border-stone-200 hidden sm:flex items-center text-xs font-bold">
                <button
                  onClick={() => setCurrency('PEN')}
                  className={`px-2.5 py-1.5 rounded-lg transition-all ${
                    currency === 'PEN'
                      ? 'bg-forest text-white shadow-sm'
                      : 'text-stone-600 hover:text-forest'
                  }`}
                >
                  S/ PEN
                </button>
                <button
                  onClick={() => setCurrency('USD')}
                  className={`px-2.5 py-1.5 rounded-lg transition-all ${
                    currency === 'USD'
                      ? 'bg-forest text-white shadow-sm'
                      : 'text-stone-600 hover:text-forest'
                  }`}
                >
                  $ USD
                </button>
              </div>

              {/* Botón Sesión / Admin */}
              {currentUser ? (
                <div className="hidden sm:flex items-center gap-2">
                  {currentUser.role === 'admin' && (
                    <button
                      onClick={onOpenAdmin}
                      className="px-3 py-2 rounded-xl bg-gold text-forest-dark hover:bg-gold-light text-xs font-extrabold shadow-xs transition-colors flex items-center gap-1.5"
                    >
                      <Icon name="shield" className="w-4 h-4" />
                      <span>Panel Admin</span>
                    </button>
                  )}
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-cream-dark border border-stone-200 text-xs">
                    <span className="font-bold text-forest max-w-[100px] truncate">
                      {currentUser.name}
                    </span>
                    <button
                      onClick={onLogout}
                      title="Cerrar sesión"
                      aria-label="Cerrar sesión"
                      className="text-stone-500 hover:text-crimson transition-colors"
                    >
                      <Icon name="logout" className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={onOpenAuth}
                  className="hidden sm:flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-forest hover:bg-forest-light text-white text-xs font-bold shadow-xs transition-colors"
                >
                  <Icon name="user" className="w-4 h-4 text-gold" />
                  <span>Iniciar Sesión</span>
                </button>
              )}

              <button
                onClick={onOpenCart}
                aria-label="Abrir carrito"
                className="relative p-3 rounded-2xl bg-crimson text-white hover:bg-crimson-dark transition-all shadow-md hover:shadow-lg active:scale-95"
              >
                <Icon name="bag" className="w-5 h-5" />
                <span className="absolute -top-1.5 -right-1.5 bg-gold text-forest-dark text-xs font-extrabold w-6 h-6 rounded-full flex items-center justify-center shadow border-2 border-cream">
                  {cartCount}
                </span>
              </button>

              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Menú"
                className="md:hidden p-2.5 rounded-xl text-stone-700 hover:bg-stone-200/60 transition-colors"
              >
                <Icon name="menu" className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>

        {/* Menú Móvil */}
        {mobileOpen && (
          <div className="md:hidden bg-cream border-t border-stone-200 px-4 pt-2 pb-5 space-y-2 shadow-lg">
            <a
              href="#inicio"
              onClick={() => setMobileOpen(false)}
              className="block px-4 py-2.5 rounded-xl text-stone-700 hover:bg-crimson/10 hover:text-crimson font-medium"
            >
              Inicio
            </a>
            <a
              href="#catalogo"
              onClick={() => handleNavCategory('Todos')}
              className="block px-4 py-2.5 rounded-xl text-stone-700 hover:bg-crimson/10 hover:text-crimson font-medium"
            >
              Catálogo Completo
            </a>
            <a
              href="#ofertas"
              onClick={() => setMobileOpen(false)}
              className="block px-4 py-2.5 rounded-xl text-stone-700 hover:bg-crimson/10 hover:text-crimson font-medium"
            >
              Combo Nochebuena (-30%)
            </a>
            <a
              href="#contacto"
              onClick={() => setMobileOpen(false)}
              className="block px-4 py-2.5 rounded-xl text-stone-700 hover:bg-crimson/10 hover:text-crimson font-medium"
            >
              Contacto
            </a>
            <div className="pt-2 border-t border-stone-200 space-y-2">
              {currentUser ? (
                <>
                  <div className="px-4 py-1 text-xs font-bold text-forest">
                    Conectado como: {currentUser.name} ({currentUser.role === 'admin' ? 'Admin' : 'Cliente'})
                  </div>
                  {currentUser.role === 'admin' && (
                    <button
                      onClick={() => {
                        setMobileOpen(false);
                        onOpenAdmin();
                      }}
                      className="w-full text-left px-4 py-2.5 rounded-xl bg-gold/30 text-forest-dark font-bold text-sm"
                    >
                      Abrir Panel de Administración
                    </button>
                  )}
                  <button
                    onClick={() => {
                      setMobileOpen(false);
                      onLogout();
                    }}
                    className="w-full text-left px-4 py-2.5 rounded-xl bg-crimson/10 text-crimson font-bold text-sm"
                  >
                    Cerrar Sesión
                  </button>
                </>
              ) : (
                <button
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenAuth();
                  }}
                  className="w-full text-left px-4 py-2.5 rounded-xl bg-forest text-white font-bold text-sm"
                >
                  Iniciar Sesión / Registrarse
                </button>
              )}
            </div>
          </div>
        )}
      </header>
    </>
  );
};
