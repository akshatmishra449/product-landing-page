// =============================================
// TechStore - Product Landing Page JavaScript
// =============================================

document.addEventListener('DOMContentLoaded', function() {
    // =============================================
    // Product Data
    // =============================================
    const products = [
        {
            id: 1,
            name: "UltraBook Pro X1",
            category: "laptops",
            price: 107999,
            originalPrice: 124999,
            image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&q=80",
            rating: 4.8,
            reviews: 124,
            badge: "sale",
            description: "15.6\" 4K OLED, Intel Core i9, 32GB RAM, 1TB SSD"
        },
        {
            id: 2,
            name: "SmartPhone 15 Pro",
            category: "phones",
            price: 82999,
            originalPrice: null,
            image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&q=80",
            rating: 4.9,
            reviews: 856,
            badge: "new",
            description: "6.7\" ProMotion, A17 Pro Chip, 256GB, Titanium"
        },
        {
            id: 3,
            name: "NoiseCancel Pro",
            category: "audio",
            price: 28999,
            originalPrice: 32999,
            image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80",
            rating: 4.7,
            reviews: 432,
            badge: "sale",
            description: "Active Noise Cancellation, 30hr Battery, Spatial Audio"
        },
        {
            id: 4,
            name: "Tablet Air 5",
            category: "laptops",
            price: 49999,
            originalPrice: null,
            image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&q=80",
            rating: 4.6,
            reviews: 312,
            badge: null,
            description: "10.9\" Liquid Retina, M1 Chip, 256GB, 5G Ready"
        },
        {
            id: 5,
            name: "SmartWatch Ultra",
            category: "accessories",
            price: 66599,
            originalPrice: null,
            image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80",
            rating: 4.8,
            reviews: 234,
            badge: "new",
            description: "49mm Titanium, 100m Water Resistant, 36hr Battery"
        },
        {
            id: 6,
            name: "Wireless Buds 3",
            category: "audio",
            price: 14899,
            originalPrice: 16499,
            image: "https://images.unsplash.com/photo-1572569028738-411a1971d274?w=400&q=80",
            rating: 4.5,
            reviews: 567,
            badge: "sale",
            description: "24hr Battery, IPX4 Sweat Resistant, Quick Charge"
        },
        {
            id: 7,
            name: "Gaming Laptop Z",
            category: "laptops",
            price: 207999,
            originalPrice: null,
            image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400&q=80",
            rating: 4.9,
            reviews: 89,
            badge: "new",
            description: "17.3\" 240Hz, RTX 4090, Intel i9, 64GB RAM"
        },
        {
            id: 8,
            name: "Compact Camera X",
            category: "accessories",
            price: 74699,
            originalPrice: 82999,
            image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&q=80",
            rating: 4.7,
            reviews: 156,
            badge: "sale",
            description: "24.2MP, 4K Video, 5-Axis Stabilization, WiFi"
        },
        {
            id: 9,
            name: "Fold Phone Z",
            category: "phones",
            price: 149499,
            originalPrice: null,
            image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=400&q=80",
            rating: 4.6,
            reviews: 203,
            badge: null,
            description: "7.6\" Foldable AMOLED, 512GB, Multi-Window"
        },
        {
            id: 10,
            name: "Smart Speaker Mini",
            category: "audio",
            price: 8199,
            originalPrice: 10699,
            image: "https://images.unsplash.com/photo-1589492477829-5e65395b66cc?w=400&q=80",
            rating: 4.4,
            reviews: 789,
            badge: "sale",
            description: "360° Sound, Voice Assistant, Smart Home Hub"
        },
        {
            id: 11,
            name: "Portable SSD 2TB",
            category: "accessories",
            price: 20699,
            originalPrice: null,
            image: "https://images.unsplash.com/photo-1597872252165-4827d7f74dae?w=400&q=80",
            rating: 4.8,
            reviews: 445,
            badge: null,
            description: "2000MB/s Speed, USB-C, Shock Resistant"
        },
        {
            id: 12,
            name: "VR Headset Quest",
            category: "accessories",
            price: 41499,
            originalPrice: 49699,
            image: "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=400&q=80",
            rating: 4.7,
            reviews: 321,
            badge: "sale",
            description: "Standalone VR, Touch Controllers, 128GB Storage"
        }
    ];

    // =============================================
    // State Management
    // =============================================
    const CART_KEY = 'techstore-cart';
    let cart = loadCart();
    let currentFilter = 'all';
    let currentTestimonial = 0;

    // =============================================
    // DOM Elements
    // =============================================
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navbar = document.querySelector('.navbar');
    const productsGrid = document.getElementById('productsGrid');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const cartBtn = document.getElementById('cartBtn');
    const cartModal = document.getElementById('cartModal');
    const cartOverlay = document.getElementById('cartOverlay');
    const cartClose = document.getElementById('cartClose');
    const cartItems = document.getElementById('cartItems');
    const cartCount = document.getElementById('cartCount');
    const cartTotal = document.getElementById('cartTotal');
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    const testimonialDots = document.querySelectorAll('.dot');
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const newsletterForm = document.getElementById('newsletterForm');
    const contactForm = document.getElementById('contactForm');
    const navLinks = document.querySelectorAll('.nav-link');

    // =============================================
    // Navigation
    // =============================================
    
    // Mobile menu toggle
    navToggle.addEventListener('click', function() {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
            
            // Update active state
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Update active nav link based on scroll position
        updateActiveNavLink();
    });

    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollY = window.scrollY + 100;

        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop;
            const sectionId = section.getAttribute('id');

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    // =============================================
    // Products Rendering
    // =============================================
    function renderProducts(category = 'all') {
        const filteredProducts = category === 'all' 
            ? products 
            : products.filter(product => product.category === category);

        productsGrid.innerHTML = filteredProducts.map(product => `
            <div class="product-card" data-category="${product.category}">
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}" loading="lazy">
                    ${product.badge ? `<span class="product-badge ${product.badge}">${product.badge}</span>` : ''}
                    <div class="product-actions">
                        <button class="action-btn" aria-label="Quick view" onclick="showQuickView(${product.id})">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                                <circle cx="12" cy="12" r="3"></circle>
                            </svg>
                        </button>
                        <button class="action-btn" aria-label="Add to wishlist">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                            </svg>
                        </button>
                    </div>
                </div>
                <div class="product-info">
                    <span class="product-category">${product.category}</span>
                    <h3 class="product-title">${product.name}</h3>
                    <div class="product-rating">
                        <span class="stars">${'★'.repeat(Math.floor(product.rating))}${product.rating % 1 >= 0.5 ? '½' : ''}</span>
                        <span class="rating-count">(${product.reviews})</span>
                    </div>
                    <div class="product-price">
                        <span class="current-price">₹${product.price.toLocaleString('en-IN')}</span>
                        ${product.originalPrice ? `<span class="original-price">₹${product.originalPrice.toLocaleString('en-IN')}</span>` : ''}
                    </div>
                    <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                        Add to Cart
                    </button>
                </div>
            </div>
        `).join('');
    }

    // =============================================
    // Category Filter
    // =============================================
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const category = this.dataset.category;
            
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Render filtered products
            currentFilter = category;
            renderProducts(category);
        });
    });

    // =============================================
    // Cart Functionality
    // =============================================
    window.addToCart = function(productId) {
        const product = products.find(p => p.id === productId);
        const existingItem = cart.find(item => item.id === productId);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                ...product,
                quantity: 1
            });
        }

        updateCart();
        showToast(`${product.name} added to cart!`);
    };

    window.removeFromCart = function(productId) {
        cart = cart.filter(item => item.id !== productId);
        updateCart();
    };

    // Only ids and quantities are stored, so prices always come from the product list
    function loadCart() {
        try {
            const saved = JSON.parse(localStorage.getItem(CART_KEY)) || [];
            return saved.flatMap(({ id, quantity }) => {
                const product = products.find(p => p.id === id);
                return product && Number.isInteger(quantity) && quantity > 0
                    ? [{ ...product, quantity }]
                    : [];
            });
        } catch (error) {
            return [];
        }
    }

    function saveCart() {
        try {
            localStorage.setItem(CART_KEY, JSON.stringify(
                cart.map(({ id, quantity }) => ({ id, quantity }))
            ));
        } catch (error) {
            // Storage can be unavailable (e.g. private browsing); the cart still works
        }
    }

    function updateCart() {
        saveCart();
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

        cartCount.textContent = totalItems;
        cartTotal.textContent = `₹${totalPrice.toLocaleString('en-IN')}`;

        if (cart.length === 0) {
            cartItems.innerHTML = '<p class="cart-empty">Your cart is empty</p>';
        } else {
            cartItems.innerHTML = cart.map(item => `
                <div class="cart-item">
                    <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                    <div class="cart-item-details">
                        <h4 class="cart-item-title">${item.name}</h4>
                        <p class="cart-item-price">₹${item.price.toLocaleString('en-IN')} x ${item.quantity}</p>
                        <span class="cart-item-remove" onclick="removeFromCart(${item.id})">Remove</span>
                    </div>
                </div>
            `).join('');
        }
    }

    // Cart Modal
    cartBtn.addEventListener('click', function() {
        cartModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });

    function closeCart() {
        cartModal.classList.remove('active');
        document.body.style.overflow = '';
    }

    cartClose.addEventListener('click', closeCart);
    cartOverlay.addEventListener('click', closeCart);

    // Close modal on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeCart();
        }
    });

    // =============================================
    // Toast Notification
    // =============================================
    let toastTimer = null;

    function showToast(message) {
        // Restart the timer so an earlier toast cannot hide this one early
        clearTimeout(toastTimer);
        toastMessage.textContent = message;
        toast.classList.add('show');

        toastTimer = setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }

    // =============================================
    // Testimonials Slider
    // =============================================
    function showTestimonial(index) {
        testimonialCards.forEach(card => card.classList.remove('active'));
        testimonialDots.forEach(dot => dot.classList.remove('active'));

        testimonialCards[index].classList.add('active');
        testimonialDots[index].classList.add('active');
        currentTestimonial = index;
    }

    testimonialDots.forEach((dot, index) => {
        dot.addEventListener('click', () => showTestimonial(index));
    });

    // Auto-rotate testimonials
    setInterval(() => {
        const nextIndex = (currentTestimonial + 1) % testimonialCards.length;
        showTestimonial(nextIndex);
    }, 5000);

    // =============================================
    // Form Handling
    // =============================================
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = this.querySelector('input[type="email"]').value;
        showToast(`Thanks for subscribing with ${email}!`);
        this.reset();
    });

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        showToast('Message sent successfully! We\'ll get back to you soon.');
        this.reset();
    });

    // =============================================
    // Quick View (placeholder function)
    // =============================================
    window.showQuickView = function(productId) {
        const product = products.find(p => p.id === productId);
        showToast(`Quick view: ${product.name} - ${product.description}`);
    };

    // =============================================
    // Intersection Observer for Animations
    // =============================================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe all cards and sections
    document.querySelectorAll('.feature-card, .product-card, .testimonial-card').forEach(el => {
        observer.observe(el);
    });

    // =============================================
    // Initialize
    // =============================================
    renderProducts();
    updateCart();

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const href = this.getAttribute('href');
            // A bare "#" is a placeholder link, not a valid selector
            if (href === '#') return;
            const target = document.querySelector(href);
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    console.log('TechStore initialized successfully! 🚀');
});
