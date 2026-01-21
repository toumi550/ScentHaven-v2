/**
 * SCENTHAVEN - Admin Panel JavaScript
 * "Votre identité, en parfum"
 */

// Supabase configuration
const SUPABASE_URL = 'https://ndzgzrfqncehswafwtmb.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5kemd6cmZxbmNlaHN3YWZ3dG1iIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjY5MzE5NzAsImV4cCI6MjA4MjUwNzk3MH0.nhf3iynVsvKQ7TACjc5dYPb6EbJgg0iucQbwKvR9ZE8';
const supabaseClient = typeof window !== 'undefined' && window.supabase
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
    : null;
const supabase = supabaseClient;

// =============================================
// INITIAL PRODUCTS DATA (Fallback/Demo)
// =============================================
const initialProducts = [
    {
        id: "spicebomb-vr",
        sku: "MA-SPICE-001",
        nameFr: "Spicebomb V&R",
        nameAr: "سبايسبومب فيكتور آند رولف",
        descriptionFr: "Une explosion épicée et intense. Notes de cannelle, safran, cuir et tabac pour un homme audacieux et charismatique.",
        descriptionAr: "انفجار حار ومكثف. نفحات من القرفة والزعفران والجلد والتبغ لرجل جريء وذو كاريزما.",
        price: 15000,
        stock: 10,
        images: ["./assets/images/Spicebomb-vr.jpg", "./assets/images/Spicebomb-vr2.jpg"],
        videos: [],
        brand: "Viktor & Rolf"
    },
    {
        id: "stronger-with-you-intensely",
        sku: "MA-SWYI-002",
        nameFr: "Stronger With You Intensely",
        nameAr: "سترونغر ويذ يو إنتنسلي",
        descriptionFr: "Un parfum gourmand et sensuel avec des notes de cannelle, vanille et ambre.",
        descriptionAr: "عطر حلو وحسي مع نفحات من القرفة والفانيليا والعنبر.",
        price: 14500,
        stock: 8,
        images: ["./assets/images/Stronger with you intensely.jpeg", "./assets/images/Stronger with you intensely2.jpg"],
        videos: ["./assets/images/Stronger with you intensely.mp4"],
        brand: "Emporio Armani"
    },
    {
        id: "stronger-with-you-absolutely",
        sku: "MA-SWYA-003",
        nameFr: "Stronger With You Absolutely",
        nameAr: "سترونغر ويذ يو أبسولوتلي",
        descriptionFr: "L'intensité absolue. Vanille caramélisée, bois de cachemire et musc.",
        descriptionAr: "الكثافة المطلقة. فانيليا كراميل وخشب الكشمير والمسك.",
        price: 16000,
        stock: 6,
        images: ["./assets/images/Stronger with you absolutely.jpg", "./assets/images/Stronger with you absolutely2.jpg"],
        videos: [],
        brand: "Emporio Armani"
    },
    {
        id: "dior-homme-intense",
        sku: "MA-DHI-004",
        nameFr: "Dior Homme Intense",
        nameAr: "ديور هوم إنتنس",
        descriptionFr: "L'élégance masculine à son apogée. Iris, ambre et bois précieux.",
        descriptionAr: "الأناقة الذكورية في ذروتها. السوسن والعنبر والأخشاب الثمينة.",
        price: 18000,
        stock: 5,
        images: ["./assets/images/Dior Homme intense.jpg", "./assets/images/Dior Homme intense2.jpg"],
        videos: [],
        brand: "Dior"
    },
    {
        id: "armani-code",
        sku: "MA-AC-005",
        nameFr: "Armani Code",
        nameAr: "أرماني كود",
        descriptionFr: "Le code de la séduction. Bergamote, olive verte et cuir.",
        descriptionAr: "رمز الإغراء. البرغموت والزيتون الأخضر والجلد.",
        price: 13500,
        stock: 12,
        images: ["./assets/images/Armani code.jpg", "./assets/images/Armani code2.jpg"],
        videos: [],
        brand: "Giorgio Armani"
    },
    {
        id: "scandal-absolu",
        sku: "MA-SCAB-006",
        nameFr: "Scandal Absolu",
        nameAr: "سكاندال أبسولو",
        descriptionFr: "L'audace absolue. Miel, vanille et bois de santal.",
        descriptionAr: "الجرأة المطلقة. العسل والفانيليا وخشب الصندل.",
        price: 17000,
        stock: 7,
        images: ["./assets/images/Scandal absoulu.jpg", "./assets/images/Scandal absoulu2.jpg"],
        videos: ["./assets/images/Scandal absoulu.mp4"],
        brand: "Jean Paul Gaultier"
    },
    {
        id: "scandal-intense",
        sku: "MA-SCI-007",
        nameFr: "Scandal Intense",
        nameAr: "سكاندال إنتنس",
        descriptionFr: "L'intensité du scandale. Mandarine, cannelle et praline.",
        descriptionAr: "كثافة الفضيحة. اليوسفي والقرفة والبرالين.",
        price: 16500,
        stock: 4,
        images: ["./assets/images/Scandal intense.jpg", "./assets/images/Scandal intense2.jpg"],
        videos: [],
        brand: "Jean Paul Gaultier"
    },
    {
        id: "ysl-myself-absolu",
        sku: "MA-YMA-008",
        nameFr: "YSL Myself Absolu",
        nameAr: "واي إس إل مايسلف أبسولو",
        descriptionFr: "L'essence de soi. Orange douce, fleur d'oranger et bois de cèdre.",
        descriptionAr: "جوهر الذات. البرتقال الحلو وزهر البرتقال وخشب الأرز.",
        price: 19000,
        stock: 6,
        images: ["./assets/images/YSL Myself absoulu.jpg", "./assets/images/YSL Myself absoulu2.jpg"],
        videos: [],
        brand: "Yves Saint Laurent"
    },
    {
        id: "ysl-myself-le-parfum",
        sku: "MA-YMLP-009",
        nameFr: "YSL Myself Le Parfum",
        nameAr: "واي إس إل مايسلف لو بارفوم",
        descriptionFr: "L'ultime expression de soi. Fleur d'oranger intense, vanille et bois précieux.",
        descriptionAr: "التعبير الأقصى عن الذات. زهر البرتقال المكثف والفانيليا والأخشاب الثمينة.",
        price: 21000,
        stock: 3,
        images: ["./assets/images/YSL Myself le parfum.jpg", "./assets/images/YSL Myself le parfum2.jpg"],
        videos: [],
        brand: "Yves Saint Laurent"
    },
    {
        id: "nishane-ani",
        sku: "MA-NANI-010",
        nameFr: "Nishane Ani",
        nameAr: "نيشان آني",
        descriptionFr: "Une création de niche exceptionnelle. Bergamote, jasmin et vanille.",
        descriptionAr: "إبداع نيش استثنائي. البرغموت والياسمين والفانيليا.",
        price: 28000,
        stock: 4,
        images: ["./assets/images/Nishan ani.jpg", "./assets/images/Nishan ani2.jpg"],
        videos: [],
        brand: "Nishane"
    },
    {
        id: "xerjoff-alexandria-2",
        sku: "MA-XA2-011",
        nameFr: "Xerjoff Alexandria 2",
        nameAr: "زيرجوف الإسكندرية 2",
        descriptionFr: "Le luxe à l'état pur. Oud, ambre et roses de Damas.",
        descriptionAr: "الفخامة في أنقى صورها. العود والعنبر وورد دمشق.",
        price: 35000,
        stock: 2,
        images: ["./assets/images/Xerjoff Alexandria 2.jpg", "./assets/images/Xerjoff Alexandria 2.2.jpg"],
        videos: ["./assets/images/Xerjoff Alexandria 2.mp4"],
        brand: "Xerjoff"
    },
    {
        id: "versace-eros",
        sku: "MA-VE-012",
        nameFr: "Versace Eros",
        nameAr: "فرساتشي إيروس",
        descriptionFr: "La passion incarnée. Menthe, pomme verte et vanille.",
        descriptionAr: "العاطفة المتجسدة. النعناع والتفاح الأخضر والفانيليا.",
        price: 12000,
        stock: 15,
        images: ["./assets/images/Versace Eros.jpg", "./assets/images/Versace Eros2.jpg"],
        videos: ["./assets/images/Versace Eros.mp4"],
        brand: "Versace"
    },
    {
        id: "dior-homme-parfum",
        sku: "MA-DHP-013",
        nameFr: "Dior Homme Parfum",
        nameAr: "ديور هوم بارفوم",
        descriptionFr: "L'excellence masculine. Iris, cuir et bois de cèdre.",
        descriptionAr: "التميز الذكوري. السوسن والجلد وخشب الأرز.",
        price: 22000,
        stock: 4,
        images: ["./assets/images/Dior Homme parfum.jpg", "./assets/images/Dior Homme parfum2.jpg"],
        videos: [],
        brand: "Dior"
    },
    {
        id: "1-million-gold",
        sku: "MA-1MG-014",
        nameFr: "1 Million Gold",
        nameAr: "ون مليون غولد",
        descriptionFr: "Le succès incarné. Mandarine, cannelle et cuir.",
        descriptionAr: "النجاح المتجسد. اليوسفي والقرفة والجلد.",
        price: 14000,
        stock: 10,
        images: ["./assets/images/1 millions gold.jpg", "./assets/images/1 millions gold2.jpg"],
        videos: ["./assets/images/1 millions gold.mp4"],
        brand: "Paco Rabanne"
    },
    {
        id: "ysl-y",
        sku: "MA-YSLY-015",
        nameFr: "YSL Y",
        nameAr: "واي إس إل واي",
        descriptionFr: "La fraîcheur audacieuse. Bergamote, gingembre et bois de cèdre.",
        descriptionAr: "الانتعاش الجريء. البرغموت والزنجبيل وخشب الأرز.",
        price: 15500,
        stock: 8,
        images: ["./assets/images/YSL Y.jpg", "./assets/images/YSL Y2.jpg"],
        videos: [],
        brand: "Yves Saint Laurent"
    },
    {
        id: "terre-dhermes-le-parfum",
        sku: "MA-TDHLP-016",
        nameFr: "Terre d'Hermès Le Parfum",
        nameAr: "تير دي هيرميس لو بارفوم",
        descriptionFr: "L'essence de la terre. Orange, silex et bois de cèdre.",
        descriptionAr: "جوهر الأرض. البرتقال والصوان وخشب الأرز.",
        price: 20000,
        stock: 5,
        images: ["./assets/images/Terre d'Hermés le parfum.jpg", "./assets/images/Terre d'Hermés le parfum2.jpg"],
        videos: [],
        brand: "Hermès"
    },
    {
        id: "bois-imperial",
        sku: "MA-BI-017",
        nameFr: "Bois Impérial",
        nameAr: "بوا إمبريال",
        descriptionFr: "La noblesse du bois. Cèdre, vétiver et épices.",
        descriptionAr: "نبل الخشب. الأرز والفيتيفر والتوابل.",
        price: 32000,
        stock: 3,
        images: ["./assets/images/Bois impérial.jpg", "./assets/images/Bois impérial2.jpg"],
        videos: ["./assets/images/Bois impérial.mp4"],
        brand: "Essential Parfums"
    },
    {
        id: "mancera-cedrat-boise",
        sku: "MA-MCB-018",
        nameFr: "Mancera Cedrat Boisé",
        nameAr: "مانسيرا سيدرا بواز",
        descriptionFr: "La fraîcheur boisée. Cédrat, bois de santal et musc blanc.",
        descriptionAr: "الانتعاش الخشبي. الأترج وخشب الصندل والمسك الأبيض.",
        price: 18000,
        stock: 7,
        images: ["./assets/images/Mancera cedrat boise.jpg", "./assets/images/Mancera cedrat boise2.jpg"],
        videos: ["./assets/images/Mancera cedrat boise.mp4"],
        brand: "Mancera"
    }
];

// Demo orders
const demoOrders = [
    {
        id: "ORD-001",
        customer: {
            name: "Ahmed Benali",
            phone: "+213 555 123 456",
            email: "ahmed@example.com",
            address: "123 Rue Didouche Mourad",
            wilaya: "16 - Alger"
        },
        items: [
            { productId: "versace-eros", name: "Versace Eros", price: 12000, quantity: 1, subtotal: 12000 },
            { productId: "armani-code", name: "Armani Code", price: 13500, quantity: 1, subtotal: 13500 }
        ],
        subtotal: 25500,
        shipping: 500,
        total: 26000,
        paymentMethod: "cod",
        status: "pending",
        notes: "",
        createdAt: new Date().toISOString()
    },
    {
        id: "ORD-002",
        customer: {
            name: "Fatima Zahra",
            phone: "+213 555 789 012",
            email: "fatima@example.com",
            address: "45 Boulevard Mohamed V",
            wilaya: "31 - Oran"
        },
        items: [
            { productId: "dior-homme-intense", name: "Dior Homme Intense", price: 18000, quantity: 2, subtotal: 36000 }
        ],
        subtotal: 36000,
        shipping: 500,
        total: 36500,
        paymentMethod: "cod",
        status: "processing",
        notes: "Client régulier",
        createdAt: new Date(Date.now() - 86400000).toISOString()
    }
];

// =============================================
// APP STATE
// =============================================
let state = {
    user: null,
    products: [],
    orders: [],
    settings: {
        storeName: 'ScentHaven',
        slogan: 'Votre identité, en parfum',
        currency: 'DZD',
        shippingFee: 500,
        freeShippingThreshold: 15000,
        promoCodes: []
    },
    currentSection: 'dashboard',
    editingProduct: null,
    editingOrder: null,
    uploadedImages: [],
    uploadedVideos: []
};

// =============================================
// DOM ELEMENTS
// =============================================
const elements = {
    loginPage: document.getElementById('login-page'),
    adminPanel: document.getElementById('admin-panel'),
    loginForm: document.getElementById('login-form'),
    loginError: document.getElementById('login-error'),
    logoutBtn: document.getElementById('logout-btn'),
    adminSidebar: document.getElementById('admin-sidebar'),
    adminMenuToggle: document.getElementById('admin-menu-toggle'),
    adminOverlay: document.getElementById('admin-overlay'),
    navLinks: document.querySelectorAll('.admin-nav a'),
    sections: document.querySelectorAll('.admin-content-section'),
    
    // Dashboard
    statRevenue: document.getElementById('stat-revenue'),
    statOrders: document.getElementById('stat-orders'),
    statAvg: document.getElementById('stat-avg'),
    statProducts: document.getElementById('stat-products'),
    recentOrdersList: document.getElementById('recent-orders-list'),
    topProductsList: document.getElementById('top-products-list'),
    
    // Products
    productsGrid: document.getElementById('products-admin-grid'),
    searchProductsAdmin: document.getElementById('search-products-admin'),
    btnAddProduct: document.getElementById('btn-add-product'),
    productModalAdmin: document.getElementById('product-modal-admin'),
    productModalTitle: document.getElementById('product-modal-title'),
    closeProductModal: document.getElementById('close-product-modal'),
    cancelProduct: document.getElementById('cancel-product'),
    productForm: document.getElementById('product-form'),
    imagesUpload: document.getElementById('images-upload'),
    productImages: document.getElementById('product-images'),
    imagesPreview: document.getElementById('images-preview'),
    videosUpload: document.getElementById('videos-upload'),
    productVideos: document.getElementById('product-videos'),
    videosPreview: document.getElementById('videos-preview'),
    
    // Orders
    ordersTableBody: document.getElementById('orders-table-body'),
    searchOrdersAdmin: document.getElementById('search-orders-admin'),
    exportCsv: document.getElementById('export-csv'),
    exportJson: document.getElementById('export-json'),
    orderModalAdmin: document.getElementById('order-modal-admin'),
    closeOrderModal: document.getElementById('close-order-modal'),
    closeOrderBtn: document.getElementById('close-order-btn'),
    saveOrderChanges: document.getElementById('save-order-changes'),
    
    // Settings
    settingsForm: document.getElementById('settings-form'),
    
    // Toast
    toastContainer: document.getElementById('toast-container')
};

// =============================================
// UTILITY FUNCTIONS
// =============================================
function formatPrice(price) {
    return new Intl.NumberFormat('fr-DZ').format(price) + ' ' + state.settings.currency;
}

function formatDate(dateInput) {
    if (!dateInput) return 'N/A';
    
    let date = new Date(dateInput);
    
    if (isNaN(date.getTime())) return 'N/A';
    
    return date.toLocaleDateString('fr-FR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            ${type === 'success' 
                ? '<polyline points="20 6 9 17 4 12"></polyline>' 
                : '<circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line>'}
        </svg>
        <span>${message}</span>
    `;
    elements.toastContainer.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideIn 0.3s ease reverse';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// =============================================
// AUTH FUNCTIONS
// =============================================
async function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    
    elements.loginError.style.display = 'none';
    
    try {
        if (supabase) {
            const { data, error } = await supabase.auth.signInWithPassword({
                email,
                password,
            });
            
            if (error) throw error;
            
            console.log('Connexion réussie via Supabase');
            state.user = data.user;
            showAdminPanel();
        } else {
            throw new Error('Service d\'authentification indisponible');
        }
    } catch (error) {
        console.error('Erreur de connexion:', error);
        elements.loginError.textContent = error.message === 'Invalid login credentials' 
            ? 'Email ou mot de passe incorrect' 
            : 'Erreur: ' + error.message;
        elements.loginError.style.display = 'block';
    }
}

async function handleLogout() {
    try {
        if (supabase) {
            const { error } = await supabase.auth.signOut();
            if (error) throw error;
        }
    } catch (error) {
        console.error('Erreur de déconnexion:', error);
    }
    
    state.user = null;
    elements.adminPanel.style.display = 'none';
    elements.loginPage.style.display = 'flex';
}

async function showAdminPanel() {
    elements.loginPage.style.display = 'none';
    elements.adminPanel.style.display = 'block';
    
    // Load data in correct order - orders first, then dashboard
    await loadProducts();
    await loadOrders();
    loadDashboardData();
}

// =============================================
// NAVIGATION
// =============================================
function navigateToSection(sectionId) {
    state.currentSection = sectionId;
    
    elements.navLinks.forEach(link => {
        link.classList.toggle('active', link.dataset.section === sectionId);
    });
    
    elements.sections.forEach(section => {
        section.classList.toggle('active', section.id === `section-${sectionId}`);
    });
    
    // Close mobile sidebar
    elements.adminSidebar.classList.remove('active');
}

// =============================================
// DASHBOARD
// =============================================
async function loadDashboardData() {
    const orders = state.orders || [];
    const totalRevenue = orders.reduce((sum, order) => sum + (order.total || 0), 0);
    const totalOrders = orders.length;
    const avgOrder = totalOrders > 0 ? Math.round(totalRevenue / totalOrders) : 0;
    
    // Calcul des statistiques par statut
    const deliveredOrders = orders.filter(o => o.status === 'delivered');
    const pendingOrders = orders.filter(o => o.status === 'pending');
    const processingOrders = orders.filter(o => o.status === 'processing' || o.status === 'shipped');
    const cancelledOrders = orders.filter(o => o.status === 'cancelled');
    
    const deliveredRevenue = deliveredOrders.reduce((sum, order) => sum + (order.total || 0), 0);
    const deliveryRate = totalOrders > 0 ? Math.round((deliveredOrders.length / totalOrders) * 100) : 0;
    
    // Produits avec stock faible (moins de 20 ML ou moins de 2 en stock)
    const lowStockProducts = state.products.filter(p => {
        if (p.sale_type === 'decant') {
            return (p.remaining_ml || 0) < 20;
        }
        return (p.stock || 0) < 2;
    });
    
    elements.statRevenue.textContent = formatPrice(totalRevenue);
    elements.statOrders.textContent = totalOrders;
    elements.statAvg.textContent = formatPrice(avgOrder);
    elements.statProducts.textContent = state.products.length;
    
    // Nouvelles statistiques
    const statRevenueDelivered = document.getElementById('stat-revenue-delivered');
    const statOrdersDelivered = document.getElementById('stat-orders-delivered');
    const statOrdersPending = document.getElementById('stat-orders-pending');
    const statOrdersProcessing = document.getElementById('stat-orders-processing');
    const statOrdersCancelled = document.getElementById('stat-orders-cancelled');
    const statDeliveryRate = document.getElementById('stat-delivery-rate');
    const statLowStock = document.getElementById('stat-low-stock');
    
    if (statRevenueDelivered) statRevenueDelivered.textContent = formatPrice(deliveredRevenue);
    if (statOrdersDelivered) statOrdersDelivered.textContent = deliveredOrders.length;
    if (statOrdersPending) statOrdersPending.textContent = pendingOrders.length;
    if (statOrdersProcessing) statOrdersProcessing.textContent = processingOrders.length;
    if (statOrdersCancelled) statOrdersCancelled.textContent = cancelledOrders.length;
    if (statDeliveryRate) statDeliveryRate.textContent = deliveryRate;
    if (statLowStock) statLowStock.textContent = lowStockProducts.length;
    
    // Recent orders
    const recentOrders = orders.slice(0, 5);
    if (recentOrders.length > 0) {
        elements.recentOrdersList.innerHTML = recentOrders.map(order => `
            <div style="display: flex; justify-content: space-between; align-items: center; padding: var(--spacing-sm) 0; border-bottom: 1px solid var(--color-beige-dark);">
                <div>
                    <strong>${order.customer?.name || 'Client'}</strong>
                    <br><small style="color: var(--color-grey);">${formatDate(order.createdAt)}</small>
                </div>
                <div style="text-align: right;">
                    <span>${formatPrice(order.total || 0)}</span>
                    <br><span class="status-badge ${order.status || 'pending'}">${getStatusLabel(order.status || 'pending')}</span>
                </div>
            </div>
        `).join('');
    } else {
        elements.recentOrdersList.innerHTML = '<p style="color: var(--color-grey);">Aucune commande récente</p>';
    }
    
    // Top products (by orders)
    const productCounts = {};
    orders.forEach(order => {
        if (order.items && Array.isArray(order.items)) {
            order.items.forEach(item => {
                productCounts[item.productId] = (productCounts[item.productId] || 0) + item.quantity;
            });
        }
    });
    
    const topProducts = Object.entries(productCounts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5)
        .map(([productId, count]) => {
            const product = state.products.find(p => p.id === productId);
            return product ? { ...product, soldCount: count } : null;
        })
        .filter(Boolean);
    
    if (topProducts.length > 0) {
        elements.topProductsList.innerHTML = topProducts.map(product => `
            <div class="top-product-item">
                <img src="${(product.images && product.images[0]) || './assets/images/placeholder.svg'}" alt="${product.nameFr || ''}">
                <div class="top-product-info">
                    <h4>${product.nameFr || ''}</h4>
                    <span>${product.soldCount} vendus</span>
                </div>
                <strong>${formatPrice(product.price || 0)}</strong>
            </div>
        `).join('');
    } else {
        elements.topProductsList.innerHTML = '<p style="color: var(--color-grey);">Aucune donnée disponible</p>';
    }
}

function getStatusLabel(status) {
    const labels = {
        pending: 'En attente',
        processing: 'En traitement',
        shipped: 'Expédié',
        delivered: 'Livré',
        cancelled: 'Annulé'
    };
    return labels[status] || status;
}

// =============================================
// PRODUCTS
// =============================================
async function loadProducts() {
    try {
        // Try Supabase first
        if (supabase) {
            const { data, error } = await supabase
                .from('products')
                .select('*')
                .order('name_fr', { ascending: true });
            
            if (error) throw error;
            
            if (data && data.length > 0) {
                state.products = data.map(item => ({
                    ...item,
                    nameFr: item.name_fr,
                    nameAr: item.name_ar,
                    descriptionFr: item.description_fr,
                    descriptionAr: item.description_ar
                }));
                console.log('Produits chargés depuis Supabase');
            }
        }
        
        renderProductsAdmin();
    } catch (error) {
        console.error('Erreur chargement produits:', error);
        state.products = initialProducts;
        renderProductsAdmin();
    }
}

function renderProductsAdmin(products = state.products) {
    elements.productsGrid.innerHTML = products.map(product => `
        <div class="product-admin-card" data-id="${product.id}">
            <img src="${(product.images && product.images[0]) || './assets/images/placeholder.svg'}" alt="${product.nameFr || ''}">
            <div class="product-admin-card-body">
                <h4>${product.nameFr || ''}</h4>
                <p class="price">${formatPrice(product.price || 0)}</p>
                <p class="stock">Stock: ${product.stock || 0} | SKU: ${product.sku || ''}</p>
                <div class="actions">
                    <button class="btn btn-sm btn-secondary btn-edit-product" data-id="${product.id}">
                        Modifier
                    </button>
                    <button class="btn btn-sm btn-danger btn-delete-product" data-id="${product.id}">
                        Supprimer
                    </button>
                    <button class="btn btn-sm btn-copy-link" data-id="${product.id}" title="Copier le lien pour Facebook">
                        📋 Lien
                    </button>
                </div>
            </div>
        </div>
    `).join('');
    
    // Event listeners
    document.querySelectorAll('.btn-edit-product').forEach(btn => {
        btn.addEventListener('click', () => openProductModal(btn.dataset.id));
    });
    
    document.querySelectorAll('.btn-delete-product').forEach(btn => {
        btn.addEventListener('click', () => deleteProduct(btn.dataset.id));
    });
    
    document.querySelectorAll('.btn-copy-link').forEach(btn => {
        btn.addEventListener('click', () => copyProductLink(btn.dataset.id));
    });
}

function copyProductLink(productId) {
    const baseUrl = window.location.origin;
    const link = `${baseUrl}/?product=${productId}`;
    
    navigator.clipboard.writeText(link).then(() => {
        showToast('Lien copié ! Collez-le sur Facebook');
    }).catch(() => {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = link;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        showToast('Lien copié ! Collez-le sur Facebook');
    });
}

function openProductModal(productId = null) {
    state.editingProduct = productId ? state.products.find(p => p.id === productId) : null;
    state.uploadedImages = [];
    state.uploadedVideos = [];
    
    elements.productModalTitle.textContent = productId ? 'Modifier le produit' : 'Ajouter un produit';
    elements.productForm.reset();
    elements.imagesPreview.innerHTML = '';
    elements.videosPreview.innerHTML = '';
    
    // Reset options visibility
    const decantOptions = document.getElementById('decant-options');
    const bottleOptions = document.getElementById('bottle-options');
    const saleTypeSelect = document.getElementById('product-sale-type');
    const bottleStockInput = document.getElementById('product-bottle-stock');
    
    if (state.editingProduct) {
        document.getElementById('product-id').value = state.editingProduct.id;
        document.getElementById('product-name-fr').value = state.editingProduct.nameFr;
        document.getElementById('product-name-ar').value = state.editingProduct.nameAr;
        document.getElementById('product-desc-fr').value = state.editingProduct.descriptionFr;
        document.getElementById('product-desc-ar').value = state.editingProduct.descriptionAr;
        document.getElementById('product-brand').value = state.editingProduct.brand;
        document.getElementById('product-sku').value = state.editingProduct.sku;
        document.getElementById('product-price').value = state.editingProduct.price;
        document.getElementById('product-stock').value = state.editingProduct.stock || 1;
        
        // Load sale type fields
        const saleType = state.editingProduct.sale_type || 'decant';
        saleTypeSelect.value = saleType;
        
        // Show/hide options based on sale type
        const showDecant = saleType === 'decant' || saleType === 'both';
        const showBottle = saleType === 'both';
        
        if (decantOptions) decantOptions.style.display = showDecant ? 'block' : 'none';
        if (bottleOptions) bottleOptions.style.display = showBottle ? 'block' : 'none';
        
        if (showDecant) {
            document.getElementById('product-bottle-size').value = state.editingProduct.bottle_size || 100;
            document.getElementById('product-remaining-ml').value = state.editingProduct.remaining_ml || 10;
            
            // Load available sizes checkboxes
            const availableSizes = state.editingProduct.available_sizes || [10];
            [10, 20, 30, 50, 100].forEach(size => {
                const checkbox = document.getElementById(`size-${size}`);
                if (checkbox) checkbox.checked = availableSizes.includes(size);
            });
            
            // Load custom price per ML
            const customPriceInput = document.getElementById('product-custom-price-ml');
            const autoCheckbox = document.getElementById('auto-price-ml');
            const storedPricePerMl = state.editingProduct.price_per_ml;
            const calculatedPricePerMl = Math.round((state.editingProduct.price || 0) / (state.editingProduct.bottle_size || 100));
            
            if (storedPricePerMl && storedPricePerMl !== calculatedPricePerMl) {
                autoCheckbox.checked = false;
                customPriceInput.disabled = false;
                customPriceInput.value = storedPricePerMl;
            } else {
                autoCheckbox.checked = true;
                customPriceInput.disabled = true;
            }
            
            updatePricePerMlDisplay();
        }
        
        // Load bottle stock for 'both' type
        if (showBottle && bottleStockInput) {
            bottleStockInput.value = state.editingProduct.bottle_stock || 0;
        }
        
        // Show existing images
        const images = state.editingProduct.images || [];
        images.forEach((img, index) => {
            elements.imagesPreview.innerHTML += `
                <div class="media-item" data-index="${index}">
                    <img src="${img}" alt="Image ${index + 1}">
                    <span class="remove-media" data-type="image" data-index="${index}">✕</span>
                </div>
            `;
        });
        
        // Show existing videos
        if (state.editingProduct.videos) {
            state.editingProduct.videos.forEach((vid, index) => {
                elements.videosPreview.innerHTML += `
                    <div class="media-item" data-index="${index}">
                        <video src="${vid}" muted></video>
                        <span class="remove-media" data-type="video" data-index="${index}">✕</span>
                    </div>
                `;
            });
        }
    } else {
        // New product defaults
        saleTypeSelect.value = 'decant';
        if (decantOptions) decantOptions.style.display = 'block';
        if (bottleOptions) bottleOptions.style.display = 'none';
        document.getElementById('product-bottle-size').value = 100;
        document.getElementById('product-remaining-ml').value = 10;
        if (bottleStockInput) bottleStockInput.value = 0;
        [10, 20, 30, 50, 100].forEach(size => {
            const checkbox = document.getElementById(`size-${size}`);
            if (checkbox) checkbox.checked = size === 10;
        });
    }
    
    elements.productModalAdmin.classList.add('active');
}

// Toggle sale type options visibility
function toggleDecantOptions() {
    const saleType = document.getElementById('product-sale-type').value;
    const decantOptions = document.getElementById('decant-options');
    const bottleOptions = document.getElementById('bottle-options');
    
    // Afficher les options ML pour 'decant' ou 'both'
    if (decantOptions) {
        decantOptions.style.display = (saleType === 'decant' || saleType === 'both') ? 'block' : 'none';
    }
    
    // Afficher les options bouteille pour 'both' uniquement (le stock normal est utilisé pour 'bottle')
    if (bottleOptions) {
        bottleOptions.style.display = saleType === 'both' ? 'block' : 'none';
    }
}

// Update price per ML display
function updatePricePerMlDisplay() {
    const price = parseInt(document.getElementById('product-price').value) || 0;
    const bottleSize = parseInt(document.getElementById('product-bottle-size').value) || 100;
    const calculatedPricePerMl = Math.round(price / bottleSize);
    const calculatedDisplay = document.getElementById('calculated-price-ml');
    const customPriceInput = document.getElementById('product-custom-price-ml');
    const autoCheckbox = document.getElementById('auto-price-ml');
    
    if (calculatedDisplay) {
        calculatedDisplay.textContent = calculatedPricePerMl;
    }
    
    // If auto is checked, update the custom input with calculated value
    if (autoCheckbox && autoCheckbox.checked && customPriceInput) {
        customPriceInput.value = calculatedPricePerMl;
    }
}

// Toggle auto price per ML
function toggleAutoPriceMl() {
    const autoCheckbox = document.getElementById('auto-price-ml');
    const customPriceInput = document.getElementById('product-custom-price-ml');
    
    if (autoCheckbox && customPriceInput) {
        customPriceInput.disabled = autoCheckbox.checked;
        if (autoCheckbox.checked) {
            updatePricePerMlDisplay();
        }
    }
}

// Get selected available sizes
function getSelectedSizes() {
    const sizes = [];
    [10, 20, 30, 50, 100].forEach(size => {
        const checkbox = document.getElementById(`size-${size}`);
        if (checkbox && checkbox.checked) sizes.push(size);
    });
    return sizes;
}

function closeProductModalFn() {
    elements.productModalAdmin.classList.remove('active');
    state.editingProduct = null;
    state.uploadedImages = [];
    state.uploadedVideos = [];
    // Clear pending file uploads
    pendingImageFiles = [];
    pendingVideoFiles = [];
}

async function handleProductSubmit(e) {
    e.preventDefault();
    
    // Show loading state
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn ? submitBtn.textContent : '';
    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Enregistrement...';
    }
    
    const saleType = document.getElementById('product-sale-type').value;
    const price = parseInt(document.getElementById('product-price').value);
    const bottleSize = parseInt(document.getElementById('product-bottle-size').value) || 100;
    
    // Get price per ML (custom or calculated)
    const autoCheckbox = document.getElementById('auto-price-ml');
    const customPriceInput = document.getElementById('product-custom-price-ml');
    let pricePerMl = Math.round(price / bottleSize);
    if (!autoCheckbox.checked && customPriceInput.value) {
        pricePerMl = parseInt(customPriceInput.value);
    }
    
    // For 'both' type, get bottle stock from dedicated field
    const bottleStockInput = document.getElementById('product-bottle-stock');
    const bottleStock = saleType === 'both' ? (parseInt(bottleStockInput?.value) || 0) : null;
    
    const productData = {
        nameFr: document.getElementById('product-name-fr').value,
        nameAr: document.getElementById('product-name-ar').value,
        descriptionFr: document.getElementById('product-desc-fr').value,
        descriptionAr: document.getElementById('product-desc-ar').value,
        brand: document.getElementById('product-brand').value,
        sku: document.getElementById('product-sku').value,
        price: price,
        stock: parseInt(document.getElementById('product-stock').value) || 1,
        images: state.editingProduct && state.editingProduct.images ? [...state.editingProduct.images] : [],
        videos: state.editingProduct && state.editingProduct.videos ? [...state.editingProduct.videos] : [],
        // Fields for ML sales (decant or both)
        sale_type: saleType,
        bottle_size: (saleType === 'decant' || saleType === 'both') ? bottleSize : null,
        remaining_ml: (saleType === 'decant' || saleType === 'both') ? parseInt(document.getElementById('product-remaining-ml').value) : null,
        price_per_ml: (saleType === 'decant' || saleType === 'both') ? pricePerMl : null,
        available_sizes: (saleType === 'decant' || saleType === 'both') ? getSelectedSizes() : null,
        // Bottle stock for 'both' type
        bottle_stock: bottleStock
    };
    
    try {
        const productId = state.editingProduct ? state.editingProduct.id : generateId();
        
        // Upload pending files
        if (pendingImageFiles.length > 0 || pendingVideoFiles.length > 0) {
            if (submitBtn) submitBtn.textContent = 'Upload des médias...';
            const { imageUrls, videoUrls } = await uploadPendingFiles(productId);
            productData.images.push(...imageUrls);
            productData.videos.push(...videoUrls);
        }

        if (supabase) {
            const { error } = await supabase
                .from('products')
                .upsert({
                    id: productId,
                    sku: productData.sku,
                    name_fr: productData.nameFr,
                    name_ar: productData.nameAr,
                    description_fr: productData.descriptionFr,
                    description_ar: productData.descriptionAr,
                    price: productData.price,
                    stock: productData.stock,
                    brand: productData.brand,
                    images: productData.images,
                    videos: productData.videos,
                    sale_type: productData.sale_type,
                    bottle_size: productData.bottle_size,
                    remaining_ml: productData.remaining_ml,
                    price_per_ml: productData.price_per_ml,
                    available_sizes: productData.available_sizes,
                    bottle_stock: productData.bottle_stock,
                    updated_at: new Date().toISOString()
                });

            if (error) throw error;
            console.log('Produit enregistré dans Supabase');
        } else {
            throw new Error('Service indisponible');
        }
        
        showToast(state.editingProduct ? 'Produit modifié avec succès' : 'Produit ajouté avec succès');
        closeProductModalFn();
        loadProducts();
        loadDashboardData();
    } catch (error) {
        console.error('Erreur:', error);
        showToast('Erreur lors de l\'enregistrement: ' + error.message, 'error');
    } finally {
        // Reset button state
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
        }
        // Clear pending files
        pendingImageFiles = [];
        pendingVideoFiles = [];
    }
}

async function deleteProduct(productId) {
    if (!productId) {
        showToast('Erreur: ID produit manquant', 'error');
        return;
    }
    
    if (!confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) return;
    
    const productToDelete = state.products.find(p => p.id === productId);
    
    try {
        if (supabase) {
            const { error } = await supabase
                .from('products')
                .delete()
                .eq('id', productId);
            
            if (error) throw error;
            console.log('Produit supprimé de Supabase');
            
            await deleteProductMedia(productToDelete);
        } else if (!state.user) {
            showToast('Erreur: Vous devez être connecté pour supprimer', 'error');
            return;
        }
        
        // Mettre à jour le state local
        state.products = state.products.filter(p => p.id !== productId);
        console.log('State local mis à jour, produits restants:', state.products.length);
        
        showToast('Produit supprimé avec succès');
        renderProductsAdmin(state.products);
        loadDashboardData();
    } catch (error) {
        console.error('Erreur suppression produit:', error);
        console.error('Code erreur:', error.code);
        console.error('Message:', error.message);
        showToast('Erreur lors de la suppression: ' + (error.message || error), 'error');
    }
}

function filterProductsAdmin() {
    const searchTerm = elements.searchProductsAdmin.value.toLowerCase();
    const filtered = state.products.filter(p => 
        (p.nameFr || '').toLowerCase().includes(searchTerm) ||
        (p.nameAr || '').includes(searchTerm) ||
        (p.brand || '').toLowerCase().includes(searchTerm) ||
        (p.sku || '').toLowerCase().includes(searchTerm)
    );
    renderProductsAdmin(filtered);
}

// =============================================
// ORDERS
// =============================================
async function loadOrders() {
    console.log('Chargement des commandes...');
    try {
        if (supabase) {
            const { data, error } = await supabase
                .from('orders')
                .select('*')
                .order('created_at', { ascending: false });
            
            if (!error && data) {
                state.orders = data.map(order => ({
                    ...order,
                    id: order.id,
                    customer: {
                        name: order.customer_name,
                        phone: order.customer_phone,
                        email: order.customer_email || '',
                        address: order.customer_address,
                        wilaya: order.wilaya
                    },
                    subtotal: order.subtotal || 0,
                    shipping: order.shipping_fee || 0,
                    total: order.total_amount,
                    paymentMethod: order.payment_method || 'cod',
                    notes: order.notes || '',
                    status: order.status || 'pending',
                    createdAt: order.created_at,
                    items: order.items || []
                }));
                console.log('Commandes chargées depuis Supabase');
            }
        }

        if (state.orders.length === 0) {
            console.log('Aucune commande trouvée');
        }
        
        renderOrdersAdmin();
    } catch (error) {
        console.error('Erreur chargement commandes:', error);
        state.orders = [];
        renderOrdersAdmin();
    }
}

function renderOrdersAdmin(orders = state.orders) {
    console.log('renderOrdersAdmin appelé avec', orders?.length, 'commandes');
    
    if (!elements.ordersTableBody) {
        console.error('Element ordersTableBody non trouvé!');
        return;
    }
    
    if (!orders || orders.length === 0) {
        elements.ordersTableBody.innerHTML = '<tr><td colspan="6" style="text-align: center; padding: 2rem; color: #999;">Aucune commande pour le moment</td></tr>';
        return;
    }
    
    console.log('Génération du HTML pour', orders.length, 'commandes');
    
    elements.ordersTableBody.innerHTML = orders.map(order => {
        const orderId = order.id || 'N/A';
        const customerName = order.customer?.name || 'Client inconnu';
        const customerPhone = order.customer?.phone || '';
        const total = order.total || 0;
        const status = order.status || 'pending';
        const createdAt = order.createdAt;
        
        return `
            <tr>
                <td><strong title="${orderId}">${orderId.slice(0, 8)}...</strong></td>
                <td>
                    <div>${customerName}</div>
                    <small style="color: #666;">${customerPhone}</small>
                </td>
                <td><strong>${formatPrice(total)}</strong></td>
                <td>
                    <select class="status-select" data-id="${orderId}" style="padding: 0.25rem 0.5rem; border-radius: 4px; border: 1px solid #ddd;">
                        <option value="pending" ${status === 'pending' ? 'selected' : ''}>En attente</option>
                        <option value="processing" ${status === 'processing' ? 'selected' : ''}>En traitement</option>
                        <option value="shipped" ${status === 'shipped' ? 'selected' : ''}>Expédié</option>
                        <option value="delivered" ${status === 'delivered' ? 'selected' : ''}>Livré</option>
                        <option value="cancelled" ${status === 'cancelled' ? 'selected' : ''}>Annulé</option>
                    </select>
                </td>
                <td>${formatDate(createdAt)}</td>
                <td style="display: flex; gap: 0.5rem;">
                    <button class="btn btn-sm btn-secondary btn-view-order" data-id="${orderId}">
                        Voir
                    </button>
                    <button class="btn btn-sm btn-danger btn-delete-order" data-id="${orderId}">
                        ✕
                    </button>
                </td>
            </tr>
        `;
    }).join('');
    
    // View order handlers
    document.querySelectorAll('.btn-view-order').forEach(btn => {
        btn.addEventListener('click', () => openOrderModal(btn.dataset.id));
    });
    
    // Delete order handlers
    document.querySelectorAll('.btn-delete-order').forEach(btn => {
        btn.addEventListener('click', () => deleteOrder(btn.dataset.id));
    });
    
    // Status change handlers
    document.querySelectorAll('.status-select').forEach(select => {
        select.addEventListener('change', (e) => updateOrderStatus(e.target.dataset.id, e.target.value));
    });
}

function openOrderModal(orderId) {
    const order = state.orders.find(o => o.id === orderId);
    if (!order) return;
    
    state.editingOrder = order;
    
    document.getElementById('order-id').textContent = order.id;
    document.getElementById('order-customer-name').textContent = order.customer.name;
    document.getElementById('order-customer-phone').textContent = order.customer.phone;
    document.getElementById('order-customer-email').textContent = order.customer.email || 'N/A';
    document.getElementById('order-customer-address').textContent = order.customer.address;
    document.getElementById('order-customer-wilaya').textContent = order.customer.wilaya;
    document.getElementById('order-date').textContent = formatDate(order.createdAt);
    document.getElementById('order-payment').textContent = order.paymentMethod === 'cod' ? 'Paiement à la livraison' : 'En ligne';
    document.getElementById('order-status-select').value = order.status;
    document.getElementById('order-notes').value = order.notes || '';
    
    document.getElementById('order-items-list').innerHTML = order.items.map(item => `
        <div class="order-item-row">
            <span>${item.name} x${item.quantity}</span>
            <span>${formatPrice(item.subtotal)}</span>
        </div>
    `).join('');
    
    document.getElementById('order-subtotal').textContent = formatPrice(order.subtotal);
    document.getElementById('order-shipping').textContent = formatPrice(order.shipping);
    document.getElementById('order-total').textContent = formatPrice(order.total);
    
    elements.orderModalAdmin.classList.add('active');
}

function closeOrderModalFn() {
    elements.orderModalAdmin.classList.remove('active');
    state.editingOrder = null;
}

async function updateOrder() {
    if (!state.editingOrder) return;
    
    const newStatus = document.getElementById('order-status-select').value;
    const newNotes = document.getElementById('order-notes').value;
    
    try {
        if (supabase) {
            const { error } = await supabase
                .from('orders')
                .update({ 
                    status: newStatus,
                    notes: newNotes,
                    updated_at: new Date().toISOString()
                })
                .eq('id', state.editingOrder.id);
            
            if (error) throw error;
            console.log('Commande mise à jour dans Supabase');
        } else {
            const index = state.orders.findIndex(o => o.id === state.editingOrder.id);
            state.orders[index].status = newStatus;
            state.orders[index].notes = newNotes;
        }
        
        showToast('Commande mise à jour');
        closeOrderModalFn();
        loadOrders();
        loadDashboardData();
    } catch (error) {
        console.error('Erreur:', error);
        showToast('Erreur lors de la mise à jour', 'error');
    }
}

// Update order status directly from table
async function updateOrderStatus(orderId, newStatus) {
    try {
        // Récupérer la commande pour vérifier l'ancien statut
        const order = state.orders.find(o => o.id === orderId);
        const oldStatus = order ? order.status : null;
        
        if (supabase) {
            const { error } = await supabase
                .from('orders')
                .update({ status: newStatus })
                .eq('id', orderId);
            
            if (error) throw error;
            console.log('Statut de la commande mis à jour dans Supabase');
            
            // Si la commande passe à "delivered", diminuer le stock
            if (newStatus === 'delivered' && oldStatus !== 'delivered' && order) {
                await updateStockAfterDelivery(order);
            }
        } else {
            const index = state.orders.findIndex(o => o.id === orderId);
            if (index !== -1) state.orders[index].status = newStatus;
        }
        showToast('Statut mis à jour');
        await loadOrders();
        await loadProducts();
        loadDashboardData();
    } catch (error) {
        console.error('Erreur:', error);
        showToast('Erreur lors de la mise à jour', 'error');
    }
}

// Diminuer le stock après livraison
async function updateStockAfterDelivery(order) {
    if (!order.items || !Array.isArray(order.items)) {
        console.log('Pas d\'items dans la commande:', order);
        return;
    }
    
    console.log('Items de la commande:', order.items);
    
    for (const item of order.items) {
        const product = state.products.find(p => p.id === item.productId);
        if (!product) {
            console.log('Produit non trouvé:', item.productId);
            continue;
        }
        
        try {
            // Vérifier si c'est un produit decant (via item.isDecant ou product.sale_type)
            const isDecant = item.isDecant || product.sale_type === 'decant';
            
            if (isDecant && item.size) {
                // Pour les produits decant, diminuer remaining_ml par la taille * quantité
                const mlToDeduct = item.size * (item.quantity || 1);
                const newRemainingMl = Math.max(0, (product.remaining_ml || 0) - mlToDeduct);
                
                if (supabase) {
                    const { error } = await supabase
                        .from('products')
                        .update({ remaining_ml: newRemainingMl })
                        .eq('id', product.id);
                    
                    if (error) throw error;
                }
                console.log(`Stock ML mis à jour pour ${product.name_fr}: ${product.remaining_ml} -> ${newRemainingMl} (déduit: ${mlToDeduct}ml)`);
            } else if (item.isBothBottle) {
                // Pour les produits 'both' achetés en bouteille, diminuer bottle_stock
                const newBottleStock = Math.max(0, (product.bottle_stock || 0) - (item.quantity || 1));
                
                if (supabase) {
                    const { error } = await supabase
                        .from('products')
                        .update({ bottle_stock: newBottleStock })
                        .eq('id', product.id);
                    
                    if (error) throw error;
                }
                console.log(`Stock bouteille mis à jour pour ${product.name_fr}: ${product.bottle_stock} -> ${newBottleStock}`);
            } else if (!isDecant) {
                // Pour les produits bouteille standard, diminuer stock
                const newStock = Math.max(0, (product.stock || 0) - (item.quantity || 1));
                
                if (supabase) {
                    const { error } = await supabase
                        .from('products')
                        .update({ stock: newStock })
                        .eq('id', product.id);
                    
                    if (error) throw error;
                }
                console.log(`Stock mis à jour pour ${product.name_fr}: ${product.stock} -> ${newStock}`);
            }
        } catch (error) {
            console.error(`Erreur mise à jour stock pour ${product.id}:`, error);
        }
    }
}

// Delete order
async function deleteOrder(orderId) {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cette commande ?')) return;
    
    console.log('Tentative de suppression de la commande:', orderId);
    
    try {
        if (supabase) {
            // D'abord vérifier si la commande existe
            const { data: existingOrder, error: fetchError } = await supabase
                .from('orders')
                .select('id')
                .eq('id', orderId)
                .single();
            
            if (fetchError) {
                console.error('Erreur lors de la recherche de la commande:', fetchError);
                // Si la commande n'existe pas dans Supabase, la retirer de l'état local
                state.orders = state.orders.filter(o => o.id !== orderId);
                showToast('Commande retirée de la liste');
                loadOrders();
                loadDashboardData();
                return;
            }
            
            const { error } = await supabase
                .from('orders')
                .delete()
                .eq('id', orderId);
            
            if (error) {
                console.error('Erreur Supabase lors de la suppression:', error);
                throw error;
            }
            console.log('Commande supprimée de Supabase');
        } else {
            state.orders = state.orders.filter(o => o.id !== orderId);
        }
        showToast('Commande supprimée');
        loadOrders();
        loadDashboardData();
    } catch (error) {
        console.error('Erreur complète:', error);
        showToast('Erreur lors de la suppression: ' + (error.message || 'Erreur inconnue'), 'error');
    }
}

function filterOrdersAdmin() {
    const searchTerm = elements.searchOrdersAdmin.value.toLowerCase();
    const filtered = state.orders.filter(o => 
        o.customer.name.toLowerCase().includes(searchTerm) ||
        o.customer.phone.includes(searchTerm) ||
        o.id.toLowerCase().includes(searchTerm)
    );
    renderOrdersAdmin(filtered);
}

// =============================================
// EXPORT FUNCTIONS
// =============================================
function exportToCSV() {
    const headers = ['ID', 'Client', 'Téléphone', 'Email', 'Adresse', 'Wilaya', 'Total', 'Statut', 'Date'];
    const rows = state.orders.map(o => [
        o.id,
        o.customer.name,
        o.customer.phone,
        o.customer.email || '',
        o.customer.address,
        o.customer.wilaya,
        o.total,
        getStatusLabel(o.status),
        formatDate(o.createdAt)
    ]);
    
    const csv = [headers, ...rows].map(row => row.join(',')).join('\n');
    downloadFile(csv, 'commandes.csv', 'text/csv');
}

function exportToJSON() {
    const json = JSON.stringify(state.orders, null, 2);
    downloadFile(json, 'commandes.json', 'application/json');
}

function downloadFile(content, filename, type) {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
}

// =============================================
// SETTINGS
// =============================================
async function handleSettingsSubmit(e) {
    e.preventDefault();
    
    const settingsData = {
        storeName: document.getElementById('setting-store-name').value,
        slogan: document.getElementById('setting-slogan').value,
        currency: document.getElementById('setting-currency').value,
        shippingFee: parseInt(document.getElementById('setting-shipping').value),
        freeShippingThreshold: parseInt(document.getElementById('setting-free-shipping').value)
    };
    
    try {
        if (supabase) {
            const { error } = await supabase
                .from('settings')
                .upsert({
                    id: 'general',
                    store_name: settingsData.storeName,
                    slogan: settingsData.slogan,
                    currency: settingsData.currency,
                    shipping_fee: settingsData.shippingFee,
                    free_shipping_threshold: settingsData.freeShippingThreshold,
                    updated_at: new Date().toISOString()
                });
            
            if (error) throw error;
            console.log('Paramètres enregistrés dans Supabase');
        }
        
        state.settings = { ...state.settings, ...settingsData };
        showToast('Paramètres enregistrés');
    } catch (error) {
        console.error('Erreur:', error);
        showToast('Erreur lors de l\'enregistrement', 'error');
    }
}

// =============================================
// FILE UPLOAD HANDLING (Upload to Cloudinary)
// =============================================
// Cloudinary configuration
const CLOUDINARY_CLOUD_NAME = 'dmqv5o8hu';
const CLOUDINARY_UPLOAD_PRESET = 'parfums_preset'; // You'll need to create this in Cloudinary

// Store file objects instead of base64
let pendingImageFiles = [];
let pendingVideoFiles = [];

function handleImageUpload(e) {
    const files = Array.from(e.target.files);
    
    files.forEach(file => {
        if (!file.type.startsWith('image/')) return;
        
        // Store the file object for later upload
        pendingImageFiles.push(file);
        
        // Create preview using object URL (not base64)
        const preview = document.createElement('div');
        preview.className = 'media-preview';
        preview.innerHTML = `
            <img src="${URL.createObjectURL(file)}" alt="Preview">
            <button type="button" class="remove-media" data-type="new-image" data-index="${pendingImageFiles.length - 1}">×</button>
        `;
        elements.imagesPreview.appendChild(preview);
    });
}

function handleVideoUpload(e) {
    const files = Array.from(e.target.files);
    
    files.forEach(file => {
        if (!file.type.startsWith('video/')) return;
        
        // Store the file object for later upload
        pendingVideoFiles.push(file);
        
        // Create preview using object URL (not base64)
        const preview = document.createElement('div');
        preview.className = 'media-preview';
        preview.innerHTML = `
            <video src="${URL.createObjectURL(file)}" controls></video>
            <button type="button" class="remove-media" data-type="new-video" data-index="${pendingVideoFiles.length - 1}">×</button>
        `;
        elements.videosPreview.appendChild(preview);
    });
}

async function uploadFileToCloudinary(file, folder, productId) {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', CLOUDINARY_UPLOAD_PRESET);
    formData.append('folder', `${folder}/${productId}`);
    
    const resourceType = file.type.startsWith('video/') ? 'video' : 'image';
    const uploadUrl = `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/${resourceType}/upload`;
    
    try {
        const response = await fetch(uploadUrl, {
            method: 'POST',
            body: formData
        });
        
        if (!response.ok) {
            throw new Error(`Upload failed: ${response.statusText}`);
        }
        
        const data = await response.json();
        
        // Return optimized URL for images
        if (resourceType === 'image') {
            return `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload/f_auto,q_auto,w_800/${data.public_id}.${data.format}`;
        }
        
        // Return secure URL for videos
        return data.secure_url;
    } catch (error) {
        console.error('Cloudinary upload error:', error);
        throw error;
    }
}

// Extract Cloudinary public_id from URL
function extractCloudinaryPublicId(fileUrl) {
    if (!fileUrl || !fileUrl.includes('cloudinary.com')) return null;
    
    try {
        // URL format: https://res.cloudinary.com/{cloud_name}/{resource_type}/upload/{transformations}/{public_id}.{format}
        const urlParts = fileUrl.split('/upload/');
        if (urlParts.length < 2) return null;
        
        const afterUpload = urlParts[1];
        // Remove transformations (e.g., f_auto,q_auto,w_800/)
        const parts = afterUpload.split('/');
        
        // Find the actual public_id (last parts before extension)
        let publicIdWithExt = parts[parts.length - 1];
        
        // If there are transformations, skip them
        if (parts.length > 1 && parts[0].includes(',')) {
            publicIdWithExt = parts.slice(1).join('/');
        }
        
        // Remove extension
        const publicId = publicIdWithExt.replace(/\.[^/.]+$/, '');
        return publicId;
    } catch (err) {
        console.warn('Impossible d\'analyser l\'URL Cloudinary:', fileUrl, err);
        return null;
    }
}

// Delete media from Cloudinary via backend API
async function deleteFromCloudinary(publicId, resourceType = 'image') {
    try {
        // Call backend API to delete from Cloudinary
        // This requires API secret, so it must be done server-side
        const response = await fetch('/api/delete-cloudinary-asset', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                public_id: publicId,
                resource_type: resourceType
            })
        });
        
        if (!response.ok) {
            console.warn(`Cloudinary deletion failed for ${publicId}: ${response.statusText}`);
            return false;
        }
        
        const data = await response.json();
        console.log(`Cloudinary deletion result for ${publicId}:`, data.result);
        return data.success && (data.result === 'ok' || data.result === 'not found');
    } catch (error) {
        console.error('Erreur suppression Cloudinary:', error);
        return false;
    }
}

async function deleteProductMedia(product) {
    if (!product) return;
    
    const publicIdsToDelete = [];
    const collectPublicIds = (list = []) => {
        list.forEach(url => {
            const publicId = extractCloudinaryPublicId(url);
            if (publicId) {
                const resourceType = url.includes('/video/') ? 'video' : 'image';
                publicIdsToDelete.push({ publicId, resourceType });
            }
        });
    };
    
    collectPublicIds(product.images || []);
    collectPublicIds(product.videos || []);
    
    if (publicIdsToDelete.length === 0) {
        console.log('Aucun média Cloudinary à supprimer');
        return;
    }
    
    console.log(`Tentative de suppression de ${publicIdsToDelete.length} médias Cloudinary...`);
    
    let successCount = 0;
    for (const { publicId, resourceType } of publicIdsToDelete) {
        const success = await deleteFromCloudinary(publicId, resourceType);
        if (success) successCount++;
    }
    
    if (successCount > 0) {
        console.log(`${successCount}/${publicIdsToDelete.length} médias supprimés de Cloudinary`);
    } else {
        console.warn('Aucun média n\'a pu être supprimé de Cloudinary (vérifiez les permissions du preset)');
    }
}

// Upload a single file to Cloudinary and return the public URL
async function uploadFileToStorage(file, folder, productId) {
    // Use Cloudinary instead of Supabase Storage
    return await uploadFileToCloudinary(file, folder, productId);
}

// Upload all pending files and return arrays of URLs
async function uploadPendingFiles(productId) {
    const imageUrls = [];
    const videoUrls = [];
    
    // Upload images
    for (const file of pendingImageFiles) {
        try {
            const url = await uploadFileToStorage(file, 'products', productId);
            imageUrls.push(url);
        } catch (error) {
            console.error('Erreur upload image:', error);
        }
    }
    
    // Upload videos
    for (const file of pendingVideoFiles) {
        try {
            const url = await uploadFileToStorage(file, 'products', productId);
            videoUrls.push(url);
        } catch (error) {
            console.error('Erreur upload vidéo:', error);
        }
    }
    
    return { imageUrls, videoUrls };
}

// =============================================
// EVENT LISTENERS
// =============================================
function initEventListeners() {
    // Login
    elements.loginForm.addEventListener('submit', handleLogin);
    elements.logoutBtn.addEventListener('click', handleLogout);
    
    // Navigation
    elements.navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            navigateToSection(link.dataset.section);
        });
    });
    
    // Mobile menu
    elements.adminMenuToggle.addEventListener('click', () => {
        elements.adminSidebar.classList.toggle('active');
        elements.adminOverlay.classList.toggle('active');
    });
    
    // Close menu when clicking overlay
    elements.adminOverlay.addEventListener('click', () => {
        elements.adminSidebar.classList.remove('active');
        elements.adminOverlay.classList.remove('active');
    });
    
    // Close menu when clicking nav link on mobile
    elements.navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 968) {
                elements.adminSidebar.classList.remove('active');
                elements.adminOverlay.classList.remove('active');
            }
        });
    });
    
    // Products
    elements.btnAddProduct.addEventListener('click', () => openProductModal());
    elements.closeProductModal.addEventListener('click', closeProductModalFn);
    elements.cancelProduct.addEventListener('click', closeProductModalFn);
    elements.productForm.addEventListener('submit', handleProductSubmit);
    elements.searchProductsAdmin.addEventListener('input', filterProductsAdmin);
    
    // Sale type toggle (bottle vs decant)
    const saleTypeSelect = document.getElementById('product-sale-type');
    if (saleTypeSelect) {
        saleTypeSelect.addEventListener('change', toggleDecantOptions);
    }
    
    // Price per ML auto-update
    const priceInput = document.getElementById('product-price');
    const bottleSizeInput = document.getElementById('product-bottle-size');
    const autoPriceMlCheckbox = document.getElementById('auto-price-ml');
    if (priceInput) {
        priceInput.addEventListener('input', updatePricePerMlDisplay);
    }
    if (bottleSizeInput) {
        bottleSizeInput.addEventListener('input', updatePricePerMlDisplay);
    }
    if (autoPriceMlCheckbox) {
        autoPriceMlCheckbox.addEventListener('change', toggleAutoPriceMl);
    }
    
    // Image/Video upload
    elements.imagesUpload.addEventListener('click', () => elements.productImages.click());
    elements.productImages.addEventListener('change', handleImageUpload);
    elements.videosUpload.addEventListener('click', () => elements.productVideos.click());
    elements.productVideos.addEventListener('change', handleVideoUpload);
    
    // Language tabs
    document.querySelectorAll('.lang-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.lang-tab').forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.lang-content').forEach(c => c.classList.remove('active'));
            tab.classList.add('active');
            document.getElementById(`lang-content-${tab.dataset.lang}`).classList.add('active');
        });
    });
    
    // Remove media handlers (delegated)
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('remove-media')) {
            const type = e.target.dataset.type;
            const index = parseInt(e.target.dataset.index);
            
            if (type === 'new-image') {
                state.uploadedImages.splice(index, 1);
            } else if (type === 'new-video') {
                state.uploadedVideos.splice(index, 1);
            } else if (type === 'image' && state.editingProduct) {
                state.editingProduct.images.splice(index, 1);
            } else if (type === 'video' && state.editingProduct) {
                state.editingProduct.videos.splice(index, 1);
            }
            
            e.target.closest('.media-item').remove();
        }
    });
    
    // Orders
    elements.closeOrderModal.addEventListener('click', closeOrderModalFn);
    elements.closeOrderBtn.addEventListener('click', closeOrderModalFn);
    elements.saveOrderChanges.addEventListener('click', saveOrderChanges);
    elements.searchOrdersAdmin.addEventListener('input', filterOrdersAdmin);
    elements.exportCsv.addEventListener('click', exportToCSV);
    elements.exportJson.addEventListener('click', exportToJSON);
    
    // Settings
    elements.settingsForm.addEventListener('submit', handleSettingsSubmit);
    
    // Close modals on escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeProductModalFn();
            closeOrderModalFn();
        }
    });
    
    // Close modals on overlay click
    elements.productModalAdmin.addEventListener('click', (e) => {
        if (e.target === elements.productModalAdmin) closeProductModalFn();
    });
    
    elements.orderModalAdmin.addEventListener('click', (e) => {
        if (e.target === elements.orderModalAdmin) closeOrderModalFn();
    });
}

// =============================================
// INITIALIZATION
// =============================================
async function init() {
    initEventListeners();
    
    if (supabase) {
        // Check for current session with Supabase
        const { data: { session } } = await supabase.auth.getSession();
        if (session) {
            state.user = session.user;
            showAdminPanel();
        } else {
            elements.loginPage.style.display = 'flex';
            elements.adminPanel.style.display = 'none';
        }

        // Listen for auth changes
        supabase.auth.onAuthStateChange((_event, session) => {
            if (session) {
                state.user = session.user;
                showAdminPanel();
            } else {
                state.user = null;
                elements.loginPage.style.display = 'flex';
                elements.adminPanel.style.display = 'none';
            }
        });
    } else {
        elements.loginPage.style.display = 'flex';
        elements.adminPanel.style.display = 'none';
        if (elements.loginError) {
            elements.loginError.textContent = 'Service indisponible. Veuillez réessayer plus tard.';
            elements.loginError.style.display = 'block';
        }
    }
}

document.addEventListener('DOMContentLoaded', init);
