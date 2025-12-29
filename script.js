// Product Data with copyright-free images from Unsplash/Pexels
const products = {
    gold: [
        {
            id: 'G001',
            name: 'Classic Gold Ring',
            type: 'ring',
            price: 25000,
            description: 'Elegant 22K gold ring with intricate design patterns. Perfect for daily wear.',
            image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&h=600&fit=crop',
            weight: '8g'
        },
        {
            id: 'G002',
            name: 'Gold Bangles Set',
            type: 'bangle',
            price: 45000,
            description: 'Set of 4 traditional gold bangles with beautiful engravings.',
            image: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=600&h=600&fit=crop',
            weight: '30g'
        },
        {
            id: 'G003',
            name: 'Gold Necklace',
            type: 'necklace',
            price: 75000,
            description: 'Beautiful gold necklace with intricate pendant design.',
            image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&h=600&fit=crop',
            weight: '25g'
        },
        {
            id: 'G004',
            name: 'Gold Earrings',
            type: 'earring',
            price: 18000,
            description: 'Elegant drop earrings in 22K gold with detailed craftsmanship.',
            image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&h=600&fit=crop',
            weight: '6g'
        },
        {
            id: 'G005',
            name: 'Gold Bracelet',
            type: 'bracelet',
            price: 35000,
            description: 'Charming gold bracelet with traditional patterns.',
            image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&h=600&fit=crop',
            weight: '15g'
        },
        {
            id: 'G006',
            name: 'Gold Wedding Ring Set',
            type: 'ring',
            price: 60000,
            description: 'Matching wedding ring set for couples in pure 22K gold.',
            image: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=600&h=600&fit=crop',
            weight: '18g'
        }
    ],
    silver: [
        {
            id: 'S001',
            name: 'Sterling Silver Ring',
            type: 'ring',
            price: 3500,
            description: 'Beautiful sterling silver ring with gemstone accents.',
            image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&h=600&fit=crop',
            weight: '5g'
        },
        {
            id: 'S002',
            name: 'Silver Choker',
            type: 'necklace',
            price: 4500,
            description: 'Elegant silver choker necklace with modern design.',
            image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&h=600&fit=crop',
            weight: '12g'
        },
        {
            id: 'S003',
            name: 'Silver Bangles',
            type: 'bangle',
            price: 6000,
            description: 'Pair of traditional silver bangles with engraved patterns.',
            image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&h=600&fit=crop',
            weight: '20g'
        },
        {
            id: 'S004',
            name: 'Silver Earrings',
            type: 'earring',
            price: 2800,
            description: 'Delicate silver earrings with contemporary style.',
            image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&h=600&fit=crop',
            weight: '4g'
        },
        {
            id: 'S005',
            name: 'Silver Bracelet',
            type: 'bracelet',
            price: 5200,
            description: 'Chic silver bracelet with adjustable chain.',
            image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&h=600&fit=crop',
            weight: '10g'
        },
        {
            id: 'S006',
            name: 'Silver Pendant Necklace',
            type: 'necklace',
            price: 3800,
            description: 'Stunning silver pendant necklace with intricate details.',
            image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&h=600&fit=crop',
            weight: '8g'
        }
    ],
    platinum: [
        {
            id: 'P001',
            name: 'Platinum Engagement Ring',
            type: 'ring',
            price: 95000,
            description: 'Exquisite platinum engagement ring with diamond centerpiece.',
            image: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=600&h=600&fit=crop',
            weight: '6g'
        },
        {
            id: 'P002',
            name: 'Platinum Necklace',
            type: 'necklace',
            price: 120000,
            description: 'Luxurious platinum necklace with elegant design.',
            image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&h=600&fit=crop',
            weight: '18g'
        },
        {
            id: 'P003',
            name: 'Platinum Wedding Band',
            type: 'ring',
            price: 65000,
            description: 'Classic platinum wedding band for the perfect ceremony.',
            image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&h=600&fit=crop',
            weight: '5g'
        },
        {
            id: 'P004',
            name: 'Platinum Earrings',
            type: 'earring',
            price: 85000,
            description: 'Sophisticated platinum earrings with premium finish.',
            image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&h=600&fit=crop',
            weight: '7g'
        },
        {
            id: 'P005',
            name: 'Platinum Bracelet',
            type: 'bracelet',
            price: 110000,
            description: 'Elegant platinum bracelet with timeless design.',
            image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&h=600&fit=crop',
            weight: '12g'
        },
        {
            id: 'P006',
            name: 'Platinum Chain Necklace',
            type: 'necklace',
            price: 98000,
            description: 'Sleek platinum chain necklace for modern elegance.',
            image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&h=600&fit=crop',
            weight: '15g'
        }
    ],
    diamond: [
        {
            id: 'D001',
            name: 'Diamond Ring',
            type: 'ring',
            price: 150000,
            description: 'Stunning diamond ring with multiple stones in elegant setting.',
            image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&h=600&fit=crop',
            weight: '4g',
            carat: '1.5'
        },
        {
            id: 'D002',
            name: 'Diamond Necklace',
            type: 'necklace',
            price: 250000,
            description: 'Magnificent diamond necklace with certified stones.',
            image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&h=600&fit=crop',
            weight: '12g',
            carat: '3.0'
        },
        {
            id: 'D003',
            name: 'Diamond Choker',
            type: 'necklace',
            price: 180000,
            description: 'Elegant diamond choker with brilliant cut stones.',
            image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&h=600&fit=crop',
            weight: '8g',
            carat: '2.0'
        },
        {
            id: 'D004',
            name: 'Diamond Earrings',
            type: 'earring',
            price: 120000,
            description: 'Sparkling diamond earrings with premium quality stones.',
            image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&h=600&fit=crop',
            weight: '3g',
            carat: '1.0'
        },
        {
            id: 'D005',
            name: 'Diamond Bracelet',
            type: 'bracelet',
            price: 220000,
            description: 'Exquisite diamond bracelet with certified diamonds.',
            image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&h=600&fit=crop',
            weight: '10g',
            carat: '2.5'
        },
        {
            id: 'D006',
            name: 'Diamond Solitaire Ring',
            type: 'ring',
            price: 200000,
            description: 'Classic solitaire diamond ring with brilliant cut center stone.',
            image: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=600&h=600&fit=crop',
            weight: '5g',
            carat: '2.0'
        }
    ]
};

// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking on a link
        const navLinks = document.querySelectorAll('.nav-menu a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
            });
        });
    }

    // Load featured products on homepage
    if (document.getElementById('featuredProducts')) {
        loadFeaturedProducts();
    }

    // Setup filter functionality on category pages (if products are already loaded)
    if (document.querySelector('.filter-buttons') && document.getElementById('productsGrid')?.children.length > 0) {
        setupFilters();
    }
});

// Load Featured Products on Homepage
function loadFeaturedProducts() {
    const featuredContainer = document.getElementById('featuredProducts');
    if (!featuredContainer) return;

    // Get one product from each category
    const featured = [
        products.gold[0],
        products.silver[0],
        products.platinum[0],
        products.diamond[0]
    ];

    featuredContainer.innerHTML = featured.map(product => `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
            </div>
            <div class="product-info">
                <div class="product-type">${getCategoryFromProduct(product)}</div>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-details">
                    ${product.weight ? `<span class="product-weight">Weight: ${product.weight}</span>` : ''}
                    ${product.carat ? `<span class="product-carat">Carat: ${product.carat}</span>` : ''}
                    <span class="product-price">₹${product.price.toLocaleString()}</span>
                </div>
                <button class="product-btn">View Details</button>
            </div>
        </div>
    `).join('');
}

// Get category from product (helper function)
function getCategoryFromProduct(product) {
    if (products.gold.includes(product)) return 'Gold';
    if (products.silver.includes(product)) return 'Silver';
    if (products.platinum.includes(product)) return 'Platinum';
    if (products.diamond.includes(product)) return 'Diamond';
    return '';
}

// Load Category Products
function loadCategoryProducts(category) {
    const productsGrid = document.getElementById('productsGrid');
    if (!productsGrid) return;

    const categoryProducts = products[category] || [];
    
    if (categoryProducts.length === 0) {
        productsGrid.innerHTML = '<p style="text-align: center; grid-column: 1/-1;">No products available in this category.</p>';
        return;
    }

    productsGrid.innerHTML = categoryProducts.map(product => `
        <div class="product-card" data-type="${product.type}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
            </div>
            <div class="product-info">
                <div class="product-type">${product.type.charAt(0).toUpperCase() + product.type.slice(1)}</div>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-details">
                    ${product.weight ? `<span class="product-weight">Weight: ${product.weight}</span>` : ''}
                    ${product.carat ? `<span class="product-carat">Carat: ${product.carat}</span>` : ''}
                    <span class="product-price">₹${product.price.toLocaleString()}</span>
                </div>
                <button class="product-btn">View Details</button>
            </div>
        </div>
    `).join('');

    // Store current category for filtering
    productsGrid.dataset.category = category;
    
    // Setup filters after products are loaded
    setupFilters();
}

// Setup Filter Functionality (using event delegation)
let filterContainer = null;

function setupFilters() {
    const filterButtonsContainer = document.querySelector('.filter-buttons');
    const productsGrid = document.getElementById('productsGrid');

    if (!productsGrid || !filterButtonsContainer) return;
    
    // Use event delegation - attach one listener to the container
    if (!filterContainer) {
        filterContainer = filterButtonsContainer;
        filterButtonsContainer.addEventListener('click', function(e) {
            const button = e.target.closest('.filter-btn');
            if (!button) return;
            
            // Update active button
            filterButtonsContainer.querySelectorAll('.filter-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            button.classList.add('active');

            // Get filter value
            const filterValue = button.getAttribute('data-filter');

            // Filter products
            const productCards = productsGrid.querySelectorAll('.product-card');
            productCards.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-type') === filterValue) {
                    card.style.display = 'block';
                    card.style.animation = 'fadeIn 0.5s';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }
}

// Add fade-in animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);
