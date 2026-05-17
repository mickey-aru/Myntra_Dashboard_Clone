# CSS Concepts Used in This Project

---

## 1. What is CSS?

CSS (Cascading Style Sheets) controls **how a web page looks** — colors, fonts, spacing, layout, and animations.

Three ways to add CSS:
- **External file** (best): `<link rel="stylesheet" href="style.css">`
- **Inline**: `<div style="color: red;">`
- **Internal**: `<style>` tag in HTML head

---

## 2. Selectors — How to Target Elements

```css
/* Element selector — all <body> tags */
body { background: #f5f5f6; }

/* Class selector — elements with this class */
.navbar { position: fixed; }
.product-card { border-radius: 12px; }

/* Descendant selector — .brand-name INSIDE .product-card */
.product-card .brand-name { font-size: 0.82rem; }

/* Combined class — element with BOTH classes */
.sidebar li.active { background: #ff3f6c; }

/* Hover on parent, style child */
.product-card:hover .wishlist-btn { opacity: 1; }

/* Multiple selectors (comma) */
.nav-links li a:hover,
.nav-links li a.active { color: #ff3f6c; }
```

---

## 3. CSS Variables

Define once, use everywhere:

```css
:root {
  --primary: #ff3f6c;
  --bg: #f5f5f6;
  --navbar-height: 56px;
}

.brand-logo { color: var(--primary); }
.navbar { height: var(--navbar-height); }
```

Change `--primary` in one place → updates across the entire site.

---

## 4. Box Model

Every HTML element is a box with 4 layers:

```
┌──────── margin (space outside) ────────┐
│  ┌───── border ─────────────────────┐  │
│  │  ┌── padding (space inside) ──┐  │  │
│  │  │        CONTENT             │  │  │
│  │  └────────────────────────────┘  │  │
│  └──────────────────────────────────┘  │
└────────────────────────────────────────┘
```

```css
* { box-sizing: border-box; }  /* width includes padding + border */

.stat-card { padding: 20px; }           /* Space inside */
.stats-section { margin-bottom: 28px; } /* Space outside */
.product-card { border: 1px solid #eaeaec; }
```

**Shorthand:** `padding: 12px 18px;` = 12px top/bottom, 18px left/right.

**`box-sizing: border-box`** is important — without it, padding adds to the width (200px + 20px padding = 240px total). With it, total stays 200px.

---

## 5. Universal Reset

```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
```

Removes default browser spacing so you have full control.

---

## 6. Flexbox

Arranges items in a **row or column**.

```css
.navbar {
  display: flex;
  align-items: center;          /* Vertical center */
  justify-content: space-between; /* Spread across width */
  gap: 16px;                    /* Space between items */
}
```

| Property | What It Does |
|----------|-------------|
| `display: flex` | Enables flexbox |
| `justify-content` | Horizontal alignment (main axis) |
| `align-items` | Vertical alignment (cross axis) |
| `gap` | Space between items |
| `flex: 1` | Take up remaining space |
| `flex-direction: column` | Stack vertically |
| `flex-wrap: wrap` | Wrap to next line if no space |
| `flex-shrink: 0` | Don't shrink when space is tight |

Used in: navbar, sidebar items, stat cards, price row, cart items.

---

## 7. CSS Grid

Arranges items in **rows and columns** simultaneously.

```css
.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
  gap: 20px;
}
```

This means: create as many columns as fit, each at least 230px wide — **automatically responsive**.

```css
.empty-state { grid-column: 1 / -1; }  /* Span all columns */
```

### Flexbox vs Grid
| Flexbox | Grid |
|---------|------|
| One direction (row OR column) | Two directions (rows AND columns) |
| Best for: navbars, toolbars | Best for: product grids, page layouts |

---

## 8. Positioning

```css
/* Fixed — locked to screen, doesn't scroll */
.navbar { position: fixed; top: 0; left: 0; right: 0; }

/* Relative — stays in place, becomes reference point for children */
.image-wrapper { position: relative; }

/* Absolute — removed from flow, positioned relative to nearest relative parent */
.discount-badge { position: absolute; top: 10px; left: 10px; }
.wishlist-btn { position: absolute; top: 10px; right: 10px; }
```

**Relative + Absolute together:** The image wrapper is `relative`, so the discount badge and wishlist button are positioned inside it using `absolute`.

---

## 9. Hover Effects & Transitions

```css
/* Smooth animation on any property change */
.product-card { transition: 0.25s ease; }

/* Card lifts up on hover */
.product-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 8px 30px rgba(0,0,0,0.18);
}

/* Image zooms on card hover */
.product-card:hover .image-wrapper img {
  transform: scale(1.08);
}

/* Button fills with color on hover */
.add-to-bag:hover { background: #ff3f6c; color: white; }

/* Sidebar item highlights on hover */
.sidebar li:hover { background: #fff0f3; color: #ff3f6c; }
```

`transition` makes changes smooth instead of instant.

---

## 10. Transforms

```css
transform: translateY(-6px);   /* Move up 6px */
transform: translateX(-50%);   /* Move left by 50% of own width (centering trick) */
transform: scale(1.08);        /* Zoom in 8% */
transform: scale(0);           /* Shrink to invisible (used for badge animation) */
```

---

## 11. Animations with @keyframes

```css
@keyframes cardIn {
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
}

.product-card { animation: cardIn 0.4s ease both; }
```

Cards fade in and slide up when they appear.

---

## 12. Pseudo-Element (::after)

Creates a virtual element without adding HTML:

```css
.brand-logo::after {
  content: "";
  position: absolute;
  bottom: -4px;
  width: 100%;
  height: 3px;
  background: linear-gradient(90deg, #ff3f6c, #ff9f43);
}
```

This creates the gradient underline below "MYNTRA".

---

## 13. Pseudo-Classes

```css
.product-card:hover { }           /* When mouse is over */
.search-box:focus-within { }      /* When any child is focused */
.filter-group select:focus { }    /* When element is focused */
.view-btn:hover:not(.active) { }  /* Hover, but NOT if it has .active class */
input::placeholder { color: gray; } /* Style the placeholder text */
```

---

## 14. Overflow & Text Ellipsis

```css
.product-card { overflow: hidden; }      /* Clip content outside the card */
.sidebar { overflow-y: auto; }           /* Show scrollbar if content overflows */

/* Show "..." when text is too long */
.brand-name {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
```

---

## 15. z-index (Stacking Order)

Controls which elements appear **on top**:

```
z-index: 2000  → Toast notification (top)
z-index: 1200  → Cart drawer
z-index: 1100  → Cart overlay
z-index: 1000  → Navbar
z-index: 999   → Offer banner
z-index: 900   → Sidebar
(default)      → Normal content
```

Higher number = on top. Only works with `position` set.

---

## 16. display: none vs opacity: 0 vs visibility: hidden

| Property | Visible? | Takes Space? | Clickable? | Can Animate? |
|----------|----------|-------------|------------|-------------|
| `display: none` | No | No | No | No |
| `visibility: hidden` | No | Yes | No | No |
| `opacity: 0` | No | Yes | Yes | Yes |

We use `opacity` + `visibility` together on the cart overlay for smooth fade.

---

## 17. Responsive Design — Media Queries

Apply different styles at different screen sizes:

```css
/* Tablet (<=1024px) */
@media (max-width: 1024px) {
  .nav-links { display: none; }       /* Hide category links */
  .menu-toggle { display: block; }    /* Show hamburger menu */
  .sidebar { left: -220px; }          /* Hide sidebar */
  .content { margin-left: 0; }        /* Full width content */
}

/* Mobile (<=768px) */
@media (max-width: 768px) {
  .nav-icon span { display: none; }   /* Hide icon labels */
  .product-grid { grid-template-columns: repeat(2, 1fr); }  /* 2 columns */
  .cart-drawer { width: 100vw; }      /* Full screen cart */
}
```

---

## 18. CSS Units

| Unit | Relative To | Example |
|------|-------------|---------|
| `px` | Screen pixels | `padding: 20px` |
| `rem` | Root font size (16px default) | `1.5rem` = 24px |
| `%` | Parent element | `width: 100%` |
| `vh` / `vw` | Viewport height / width | `height: 100vh` = full screen |

`calc()` lets you mix units: `calc(100vh - 56px)`

---

## 19. Box Shadow

```css
box-shadow: 0 4px 16px rgba(0,0,0,0.12);
/*          x  y  blur    color         */
```

---

## 20. Interview Questions

**Q: What is the CSS Box Model?**
A: Every element has content, padding, border, and margin. `box-sizing: border-box` makes width include padding and border.

**Q: Flexbox vs Grid?**
A: Flexbox = one direction (row or column). Grid = two directions (rows and columns).

**Q: What is `position: absolute`?**
A: Positions element relative to its nearest `position: relative` parent. Removed from normal flow.

**Q: What is `z-index`?**
A: Controls stacking order. Higher = on top. Only works on positioned elements.

**Q: What is a media query?**
A: CSS that applies only at certain screen sizes: `@media (max-width: 768px) { }`.

**Q: `display: none` vs `visibility: hidden` vs `opacity: 0`?**
A: `none` removes from layout. `hidden` hides but keeps space. `opacity: 0` is transparent but still clickable.

**Q: What does `transition` do?**
A: Smoothly animates property changes over a duration instead of snapping instantly.

**Q: What are CSS variables?**
A: Custom properties like `--primary: #ff3f6c` defined in `:root`, used with `var(--primary)`.
