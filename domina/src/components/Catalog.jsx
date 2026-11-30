import React, { useState } from 'react';
import { CATEGORIES } from '../data/content';
import { Icon } from './Icons';

export const Catalog = ({
  products,
  selectedCategory,
  onSelectCategory,
  formatPrice,
  onAddToCart,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSizes, setSelectedSizes] = useState({});

  const catalogProducts = products.filter((p) => {
    if (p.isCombo) return false;
    const matchesCat = selectedCategory === 'Todos' || p.category === selectedCategory;
    const matchesSearch =
      !searchTerm.trim() ||
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.category.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleSizeSelect = (productId, size) => {
    setSelectedSizes((prev) => ({ ...prev, [productId]: size }));
  };

  const getProductSize = (product) => {
    return selectedSizes[product.id] || product.sizes[0];
  };

  return (
    <section id="catalogo" className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Encabezado */}
      <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
        <span className="text-crimson font-bold uppercase tracking-widest text-xs">
          Colección Festiva
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-forest">
          Catálogo de Ropa Navideña
        </h2>
        <p className="text-stone-600 text-sm sm:text-base">
          Elige tu categoría favorita y selecciona tu talla antes de agregar al carrito.
        </p>
      </div>

      {/* Buscador */}
      <div className="max-w-md mx-auto mb-8 relative">
        <Icon
          name="search"
          className="w-4 h-4 text-stone-400 absolute left-4 top-1/2 -translate-y-1/2"
        />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Buscar calzones, pijamas, vestidos, medias..."
          className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white border border-stone-200 text-sm focus:outline-none focus:border-crimson focus:ring-2 focus:ring-crimson/15 shadow-xs"
        />
      </div>

      {/* Filtros de Categoría */}
      <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-12">
        {CATEGORIES.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              onClick={() => onSelectCategory(category)}
              className={`px-4 sm:px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold transition-all ${
                isActive
                  ? 'bg-crimson text-white shadow-md'
                  : 'bg-white text-stone-700 hover:bg-crimson/10 hover:text-crimson border border-stone-200'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Cuadrícula de Productos */}
      {catalogProducts.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-3xl border border-stone-200">
          <p className="font-serif text-lg font-bold text-forest">
            No encontramos prendas con ese filtro.
          </p>
          <button
            onClick={() => {
              setSearchTerm('');
              onSelectCategory('Todos');
            }}
            className="mt-4 px-5 py-2.5 rounded-xl bg-crimson text-white text-xs font-bold"
          >
            Ver toda la ropa
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-7">
          {catalogProducts.map((product) => {
            const activeSize = getProductSize(product);
            return (
              <article
                key={product.id}
                className="bg-white rounded-3xl border border-stone-200/80 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col group"
              >
                {/* Imagen */}
                <div className="relative aspect-[4/3] overflow-hidden bg-cream-dark">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.target.src = `https://placehold.co/600x450/FDFBF7/9B1B30?text=${encodeURIComponent(
                        product.category
                      )}`;
                    }}
                  />
                  {product.badge && (
                    <span
                      className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider shadow-sm ${
                        product.badge.includes('%') || product.badge === 'Oferta'
                          ? 'bg-crimson text-white'
                          : 'bg-gold text-forest-dark'
                      }`}
                    >
                      {product.badge}
                    </span>
                  )}
                  <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-forest/90 text-cream text-[11px] font-semibold">
                    {product.category}
                  </span>
                </div>

                {/* Contenido */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="font-serif font-bold text-base sm:text-lg text-forest group-hover:text-crimson transition-colors line-clamp-2">
                      {product.name}
                    </h3>
                    <p className="text-stone-500 text-xs mt-1.5 leading-relaxed line-clamp-2">
                      {product.description}
                    </p>

                    {/* Selector de Tallas */}
                    <div className="mt-3">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-stone-500 block mb-1.5">
                        Talla:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {product.sizes.map((size) => (
                          <button
                            key={size}
                            type="button"
                            onClick={() => handleSizeSelect(product.id, size)}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-colors ${
                              activeSize === size
                                ? 'bg-forest text-white border-forest'
                                : 'bg-cream-dark text-stone-700 border-stone-200 hover:border-forest'
                            }`}
                          >
                            {size}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Precio y Botón */}
                  <div className="pt-3 border-t border-stone-100 flex items-center justify-between gap-2">
                    <div>
                      {product.oldPricePEN && (
                        <span className="block text-xs text-stone-400 line-through">
                          {formatPrice(product.oldPricePEN)}
                        </span>
                      )}
                      <span className="text-xl font-extrabold text-crimson">
                        {formatPrice(product.pricePEN)}
                      </span>
                    </div>

                    <button
                      onClick={() => onAddToCart(product.id, activeSize)}
                      className="px-4 py-2.5 rounded-xl bg-forest hover:bg-crimson text-white text-xs font-bold transition-colors flex items-center gap-1.5 shadow-sm active:scale-95"
                    >
                      <Icon name="cartPlus" className="w-4 h-4" />
                      <span>Agregar</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};

