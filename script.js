
// ======================================
// THE BLING GIRL - WEBSITE JAVASCRIPT
// ======================================

// Product demo data.
// Replace these details with actual product data.

const products = [
    {
        id: 1,
        name: "Golden Bloom Earrings",
        category: "earrings",
        price: 599,
        oldPrice: 799,
        tag: "BESTSELLER",
        image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=700",
        description: "A beautiful statement piece designed to add effortless elegance to your everyday look."
    },
    {
        id: 2,
        name: "Pearl Drop Necklace",
        category: "necklaces",
        price: 899,
        oldPrice: 1199,
        tag: "NEW ARRIVAL",
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=700",
        description: "A timeless necklace that brings a touch of sophistication to every outfit."
    },
    {
        id: 3,
        name: "Classic Gold Bracelet",
        category: "bracelets",
        price: 499,
        oldPrice: 699,
        tag: "TRENDING",
        image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=700",
        description: "A delicate bracelet made for everyday styling and special occasions."
    },
    {
        id: 4,
        name: "Crystal Shine Ring",
        category: "rings",
        price: 399,
        oldPrice: 599,
        tag: "JUST IN",
        image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=700",
        description: "A minimal yet eye-catching ring that makes a lovely addition to your collection."
    },
    {
        id: 5,
        name: "Statement Party Earrings",
        category: "earrings",
        price: 749,
        oldPrice: 999,
        tag: "POPULAR",
        image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=700",
        description: "A bold accessory to make your party and celebration looks unforgettable."
    },
    {
        id: 6,
        name: "Minimal Layered Necklace",
        category: "necklaces",
        price: 699,
        oldPrice: 899,
        tag: "BESTSELLER",
        image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=700",
        description: "A versatile layered necklace for a clean and elegant everyday style."
    },
    {
        id: 7,
        name: "Golden Charm Bracelet",
        category: "bracelets",
        price: 549,
        oldPrice: 749,
        tag: "NEW",
        image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=700",
        description: "A charming accessory that adds a playful touch to your personal style."
    },
    {
        id: 8,
        name: "Elegant Crystal Ring",
        category: "rings",
        price: 449,
        oldPrice: 649,
        tag: "TRENDING",
        image: "https://images.unsplash.com/photo-1599459183200-59c7687a0278?w=700",
        description: "A sparkling ring for those little moments when you want to shine."
    }
];

// ======================================
// APP STATE
// ======================================

let cart = [];
let wishlist = [];

let activeFilter = "all";
let searchTerm = "";

// ======================================
// ELEMENTS
// ======================================

const productGrid = document.getElementById("productGrid");
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const wishlistCount = document.getElementById("wishlistCount");
const cartTotal = document.getElementById("cartTotal");
const searchPanel = document.getElementById("searchPanel");
const searchInput = document.getElementById("searchInput");

// ======================================
// TOAST MESSAGE
// ======================================

let toastTimer;

function showToast(message) {
    const toast = document.getElementById("customToast");

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}

// ======================================
// RENDER PRODUCTS
// ======================================

function renderProducts() {

    if (!productGrid) return;

    const filteredProducts = products.filter(product => {

        const matchesCategory =
            activeFilter === "all" ||
            product.category === activeFilter;

        const matchesSearch =
            product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.category.toLowerCase().includes(searchTerm.toLowerCase());

        return matchesCategory && matchesSearch;
    });

    document.getElementById("productResultCount").textContent =
        `${filteredProducts.length} PRODUCTS`;

    if (filteredProducts.length === 0) {
        productGrid.innerHTML = `
            <div class="col-12 text-center py-5">
                <h4>No products found</h4>
                <p>Try another search or category.</p>
            </div>
        `;
        return;
    }

    productGrid.innerHTML = filteredProducts.map(product => {

        const isWishlisted = wishlist.includes(product.id);

        return `
            <div class="col-6 col-lg-3">

                <div class="product-card">

                    <div class="product-image-wrap">

                        <img
                            src="${product.image}"
                            alt="${product.name}"
                            loading="lazy"
                        >

                        <span class="product-tag">
                            ${product.tag}
                        </span>

                        <button
                            class="product-wishlist ${isWishlisted ? "active" : ""}"
                            onclick="toggleWishlist(${product.id})"
                            aria-label="Toggle wishlist"
                        >
                            <i class="bi ${isWishlisted ? "bi-heart-fill" : "bi-heart"}"></i>
                        </button>

                        <button
                            class="quick-view-btn"
                            onclick="openQuickView(${product.id})"
                        >
                            QUICK VIEW
                        </button>

                    </div>

                    <div class="product-info">

                        <h3>${product.name}</h3>

                        <div class="product-price">
                            <span>₹${product.price.toLocaleString("en-IN")}</span>
                            <del>₹${product.oldPrice.toLocaleString("en-IN")}</del>
                        </div>

                        <button
                            class="add-cart-btn"
                            onclick="addToCart(${product.id})"
                        >
                            ADD TO BAG +
                        </button>

                    </div>

                </div>

            </div>
        `;

    }).join("");
}

// ======================================
// FILTER PRODUCTS
// ======================================

document.querySelectorAll(".filter-btn").forEach(button => {

    button.addEventListener("click", () => {

        document.querySelectorAll(".filter-btn").forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        activeFilter = button.dataset.filter;

        renderProducts();
    });

});

// Category cards also filter products.

document.querySelectorAll(".category-card").forEach(card => {

    card.addEventListener("click", () => {

        activeFilter = card.dataset.category;

        document.querySelectorAll(".filter-btn").forEach(btn => {
            btn.classList.toggle(
                "active",
                btn.dataset.filter === activeFilter
            );
        });

        renderProducts();
    });

});

// ======================================
// SEARCH
// ======================================

function openSearch() {
    searchPanel.classList.add("active");

    setTimeout(() => {
        searchInput.focus();
    }, 300);
}

function closeSearch() {
    searchPanel.classList.remove("active");
}

document.getElementById("searchToggle").addEventListener("click", openSearch);
document.getElementById("closeSearch").addEventListener("click", closeSearch);

document.getElementById("mobileSearch").addEventListener("click", openSearch);

searchInput.addEventListener("input", function () {

    searchTerm = this.value.trim();

    renderProducts();

    document.getElementById("products").scrollIntoView({
        behavior: "smooth"
    });

});

// ======================================
// WISHLIST
// ======================================

function toggleWishlist(productId) {

    if (wishlist.includes(productId)) {

        wishlist = wishlist.filter(id => id !== productId);

        showToast("Removed from wishlist");

    } else {

        wishlist.push(productId);

        showToast("Added to wishlist ❤️");

    }

    updateWishlistCount();
    renderProducts();
}

function updateWishlistCount() {
    wishlistCount.textContent = wishlist.length;
}

document.getElementById("wishlistHeader").addEventListener("click", () => {

    if (wishlist.length === 0) {
        showToast("Your wishlist is empty");
        return;
    }

    activeFilter = "all";
    searchTerm = "";

    searchInput.value = "";

    document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.filter === "all");
    });

    renderProducts();

    showToast(`${wishlist.length} favourite products saved`);

    document.getElementById("products").scrollIntoView({
        behavior: "smooth"
    });

});

// ======================================
// CART FUNCTIONS
// ======================================

function addToCart(productId) {

    const product = products.find(item => item.id === productId);

    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCart();

    showToast(`${product.name} added to bag`);

}

function updateCart() {

    const totalItems = cart.reduce((sum, item) => {
        return sum + item.quantity;
    }, 0);

    const totalPrice = cart.reduce((sum, item) => {
        return sum + item.price * item.quantity;
    }, 0);

    cartCount.textContent = totalItems;

    document.getElementById("drawerCartCount").textContent =
        `(${totalItems})`;

    cartTotal.textContent = `₹${totalPrice.toLocaleString("en-IN")}`;

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="bi bi-bag-heart"></i>
                <p>Your bag is waiting for some sparkle.</p>
            </div>
        `;

        return;
    }

    cartItems.innerHTML = cart.map(item => `

        <div class="cart-item">

            <img src="${item.image}" alt="${item.name}">

            <div class="cart-item-info">

                <h4>${item.name}</h4>

                <p>₹${(item.price * item.quantity).toLocaleString("en-IN")}</p>

                <div class="quantity-control">

                    <button onclick="changeQuantity(${item.id}, -1)">-</button>

                    <span>${item.quantity}</span>

                    <button onclick="changeQuantity(${item.id}, 1)">+</button>

                </div>

                <button
                    class="remove-cart"
                    onclick="removeFromCart(${item.id})"
                >
                    REMOVE
                </button>

            </div>

        </div>

    `).join("");

}

function changeQuantity(productId, change) {

    const item = cart.find(product => product.id === productId);

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        removeFromCart(productId);
        return;
    }

    updateCart();

}

function removeFromCart(productId) {

    cart = cart.filter(item => item.id !== productId);

    updateCart();

    showToast("Product removed from bag");

}

function openCart() {
    cartDrawer.classList.add("active");
    cartOverlay.classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeCart() {
    cartDrawer.classList.remove("active");
    cartOverlay.classList.remove("active");
    document.body.style.overflow = "";
}

document.getElementById("cartToggle").addEventListener("click", openCart);
document.getElementById("mobileCart").addEventListener("click", openCart);
document.getElementById("cartClose").addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

// ======================================
// QUICK VIEW
// ======================================

function openQuickView(productId) {

    const product = products.find(item => item.id === productId);

    if (!product) return;

    document.getElementById("quickViewContent").innerHTML = `

        <div class="quick-view-layout">

            <img src="${product.image}" alt="${product.name}">

            <div class="quick-view-details">

                <span class="eyebrow">${product.tag}</span>

                <h2>${product.name}</h2>

                <div class="quick-view-price">
                    ₹${product.price.toLocaleString("en-IN")}
                </div>

                <p>${product.description}</p>

                <button
                    class="checkout-btn"
                    onclick="addToCart(${product.id}); bootstrap.Modal.getInstance(document.getElementById('quickViewModal')).hide();"
                >
                    ADD TO BAG +
                </button>

            </div>

        </div>

    `;

    const modal = new bootstrap.Modal(
        document.getElementById("quickViewModal")
    );

    modal.show();

}

// ======================================
// MOBILE MENU
// ======================================

const mobileMenu = document.getElementById("mobileMenu");

document.getElementById("menuToggle").addEventListener("click", () => {
    mobileMenu.classList.add("active");
});

document.getElementById("menuClose").addEventListener("click", () => {
    mobileMenu.classList.remove("active");
});

mobileMenu.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {
        mobileMenu.classList.remove("active");
    });

});

// ======================================
// NEWSLETTER
// ======================================

document.getElementById("newsletterForm").addEventListener("submit", function(e) {

    e.preventDefault();

    const email = document.getElementById("newsletterEmail").value;

    document.getElementById("newsletterMessage").textContent =
        `Thank you! ${email} has been entered.`;

    this.reset();

});

// ======================================
// CHECKOUT DEMO
// ======================================

document.getElementById("checkoutBtn").addEventListener("click", () => {

    if (cart.length === 0) {
        showToast("Your bag is empty");
        return;
    }

    showToast("Checkout integration is not connected yet.");

});

// ======================================
// SCROLL REVEAL ANIMATION
// ======================================

const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            revealObserver.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});

function initializeReveal() {

    document.querySelectorAll(".reveal").forEach(element => {
        revealObserver.observe(element);
    });

}

// ======================================
// HEADER SCROLL EFFECT
// ======================================

window.addEventListener("scroll", () => {

    const header = document.getElementById("mainHeader");

    if (window.scrollY > 40) {
        header.style.boxShadow = "0 8px 25px #0000000a";
    } else {
        header.style.boxShadow = "none";
    }

});

// ======================================
// HERO PARALLAX
// ======================================

const heroImage = document.querySelector(".hero-image");

if (heroImage && window.matchMedia("(hover: hover)").matches) {

    document.querySelector(".hero-visual").addEventListener("mousemove", (e) => {

        const rect = e.currentTarget.getBoundingClientRect();

        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;

        heroImage.style.transform =
            `scale(1.03) translate(${x * 12}px, ${y * 12}px)`;

    });

    document.querySelector(".hero-visual").addEventListener("mouseleave", () => {
        heroImage.style.transform = "";
    });

}

// ======================================
// INITIALIZE
// ======================================

document.addEventListener("DOMContentLoaded", () => {

    renderProducts();

    updateCart();

    updateWishlistCount();

    initializeReveal();

});
