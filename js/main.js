// --- Dark Mode Toggle ---
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

// Check local storage for theme preference
const currentTheme = localStorage.getItem('theme');
if (currentTheme) {
    body.classList.remove('light-theme', 'dark-theme');
    body.classList.add(currentTheme);
    updateThemeIcon(currentTheme);
}

themeToggle.addEventListener('click', () => {
    if (body.classList.contains('light-theme')) {
        body.classList.replace('light-theme', 'dark-theme');
        localStorage.setItem('theme', 'dark-theme');
        updateThemeIcon('dark-theme');
    } else {
        body.classList.replace('dark-theme', 'light-theme');
        localStorage.setItem('theme', 'light-theme');
        updateThemeIcon('light-theme');
    }
});

function updateThemeIcon(theme) {
    const icon = themeToggle.querySelector('i');
    if (theme === 'dark-theme') {
        icon.classList.replace('fa-moon', 'fa-sun');
    } else {
        icon.classList.replace('fa-sun', 'fa-moon');
    }
}

// --- Product Data ---
const products = [
    { name: "Premium Ceramic Basin", category: "sanitaryware", price: "₹1,200 - ₹5,000", imgIcon: "fa-sink", specs: "High-grade ceramic, scratch-resistant" },
    { name: "Stainless Steel Basin", category: "sanitaryware", price: "₹800 - ₹3,500", imgIcon: "fa-sink", specs: "304 grade steel, anti-rust" },
    { name: "Designer Bathroom Faucet", category: "bath-fittings", price: "₹1,500 - ₹4,000", imgIcon: "fa-faucet", specs: "Brass body, chrome finish" },
    { name: "Shower Fittings Set", category: "bath-fittings", price: "₹2,500 - ₹8,000", imgIcon: "fa-shower", specs: "Rain shower head, adjustable flow" },
    { name: "Luxury Wardrobe Handle", category: "designer-hardware", price: "₹200 - ₹1,500", imgIcon: "fa-door-open", specs: "Zinc alloy, modern design" },
    { name: "Interior Door Lock", category: "designer-hardware", price: "₹800 - ₹2,500", imgIcon: "fa-lock", specs: "High security, smooth mechanism" },
    { name: "Heavy Duty PVC Pipe", category: "pipes", price: "₹150/meter", imgIcon: "fa-faucet-drip", specs: "ISI marked, durable" },
    { name: "UPVC Plumbing Fittings", category: "pipes", price: "Various", imgIcon: "fa-wrench", specs: "Leak-proof, temperature resistant" },
    { name: "Decorative Wall Light", category: "electricals", price: "₹600 - ₹3,000", imgIcon: "fa-lightbulb", specs: "Energy efficient, warm glow" },
    { name: "Modular Switch Board", category: "electricals", price: "₹400 - ₹1,200", imgIcon: "fa-toggle-on", specs: "Fire retardant, sleek look" },
    { name: "High Speed Ceiling Fan", category: "electricals", price: "₹1,800 - ₹4,500", imgIcon: "fa-fan", specs: "Aerodynamic blades, silent operation" },
    { name: "White Cement (50kg)", category: "construction", price: "₹850", imgIcon: "fa-trowel-bricks", specs: "Premium grade, smooth finish" }
];

// --- Render Products ---
const productGrid = document.getElementById('productGrid');
const filterBtns = document.querySelectorAll('.filter-btn');

function renderProducts(filter = 'all') {
    productGrid.innerHTML = '';
    
    const filteredProducts = filter === 'all' 
        ? products 
        : products.filter(p => p.category === filter);

    filteredProducts.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-img">
                <i class="fa-solid ${product.imgIcon}"></i>
            </div>
            <div class="product-info">
                <span class="product-category">${product.category.replace('-', ' ')}</span>
                <h3 class="product-title">${product.name}</h3>
                <p class="product-price">${product.price}</p>
                <p style="font-size: 0.9rem; color: var(--text-secondary);">${product.specs}</p>
            </div>
        `;
        productGrid.appendChild(card);
    });
}

// Initial render
renderProducts();

// Filter functionality
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all
        filterBtns.forEach(b => b.classList.remove('active'));
        // Add active to clicked
        btn.classList.add('active');
        // Render filtered
        renderProducts(btn.dataset.filter);
    });
});
