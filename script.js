/* ==========================================================================
   Lógica JavaScript - El Rincón de la Navidad
   ========================================================================== */

// 1. Configuración de Tailwind CSS
tailwind.config = {
    theme: {
        extend: {
            colors: {
                crimson: {
                    DEFAULT: '#9B1B30',
                    dark: '#741121',
                    light: '#C82841'
                },
                forest: {
                    DEFAULT: '#163A28',
                    dark: '#0E261A',
                    light: '#23593E'
                },
                gold: {
                    DEFAULT: '#D4AF37',
                    light: '#F3E5AB',
                    dark: '#AA8A22'
                },
                cream: {
                    DEFAULT: '#FDFBF7',
                    dark: '#F4EFE6'
                }
            },
            fontFamily: {
                sans: ['"Plus Jakarta Sans"', 'sans-serif'],
                serif: ['"Playfair Display"', 'serif'],
                festive: ['"Mountains of Christmas"', 'cursive']
            }
        }
    }
};

// 2. Estado Global y Parámetros
// Tasa de cambio referencial PEN -> USD (1 USD = 3.75 PEN)
const EXCHANGE_RATE = 3.75;
let currentCurrency = 'PEN'; // 'PEN' o 'USD'
let currentCategory = 'Todos';

// Catálogo de Productos Navideños (Precios base en Soles - PEN)
const products = [
    {
        id: 1,
        name: "Árbol de Navidad Nevado Alpino",
        category: "Árboles y Guirnaldas",
        pricePEN: 289.00,
        oldPricePEN: 350.00,
        badge: "-17%",
        description: "Altura de 1.80m con ramas frondosas efecto nieve natural y base metálica reforzada.",
        image: "https://images.unsplash.com/photo-1512389142860-9c449e58a543?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 2,
        name: "Set de Esferas Doradas y Rojas (24 pzas)",
        category: "Luces y Esferas",
        pricePEN: 59.90,
        oldPricePEN: 75.00,
        badge: "Oferta",
        description: "Acabados mate, brillante y escarchado irrompibles de 6cm para un árbol elegante.",
        image: "https://images.unsplash.com/photo-1543589077-47d81606c1bf?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 3,
        name: "Guirnalda de Luces LED Cálidas (15m)",
        category: "Luces y Esferas",
        pricePEN: 45.00,
        oldPricePEN: null,
        badge: "Popular",
        description: "150 micro-luces LED blanco cálido con 8 modos de iluminación y cable verde discreto.",
        image: "https://images.unsplash.com/photo-1513297887119-d46091b24bfa?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 4,
        name: "Muñeco de Nieve de Peluche Bufanda Roja",
        category: "Regalos y Peluches",
        pricePEN: 68.00,
        oldPricePEN: 85.00,
        badge: "-20%",
        description: "Suave felpa hipoalergénica de 35cm con sombrero de copa y bufanda tejida artesanal.",
        image: "https://images.unsplash.com/photo-1544273677-c433136021d4?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 5,
        name: "Corona Navideña para Puerta con Piñas",
        category: "Árboles y Guirnaldas",
        pricePEN: 89.00,
        oldPricePEN: null,
        badge: "Nuevo",
        description: "Diámetro de 45cm decorada con bayas rojas, piñas naturales y lazo de terciopelo.",
        image: "https://images.unsplash.com/photo-1607344645866-009c320b63e0?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 6,
        name: "Villa Navideña Iluminada Musical",
        category: "Decoración del Hogar",
        pricePEN: 145.00,
        oldPricePEN: 180.00,
        badge: "Exclusivo",
        description: "Casitas de resina pintadas a mano con luz interior cálida y melodías clásicas navideñas.",
        image: "https://images.unsplash.com/photo-1576919228236-a097c32a5cd4?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 7,
        name: "Pack 3 Calcetines de Chimenea Bordados",
        category: "Decoración del Hogar",
        pricePEN: 54.00,
        oldPricePEN: null,
        badge: null,
        description: "Diseños de Papá Noel, Reno y Muñeco de Nieve en tela aterciopelada con gancho para colgar.",
        image: "https://images.unsplash.com/photo-1511268559489-34b624fbfcf5?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 8,
        name: "Dúo Velas Aromáticas Canela y Pino",
        category: "Regalos y Peluches",
        pricePEN: 49.00,
        oldPricePEN: 62.00,
        badge: "Regalo Ideal",
        description: "Cera de soya natural en frasco de vidrio festivo con tapa dorada. Duración 40 horas.",
        image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=600&q=80"
    },
    // Producto especial del Combo (ID 99)
    {
        id: 99,
        name: "Combo Nochebuena Mágica (4 en 1)",
        category: "Ofertas",
        pricePEN: 349.00,
        oldPricePEN: 499.00,
        badge: "-30%",
        description: "Árbol 1.80m + 36 Esferas + 200 Luces LED + 2 Velas Aromáticas.",
        image: "https://images.unsplash.com/photo-1543589077-47d81606c1bf?auto=format&fit=crop&w=600&q=80",
        isCombo: true
    }
];

// Estado del carrito: [{ productId, quantity }]
let cart = [];

// 3. Funciones de Conversión y Formato
function formatPrice(amountInPEN) {
    if (currentCurrency === 'PEN') {
        return `S/ ${amountInPEN.toFixed(2)}`;
    } else {
        const amountInUSD = amountInPEN / EXCHANGE_RATE;
        return `$ ${amountInUSD.toFixed(2)}`;
    }
}

// Cambiar moneda (PEN / USD)
function setCurrency(currency) {
    currentCurrency = currency;
    const btnPen = document.getElementById('btn-pen');
    const btnUsd = document.getElementById('btn-usd');

    if (currency === 'PEN') {
        btnPen.className = "px-2.5 py-1.5 rounded-lg bg-forest text-white shadow-sm transition-all";
        btnUsd.className = "px-2.5 py-1.5 rounded-lg text-stone-600 hover:text-forest transition-all";
        document.getElementById('free-shipping-banner').textContent = "S/ 150";
    } else {
        btnUsd.className = "px-2.5 py-1.5 rounded-lg bg-forest text-white shadow-sm transition-all";
        btnPen.className = "px-2.5 py-1.5 rounded-lg text-stone-600 hover:text-forest transition-all";
        document.getElementById('free-shipping-banner').textContent = "$ 40";
    }

    // Actualizar precios en la interfaz
    const comboPriceEl = document.getElementById('combo-price');
    const comboOldPriceEl = document.getElementById('combo-old-price');
    if (comboPriceEl) comboPriceEl.textContent = formatPrice(349.00);
    if (comboOldPriceEl) comboOldPriceEl.textContent = formatPrice(499.00);

    renderProducts();
    renderCart();
}

// 4. Filtrado y Renderizado de Productos
function filterProducts(category) {
    currentCategory = category;

    // Actualizar estilos de botones
    document.querySelectorAll('.filter-btn').forEach(btn => {
        if (btn.dataset.category === category) {
            btn.className = "filter-btn active px-5 py-2.5 rounded-2xl text-sm font-semibold transition-all bg-crimson text-white shadow-md";
        } else {
            btn.className = "filter-btn px-5 py-2.5 rounded-2xl text-sm font-semibold transition-all bg-white text-stone-700 hover:bg-crimson/10 hover:text-crimson border border-stone-200";
        }
    });

    renderProducts();
}

function renderProducts() {
    const grid = document.getElementById('products-grid');
    if (!grid) return;

    const catalogProducts = products.filter(p => !p.isCombo && (currentCategory === 'Todos' || p.category === currentCategory));

    grid.innerHTML = catalogProducts.map(product => `
        <article class="bg-white rounded-3xl border border-stone-200/80 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col group">
            <!-- Imagen y Etiqueta -->
            <div class="relative aspect-[4/3] overflow-hidden bg-cream-dark">
                <img 
                    src="${product.image}" 
                    alt="${product.name}" 
                    class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onerror="this.src='https://placehold.co/600x450/FDFBF7/9B1B30?text=Producto+Navideño'"
                >
                ${product.badge ? `
                    <span class="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider shadow-sm ${product.badge.includes('%') || product.badge === 'Oferta' ? 'bg-crimson text-white' : 'bg-gold text-forest-dark'}">
                        ${product.badge}
                    </span>
                ` : ''}
                <span class="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-forest/85 backdrop-blur-xs text-cream text-[11px] font-medium">
                    ${product.category}
                </span>
            </div>

            <!-- Contenido -->
            <div class="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                    <h3 class="font-serif font-bold text-lg text-forest group-hover:text-crimson transition-colors line-clamp-2">
                        ${product.name}
                    </h3>
                    <p class="text-stone-500 text-xs mt-1.5 leading-relaxed line-clamp-2">
                        ${product.description}
                    </p>
                </div>

                <div class="pt-3 border-t border-stone-100 flex items-center justify-between gap-2">
                    <div>
                        ${product.oldPricePEN ? `<span class="block text-xs text-stone-400 line-through">${formatPrice(product.oldPricePEN)}</span>` : ''}
                        <span class="text-xl font-extrabold text-crimson">${formatPrice(product.pricePEN)}</span>
                    </div>

                    <button 
                        onclick="addToCart(${product.id})" 
                        class="px-4 py-2.5 rounded-xl bg-forest hover:bg-crimson text-white text-xs font-bold transition-colors flex items-center gap-2 shadow-sm active:scale-95"
                    >
                        <i class="fa-solid fa-cart-plus"></i>
                        <span>Agregar</span>
                    </button>
                </div>
            </div>
        </article>
    `).join('');
}

// 5. Manejo del Carrito de Compras
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.productId === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ productId, quantity: 1 });
    }

    renderCart();
    showToast(`"${product.name}" agregado al carrito`);

    // Animar badge del carrito
    const badge = document.getElementById('cart-badge');
    if (badge) {
        badge.classList.add('scale-125');
        setTimeout(() => badge.classList.remove('scale-125'), 200);
    }
}

function updateQuantity(productId, delta) {
    const itemIndex = cart.findIndex(item => item.productId === productId);
    if (itemIndex === -1) return;

    cart[itemIndex].quantity += delta;
    if (cart[itemIndex].quantity <= 0) {
        cart.splice(itemIndex, 1);
    }
    renderCart();
}

function renderCart() {
    const container = document.getElementById('cart-items-container');
    const badge = document.getElementById('cart-badge');
    const checkoutBtn = document.getElementById('checkout-btn');

    if (!container || !badge || !checkoutBtn) return;

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    badge.textContent = totalItems;

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
                <div class="w-20 h-20 rounded-full bg-cream-dark flex items-center justify-center text-stone-400 text-3xl">
                    <i class="fa-solid fa-sleigh"></i>
                </div>
                <div>
                    <p class="font-serif font-bold text-lg text-forest">Tu trineo está vacío</p>
                    <p class="text-xs text-stone-500 mt-1">Explora nuestro catálogo y agrega magia a tu hogar.</p>
                </div>
                <button onclick="toggleCart()" class="px-5 py-2.5 rounded-xl bg-crimson text-white text-xs font-bold">
                    Ir al Catálogo
                </button>
            </div>
        `;
        document.getElementById('cart-subtotal').textContent = formatPrice(0);
        document.getElementById('cart-shipping').textContent = formatPrice(0);
        document.getElementById('cart-total').textContent = formatPrice(0);
        updateShippingBar(0);
        checkoutBtn.disabled = true;
        return;
    }

    checkoutBtn.disabled = false;
    let subtotalPEN = 0;

    container.innerHTML = cart.map(item => {
        const product = products.find(p => p.id === item.productId);
        const itemTotalPEN = product.pricePEN * item.quantity;
        subtotalPEN += itemTotalPEN;

        return `
            <div class="bg-white p-3.5 rounded-2xl border border-stone-200 flex items-center gap-3.5 shadow-xs">
                <img 
                    src="${product.image}" 
                    alt="${product.name}" 
                    class="w-16 h-16 rounded-xl object-cover shrink-0 bg-cream-dark"
                    onerror="this.src='https://placehold.co/150x150/FDFBF7/9B1B30?text=Navidad'"
                >
                <div class="flex-1 min-w-0">
                    <h4 class="font-serif font-bold text-sm text-forest truncate">${product.name}</h4>
                    <span class="text-xs font-bold text-crimson block mt-0.5">${formatPrice(product.pricePEN)}</span>
                    
                    <div class="flex items-center gap-2 mt-2">
                        <button onclick="updateQuantity(${product.id}, -1)" aria-label="Disminuir" class="w-7 h-7 rounded-lg bg-cream-dark hover:bg-stone-200 text-stone-700 font-bold text-xs flex items-center justify-center transition-colors">
                            -
                        </button>
                        <span class="text-xs font-bold w-6 text-center">${item.quantity}</span>
                        <button onclick="updateQuantity(${product.id}, 1)" aria-label="Aumentar" class="w-7 h-7 rounded-lg bg-cream-dark hover:bg-stone-200 text-stone-700 font-bold text-xs flex items-center justify-center transition-colors">
                            +
                        </button>
                    </div>
                </div>
                <button onclick="updateQuantity(${product.id}, -${item.quantity})" aria-label="Eliminar" class="text-stone-400 hover:text-crimson p-2 transition-colors">
                    <i class="fa-solid fa-trash-can text-sm"></i>
                </button>
            </div>
        `;
    }).join('');

    // Cálculo de envío (Gratis sobre S/ 150)
    const freeShippingThresholdPEN = 150;
    const shippingPEN = subtotalPEN >= freeShippingThresholdPEN ? 0 : 15;
    const totalPEN = subtotalPEN + shippingPEN;

    document.getElementById('cart-subtotal').textContent = formatPrice(subtotalPEN);
    document.getElementById('cart-shipping').textContent = shippingPEN === 0 ? '¡Gratis!' : formatPrice(shippingPEN);
    document.getElementById('cart-total').textContent = formatPrice(totalPEN);
    updateShippingBar(subtotalPEN);
}

// Barra de progreso hacia el envío gratis
function updateShippingBar(subtotalPEN) {
    const threshold = 150;
    const percent = Math.min(100, Math.round((subtotalPEN / threshold) * 100));
    const bar = document.getElementById('shipping-progress-bar');
    const statusText = document.getElementById('shipping-status-text');
    const percentText = document.getElementById('shipping-percent');

    if (!bar || !statusText || !percentText) return;

    bar.style.width = `${percent}%`;
    percentText.textContent = `${percent}%`;

    if (subtotalPEN === 0) {
        statusText.textContent = `Envío gratis desde ${formatPrice(threshold)}`;
    } else if (subtotalPEN >= threshold) {
        statusText.textContent = "¡Felicidades! Tienes envío navideño GRATIS";
    } else {
        const remaining = threshold - subtotalPEN;
        statusText.textContent = `Te faltan ${formatPrice(remaining)} para envío gratis`;
    }
}

// 6. Control de UI y Modales
function toggleCart() {
    const drawer = document.getElementById('cart-drawer');
    const overlay = document.getElementById('cart-overlay');
    if (!drawer || !overlay) return;

    const isClosed = drawer.classList.contains('translate-x-full');

    if (isClosed) {
        drawer.classList.remove('translate-x-full');
        overlay.classList.remove('hidden');
    } else {
        drawer.classList.add('translate-x-full');
        overlay.classList.add('hidden');
    }
}

function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    if (menu) {
        menu.classList.toggle('hidden');
    }
}

function checkout() {
    if (cart.length === 0) return;
    toggleCart();
    cart = [];
    renderCart();
    const modal = document.getElementById('order-modal');
    if (modal) {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
    }
}

function closeOrderModal() {
    const modal = document.getElementById('order-modal');
    if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }
}

function handleNewsletter(event) {
    event.preventDefault();
    const input = document.getElementById('newsletter-email');
    if (input && input.value) {
        showToast("¡Gracias por suscribirte! Cupón: NAVIDAD20");
        input.value = "";
    }
}

function showToast(message) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = "bg-forest text-white px-4 py-3 rounded-2xl shadow-xl border border-gold/40 flex items-center gap-3 text-xs sm:text-sm font-medium transform translate-y-4 opacity-0 transition-all duration-300";
    toast.innerHTML = `
        <i class="fa-solid fa-circle-check text-gold text-base"></i>
        <span>${message}</span>
    `;
    container.appendChild(toast);

    requestAnimationFrame(() => {
        toast.classList.remove('translate-y-4', 'opacity-0');
    });

    setTimeout(() => {
        toast.classList.add('translate-y-4', 'opacity-0');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// 7. Cuenta Regresiva de Navidad
function startCountdown() {
    function updateTimer() {
        const now = new Date();
        let currentYear = now.getFullYear();
        let christmas = new Date(currentYear, 11, 25, 0, 0, 0); // Mes 11 = Diciembre

        if (now > christmas) {
            christmas = new Date(currentYear + 1, 11, 25, 0, 0, 0);
        }

        const diff = christmas - now;
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / 1000 / 60) % 60);
        const seconds = Math.floor((diff / 1000) % 60);

        const daysEl = document.getElementById('cd-days');
        const hoursEl = document.getElementById('cd-hours');
        const minEl = document.getElementById('cd-minutes');
        const secEl = document.getElementById('cd-seconds');

        if (daysEl) daysEl.textContent = String(days).padStart(2, '0');
        if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
        if (minEl) minEl.textContent = String(minutes).padStart(2, '0');
        if (secEl) secEl.textContent = String(seconds).padStart(2, '0');
    }

    updateTimer();
    setInterval(updateTimer, 1000);
}

// 8. Animación de Nieve en Canvas
function initSnowfall() {
    const canvas = document.getElementById('snow-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    const snowflakeCount = Math.min(65, Math.floor(width / 20));
    const snowflakes = Array.from({ length: snowflakeCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 2.5 + 1,
        speedY: Math.random() * 0.8 + 0.3,
        speedX: Math.random() * 0.4 - 0.2,
        opacity: Math.random() * 0.5 + 0.3
    }));

    function animateSnow() {
        ctx.clearRect(0, 0, width, height);
        snowflakes.forEach(flake => {
            ctx.beginPath();
            ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${flake.opacity})`;
            ctx.fill();

            flake.y += flake.speedY;
            flake.x += flake.speedX;

            if (flake.y > height) {
                flake.y = -5;
                flake.x = Math.random() * width;
            }
            if (flake.x > width) flake.x = 0;
            if (flake.x < 0) flake.x = width;
        });
        requestAnimationFrame(animateSnow);
    }

    animateSnow();
}

// 9. Inicialización al cargar la página
function initApp() {
    renderProducts();
    renderCart();
    startCountdown();
    initSnowfall();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}

// Respaldo para compatibilidad con navegadores antiguos
window.onload = initApp;

