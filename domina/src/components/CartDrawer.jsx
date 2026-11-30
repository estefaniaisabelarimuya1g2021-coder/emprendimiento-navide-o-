import React from 'react';
import {
  FREE_SHIPPING_THRESHOLD_PEN,
  SHIPPING_COST_PEN,
} from '../data/content';
import { Icon } from './Icons';

export const CartDrawer = ({
  isOpen,
  onClose,
  products,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
  formatPrice,
}) => {
  if (!isOpen) return null;

  const subtotalPEN = cart.reduce((sum, item) => {
    const product = products.find((p) => p.id === item.productId);
    return sum + (product ? product.pricePEN * item.quantity : 0);
  }, 0);

  const shippingPEN =
    subtotalPEN === 0 || subtotalPEN >= FREE_SHIPPING_THRESHOLD_PEN
      ? 0
      : SHIPPING_COST_PEN;
  const totalPEN = subtotalPEN + shippingPEN;

  const progressPercent = Math.min(
    100,
    Math.round((subtotalPEN / FREE_SHIPPING_THRESHOLD_PEN) * 100)
  );
  const remainingPEN = Math.max(0, FREE_SHIPPING_THRESHOLD_PEN - subtotalPEN);

  return (
    <>
      {/* Overlay */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-stone-900/60 backdrop-blur-xs z-50 transition-opacity"
      />

      {/* Drawer */}
      <aside className="fixed top-0 right-0 h-full w-full max-w-md bg-cream shadow-2xl z-50 flex flex-col">
        {/* Cabecera */}
        <div className="p-6 bg-forest text-white flex items-center justify-between border-b border-gold/30">
          <div className="flex items-center gap-3">
            <Icon name="bag" className="w-6 h-6 text-gold" />
            <h3 className="font-serif text-xl font-bold">Tu Bolsa Navideña</h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Cerrar carrito"
            className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
          >
            <Icon name="close" className="w-5 h-5" />
          </button>
        </div>

        {/* Lista de prendas */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
              <div className="w-20 h-20 rounded-full bg-cream-dark flex items-center justify-center text-stone-400">
                <Icon name="bag" className="w-10 h-10" />
              </div>
              <div>
                <p className="font-serif font-bold text-lg text-forest">
                  Tu bolsa está vacía
                </p>
                <p className="text-xs text-stone-500 mt-1">
                  Agrega calzones, pijamas, vestidos o medias navideñas para comenzar.
                </p>
              </div>
              <button
                onClick={onClose}
                className="px-5 py-2.5 rounded-xl bg-crimson text-white text-xs font-bold"
              >
                Ir al Catálogo
              </button>
            </div>
          ) : (
            cart.map((item) => {
              const product = products.find((p) => p.id === item.productId);
              if (!product) return null;

              return (
                <div
                  key={`${item.productId}-${item.size}`}
                  className="bg-white p-3.5 rounded-2xl border border-stone-200 flex items-center gap-3.5 shadow-xs"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-16 h-16 rounded-xl object-cover shrink-0 bg-cream-dark"
                    onError={(e) => {
                      e.target.src =
                        'https://placehold.co/150x150/FDFBF7/9B1B30?text=Navidad';
                    }}
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-serif font-bold text-sm text-forest truncate">
                      {product.name}
                    </h4>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-xs font-bold text-crimson">
                        {formatPrice(product.pricePEN)}
                      </span>
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-cream-dark text-stone-600">
                        Talla: {item.size}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() =>
                          onUpdateQuantity(item.productId, item.size, -1)
                        }
                        aria-label="Disminuir"
                        className="w-7 h-7 rounded-lg bg-cream-dark hover:bg-stone-200 text-stone-700 font-bold text-xs flex items-center justify-center transition-colors"
                      >
                        -
                      </button>
                      <span className="text-xs font-bold w-6 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          onUpdateQuantity(item.productId, item.size, 1)
                        }
                        aria-label="Aumentar"
                        className="w-7 h-7 rounded-lg bg-cream-dark hover:bg-stone-200 text-stone-700 font-bold text-xs flex items-center justify-center transition-colors"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <button
                    onClick={() => onRemoveItem(item.productId, item.size)}
                    aria-label="Eliminar"
                    className="text-stone-400 hover:text-crimson p-2 transition-colors"
                  >
                    <Icon name="trash" className="w-4 h-4" />
                  </button>
                </div>
              );
            })
          )}
        </div>

        {/* Resumen y Checkout */}
        <div className="p-6 bg-cream-dark border-t border-stone-200 space-y-4">
          <div className="bg-white p-3 rounded-2xl border border-stone-200 text-xs">
            <div className="flex justify-between mb-1.5 font-medium">
              <span className="text-forest">
                {subtotalPEN === 0
                  ? `Envío gratis desde ${formatPrice(FREE_SHIPPING_THRESHOLD_PEN)}`
                  : subtotalPEN >= FREE_SHIPPING_THRESHOLD_PEN
                  ? '¡Felicidades! Tienes envío GRATIS'
                  : `Te faltan ${formatPrice(remainingPEN)} para envío gratis`}
              </span>
              <span className="text-crimson font-bold">{progressPercent}%</span>
            </div>
            <div className="w-full h-2 bg-stone-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-forest transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              ></div>
            </div>
          </div>

          <div className="space-y-1.5 text-sm">
            <div className="flex justify-between text-stone-600">
              <span>Subtotal</span>
              <span className="font-semibold">{formatPrice(subtotalPEN)}</span>
            </div>
            <div className="flex justify-between text-stone-600">
              <span>Envío</span>
              <span className="font-semibold text-forest">
                {subtotalPEN === 0
                  ? formatPrice(0)
                  : shippingPEN === 0
                  ? '¡Gratis!'
                  : formatPrice(shippingPEN)}
              </span>
            </div>
            <div className="flex justify-between text-lg font-bold text-forest pt-2 border-t border-stone-300">
              <span>Total</span>
              <span className="text-crimson">{formatPrice(totalPEN)}</span>
            </div>
          </div>

          <button
            onClick={onCheckout}
            disabled={cart.length === 0}
            className="w-full py-4 rounded-2xl bg-crimson hover:bg-crimson-dark disabled:bg-stone-300 disabled:cursor-not-allowed text-white font-bold text-base shadow-lg transition-all flex items-center justify-center gap-2"
          >
            <Icon name="lock" className="w-4 h-4" />
            <span>Finalizar Compra</span>
          </button>
        </div>
      </aside>
    </>
  );
};

