# Myntra Dashboard Clone

A responsive web application that replicates the Myntra e-commerce platform's dashboard interface. Built with vanilla HTML, CSS, and JavaScript, featuring a modern design with interactive elements and product showcase.

## Features

### Navigation & Layout
- **Fixed Navigation Bar**: Top navigation with Myntra branding and menu items
- **Category Navigation**: Links for Men, Women, Kids, Home & Living, and Beauty
- **Search Functionality**: Integrated search box for product discovery
- **User Icons**: Profile, wishlist, and cart icons with hover effects

### Dashboard Interface
- **Sidebar Navigation**: Interactive sidebar with dashboard sections
- **Active State Management**: Dynamic highlighting of selected sidebar items
- **Responsive Design**: Mobile-friendly layout that adapts to different screen sizes

### Product Showcase
- **Product Grid**: Responsive grid layout displaying featured products
- **Product Cards**: Interactive product cards with hover animations
- **Product Images**: High-quality product images with zoom effects
- **Pricing Display**: Clear pricing information for each product

### Interactive Elements
- **Hover Effects**: Smooth transitions and animations on interactive elements
- **Sidebar Toggle**: Active state management for navigation items
- **Card Animations**: Product cards with lift and scale effects on hover
- **Image Zoom**: Product images that scale on hover for better visibility

## Technology Stack

- **HTML5**: Semantic markup structure
- **CSS3**: Modern styling with flexbox and grid layouts
- **Vanilla JavaScript**: Interactive functionality and DOM manipulation
- **Responsive Design**: Mobile-first approach with media queries

## Project Structure

```
myntra-dashboard-clone/
├── assets/
│   ├── dress.jpg          # Sample product images
│   ├── shirt.jpg
│   └── shoes.jpg
├── index.html             # Main HTML structure
├── style.css              # Complete styling and responsive design
├── script.js              # Interactive JavaScript functionality
└── README.md              # Project documentation
```

## Design Features

### Color Scheme
- **Primary Brand Color**: Myntra Pink (#ff3f6c)
- **Background**: Light gray (#f9f9f9)
- **Text**: Dark gray (#333)
- **Borders**: Light gray (#ddd)

### Typography
- **Font Family**: Arial, sans-serif
- **Font Weights**: Regular (400), Medium (500), Bold (700)
- **Font Sizes**: Responsive scaling from 0.8rem to 1.5rem

### Layout Components

#### Navigation Bar
- Fixed positioning at the top
- Flexbox layout for proper alignment
- Brand logo with Myntra pink color
- Hover effects on navigation links
- Search box with rounded corners
- Profile icons with hover animations

#### Sidebar
- Fixed width (200px) with white background
- List-style navigation with icons
- Active state highlighting
- Hover effects for better UX
- Responsive behavior

#### Product Grid
- CSS Grid layout with auto-fill columns
- Minimum column width of 220px
- Responsive gap spacing
- Card-based product display

#### Product Cards
- White background with subtle borders
- Rounded corners for modern look
- Hover animations (lift, scale, shadow)
- Image zoom effects
- Centered content alignment

## Installation & Setup

1. Clone the repository:
```bash
git clone <repository-url>
cd myntra-dashboard-clone
```

2. Open the project in your browser:
```bash
# Option 1: Use a local server
python -m http.server 8000
# Then visit http://localhost:8000

# Option 2: Open directly in browser
open index.html
```

## Usage

1. **Navigation**: Use the top navigation bar to browse different categories
2. **Search**: Enter search terms in the search box
3. **Sidebar**: Click on sidebar items to navigate between dashboard sections
4. **Products**: Hover over product cards to see interactive effects
5. **Responsive**: Resize your browser window to see responsive behavior

## Key JavaScript Functionality

### Sidebar Active State Management
```javascript
const sidebarItems = document.querySelectorAll(".sidebar li");

sidebarItems.forEach(item => {
  item.addEventListener("click", () => {
    sidebarItems.forEach(i => i.classList.remove("active"));
    item.classList.add("active");
  });
});
```

This code handles the interactive sidebar navigation, ensuring only one item is active at a time.

## CSS Features

### Responsive Design
- Mobile-first approach
- Flexible grid layouts
- Responsive typography
- Adaptive spacing

### Animations & Transitions
- Smooth hover effects (0.3s transitions)
- Transform animations (translateY, scale)
- Color transitions
- Box shadow animations

### Modern CSS Techniques
- CSS Grid for product layout
- Flexbox for navigation alignment
- CSS custom properties for consistent theming
- Pseudo-elements for decorative effects

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Customization

### Adding New Products
1. Add product images to the `assets/` folder
2. Update the product grid in `index.html`
3. Follow the existing card structure:
```html
<div class="product-card">
  <img src="assets/your-image.jpg" alt="Product Name">
  <h3>Product Name</h3>
  <p>₹Price</p>
</div>
```

### Modifying Colors
Update the CSS custom properties in `style.css`:
```css
:root {
  --primary-color: #ff3f6c;
  --background-color: #f9f9f9;
  --text-color: #333;
}
```

### Adding New Navigation Items
1. Add new links to the navigation bar in `index.html`
2. Update the sidebar items as needed
3. Ensure consistent styling with existing elements

## Performance Considerations

- Optimized images for web display
- Minimal JavaScript for fast loading
- CSS-only animations for smooth performance
- Efficient DOM manipulation
- Responsive images with proper sizing

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).

## Acknowledgments

- Design inspiration from Myntra's official website
- Modern CSS techniques and best practices
- Responsive design principles