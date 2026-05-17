# HTML Concepts Used in This Project

---

## 1. What is HTML?

HTML (HyperText Markup Language) is the **skeleton** of a web page.
It defines **what** things are on the page — headings, images, buttons, links, etc.

- HTML = Structure (walls of a house)
- CSS = Styling (paint and furniture)
- JavaScript = Behavior (electricity and switches)

---

## 2. Basic Page Structure

Every HTML page has this structure:

```html
<!DOCTYPE html>           <!-- Tells browser: this is HTML5 -->
<html lang="en">          <!-- Root element, lang = language -->
  <head>                  <!-- Invisible info (metadata) -->
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Page Title</title>
    <link rel="stylesheet" href="style.css">
  </head>
  <body>                  <!-- Everything visible goes here -->
    ...content...
    <script src="script.js"></script>
  </body>
</html>
```

| Tag | Purpose |
|-----|---------|
| `<!DOCTYPE html>` | Declares HTML5 (must be first line) |
| `<html lang="en">` | Root element, sets page language |
| `<head>` | Metadata — not shown on page |
| `<meta charset="UTF-8">` | Supports all characters (₹, &, etc.) |
| `<meta name="viewport">` | Makes page responsive on mobile |
| `<title>` | Text shown in browser tab |
| `<link>` | Connects external CSS files |
| `<body>` | All visible content |
| `<script>` | Connects external JavaScript (placed at bottom) |

**Why `<script>` at the bottom?** So HTML loads first. If JS runs before HTML exists, it can't find any elements.

---

## 3. Common HTML Tags

### Text Tags
```html
<h1>Main Heading</h1>     <!-- Biggest heading (use only one per page) -->
<h2>Sub Heading</h2>      <!-- Section heading -->
<h3>Smaller Heading</h3>
<p>A paragraph of text</p>
<span>Inline text</span>   <!-- Does NOT start a new line -->
<strong>Bold + important</strong>
```

### Links
```html
<a href="https://example.com">Click me</a>    <!-- Goes to URL -->
<a href="#">Stay on page</a>                   <!-- Placeholder link -->
```

### Images
```html
<img src="photo.jpg" alt="Description of image" loading="lazy">
```
- `src` — path to image
- `alt` — text shown if image fails to load (also helps screen readers)
- `loading="lazy"` — loads image only when user scrolls near it (improves speed)

### Lists
```html
<ul>                 <!-- Unordered list -->
  <li>Item 1</li>   <!-- List item -->
  <li>Item 2</li>
</ul>
```
Used for navbar links and sidebar menu.

---

## 4. Semantic Tags

Semantic tags tell the browser **what role** a section plays. They help with accessibility and SEO.

```html
<nav>     Navigation area (our top navbar)
<aside>   Side content (our sidebar)
<main>    Primary content area
<section> A grouped section of content
```

| Instead of... | Use... | When... |
|---------------|--------|---------|
| `<div>` | `<nav>` | It contains navigation links |
| `<div>` | `<aside>` | It's a sidebar |
| `<div>` | `<main>` | It's the main page content |
| `<div>` | `<section>` | It's a distinct grouped section |

**`<div>`** and **`<span>`** have NO meaning — they are generic containers used only for styling/layout.

| Tag | Type | Starts New Line? |
|-----|------|-----------------|
| `<div>` | Block | Yes (takes full width) |
| `<span>` | Inline | No (only as wide as content) |

---

## 5. Form Elements

```html
<!-- Text input -->
<input type="text" id="searchInput" placeholder="Search...">

<!-- Dropdown -->
<select id="categoryFilter">
  <option value="all">All</option>
  <option value="men">Men</option>
</select>

<!-- Label (links to input, clicking it focuses the input) -->
<label for="categoryFilter">Category:</label>

<!-- Button (for actions, not navigation) -->
<button class="add-to-bag">ADD TO BAG</button>
```

---

## 6. Attributes

Attributes give extra info to HTML tags.

### `class` — for styling (reusable, many elements can share it)
```html
<div class="product-card">
<button class="add-to-bag in-bag">   <!-- multiple classes, space-separated -->
```

### `id` — unique identifier (only ONE per page)
```html
<input id="searchInput">
<div id="productGrid">
```

### `class` vs `id`
| | `class` | `id` |
|---|---------|------|
| Can repeat? | Yes | No (must be unique) |
| CSS | `.className` | `#idName` |
| Best for | Styling groups | Targeting in JavaScript |

### `data-*` — store custom data
```html
<a data-category="men">Men</a>
<button data-id="5">ADD TO BAG</button>
```
JavaScript reads them: `element.dataset.category` → `"men"`

### `aria-label` — for accessibility
```html
<button aria-label="Toggle sidebar">
  <i class="fas fa-bars"></i>
</button>
```
Screen readers read "Toggle sidebar" since the button has no visible text.

### `style` — inline CSS (use sparingly)
```html
<div style="background: #fff0f3;">
```

---

## 7. HTML Entities

Special characters that can't be typed directly:

```html
&amp;    →  &       (ampersand)
&times;  →  ×       (close button symbol)
&nbsp;   →  (space) (non-breaking space)
```

---

## 8. Font Awesome Icons

Icons loaded via an external CSS library:
```html
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">

<i class="fas fa-heart"></i>         <!-- Heart icon -->
<i class="fas fa-shopping-bag"></i>  <!-- Bag icon -->
<i class="fas fa-search"></i>        <!-- Search icon -->
```
`fas` = Font Awesome Solid. Icons are styled like text (change color, size with CSS).

---

## 9. Comments

```html
<!-- This is a comment. Not shown on the page. -->
```

---

## 10. Interview Questions

**Q: What is the difference between `<div>` and `<span>`?**
A: `<div>` is block-level (full width, new line). `<span>` is inline (only as wide as its content).

**Q: What is the difference between `id` and `class`?**
A: `id` must be unique per page, `class` can be reused. Use `id` for JS targeting, `class` for CSS styling.

**Q: Why put `<script>` at the bottom of `<body>`?**
A: So HTML loads first. JavaScript needs elements to exist before it can find them.

**Q: What are semantic HTML tags?**
A: Tags that describe their role: `<nav>`, `<main>`, `<aside>`, `<section>`. They help accessibility and SEO.

**Q: What does `meta viewport` do?**
A: Makes the page responsive on mobile by matching page width to device width.

**Q: What is the `alt` attribute?**
A: Describes an image for screen readers and when the image fails to load.

**Q: What are `data-*` attributes?**
A: Custom attributes to store data on elements. JS reads them via `element.dataset`.

**Q: What is `loading="lazy"` on images?**
A: Browser loads the image only when it's about to appear on screen, improving page speed.

---

## Quick Reference — All Tags Used

| Tag | Purpose |
|-----|---------|
| `<html>`, `<head>`, `<body>` | Page structure |
| `<meta>`, `<title>`, `<link>` | Metadata and external files |
| `<nav>`, `<aside>`, `<main>`, `<section>` | Semantic layout |
| `<div>`, `<span>` | Generic containers |
| `<h2>`, `<h3>`, `<p>`, `<strong>` | Text content |
| `<a>` | Links |
| `<img>` | Images |
| `<ul>`, `<li>` | Lists |
| `<input>`, `<select>`, `<option>`, `<label>` | Forms |
| `<button>` | Clickable actions |
| `<i>` | Icons (Font Awesome) |
| `<script>` | JavaScript file |
