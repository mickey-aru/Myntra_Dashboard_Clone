/* ===== PRODUCT DATA (36 products with real images) ===== */
const products = [
  {
    id: 1,
    brand: "Roadster",
    name: "Men Slim Fit Casual Shirt",
    price: 899,
    originalPrice: 1799,
    discount: 50,
    category: "men",
    rating: 4.3,
    ratingCount: 12400,
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400&h=520&fit=crop"
  },
  {
    id: 2,
    brand: "H&M",
    name: "Women Floral Print Dress",
    price: 1299,
    originalPrice: 2599,
    discount: 50,
    category: "women",
    rating: 4.5,
    ratingCount: 8730,
    image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&h=520&fit=crop"
  },
  {
    id: 3,
    brand: "Nike",
    name: "Air Max 270 Running Shoes",
    price: 6995,
    originalPrice: 11495,
    discount: 39,
    category: "footwear",
    rating: 4.6,
    ratingCount: 15200,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=520&fit=crop"
  },
  {
    id: 4,
    brand: "Mango",
    name: "Women A-Line Midi Skirt",
    price: 1599,
    originalPrice: 3199,
    discount: 50,
    category: "women",
    rating: 4.2,
    ratingCount: 5600,
    image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=400&h=520&fit=crop"
  },
  {
    id: 5,
    brand: "U.S. Polo Assn.",
    name: "Men Striped Polo T-Shirt",
    price: 1049,
    originalPrice: 2099,
    discount: 50,
    category: "men",
    rating: 4.4,
    ratingCount: 9800,
    image: "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=400&h=520&fit=crop"
  },
  {
    id: 6,
    brand: "Adidas",
    name: "Ultraboost Light Sneakers",
    price: 8999,
    originalPrice: 16999,
    discount: 47,
    category: "footwear",
    rating: 4.7,
    ratingCount: 11500,
    image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400&h=520&fit=crop"
  },
  {
    id: 7,
    brand: "ONLY",
    name: "Women Cropped Denim Jacket",
    price: 1799,
    originalPrice: 3599,
    discount: 50,
    category: "women",
    rating: 4.3,
    ratingCount: 4300,
    image: "https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=400&h=520&fit=crop"
  },
  {
    id: 8,
    brand: "Levi's",
    name: "Men 511 Slim Fit Jeans",
    price: 2199,
    originalPrice: 3999,
    discount: 45,
    category: "men",
    rating: 4.5,
    ratingCount: 18200,
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=520&fit=crop"
  },
  {
    id: 9,
    brand: "Maybelline",
    name: "Superstay Matte Lipstick",
    price: 549,
    originalPrice: 899,
    discount: 39,
    category: "beauty",
    rating: 4.4,
    ratingCount: 22300,
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400&h=520&fit=crop"
  },
  {
    id: 10,
    brand: "Puma",
    name: "Men Graphic Print Sneakers",
    price: 3499,
    originalPrice: 6999,
    discount: 50,
    category: "footwear",
    rating: 4.3,
    ratingCount: 7600,
    image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=520&fit=crop"
  },
  {
    id: 11,
    brand: "Allen Solly",
    name: "Men Formal Blazer",
    price: 3999,
    originalPrice: 7999,
    discount: 50,
    category: "men",
    rating: 4.4,
    ratingCount: 3400,
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=400&h=520&fit=crop"
  },
  {
    id: 12,
    brand: "Zara",
    name: "Women Satin Wrap Top",
    price: 1499,
    originalPrice: 2990,
    discount: 50,
    category: "women",
    rating: 4.1,
    ratingCount: 6700,
    image: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=400&h=520&fit=crop"
  },
  {
    id: 13,
    brand: "Home Centre",
    name: "Printed Cushion Covers Set",
    price: 699,
    originalPrice: 1299,
    discount: 46,
    category: "home-living",
    rating: 4.2,
    ratingCount: 4500,
    image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=400&h=520&fit=crop"
  },
  {
    id: 14,
    brand: "Lakme",
    name: "9 to 5 Primer + Foundation",
    price: 625,
    originalPrice: 1050,
    discount: 40,
    category: "beauty",
    rating: 4.3,
    ratingCount: 19500,
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=520&fit=crop"
  },
  {
    id: 15,
    brand: "Jack & Jones",
    name: "Men Printed Hooded Sweatshirt",
    price: 1599,
    originalPrice: 3199,
    discount: 50,
    category: "men",
    rating: 4.5,
    ratingCount: 8900,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=520&fit=crop"
  },
  {
    id: 16,
    brand: "W",
    name: "Women Anarkali Kurta Set",
    price: 1899,
    originalPrice: 3799,
    discount: 50,
    category: "women",
    rating: 4.6,
    ratingCount: 11200,
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&h=520&fit=crop"
  },
  {
    id: 17,
    brand: "Max Kids",
    name: "Boys Graphic Print T-Shirt",
    price: 399,
    originalPrice: 799,
    discount: 50,
    category: "kids",
    rating: 4.3,
    ratingCount: 5600,
    image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=400&h=520&fit=crop"
  },
  {
    id: 18,
    brand: "Daniel Wellington",
    name: "Petite Sheffield Watch",
    price: 9990,
    originalPrice: 14990,
    discount: 33,
    category: "accessories",
    rating: 4.7,
    ratingCount: 3200,
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400&h=520&fit=crop"
  },
  {
    id: 19,
    brand: "Tommy Hilfiger",
    name: "Men Classic Oxford Shirt",
    price: 2799,
    originalPrice: 4999,
    discount: 44,
    category: "men",
    rating: 4.6,
    ratingCount: 6400,
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=520&fit=crop"
  },
  {
    id: 20,
    brand: "Forever 21",
    name: "Women Bodycon Mini Dress",
    price: 899,
    originalPrice: 1799,
    discount: 50,
    category: "women",
    rating: 4.0,
    ratingCount: 7800,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=520&fit=crop"
  },
  {
    id: 21,
    brand: "Spaces",
    name: "King Size Bedsheet Set",
    price: 1299,
    originalPrice: 2499,
    discount: 48,
    category: "home-living",
    rating: 4.4,
    ratingCount: 6300,
    image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=400&h=520&fit=crop"
  },
  {
    id: 22,
    brand: "MAC",
    name: "Retro Matte Liquid Lipcolour",
    price: 1850,
    originalPrice: 2500,
    discount: 26,
    category: "beauty",
    rating: 4.5,
    ratingCount: 14600,
    image: "https://images.unsplash.com/photo-1631214500115-598fc2cb8ada?w=400&h=520&fit=crop"
  },
  {
    id: 23,
    brand: "Woodland",
    name: "Men Leather Trekking Boots",
    price: 3495,
    originalPrice: 5995,
    discount: 42,
    category: "footwear",
    rating: 4.4,
    ratingCount: 9200,
    image: "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?w=400&h=520&fit=crop"
  },
  {
    id: 24,
    brand: "Peter England",
    name: "Men Checkered Formal Shirt",
    price: 999,
    originalPrice: 1999,
    discount: 50,
    category: "men",
    rating: 4.3,
    ratingCount: 11800,
    image: "https://images.unsplash.com/photo-1598033129183-c4f50c736c10?w=400&h=520&fit=crop"
  },
  {
    id: 25,
    brand: "Biba",
    name: "Women Printed Palazzos",
    price: 749,
    originalPrice: 1499,
    discount: 50,
    category: "women",
    rating: 4.2,
    ratingCount: 8400,
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400&h=520&fit=crop"
  },
  {
    id: 26,
    brand: "Carter's",
    name: "Girls Floral Party Dress",
    price: 899,
    originalPrice: 1599,
    discount: 44,
    category: "kids",
    rating: 4.5,
    ratingCount: 3800,
    image: "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=400&h=520&fit=crop"
  },
  {
    id: 27,
    brand: "Fossil",
    name: "Men Chronograph Watch",
    price: 7495,
    originalPrice: 12995,
    discount: 42,
    category: "accessories",
    rating: 4.6,
    ratingCount: 5100,
    image: "https://images.unsplash.com/photo-1539874754764-5a96559165b0?w=400&h=520&fit=crop"
  },
  {
    id: 28,
    brand: "The Body Shop",
    name: "Tea Tree Skin Clearing Set",
    price: 1495,
    originalPrice: 2495,
    discount: 40,
    category: "beauty",
    rating: 4.4,
    ratingCount: 10200,
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400&h=520&fit=crop"
  },
  {
    id: 29,
    brand: "Calvin Klein",
    name: "Men Slim Fit Chinos",
    price: 2499,
    originalPrice: 4999,
    discount: 50,
    category: "men",
    rating: 4.5,
    ratingCount: 4700,
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400&h=520&fit=crop"
  },
  {
    id: 30,
    brand: "AND",
    name: "Women Printed Maxi Dress",
    price: 2199,
    originalPrice: 3999,
    discount: 45,
    category: "women",
    rating: 4.3,
    ratingCount: 5900,
    image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=400&h=520&fit=crop"
  },
  {
    id: 31,
    brand: "Marks & Spencer",
    name: "Luxury Bath Towel Set",
    price: 999,
    originalPrice: 1999,
    discount: 50,
    category: "home-living",
    rating: 4.5,
    ratingCount: 7200,
    image: "https://images.unsplash.com/photo-1583845112239-97ef1341b271?w=400&h=520&fit=crop"
  },
  {
    id: 32,
    brand: "Crocs",
    name: "Classic Clog Sandals",
    price: 2495,
    originalPrice: 3995,
    discount: 38,
    category: "footwear",
    rating: 4.3,
    ratingCount: 13400,
    image: "https://images.unsplash.com/photo-1603487742131-4160ec999306?w=400&h=520&fit=crop"
  },
  {
    id: 33,
    brand: "UCB Kids",
    name: "Boys Denim Shorts",
    price: 599,
    originalPrice: 1199,
    discount: 50,
    category: "kids",
    rating: 4.2,
    ratingCount: 4100,
    image: "https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=400&h=520&fit=crop"
  },
  {
    id: 34,
    brand: "Ray-Ban",
    name: "Aviator Classic Sunglasses",
    price: 5990,
    originalPrice: 8490,
    discount: 29,
    category: "accessories",
    rating: 4.7,
    ratingCount: 8900,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&h=520&fit=crop"
  },
  {
    id: 35,
    brand: "Fabindia",
    name: "Handwoven Cotton Curtains",
    price: 1599,
    originalPrice: 2799,
    discount: 43,
    category: "home-living",
    rating: 4.3,
    ratingCount: 3200,
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=400&h=520&fit=crop"
  },
  {
    id: 36,
    brand: "Puma Kids",
    name: "Kids Sport Shoes",
    price: 1799,
    originalPrice: 3499,
    discount: 49,
    category: "kids",
    rating: 4.4,
    ratingCount: 6100,
    image: "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=400&h=520&fit=crop"
  }
];

/* ===== STATE ===== */
let cart = [];
let wishlist = [];
let currentCategory = "all";
let currentSort = "featured";
let currentView = "grid";
let currentSection = "dashboard";

/* ===== DOM REFS ===== */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const menuToggle = $("#menuToggle");
const sidebar = $("#sidebar");
const sidebarItems = $$(".sidebar li");
const mainContent = $("#mainContent");
const productGrid = $("#productGrid");
const searchInput = $("#searchInput");
const searchClear = $("#searchClear");
const categoryFilter = $("#categoryFilter");
const sortFilter = $("#sortFilter");
const productCount = $("#productCount");
const sectionTitle = $("#sectionTitle");
const statsSection = $("#statsSection");
const filterBar = $(".filter-bar");
const wishlistSection = $("#wishlistSection");
const wishlistGrid = $("#wishlistGrid");
const cartBtn = $("#cartBtn");
const cartDrawer = $("#cartDrawer");
const cartOverlay = $("#cartOverlay");
const cartClose = $("#cartClose");
const cartItems = $("#cartItems");
const cartFooter = $("#cartFooter");
const cartTotal = $("#cartTotal");
const cartCount = $("#cartCount");
const wishlistCount = $("#wishlistCount");
const offerBanner = $("#offerBanner");
const bannerClose = $("#bannerClose");
const toast = $("#toast");
const mainWrapper = $(".main-wrapper");

/* ===== HELPERS ===== */
function formatPrice(num) {
  return "₹" + num.toLocaleString("en-IN");
}

function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove("show"), 2200);
}

function updateBadge(el, count) {
  el.textContent = count;
  el.classList.toggle("show", count > 0);
}

/* ===== RENDER PRODUCTS ===== */
function getFilteredProducts() {
  let filtered = [...products];
  const query = searchInput.value.toLowerCase().trim();

  if (currentCategory !== "all") {
    filtered = filtered.filter((p) => p.category === currentCategory);
  }

  if (query) {
    filtered = filtered.filter(
      (p) =>
        p.brand.toLowerCase().includes(query) ||
        p.name.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query)
    );
  }

  switch (currentSort) {
    case "price-low":
      filtered.sort((a, b) => a.price - b.price);
      break;
    case "price-high":
      filtered.sort((a, b) => b.price - a.price);
      break;
    case "rating":
      filtered.sort((a, b) => b.rating - a.rating);
      break;
    case "discount":
      filtered.sort((a, b) => b.discount - a.discount);
      break;
  }

  return filtered;
}

function renderProducts() {
  const filtered = getFilteredProducts();
  productCount.textContent = `(${filtered.length} products)`;

  if (filtered.length === 0) {
    productGrid.innerHTML = `
      <div class="empty-state">
        <i class="fas fa-search"></i>
        <p>No products found</p>
        <span>Try changing your filters or search term</span>
      </div>`;
    return;
  }

  productGrid.innerHTML = filtered
    .map(
      (p, i) => `
    <div class="product-card" style="animation-delay: ${i * 0.04}s">
      <div class="image-wrapper">
        <img src="${p.image}" alt="${p.brand} ${p.name}" loading="lazy">
        ${p.discount >= 40 ? `<span class="discount-badge">${p.discount}% OFF</span>` : ""}
        <button class="wishlist-btn ${wishlist.includes(p.id) ? "wishlisted" : ""}" data-id="${p.id}" aria-label="Add to wishlist">
          <i class="fas fa-heart"></i>
        </button>
        <div class="rating-tag">
          <span>${p.rating}</span>
          <i class="fas fa-star"></i>
          <span>| ${p.ratingCount >= 1000 ? (p.ratingCount / 1000).toFixed(1) + "k" : p.ratingCount}</span>
        </div>
      </div>
      <div class="card-body">
        <div class="brand-name">${p.brand}</div>
        <div class="product-name">${p.name}</div>
        <div class="price-row">
          <span class="current-price">${formatPrice(p.price)}</span>
          <span class="original-price">${formatPrice(p.originalPrice)}</span>
          <span class="discount-text">(${p.discount}% OFF)</span>
        </div>
        <button class="add-to-bag ${cart.some((c) => c.id === p.id) ? "in-bag" : ""}" data-id="${p.id}">
          ${cart.some((c) => c.id === p.id) ? '<i class="fas fa-check"></i> ADDED' : '<i class="fas fa-shopping-bag"></i> ADD TO BAG'}
        </button>
      </div>
    </div>`
    )
    .join("");

  attachCardListeners();
}

function attachCardListeners() {
  $$(".wishlist-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      toggleWishlist(parseInt(btn.dataset.id));
    });
  });

  $$(".add-to-bag").forEach((btn) => {
    btn.addEventListener("click", () => {
      addToCart(parseInt(btn.dataset.id));
    });
  });
}

/* ===== CART ===== */
function addToCart(id) {
  const existing = cart.find((c) => c.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id, qty: 1 });
  }
  const product = products.find((p) => p.id === id);
  showToast(`${product.brand} added to bag!`);
  updateCartUI();
  renderProducts();
}

function removeFromCart(id) {
  cart = cart.filter((c) => c.id !== id);
  updateCartUI();
  renderProducts();
}

function updateCartQty(id, delta) {
  const item = cart.find((c) => c.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(id);
    return;
  }
  updateCartUI();
}

function updateCartUI() {
  const totalItems = cart.reduce((s, c) => s + c.qty, 0);
  updateBadge(cartCount, totalItems);

  if (cart.length === 0) {
    cartItems.innerHTML = `
      <div class="empty-state">
        <i class="fas fa-shopping-bag"></i>
        <p>Your bag is empty</p>
        <span>Add items to get started!</span>
      </div>`;
    cartFooter.style.display = "none";
    return;
  }

  cartFooter.style.display = "block";
  let totalPrice = 0;

  cartItems.innerHTML = cart
    .map((c) => {
      const p = products.find((pr) => pr.id === c.id);
      totalPrice += p.price * c.qty;
      return `
      <div class="cart-item">
        <img src="${p.image}" alt="${p.brand}">
        <div class="cart-item-info">
          <div class="item-brand">${p.brand}</div>
          <div class="item-name">${p.name}</div>
          <div class="item-price">${formatPrice(p.price * c.qty)}</div>
          <div class="qty-controls">
            <button onclick="updateCartQty(${p.id}, -1)">−</button>
            <span>${c.qty}</span>
            <button onclick="updateCartQty(${p.id}, 1)">+</button>
          </div>
        </div>
        <button class="remove-item" onclick="removeFromCart(${p.id})">
          <i class="fas fa-trash-alt"></i>
        </button>
      </div>`;
    })
    .join("");

  cartTotal.textContent = formatPrice(totalPrice);
}

function openCart() {
  cartDrawer.classList.add("open");
  cartOverlay.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartOverlay.classList.remove("open");
  document.body.style.overflow = "";
}

/* ===== WISHLIST ===== */
function toggleWishlist(id) {
  const idx = wishlist.indexOf(id);
  const product = products.find((p) => p.id === id);
  if (idx === -1) {
    wishlist.push(id);
    showToast(`${product.brand} added to wishlist!`);
  } else {
    wishlist.splice(idx, 1);
    showToast(`${product.brand} removed from wishlist`);
  }
  updateBadge(wishlistCount, wishlist.length);
  renderProducts();
  if (currentSection === "wishlist-section") renderWishlist();
}

function renderWishlist() {
  if (wishlist.length === 0) {
    wishlistGrid.innerHTML = `
      <div class="empty-state">
        <i class="fas fa-heart-broken"></i>
        <p>Your wishlist is empty</p>
        <span>Browse products and add items you love!</span>
      </div>`;
    return;
  }

  wishlistGrid.innerHTML = wishlist
    .map((id) => {
      const p = products.find((pr) => pr.id === id);
      return `
      <div class="product-card">
        <div class="image-wrapper">
          <img src="${p.image}" alt="${p.brand} ${p.name}" loading="lazy">
          <button class="wishlist-btn wishlisted" data-id="${p.id}" style="opacity:1;transform:scale(1);" aria-label="Remove from wishlist">
            <i class="fas fa-heart"></i>
          </button>
          <div class="rating-tag">
            <span>${p.rating}</span>
            <i class="fas fa-star"></i>
          </div>
        </div>
        <div class="card-body">
          <div class="brand-name">${p.brand}</div>
          <div class="product-name">${p.name}</div>
          <div class="price-row">
            <span class="current-price">${formatPrice(p.price)}</span>
            <span class="original-price">${formatPrice(p.originalPrice)}</span>
            <span class="discount-text">(${p.discount}% OFF)</span>
          </div>
          <button class="add-to-bag ${cart.some((c) => c.id === p.id) ? "in-bag" : ""}" data-id="${p.id}">
            ${cart.some((c) => c.id === p.id) ? '<i class="fas fa-check"></i> ADDED' : '<i class="fas fa-shopping-bag"></i> ADD TO BAG'}
          </button>
        </div>
      </div>`;
    })
    .join("");

  wishlistGrid.querySelectorAll(".wishlist-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      toggleWishlist(parseInt(btn.dataset.id));
    });
  });

  wishlistGrid.querySelectorAll(".add-to-bag").forEach((btn) => {
    btn.addEventListener("click", () => {
      addToCart(parseInt(btn.dataset.id));
    });
  });
}

/* ===== SIDEBAR NAVIGATION ===== */
function switchSection(section) {
  currentSection = section;

  sidebarItems.forEach((li) => {
    li.classList.toggle("active", li.dataset.section === section);
  });

  const isDashboard = [
    "dashboard",
    "trending",
    "deals",
    "new-arrivals",
    "categories",
    "brands",
    "orders"
  ].includes(section);

  statsSection.classList.toggle("hidden", !isDashboard || section === "orders");
  filterBar.classList.toggle("hidden", !isDashboard);
  productGrid.classList.toggle("hidden", !isDashboard);
  wishlistSection.classList.toggle("hidden", section !== "wishlist-section");

  const titleMap = {
    dashboard: "Featured Products",
    orders: "Your Orders",
    trending: "Trending Now",
    deals: "Top Deals",
    "new-arrivals": "New Arrivals",
    categories: "Shop by Category",
    brands: "Top Brands",
    "wishlist-section": "My Wishlist",
    settings: "Settings"
  };

  sectionTitle.textContent = titleMap[section] || "Featured Products";

  if (section === "deals") {
    currentSort = "discount";
    sortFilter.value = "discount";
  } else if (section === "trending") {
    currentSort = "rating";
    sortFilter.value = "rating";
  } else if (section === "new-arrivals") {
    currentSort = "featured";
    sortFilter.value = "featured";
  }

  if (isDashboard) renderProducts();
  if (section === "wishlist-section") renderWishlist();

  if (window.innerWidth <= 1024) {
    sidebar.classList.remove("open");
  }
}

/* ===== EVENT LISTENERS ===== */

// Sidebar
sidebarItems.forEach((item) => {
  item.addEventListener("click", () => switchSection(item.dataset.section));
});

// Mobile menu
menuToggle.addEventListener("click", () => {
  sidebar.classList.toggle("open");
});

// Close sidebar on outside click (mobile)
document.addEventListener("click", (e) => {
  if (
    window.innerWidth <= 1024 &&
    sidebar.classList.contains("open") &&
    !sidebar.contains(e.target) &&
    !menuToggle.contains(e.target)
  ) {
    sidebar.classList.remove("open");
  }
});

// Search
let searchTimer;
searchInput.addEventListener("input", () => {
  searchClear.classList.toggle("visible", searchInput.value.length > 0);
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => renderProducts(), 200);
});

searchClear.addEventListener("click", () => {
  searchInput.value = "";
  searchClear.classList.remove("visible");
  renderProducts();
  searchInput.focus();
});

// Category filter
categoryFilter.addEventListener("change", (e) => {
  currentCategory = e.target.value;
  renderProducts();
});

// Nav category links
$$(".nav-category").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    $$(".nav-category").forEach((l) => l.classList.remove("active"));
    link.classList.add("active");
    currentCategory = link.dataset.category;
    categoryFilter.value = currentCategory;
    switchSection("dashboard");
    renderProducts();
  });
});

// Sort
sortFilter.addEventListener("change", (e) => {
  currentSort = e.target.value;
  renderProducts();
});

// View toggle
$$(".view-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    $$(".view-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentView = btn.dataset.view;
    productGrid.classList.toggle("list-view", currentView === "list");
  });
});

// Cart drawer
cartBtn.addEventListener("click", (e) => {
  e.preventDefault();
  openCart();
});
cartClose.addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

// Wishlist nav
$("#wishlistBtn").addEventListener("click", (e) => {
  e.preventDefault();
  switchSection("wishlist-section");
});

// Offer banner
bannerClose.addEventListener("click", () => {
  offerBanner.classList.add("hidden");
  sidebar.classList.add("banner-closed");
  mainWrapper.classList.add("banner-closed");
});

// Checkout
$(".checkout-btn").addEventListener("click", () => {
  if (cart.length === 0) return;
  showToast("Order placed successfully! 🎉");
  cart = [];
  updateCartUI();
  renderProducts();
  setTimeout(closeCart, 800);
});

/* ===== INIT ===== */
renderProducts();
updateCartUI();
