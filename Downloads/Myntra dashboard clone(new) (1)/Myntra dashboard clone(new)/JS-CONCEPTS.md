# JavaScript Concepts Used in This Project

---

## 1. What is JavaScript?

JavaScript makes web pages **interactive**. HTML is structure, CSS is styling, JavaScript is **behavior** — what happens when you click, type, or scroll.

In our project, JS handles: rendering products, cart, wishlist, search, filtering, sorting, and all user interactions.

---

## 2. Variables — const and let

```javascript
const products = [...];         // Can't be reassigned
const menuToggle = $("#menuToggle");

let cart = [];                  // Can be reassigned
let currentCategory = "all";
let searchTimer;
```

| Use `const` | Use `let` |
|-------------|-----------|
| DOM references | State that changes (cart, filters) |
| Functions | Counters, timers |
| Values that never change | Anything that gets reassigned |

Avoid `var` — it's the old way with confusing scoping.

---

## 3. Data Types

```javascript
// String
let name = "Roadster";

// Number
let price = 899;

// Boolean
let isInCart = true;

// Array — ordered list of items
let cart = [];
const products = [{ id: 1, brand: "Nike" }, { id: 2, brand: "Puma" }];

// Object — key-value pairs
const product = { id: 1, brand: "Roadster", price: 899, category: "men" };
product.brand    // "Roadster"
product.price    // 899
```

---

## 4. Array Methods

These are the most important methods used in our project:

### .push() — Add to end
```javascript
cart.push({ id: 3, qty: 1 });
wishlist.push(id);
```

### .find() — Find first match (returns one item)
```javascript
const item = cart.find(c => c.id === id);
const product = products.find(p => p.id === id);
```

### .filter() — Keep items that match (returns new array)
```javascript
filtered = products.filter(p => p.category === "men");    // Only men's products
cart = cart.filter(c => c.id !== id);                      // Remove item from cart
```

### .map() — Transform each item (returns new array)
```javascript
const htmlCards = products.map(p => `<div>${p.brand}</div>`);
```

### .sort() — Rearrange items
```javascript
filtered.sort((a, b) => a.price - b.price);   // Low to high
filtered.sort((a, b) => b.price - a.price);   // High to low
```

### .reduce() — Combine into single value
```javascript
const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
// Adds up all quantities → total item count
```

### .forEach() — Loop through items
```javascript
sidebarItems.forEach(item => {
  item.addEventListener("click", () => { ... });
});
```

### .includes() — Check if item exists
```javascript
wishlist.includes(productId)   // true or false
```

### .some() — Check if ANY item matches
```javascript
cart.some(c => c.id === productId)   // true if product is in cart
```

### .splice() — Remove by position
```javascript
wishlist.splice(idx, 1);   // Remove 1 item at position idx
```

### .join() — Combine array into string
```javascript
["<div>A</div>", "<div>B</div>"].join("")   // "<div>A</div><div>B</div>"
```

---

## 5. Functions

### Regular Function
```javascript
function addToCart(id) {
  cart.push({ id, qty: 1 });
  updateCartUI();
}
```

### Arrow Function (shorter syntax)
```javascript
const formatPrice = (num) => "₹" + num.toLocaleString("en-IN");
const $ = (sel) => document.querySelector(sel);
```

### Callback Function (passed as argument)
```javascript
cartBtn.addEventListener("click", () => { openCart(); });    // callback
products.filter(p => p.category === "men");                  // callback
setTimeout(() => toast.classList.remove("show"), 2200);       // callback
```

---

## 6. Template Literals

Strings with backticks that support variables and multiple lines:

```javascript
showToast(`${product.brand} added to bag!`);
// Output: "Roadster added to bag!"

productGrid.innerHTML = products.map(p => `
  <div class="product-card">
    <img src="${p.image}" alt="${p.brand}">
    <div class="brand-name">${p.brand}</div>
    <span>${formatPrice(p.price)}</span>
  </div>
`).join("");
```

Use backticks `` ` ``, embed expressions with `${...}`.

---

## 7. DOM — Accessing Elements

DOM (Document Object Model) is the browser's representation of HTML as JavaScript objects.

```javascript
// Find ONE element
document.querySelector("#searchInput");     // by ID
document.querySelector(".product-card");    // by class

// Find ALL matching elements
document.querySelectorAll(".sidebar li");   // returns NodeList

// Our shortcuts:
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);
const sidebar = $("#sidebar");
const sidebarItems = $$(".sidebar li");
```

---

## 8. DOM Manipulation

### innerHTML — Set HTML content
```javascript
productGrid.innerHTML = `<div class="product-card">...</div>`;
// Parses HTML tags and renders them
```

### textContent — Set plain text
```javascript
toast.textContent = "Added to bag!";
cartTotal.textContent = "₹1,299";
```

### style — Set inline CSS
```javascript
document.body.style.overflow = "hidden";   // Disable scrolling
cartFooter.style.display = "none";         // Hide element
```

| | innerHTML | textContent |
|---|-----------|-------------|
| HTML tags? | Parsed and rendered | Shown as plain text |
| Use for | Complex HTML content | Simple text |

---

## 9. classList

The main way to change CSS classes from JavaScript:

```javascript
// Add a class
toast.classList.add("show");
cartDrawer.classList.add("open");

// Remove a class
toast.classList.remove("show");
sidebar.classList.remove("open");

// Toggle (add if missing, remove if present)
sidebar.classList.toggle("open");

// Toggle with condition
el.classList.toggle("show", count > 0);     // Add if count > 0, remove if 0

// Check if class exists
sidebar.classList.contains("open")           // true or false
```

---

## 10. Event Listeners

Respond to user actions:

```javascript
// Click
cartBtn.addEventListener("click", () => { openCart(); });

// Typing in input
searchInput.addEventListener("input", () => { renderProducts(); });

// Dropdown change
categoryFilter.addEventListener("change", (e) => {
  currentCategory = e.target.value;
});

// Click anywhere on page
document.addEventListener("click", (e) => {
  if (!sidebar.contains(e.target)) {
    sidebar.classList.remove("open");
  }
});
```

### event.preventDefault()
Stops the browser's default action:
```javascript
link.addEventListener("click", (e) => {
  e.preventDefault();   // Prevents <a href="#"> from scrolling to top
});
```

### e.target
The element that was clicked:
```javascript
document.addEventListener("click", (e) => {
  // e.target = the specific element the user clicked
  sidebar.contains(e.target);  // Was the click inside the sidebar?
});
```

---

## 11. Other Important Concepts

### Ternary Operator — short if/else
```javascript
${cart.some(c => c.id === p.id) ? "ADDED" : "ADD TO BAG"}
${p.discount >= 40 ? `<span>${p.discount}% OFF</span>` : ""}
```

### Spread Operator — copy an array
```javascript
let filtered = [...products];   // Copy — changes won't affect original
```

### switch — compare one value against many
```javascript
switch (currentSort) {
  case "price-low":  filtered.sort((a, b) => a.price - b.price); break;
  case "price-high": filtered.sort((a, b) => b.price - a.price); break;
}
```

### setTimeout / clearTimeout
```javascript
setTimeout(() => toast.classList.remove("show"), 2200);  // Run after 2.2s
clearTimeout(toast._timer);                               // Cancel timer
```

### Debouncing — wait until user stops typing
```javascript
let searchTimer;
searchInput.addEventListener("input", () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => renderProducts(), 200);
});
```

### data-* attributes
```javascript
// HTML: <button data-id="5">
btn.dataset.id            // "5" (string)
parseInt(btn.dataset.id)  // 5 (number)
```

### Comparison — always use ===
```javascript
5 === "5"   // false (strict — checks type)
5 == "5"    // true (loose — avoid this)
```

---

## 12. The Rendering Pattern

The core pattern used throughout the project:

```
User Action → Event Listener → Update State → Re-render UI

Example:
  User clicks "Add to Bag"
    → addEventListener fires
    → cart.push({ id, qty: 1 })     ← state changes
    → updateCartUI()                 ← UI re-renders from state
    → renderProducts()               ← cards update (button says "ADDED")
```

---

## 20. Interview Questions

**Q: `const` vs `let` vs `var`?**
A: `const` can't be reassigned. `let` can. Both have block scope. `var` is old with function scope — avoid it.

**Q: What is the DOM?**
A: Browser's tree representation of HTML. JS uses it to read/modify the page.

**Q: `querySelector` vs `querySelectorAll`?**
A: `querySelector` returns first match. `querySelectorAll` returns all matches.

**Q: `innerHTML` vs `textContent`?**
A: `innerHTML` renders HTML tags. `textContent` is plain text only (safer, faster).

**Q: What is `addEventListener`?**
A: Attaches a function to run when an event happens (click, input, change, etc.).

**Q: What is debouncing?**
A: Waiting until user stops triggering events before executing. Uses `clearTimeout` + `setTimeout`.

**Q: `.find()` vs `.filter()`?**
A: `.find()` returns first match (one item). `.filter()` returns all matches (new array).

**Q: What are template literals?**
A: Backtick strings with `${expressions}` and multi-line support.

**Q: What is `event.preventDefault()`?**
A: Stops browser's default action (like a link navigating or form submitting).

**Q: `==` vs `===`?**
A: `==` converts types before comparing. `===` checks value AND type. Always use `===`.
