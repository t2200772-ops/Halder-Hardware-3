// --- Theme Toggle ---
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

const currentTheme = localStorage.getItem('theme');
if (currentTheme) {
    body.classList.remove('light-theme', 'dark-theme');
    body.classList.add(currentTheme);
    updateThemeIcon(currentTheme);
}

themeToggle.addEventListener('click', () => {
    if (body.classList.contains('dark-theme')) {
        body.classList.replace('dark-theme', 'light-theme');
        localStorage.setItem('theme', 'light-theme');
        updateThemeIcon('light-theme');
    } else {
        body.classList.replace('light-theme', 'dark-theme');
        localStorage.setItem('theme', 'dark-theme');
        updateThemeIcon('dark-theme');
    }
});

function updateThemeIcon(theme) {
    const icon = themeToggle.querySelector('i');
    if (theme === 'light-theme') {
        icon.classList.replace('fa-sun', 'fa-moon');
    } else {
        icon.classList.replace('fa-moon', 'fa-sun');
    }
}

// --- Scroll Reveal Intersections ---
const revealElements = document.querySelectorAll('.reveal-up');

const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target); // Only reveal once
        }
    });
}, {
    root: null,
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
});

revealElements.forEach(el => revealObserver.observe(el));

// --- Product Data ---
const products = [
    { name: "Monolithic Ceramic Basin", category: "sanitaryware", price: "₹4,500 - ₹12,000", imgIcon: "fa-sink", specs: "High-grade architectural ceramic" },
    { name: "Brushed Steel Vanity", category: "sanitaryware", price: "₹8,000 - ₹25,000", imgIcon: "fa-sink", specs: "304 grade steel, anti-fingerprint" },
    { name: "Matte Black Faucet", category: "bath-fittings", price: "₹3,500 - ₹9,000", imgIcon: "fa-faucet", specs: "Solid brass core, PVD finish" },
    { name: "Rainfall Shower System", category: "bath-fittings", price: "₹12,500 - ₹28,000", imgIcon: "fa-shower", specs: "Thermostatic control, ambient glow" },
    { name: "Minimalist Wardrobe Pull", category: "designer-hardware", price: "₹800 - ₹2,500", imgIcon: "fa-door-open", specs: "Machined zinc alloy, invisible mount" },
    { name: "Smart Interior Lock", category: "designer-hardware", price: "₹4,800 - ₹15,500", imgIcon: "fa-lock", specs: "Biometric access, seamless design" },
    { name: "Acoustic UPVC Pipes", category: "pipes", price: "Request Quote", imgIcon: "fa-faucet-drip", specs: "Sound-dampening, extreme durability" },
    { name: "Industrial Pipe Fittings", category: "pipes", price: "Request Quote", imgIcon: "fa-wrench", specs: "High-pressure certified" },
    { name: "Ambient Sconce Light", category: "electricals", price: "₹2,600 - ₹8,000", imgIcon: "fa-lightbulb", specs: "Dimmable LED, cast brass fixture" },
    { name: "Glass Touch Switch Panel", category: "electricals", price: "₹1,400 - ₹4,200", imgIcon: "fa-toggle-on", specs: "Tempered glass, haptic feedback" },
    { name: "Silent Hub Ceiling Fan", category: "electricals", price: "₹6,800 - ₹14,500", imgIcon: "fa-fan", specs: "BLDC motor, architectural blades" },
    { name: "Ultra-Fine White Cement", category: "construction", price: "₹1,250", imgIcon: "fa-trowel-bricks", specs: "Superior bonding, marble finish" }
];

// --- Render Products ---
const productGrid = document.getElementById('productGrid');
const filterBtns = document.querySelectorAll('.filter-btn');

function renderProducts(filter = 'all') {
    productGrid.innerHTML = '';
    
    const filteredProducts = filter === 'all' 
        ? products 
        : products.filter(p => p.category === filter);

    filteredProducts.forEach((product, index) => {
        const card = document.createElement('div');
        // Add reveal-up and set a staggered transition delay
        card.className = 'product-card reveal-up';
        card.style.transitionDelay = \`\${(index % 4) * 0.1}s\`;
        
        card.innerHTML = \`
            <div class="product-img">
                <i class="fa-solid \${product.imgIcon}"></i>
            </div>
            <div class="product-info">
                <span class="product-category">\${product.category.replace('-', ' ')}</span>
                <h3 class="product-title">\${product.name}</h3>
                <p class="product-price">\${product.price}</p>
                <p class="product-specs">\${product.specs}</p>
            </div>
        \`;
        productGrid.appendChild(card);
        
        // Observe the new elements for the scroll reveal animation
        revealObserver.observe(card);
    });
}

// Initial render
renderProducts();

// Filter functionality
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // Add a slight fade out effect before re-rendering
        productGrid.style.opacity = '0';
        setTimeout(() => {
            renderProducts(btn.dataset.filter);
            productGrid.style.opacity = '1';
        }, 300);
    });
});
