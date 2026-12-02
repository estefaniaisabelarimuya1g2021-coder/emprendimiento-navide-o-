import React, { useState } from 'react';
import {
  FREE_SHIPPING_THRESHOLD_PEN,
  SHIPPING_COST_PEN,
} from '../data/content';
import { Icon } from './Icons';

const SHIPPING_METHODS = [
  {
    id: 'Envío a domicilio',
    label: 'Envío a domicilio',
    detail: 'Entrega estándar (2 a 4 días hábiles)',
  },
  {
    id: 'Envío Express (24h)',
    label: 'Envío Express (24h)',
    detail: 'Entrega prioritaria al siguiente día hábil',
  },
  {
    id: 'Recojo en tienda',
    label: 'Recojo en tienda',
    detail: 'Sin costo de envío • Coordina por WhatsApp',
  },
];

const PAYMENT_METHODS = [
  { id: 'Yape / Plin', label: 'Yape / Plin' },
  { id: 'Tarjeta de crédito / débito', label: 'Tarjeta de crédito / débito' },
  { id: 'Transferencia bancaria', label: 'Transferencia bancaria' },
  { id: 'Pago contra entrega', label: 'Pago contra entrega (Efectivo)' },
];

export const CheckoutModal = ({
  isOpen,
  onClose,
  cart,
  products,
  currentUser,
  formatPrice,
  onConfirmOrder,
}) => {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState(currentUser?.email || '');
  const [customerName, setCustomerName] = useState(currentUser?.name || '');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [shippingMethod, setShippingMethod] = useState('Envío a domicilio');
  const [paymentMethod, setPaymentMethod] = useState('Yape / Plin');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const subtotalPEN = cart.reduce((sum, item) => {
    const product = products.find((p) => p.id === item.productId);
    return sum + (product ? product.pricePEN * item.quantity : 0);
  }, 0);

  const getShippingCostPEN = () => {
    if (subtotalPEN === 0 || shippingMethod === 'Recojo en tienda') return 0;
    if (shippingMethod === 'Envío Express (24h)') {
      return SHIPPING_COST_PEN + 10;
    }
    return subtotalPEN >= FREE_SHIPPING_THRESHOLD_PEN ? 0 : SHIPPING_COST_PEN;
  };

  const shippingPEN = getShippingCostPEN();
  const totalPEN = subtotalPEN + shippingPEN;

  const handleEmailStep = (e) => {
    e.preventDefault();
    setError('');
    const cleanEmail = email.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(cleanEmail)) {
      setError('Por favor ingresa un correo electrónico válido para continuar.');
      return;
    }
    setEmail(cleanEmail);
    setStep(2);
  };

  const handleFinalSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!customerName.trim()) {
      setError('Ingresa el nombre del cliente.');
      return;
    }
    if (!phone.trim() || phone.trim().length < 7) {
      setError('Ingresa un número de celular válido.');
      return;
    }
    if (shippingMethod !== 'Recojo en tienda' && !address.trim()) {
      setError('Ingresa la dirección de entrega.');
      return;
    }

    onConfirmOrder({
      email: email.trim(),
      customerName: customerName.trim(),
      phone: phone.trim(),
      address:
        shippingMethod === 'Recojo en tienda' && !address.trim()
          ? 'Recojo en tienda'
          : address.trim(),
      shippingMethod,
      paymentMethod,
      shippingPEN,
      totalPEN,
    });
  };

  return (
    <div className="fixed inset-0 bg-stone-900/75 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-cream rounded-3xl max-w-lg w-full max-h-[92vh] flex flex-col shadow-2xl border-2 border-gold/60 overflow-hidden">
        {/* Cabecera */}
        <div className="p-5 sm:p-6 bg-forest text-white flex items-center justify-between border-b border-gold/30 shrink-0">
          <div>
            <span className="text-[11px] uppercase tracking-widest text-gold font-bold block">
              Paso {step} de 2
            </span>
            <h3 className="font-serif text-xl font-bold">
              {step === 1
                ? 'Ingresa tu Correo Electrónico'
                : 'Datos de Envío y Pago'}
            </h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Cerrar"
            className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
          >
            <Icon name="close" className="w-5 h-5" />
          </button>
        </div>

        {/* Contenido */}
        <div className="p-5 sm:p-6 overflow-y-auto flex-1">
          {error && (
            <div className="mb-4 p-3 rounded-xl bg-crimson/10 border border-crimson/30 text-crimson text-xs font-semibold">
              {error}
            </div>
          )}

          {step === 1 ? (
            <form onSubmit={handleEmailStep} className="space-y-5">
              <div className="bg-white p-4 rounded-2xl border border-stone-200 space-y-2">
                <p className="text-sm font-semibold text-forest">
                  Primero necesitamos tu correo electrónico para tu compra
                </p>
                <p className="text-xs text-stone-500 leading-relaxed">
                  Te enviaremos el detalle de tu pedido, el seguimiento de tu envío y tu garantía de compra.
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1.5">
                  Correo electrónico *
                </label>
                <input
                  type="email"
                  required
                  autoFocus
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="tucorreo@ejemplo.com"
                  className="w-full px-4 py-3 rounded-xl bg-white border border-stone-300 text-sm focus:outline-none focus:border-crimson focus:ring-2 focus:ring-crimson/15"
                />
              </div>

              <div className="flex items-center justify-between text-sm pt-2 border-t border-stone-200">
                <span className="text-stone-600 font-medium">Subtotal de prendas</span>
                <span className="font-extrabold text-crimson">
                  {formatPrice(subtotalPEN)}
                </span>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-2xl bg-crimson hover:bg-crimson-dark text-white font-bold text-sm shadow-lg transition-colors flex items-center justify-center gap-2"
              >
                <span>Continuar con la compra</span>
                <Icon name="arrowRight" className="w-4 h-4" />
              </button>
            </form>
          ) : (
            <form onSubmit={handleFinalSubmit} className="space-y-4">
              {/* Correo confirmado */}
              <div className="flex items-center justify-between bg-white px-3.5 py-2.5 rounded-xl border border-stone-200 text-xs">
                <div className="truncate pr-2">
                  <span className="text-stone-500">Correo: </span>
                  <span className="font-bold text-forest">{email}</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setError('');
                    setStep(1);
                  }}
                  className="text-crimson font-bold hover:underline shrink-0"
                >
                  Cambiar
                </button>
              </div>

              {/* Nombre del cliente y Número de celular */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    Nombre del cliente *
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Ej. Ana Torres"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-stone-300 text-sm focus:outline-none focus:border-crimson"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    Número de celular *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Ej. 999 888 777"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-stone-300 text-sm focus:outline-none focus:border-crimson"
                  />
                </div>
              </div>

              {/* Dirección */}
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">
                  Dirección de entrega {shippingMethod === 'Recojo en tienda' ? '(opcional)' : '*'}
                </label>
                <input
                  type="text"
                  required={shippingMethod !== 'Recojo en tienda'}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Av. / Jr. / Calle, número, distrito y referencia"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-stone-300 text-sm focus:outline-none focus:border-crimson"
                />
              </div>

              {/* Método de envío */}
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1.5">
                  Método de envío *
                </label>
                <div className="space-y-2">
                  {SHIPPING_METHODS.map((method) => {
                    const isSelected = shippingMethod === method.id;
                    return (
                      <label
                        key={method.id}
                        className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all ${
                          isSelected
                            ? 'bg-forest/5 border-forest ring-1 ring-forest'
                            : 'bg-white border-stone-200 hover:border-stone-300'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <input
                            type="radio"
                            name="shippingMethod"
                            value={method.id}
                            checked={isSelected}
                            onChange={(e) => setShippingMethod(e.target.value)}
                            className="accent-forest"
                          />
                          <div>
                            <span className="block text-xs font-bold text-forest">
                              {method.label}
                            </span>
                            <span className="block text-[11px] text-stone-500">
                              {method.detail}
                            </span>
                          </div>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Forma de pago */}
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1.5">
                  Forma de pago *
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {PAYMENT_METHODS.map((method) => {
                    const isSelected = paymentMethod === method.id;
                    return (
                      <label
                        key={method.id}
                        className={`flex items-center gap-2 p-2.5 rounded-xl border cursor-pointer text-xs font-semibold transition-all ${
                          isSelected
                            ? 'bg-crimson/5 border-crimson text-crimson ring-1 ring-crimson'
                            : 'bg-white border-stone-200 text-stone-700 hover:border-stone-300'
                        }`}
                      >
                        <input
                          type="radio"
                          name="paymentMethod"
                          value={method.id}
                          checked={isSelected}
                          onChange={(e) => setPaymentMethod(e.target.value)}
                          className="accent-crimson"
                        />
                        <span>{method.label}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Responsabilidad de envío */}
              <div className="bg-forest/10 border border-forest/30 rounded-2xl p-3.5 flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl bg-forest text-gold flex items-center justify-center shrink-0 mt-0.5">
                  <Icon name="shield" className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-extrabold text-forest">
                    Responsabilidad de envío: Reembolso si tu paquete se pierde
                  </p>
                  <p className="text-[11px] text-stone-600 mt-0.5 leading-relaxed">
                    Tu compra está protegida. Si tu paquete se extravía durante el envío, garantizamos el reembolso completo de tu dinero.
                  </p>
                </div>
              </div>

              {/* Resumen total */}
              <div className="bg-white p-3.5 rounded-2xl border border-stone-200 space-y-1 text-xs">
                <div className="flex justify-between text-stone-600">
                  <span>Subtotal</span>
                  <span className="font-semibold">{formatPrice(subtotalPEN)}</span>
                </div>
                <div className="flex justify-between text-stone-600">
                  <span>Envío ({shippingMethod})</span>
                  <span className="font-semibold text-forest">
                    {shippingPEN === 0 ? '¡Gratis!' : formatPrice(shippingPEN)}
                  </span>
                </div>
                <div className="flex justify-between text-base font-extrabold text-forest pt-1.5 border-t border-stone-200">
                  <span>Total a pagar</span>
                  <span className="text-crimson">{formatPrice(totalPEN)}</span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-2xl bg-crimson hover:bg-crimson-dark text-white font-bold text-sm shadow-lg transition-colors flex items-center justify-center gap-2"
              >
                <Icon name="lock" className="w-4 h-4" />
                <span>Confirmar Compra</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
