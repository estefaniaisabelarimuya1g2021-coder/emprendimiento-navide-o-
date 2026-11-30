import React, { useState } from 'react';
import { Icon } from './Icons';

export const AuthModal = ({
  isOpen,
  onClose,
  onLogin,
  onRegister,
}) => {
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (mode === 'login') {
      const result = onLogin(email.trim(), password);
      if (!result.ok) {
        setError(result.message);
        return;
      }
      setEmail('');
      setPassword('');
      onClose();
    } else {
      if (!name.trim()) {
        setError('Ingresa tu nombre completo.');
        return;
      }
      if (password.length < 4) {
        setError('La contraseña debe tener al menos 4 caracteres.');
        return;
      }
      const result = onRegister(name.trim(), email.trim(), password);
      if (!result.ok) {
        setError(result.message);
        return;
      }
      setName('');
      setEmail('');
      setPassword('');
      onClose();
    }
  };

  const fillDemoAdmin = () => {
    setMode('login');
    setEmail('lidia admin');
    setPassword('123456789lidia');
    setError('');
  };

  const fillDemoClient = () => {
    setMode('login');
    setEmail('cliente@navidadconestilo.com');
    setPassword('cliente123');
    setError('');
  };

  return (
    <div className="fixed inset-0 bg-stone-900/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-cream rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border-2 border-gold/60 relative">
        <button
          onClick={onClose}
          aria-label="Cerrar"
          className="absolute top-4 right-4 w-9 h-9 rounded-xl bg-cream-dark hover:bg-stone-200 text-stone-600 flex items-center justify-center transition-colors"
        >
          <Icon name="close" className="w-5 h-5" />
        </button>

        {/* Encabezado */}
        <div className="text-center mb-6">
          <div className="w-14 h-14 rounded-2xl bg-crimson text-gold flex items-center justify-center mx-auto mb-3 shadow-md">
            <Icon name="user" className="w-7 h-7" />
          </div>
          <h3 className="font-serif text-2xl font-bold text-forest">
            {mode === 'login' ? 'Iniciar Sesión' : 'Crear Cuenta'}
          </h3>
          <p className="text-xs text-stone-500 mt-1">
            {mode === 'login'
              ? 'Accede como cliente o como administrador de la tienda'
              : 'Regístrate para guardar tus pedidos navideños'}
          </p>
        </div>

        {/* Selector Login / Registro */}
        <div className="grid grid-cols-2 gap-2 bg-cream-dark p-1 rounded-xl border border-stone-200 mb-5 text-xs font-bold">
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setError('');
            }}
            className={`py-2 rounded-lg transition-all ${
              mode === 'login'
                ? 'bg-forest text-white shadow-sm'
                : 'text-stone-600 hover:text-forest'
            }`}
          >
            Iniciar Sesión
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('register');
              setError('');
            }}
            className={`py-2 rounded-lg transition-all ${
              mode === 'register'
                ? 'bg-forest text-white shadow-sm'
                : 'text-stone-600 hover:text-forest'
            }`}
          >
            Registrarse
          </button>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-crimson/10 border border-crimson/30 text-crimson text-xs font-semibold">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' && (
            <div>
              <label className="block text-xs font-bold text-stone-600 mb-1">
                Nombre completo
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ej. María López"
                className="w-full px-4 py-2.5 rounded-xl bg-white border border-stone-300 text-sm focus:outline-none focus:border-crimson"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-stone-600 mb-1">
              {mode === 'login' ? 'Usuario o correo electrónico' : 'Correo electrónico'}
            </label>
            <input
              type={mode === 'login' ? 'text' : 'email'}
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={mode === 'login' ? 'lidia admin o correo@ejemplo.com' : 'correo@ejemplo.com'}
              className="w-full px-4 py-2.5 rounded-xl bg-white border border-stone-300 text-sm focus:outline-none focus:border-crimson"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-stone-600 mb-1">
              Contraseña
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-2.5 rounded-xl bg-white border border-stone-300 text-sm focus:outline-none focus:border-crimson"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-2xl bg-crimson hover:bg-crimson-dark text-white font-bold text-sm shadow-md transition-colors"
          >
            {mode === 'login' ? 'Entrar a mi cuenta' : 'Crear mi cuenta'}
          </button>
        </form>

        {/* Accesos rápidos de prueba */}
        <div className="mt-6 pt-5 border-t border-stone-200 space-y-2">
          <span className="block text-[11px] font-bold uppercase tracking-wider text-stone-500 text-center">
            Accesos rápidos de prueba
          </span>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={fillDemoAdmin}
              className="px-3 py-2 rounded-xl bg-forest/10 hover:bg-forest/20 text-forest text-xs font-bold border border-forest/20 transition-colors"
            >
              Usuario Admin
            </button>
            <button
              type="button"
              onClick={fillDemoClient}
              className="px-3 py-2 rounded-xl bg-gold/20 hover:bg-gold/30 text-forest-dark text-xs font-bold border border-gold/40 transition-colors"
            >
              Usuario Cliente
            </button>
          </div>
          <p className="text-[11px] text-stone-500 text-center pt-1">
            Admin: <strong>lidia admin</strong> / <strong>123456789lidia</strong>
          </p>
        </div>
      </div>
    </div>
  );
};

