import React, { useState, useEffect } from 'react';
import {
  EXCHANGE_RATE,
  PRODUCTS,
} from './data/content';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Catalog } from './components/Catalog';
import { SpecialOffer } from './components/SpecialOffer';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { AuthModal } from './components/AuthModal';
import { AdminPanel } from './components/AdminPanel';
import { Footer } from './components/Footer';
import { Icon } from './components/Icons';

const DEFAULT_USERS = [
  {
    id: 1,
    name: 'lidia admin',
    username: 'lidia admin',
    email: 'lidia@navidadconestilo.com',
    password: '123456789lidia',
    role: 'admin',
  },
  {
    id: 2,
    name: 'Administrador',
    username: 'admin',
    email: 'admin@navidadconestilo.com',
    password: 'admin123',
    role: 'admin',
  },
  {
    id: 3,
    name: 'Cliente Demo',
    username: 'cliente',
    email: 'cliente@navidadconestilo.com',
    password: 'cliente123',
    role: 'customer',
  },
];

function App() {
  const [currency, setCurrency] = useState('PEN');
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [lastOrder, setLastOrder] = useState(null);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [toasts, setToasts] = useState([]);

  // Estado de productos (editable por Admin, sincronizando imágenes locales actualizadas)
  const [products, setProducts] = useState(() => {
    try {
      const saved = localStorage.getItem('navidad_products');
      if (!saved) return PRODUCTS;
      const parsed = JSON.parse(saved);
      const synced = parsed.map((item) => {
        const def = PRODUCTS.find((p) => p.id === item.id);
        return def ? { ...item, image: def.image, name: def.name, description: def.description } : item;
      });
      PRODUCTS.forEach((def) => {
        if (!synced.some((p) => p.id === def.id)) {
          synced.push(def);
        }
      });
      return synced;
    } catch {
      return PRODUCTS;
    }
  });

  // Usuarios registrados (asegurando que los usuarios por defecto siempre existan)
  const [users, setUsers] = useState(() => {
    try {
      const saved = localStorage.getItem('navidad_users');
      if (!saved) return DEFAULT_USERS;
      const parsed = JSON.parse(saved);
      const merged = [...parsed];
      DEFAULT_USERS.forEach((defUser) => {
        const exists = merged.some(
          (u) => u.email.toLowerCase() === defUser.email.toLowerCase()
        );
        if (!exists) merged.push(defUser);
      });
      return merged;
    } catch {
      return DEFAULT_USERS;
    }
  });

  // Sesión actual
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem('navidad_current_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // Pedidos realizados
  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem('navidad_orders');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('navidad_products', JSON.stringify(products));
    } catch {
      // ignore
    }
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem('navidad_users', JSON.stringify(users));
    } catch {
      // ignore
    }
  }, [users]);

  useEffect(() => {
    try {
      if (currentUser) {
        localStorage.setItem('navidad_current_user', JSON.stringify(currentUser));
      } else {
        localStorage.removeItem('navidad_current_user');
      }
    } catch {
      // ignore
    }
  }, [currentUser]);

  useEffect(() => {
    try {
      localStorage.setItem('navidad_orders', JSON.stringify(orders));
    } catch {
      // ignore
    }
  }, [orders]);

  const formatPrice = (amountInPEN) => {
    if (currency === 'PEN') {
      return `S/ ${amountInPEN.toFixed(2)}`;
    }
    return `$ ${(amountInPEN / EXCHANGE_RATE).toFixed(2)}`;
  };

  const showToast = (message) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  };

  // Autenticación (acepta usuario o correo)
  const handleLogin = (identifier, password) => {
    const cleanId = identifier.trim().toLowerCase();
    const found = users.find(
      (u) =>
        (u.email.toLowerCase() === cleanId ||
          u.name.toLowerCase() === cleanId ||
          (u.username && u.username.toLowerCase() === cleanId)) &&
        u.password === password
    );
    if (!found) {
      return { ok: false, message: 'Usuario/correo o contraseña incorrectos.' };
    }
    setCurrentUser(found);
    showToast(
      found.role === 'admin'
        ? `¡Bienvenido, ${found.name}! Panel Admin habilitado.`
        : `¡Hola, ${found.name}! Sesión iniciada.`
    );
    if (found.role === 'admin') {
      setIsAdminOpen(true);
    }
    return { ok: true };
  };

  const handleRegister = (name, email, password) => {
    const exists = users.some(
      (u) => u.email.toLowerCase() === email.toLowerCase()
    );
    if (exists) {
      return { ok: false, message: 'Ese correo ya está registrado.' };
    }
    const newUser = {
      id: Date.now(),
      name,
      email,
      password,
      role: 'customer',
    };
    setUsers((prev) => [...prev, newUser]);
    setCurrentUser(newUser);
    showToast(`¡Cuenta creada! Bienvenido/a, ${name}.`);
    return { ok: true };
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setIsAdminOpen(false);
    showToast('Sesión cerrada.');
  };

  // Gestión de productos (Admin)
  const handleAddProduct = (newProduct) => {
    const productWithId = {
      ...newProduct,
      id: Date.now(),
    };
    setProducts((prev) => [productWithId, ...prev]);
    showToast(`Prenda "${newProduct.name}" agregada al catálogo.`);
  };

  const handleDeleteProduct = (productId) => {
    setProducts((prev) => prev.filter((p) => p.id !== productId));
    setCart((prev) => prev.filter((item) => item.productId !== productId));
    showToast('Prenda eliminada del catálogo.');
  };

  const handleToggleOrderStatus = (orderId) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId
          ? { ...o, status: o.status === 'Pendiente' ? 'Enviado' : 'Pendiente' }
          : o
      )
    );
  };

  // Carrito
  const handleAddToCart = (productId, size = 'M') => {
    const product = products.find((p) => p.id === productId);
    if (!product) return;

    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.productId === productId && item.size === size
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + 1,
        };
        return updated;
      }
      return [...prev, { productId, size, quantity: 1 }];
    });

    showToast(`"${product.name}" (Talla ${size}) agregado al carrito`);
  };

  const handleUpdateQuantity = (productId, size, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId && item.size === size
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId, size) => {
    setCart((prev) =>
      prev.filter(
        (item) => !(item.productId === productId && item.size === size)
      )
    );
  };

  const handleCheckout = () => {
    if (cart.length === 0) return;
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleConfirmOrder = (checkoutData) => {
    if (cart.length === 0) return;

    const orderItems = cart.map((item) => {
      const prod = products.find((p) => p.id === item.productId);
      return {
        name: prod ? prod.name : 'Prenda',
        size: item.size,
        quantity: item.quantity,
        pricePEN: prod ? prod.pricePEN : 0,
      };
    });

    const newOrder = {
      id: Math.floor(1000 + Math.random() * 9000),
      date: new Date().toLocaleDateString('es-PE'),
      customerName: checkoutData.customerName,
      customerEmail: checkoutData.email,
      customerPhone: checkoutData.phone,
      address: checkoutData.address,
      shippingMethod: checkoutData.shippingMethod,
      paymentMethod: checkoutData.paymentMethod,
      shippingResponsibility: 'Reembolso si tu paquete se pierde',
      items: orderItems,
      totalPEN: checkoutData.totalPEN,
      status: 'Pendiente',
    };

    setOrders((prev) => [newOrder, ...prev]);
    setLastOrder(newOrder);
    setIsCheckoutOpen(false);
    setCart([]);
    setIsOrderModalOpen(true);
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-cream text-stone-800">
      <Navbar
        currency={currency}
        setCurrency={setCurrency}
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onSelectCategory={setSelectedCategory}
        currentUser={currentUser}
        onOpenAuth={() => setIsAuthOpen(true)}
        onLogout={handleLogout}
        onOpenAdmin={() => setIsAdminOpen(true)}
      />

      <main className="flex-1">
        <Hero onSelectCategory={setSelectedCategory} />
        <Catalog
          products={products}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          formatPrice={formatPrice}
          onAddToCart={handleAddToCart}
        />
        <SpecialOffer
          products={products}
          formatPrice={formatPrice}
          onAddToCart={handleAddToCart}
        />
      </main>

      <Footer
        onSelectCategory={setSelectedCategory}
        onShowToast={showToast}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        products={products}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleCheckout}
        formatPrice={formatPrice}
      />

      {isCheckoutOpen && (
        <CheckoutModal
          isOpen={isCheckoutOpen}
          onClose={() => setIsCheckoutOpen(false)}
          cart={cart}
          products={products}
          currentUser={currentUser}
          formatPrice={formatPrice}
          onConfirmOrder={handleConfirmOrder}
        />
      )}

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLogin={handleLogin}
        onRegister={handleRegister}
      />

      <AdminPanel
        isOpen={isAdminOpen && currentUser?.role === 'admin'}
        onClose={() => setIsAdminOpen(false)}
        products={products}
        orders={orders}
        onAddProduct={handleAddProduct}
        onDeleteProduct={handleDeleteProduct}
        onToggleOrderStatus={handleToggleOrderStatus}
        formatPrice={formatPrice}
      />

      {/* Modal de Confirmación de Pedido */}
      {isOrderModalOpen && (
        <div className="fixed inset-0 bg-stone-900/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-cream rounded-3xl max-w-md w-full p-6 sm:p-8 text-center shadow-2xl border-2 border-gold relative">
            <div className="w-16 h-16 rounded-full bg-forest text-gold flex items-center justify-center mx-auto mb-4 shadow-md">
              <Icon name="check" className="w-8 h-8" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-forest mb-2">
              ¡Pedido Confirmado!
            </h3>
            <p className="text-stone-600 text-sm mb-4 leading-relaxed">
              Gracias por comprar en <strong>Navidad con Estilo</strong>. Estamos preparando tus prendas navideñas con mucho cariño.
            </p>
            {lastOrder && (
              <div className="bg-white rounded-2xl border border-stone-200 p-4 text-left text-xs space-y-1.5 mb-5">
                <p>
                  <span className="font-bold text-forest">Pedido:</span> #{lastOrder.id}
                </p>
                <p>
                  <span className="font-bold text-forest">Cliente:</span> {lastOrder.customerName}
                </p>
                <p>
                  <span className="font-bold text-forest">Correo:</span> {lastOrder.customerEmail}
                </p>
                <p>
                  <span className="font-bold text-forest">Celular:</span> {lastOrder.customerPhone}
                </p>
                <p>
                  <span className="font-bold text-forest">Dirección:</span> {lastOrder.address}
                </p>
                <p>
                  <span className="font-bold text-forest">Método de envío:</span> {lastOrder.shippingMethod}
                </p>
                <p>
                  <span className="font-bold text-forest">Forma de pago:</span> {lastOrder.paymentMethod}
                </p>
                <p className="pt-1.5 border-t border-stone-100 text-forest font-semibold">
                  ✓ {lastOrder.shippingResponsibility}
                </p>
              </div>
            )}
            <button
              onClick={() => setIsOrderModalOpen(false)}
              className="w-full py-3.5 rounded-2xl bg-crimson hover:bg-crimson-dark text-white font-bold transition-colors"
            >
              Seguir Comprando
            </button>
          </div>
        </div>
      )}

      {/* Notificaciones Toast */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 pointer-events-none">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className="bg-forest text-white px-4 py-3 rounded-2xl shadow-xl border border-gold/40 flex items-center gap-3 text-xs sm:text-sm font-medium"
          >
            <Icon name="check" className="w-4 h-4 text-gold shrink-0" />
            <span>{toast.message}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
