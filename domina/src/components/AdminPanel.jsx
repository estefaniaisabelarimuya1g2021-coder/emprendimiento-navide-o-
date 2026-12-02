import React, { useState } from 'react';
import { CATEGORIES } from '../data/content';
import { Icon } from './Icons';

export const AdminPanel = ({
  isOpen,
  onClose,
  products,
  orders,
  onAddProduct,
  onDeleteProduct,
  onToggleOrderStatus,
  formatPrice,
}) => {
  const [activeTab, setActiveTab] = useState('products'); // 'products' | 'orders'
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Calzones');
  const [pricePEN, setPricePEN] = useState('');
  const [sizesText, setSizesText] = useState('S, M, L');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');

  if (!isOpen) return null;

  const editableProducts = products.filter((p) => !p.isCombo);
  const totalRevenuePEN = orders.reduce((sum, o) => sum + o.totalPEN, 0);

  const handleCreateProduct = (e) => {
    e.preventDefault();
    const numericPrice = parseFloat(pricePEN);
    if (!name.trim() || Number.isNaN(numericPrice) || numericPrice <= 0) return;

    const sizes = sizesText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    onAddProduct({
      name: name.trim(),
      category,
      pricePEN: numericPrice,
      oldPricePEN: null,
      badge: 'Nuevo',
      sizes: sizes.length > 0 ? sizes : ['Única'],
      description:
        description.trim() ||
        `Prenda navideña de la categoría ${category} con tela suave y acabado festivo.`,
      image:
        image.trim() ||
        `https://placehold.co/600x450/FDFBF7/9B1B30?text=${encodeURIComponent(
          category
        )}`,
    });

    setName('');
    setPricePEN('');
    setDescription('');
    setImage('');
  };

  return (
    <div className="fixed inset-0 bg-stone-900/75 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-cream rounded-3xl max-w-5xl w-full max-h-[90vh] flex flex-col shadow-2xl border-2 border-gold/60 overflow-hidden">
        {/* Cabecera Admin */}
        <div className="p-6 bg-forest text-white flex items-center justify-between border-b border-gold/30">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-crimson text-gold flex items-center justify-center">
              <Icon name="shield" className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-xl font-bold">
                Panel de Administración
              </h3>
              <p className="text-xs text-cream/70">
                Gestiona el catálogo de ropa navideña y los pedidos
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Cerrar panel"
            className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
          >
            <Icon name="close" className="w-5 h-5" />
          </button>
        </div>

        {/* Resumen rápido */}
        <div className="grid grid-cols-3 gap-3 sm:gap-4 p-5 bg-cream-dark border-b border-stone-200">
          <div className="bg-white p-3.5 rounded-2xl border border-stone-200 text-center">
            <span className="text-[11px] uppercase font-bold text-stone-500 block">
              Prendas Activas
            </span>
            <span className="font-serif text-2xl font-extrabold text-forest">
              {editableProducts.length}
            </span>
          </div>
          <div className="bg-white p-3.5 rounded-2xl border border-stone-200 text-center">
            <span className="text-[11px] uppercase font-bold text-stone-500 block">
              Pedidos Recibidos
            </span>
            <span className="font-serif text-2xl font-extrabold text-crimson">
              {orders.length}
            </span>
          </div>
          <div className="bg-white p-3.5 rounded-2xl border border-stone-200 text-center">
            <span className="text-[11px] uppercase font-bold text-stone-500 block">
              Ventas Totales
            </span>
            <span className="font-serif text-xl sm:text-2xl font-extrabold text-forest">
              {formatPrice(totalRevenuePEN)}
            </span>
          </div>
        </div>

        {/* Pestañas */}
        <div className="flex gap-2 px-6 pt-4 border-b border-stone-200 bg-white">
          <button
            onClick={() => setActiveTab('products')}
            className={`px-4 py-2.5 text-xs sm:text-sm font-bold border-b-2 transition-colors ${
              activeTab === 'products'
                ? 'border-crimson text-crimson'
                : 'border-transparent text-stone-500 hover:text-forest'
            }`}
          >
            Productos ({editableProducts.length})
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`px-4 py-2.5 text-xs sm:text-sm font-bold border-b-2 transition-colors ${
              activeTab === 'orders'
                ? 'border-crimson text-crimson'
                : 'border-transparent text-stone-500 hover:text-forest'
            }`}
          >
            Pedidos ({orders.length})
          </button>
        </div>

        {/* Contenido */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {activeTab === 'products' ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Formulario para agregar prenda */}
              <form
                onSubmit={handleCreateProduct}
                className="lg:col-span-5 bg-white p-5 rounded-2xl border border-stone-200 space-y-3.5 h-fit"
              >
                <h4 className="font-serif font-bold text-base text-forest flex items-center gap-2">
                  <Icon name="plus" className="w-4 h-4 text-crimson" />
                  Agregar nueva prenda
                </h4>

                <div>
                  <label className="block text-xs font-bold text-stone-600 mb-1">
                    Nombre de la prenda
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ej. Vestido Navideño Terciopelo"
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs focus:outline-none focus:border-crimson"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-stone-600 mb-1">
                      Categoría
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs bg-white focus:outline-none focus:border-crimson"
                    >
                      {CATEGORIES.filter((c) => c !== 'Todos').map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-600 mb-1">
                      Precio (S/ PEN)
                    </label>
                    <input
                      type="number"
                      step="0.10"
                      min="1"
                      required
                      value={pricePEN}
                      onChange={(e) => setPricePEN(e.target.value)}
                      placeholder="49.90"
                      className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs focus:outline-none focus:border-crimson"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-600 mb-1">
                    Tallas (separadas por coma)
                  </label>
                  <input
                    type="text"
                    value={sizesText}
                    onChange={(e) => setSizesText(e.target.value)}
                    placeholder="S, M, L, XL"
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs focus:outline-none focus:border-crimson"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-600 mb-1">
                    Descripción
                  </label>
                  <textarea
                    rows="2"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Detalles de la tela y diseño..."
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs focus:outline-none focus:border-crimson"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-600 mb-1">
                    URL de imagen (opcional)
                  </label>
                  <input
                    type="url"
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                    placeholder="https://..."
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs focus:outline-none focus:border-crimson"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-crimson hover:bg-crimson-dark text-white font-bold text-xs shadow transition-colors"
                >
                  Publicar en el Catálogo
                </button>
              </form>

              {/* Lista de prendas actuales */}
              <div className="lg:col-span-7 space-y-3">
                {editableProducts.map((product) => (
                  <div
                    key={product.id}
                    className="bg-white p-3.5 rounded-2xl border border-stone-200 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-12 h-12 rounded-xl object-cover shrink-0 bg-cream-dark"
                        onError={(e) => {
                          e.target.src =
                            'https://placehold.co/150x150/FDFBF7/9B1B30?text=Ropa';
                        }}
                      />
                      <div className="min-w-0">
                        <h5 className="font-serif font-bold text-sm text-forest truncate">
                          {product.name}
                        </h5>
                        <div className="flex items-center gap-2 text-xs text-stone-500">
                          <span>{product.category}</span>
                          <span>•</span>
                          <span className="font-bold text-crimson">
                            {formatPrice(product.pricePEN)}
                          </span>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => onDeleteProduct(product.id)}
                      aria-label="Eliminar prenda"
                      className="px-3 py-1.5 rounded-xl bg-crimson/10 hover:bg-crimson text-crimson hover:text-white text-xs font-bold transition-colors shrink-0"
                    >
                      Eliminar
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {orders.length === 0 ? (
                <div className="bg-white p-10 rounded-2xl border border-stone-200 text-center">
                  <p className="font-serif font-bold text-forest text-base">
                    Aún no hay pedidos registrados
                  </p>
                  <p className="text-xs text-stone-500 mt-1">
                    Cuando un cliente finalice una compra en el carrito, aparecerá aquí.
                  </p>
                </div>
              ) : (
                orders.map((order) => (
                  <div
                    key={order.id}
                    className="bg-white p-4 rounded-2xl border border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-bold text-xs text-forest">
                          Pedido #{order.id}
                        </span>
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                            order.status === 'Enviado'
                              ? 'bg-forest/15 text-forest'
                              : 'bg-gold/30 text-forest-dark'
                          }`}
                        >
                          {order.status}
                        </span>
                        <span className="text-[11px] text-stone-400">
                          {order.date}
                        </span>
                      </div>
                      <p className="text-xs text-stone-700 font-semibold">
                        Cliente: {order.customerName} ({order.customerEmail})
                      </p>
                      {(order.customerPhone || order.address) && (
                        <p className="text-xs text-stone-600 mt-0.5">
                          {order.customerPhone ? `Cel: ${order.customerPhone}` : ''}
                          {order.customerPhone && order.address ? ' • ' : ''}
                          {order.address ? `Dir: ${order.address}` : ''}
                        </p>
                      )}
                      {(order.shippingMethod || order.paymentMethod) && (
                        <p className="text-[11px] text-forest font-medium mt-0.5">
                          {order.shippingMethod ? `Envío: ${order.shippingMethod}` : ''}
                          {order.shippingMethod && order.paymentMethod ? ' • ' : ''}
                          {order.paymentMethod ? `Pago: ${order.paymentMethod}` : ''}
                        </p>
                      )}
                      <p className="text-xs text-stone-500 mt-1">
                        {order.items
                          .map((i) => `${i.quantity}x ${i.name} (${i.size})`)
                          .join(', ')}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className="font-extrabold text-crimson text-base">
                        {formatPrice(order.totalPEN)}
                      </span>
                      <button
                        onClick={() => onToggleOrderStatus(order.id)}
                        className="px-3.5 py-2 rounded-xl bg-forest hover:bg-forest-light text-white text-xs font-bold transition-colors"
                      >
                        {order.status === 'Pendiente'
                          ? 'Marcar Enviado'
                          : 'Marcar Pendiente'}
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

