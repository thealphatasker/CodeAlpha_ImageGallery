# 🎨 GalleryPro - Premium Image Gallery

A modern, fully responsive, and interactive image gallery built with pure HTML, CSS, and Vanilla JavaScript. No frameworks, no libraries, just clean and professional front-end code.

![Gallery Preview](https://img.shields.io/badge/Status-Production%20Ready-success)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

## ✨ Features

### 🖼️ Core Functionality

- **Modern Grid Layout** - Responsive CSS Grid with automatic column adjustment
- **Category Filtering** - Dynamic filtering across 5 categories (Nature, Travel, Architecture, Food, Technology)
- **Lightbox Modal** - Full-screen image preview with smooth animations
- **Navigation Controls** - Next/Previous buttons in both gallery and lightbox
- **Image Counter** - Real-time position indicator in lightbox view

### 🎯 Interactive Elements

- **Hover Effects** - Elegant zoom, overlay, and shadow transitions
- **Smooth Animations** - Professional fade-in, scale, and slide effects
- **Loading Spinner** - Visual feedback during content loading
- **Keyboard Navigation** - Arrow keys for navigation, ESC to close
- **Touch Swipe Support** - Mobile-friendly swipe gestures

### 🔍 Advanced Zoom Features

- **Zoom In/Out Controls** - Dedicated buttons with visual feedback (50% - 300%)
- **Mouse Wheel Zoom** - Scroll to zoom smoothly in lightbox
- **Pinch-to-Zoom** - Native touch gesture support for mobile devices
- **Pan & Drag** - Move around zoomed images with mouse or touch
- **Zoom Reset** - Quick return to 100% zoom level
- **Keyboard Zoom Shortcuts** - +/- keys for zoom, 0 to reset
- **Real-time Zoom Display** - Shows current zoom percentage

### 📱 Responsive Design

- **Desktop** - Multi-column grid layout (1400px max-width)
- **Laptop** - Optimized 3-column layout
- **Tablet** - 2-column adaptive grid
- **Mobile** - Single column with touch-optimized controls

### ⚡ Performance Optimizations

- **Lazy Loading** - Images load as they enter viewport
- **Intersection Observer API** - Efficient scroll detection
- **Debounced Resize** - Optimized window resize handling
- **CSS Animations** - Hardware-accelerated transforms
- **Minimal Reflows** - Efficient DOM manipulation

### ♿ Accessibility

- **Semantic HTML** - Proper heading hierarchy and landmarks
- **ARIA Labels** - Screen reader support for controls
- **Keyboard Accessible** - Full keyboard navigation support
- **Focus Indicators** - Visible focus states for all interactive elements
- **Reduced Motion** - Respects prefers-reduced-motion preference

## 🚀 Quick Start

### Installation

1. **Clone or Download** the repository

```bash
git clone <repository-url>
cd CodeAlpha_ImageGallery
```

2. **Open in Browser**

```bash
# Simply open index.html in your browser
# Or use a local server (recommended)
```

3. **Using Live Server** (Optional but recommended)

```bash
# If you have VS Code with Live Server extension
# Right-click index.html → Open with Live Server

# Or use Python's built-in server
python -m http.server 8000

# Or use Node.js http-server
npx http-server
```

### File Structure

```
CodeAlpha_ImageGallery/
│
├── index.html          # Main HTML structure
├── styles.css          # Complete styling and animations
├── script.js           # All JavaScript functionality
└── README.md           # Documentation (this file)
```

## 🎮 Usage Guide

### Gallery Navigation

**Browse Images:**

- Click any image thumbnail to open in lightbox
- Use filter buttons to show specific categories
- Hover over images to see title and category

**Filter Categories:**

- Click category buttons at the top
- Available: All, Nature, Travel, Architecture, Food, Technology
- Active filter is highlighted

### Lightbox Controls

**Navigation:**

- **Arrow Buttons** - Click left/right arrows to navigate
- **Keyboard Arrows** - Use ← → keys to move between images
- **Touch Swipe** - Swipe left/right on mobile devices
- **Close** - Click X button, press ESC, or click outside image

**Zoom Controls:**

- **Zoom In Button** (+) - Increase zoom by 25%
- **Zoom Out Button** (-) - Decrease zoom by 25%
- **Reset Button** (↻) - Return to 100% zoom
- **Mouse Wheel** - Scroll up/down to zoom in/out
- **Pinch Gesture** - Use two fingers to zoom on touch devices
- **Pan/Drag** - Click and drag to move around when zoomed in

### Keyboard Shortcuts

| Key        | Action             |
| ---------- | ------------------ |
| `←`        | Previous image     |
| `→`        | Next image         |
| `ESC`      | Close lightbox     |
| `+` or `=` | Zoom in            |
| `-` or `_` | Zoom out           |
| `0`        | Reset zoom to 100% |

## 🎨 Customization Guide

### Changing Colors

Edit the CSS variables in `styles.css`:

```css
:root {
  --primary-color: #2563eb; /* Main brand color */
  --secondary-color: #7c3aed; /* Secondary accent */
  --accent-color: #f59e0b; /* Highlight color */
  --dark-bg: #0f172a; /* Background */
}
```

### Adding New Images

Edit the `galleryData` array in `script.js`:

```javascript
const galleryData = [
  {
    id: 25,
    title: "Your Image Title",
    category: "nature", // or travel, architecture, food, technology
    image: "https://your-image-url.com/image.jpg",
  },
  // Add more images...
];
```

### Adding New Categories

1. **Add filter button** in `index.html`:

```html
<button class="filter-btn" data-filter="portraits">Portraits</button>
```

2. **Add images** with the new category in `script.js`:

```javascript
{
    id: 26,
    title: "Portrait Photo",
    category: "portraits",
    image: "image-url.jpg"
}
```

### Modifying Grid Layout

Adjust grid columns in `styles.css`:

```css
.gallery-grid {
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  /* Change 300px to your preferred minimum column width */
}
```

### Adjusting Zoom Settings

Modify zoom parameters in `script.js`:

```javascript
let minZoom = 0.5; // Minimum zoom level (50%)
let maxZoom = 3; // Maximum zoom level (300%)
let zoomStep = 0.25; // Zoom increment per step (25%)
```

## 🛠️ Technical Details

### Technologies Used

- **HTML5** - Semantic markup structure
- **CSS3** - Modern styling with Grid, Flexbox, Custom Properties
- **Vanilla JavaScript (ES6+)** - Pure JavaScript with no dependencies

### Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

### Key JavaScript Features

- ES6+ syntax (arrow functions, template literals, destructuring)
- Intersection Observer API for lazy loading
- Event delegation for performance
- Touch event handling for mobile (swipe, pinch-to-zoom)
- Mouse wheel event handling for zoom
- Keyboard event listeners
- Transform-based zoom and pan system
- Multi-touch gesture detection
- DOM manipulation best practices

### CSS Features

- CSS Grid for layout
- CSS Custom Properties (variables)
- Flexbox for alignment
- CSS Transforms for animations
- Media queries for responsiveness
- Backdrop filter for glassmorphism effects
- Custom scrollbar styling

## 📋 Features Breakdown

### 1. Gallery Grid

- Automatic responsive columns
- Consistent aspect ratios (4:3)
- Smooth hover transitions
- Staggered animation delays

### 2. Filter System

- Instant category filtering
- Active state indication
- Smooth transition animations
- "All" option to show everything

### 3. Lightbox Modal

- Full-screen image display
- Image information overlay
- Navigation arrows
- Close button
- Click outside to close
- Keyboard controls (←, →, ESC, +, -, 0)
- Touch swipe support
- **Advanced Zoom System:**
  - Zoom in/out with buttons
  - Mouse wheel zoom
  - Pinch-to-zoom on mobile
  - Pan/drag when zoomed
  - Real-time zoom percentage display
  - Smooth CSS transform animations

### 4. Loading States

- Initial page load spinner
- Smooth fade-in animations
- Progressive image loading

### 5. Mobile Optimization

- Touch-friendly button sizes
- Swipe gesture support
- Optimized layout for small screens
- Horizontal scrolling filters on mobile

## 🎯 Use Cases

This gallery is perfect for:

- 📸 **Photography Portfolios** - Showcase your work professionally
- 🎨 **Design Portfolios** - Display creative projects
- 🏢 **Business Websites** - Product galleries and showcases
- 🎓 **Educational Projects** - Learn modern web development
- 🛍️ **E-commerce** - Product image galleries
- 🏛️ **Museums & Galleries** - Digital exhibitions

## 🔧 Troubleshooting

### Images Not Loading

- Check image URLs are valid and accessible
- Verify CORS settings if using external images
- Check browser console for errors

### Layout Issues

- Clear browser cache
- Check viewport meta tag is present
- Verify CSS file is properly linked

### JavaScript Not Working

- Check browser console for errors
- Ensure script.js is loaded after DOM elements
- Verify JavaScript is enabled in browser

## 📈 Performance Tips

1. **Optimize Images**
   - Use appropriate image sizes (800x600 recommended)
   - Compress images before uploading
   - Use modern formats (WebP) with fallbacks

2. **Lazy Loading**
   - Already implemented via Intersection Observer
   - Images load only when visible

3. **Caching**
   - Implement browser caching for production
   - Use CDN for image hosting

## 🤝 Contributing

Feel free to fork this project and customize it for your needs. Some ideas for enhancements:

- Add image upload functionality
- Implement search feature
- Add social sharing buttons
- Create admin panel for managing images
- Implement infinite scroll
- Add video support
- Add image comparison slider
- Implement fullscreen API
- Add image download option

## 📄 License

This project is open source and available for personal and commercial use.

## 👨‍💻 Author

Built with ❤️ using pure HTML, CSS, and JavaScript

---

## 🎓 Learning Resources

This project demonstrates:

- Modern CSS Grid and Flexbox layouts
- JavaScript event handling
- DOM manipulation
- Responsive design principles
- Performance optimization techniques
- Accessibility best practices
- Clean code organization

Perfect for learning or as a starting point for your own gallery projects!

---

**⭐ If you found this useful, please star the repository!**
