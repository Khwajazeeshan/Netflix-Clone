# 🎬 Netflix Clone - Front End

A pixel-perfect Netflix landing page clone built with vanilla HTML, CSS, and JavaScript. This project replicates the Netflix homepage experience with modern design, smooth animations, and full responsiveness across all devices.

![Netflix Clone](https://img.shields.io/badge/Netflix-Clone-E50914?style=for-the-badge&logo=netflix&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

## 📋 Table of Contents

- [✨ Features](#-features)
- [🎯 Demo](#-demo)
- [🛠️ Technologies Used](#️-technologies-used)
- [📁 Project Structure](#-project-structure)
- [🚀 Getting Started](#-getting-started)
- [💡 Key Improvements](#-key-improvements)
- [📱 Responsive Design](#-responsive-design)
- [🎨 Design Features](#-design-features)
- [⚡ Performance Optimizations](#-performance-optimizations)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)

## ✨ Features

### 🎭 Hero Section
- **Stunning Background**: Full-screen hero with Netflix-style gradient overlay
- **Responsive Navigation**: Clean navbar with Netflix logo and Sign In button
- **Email Signup Form**: Functional email validation with real-time feedback
- **Adaptive Typography**: Fluid font sizing that scales perfectly across devices
- **Call-to-Action**: Prominent "Get Started" button with hover effects

### 🎬 Content Sections
- **Trending Now**: Horizontal scrolling gallery of trending content
- **Only on Netflix**: Showcase of Netflix Original series and movies
- **Smart Filters**: Dropdown selectors for region (Pakistan/Global) and content type (Movies/TV Shows)
- **Smooth Scrolling**: Drag-to-scroll functionality for album galleries
- **Hover Effects**: Scale animations on movie/show posters

### ❓ FAQ Section
- **Interactive Accordion**: Click to expand/collapse answers
- **Smooth Transitions**: Animated icon rotation (+ to ×)
- **Auto-Close**: Only one FAQ open at a time
- **Comprehensive Content**: 6 detailed FAQs about Netflix services

### 🔗 Footer
- **Rich Link Grid**: 14+ helpful links organized in a responsive grid
- **Language Selector**: Switch between English and Urdu
- **Contact Information**: Direct link to Netflix support
- **Professional Layout**: Clean, organized footer matching Netflix's design

## 🎯 Demo

The project includes three main sections:

1. **Hero Section**: Eye-catching landing with email signup
2. **Content Gallery**: Two scrollable sections showcasing Netflix content
3. **FAQ & Footer**: Information and navigation links

## 🛠️ Technologies Used

### Core Technologies
- **HTML5**: Semantic markup with accessibility features (ARIA labels, alt text)
- **CSS3**: Modern styling with Flexbox, Grid, and custom properties
- **Vanilla JavaScript**: No frameworks - pure, optimized JavaScript

### CSS Features
- CSS Grid & Flexbox for layouts
- CSS Transitions & Transforms for animations
- Media Queries for responsive design
- Custom scrollbar styling
- Backdrop filters and gradients

### JavaScript Features
- Email validation with regex
- DOM manipulation
- Event listeners (click, keypress, mouse events)
- Smooth scroll functionality
- Dynamic FAQ toggling

## 📁 Project Structure

```
Netflix-Clone/
│
├── index.html          # Main HTML structure
├── style.css           # Complete styling and responsive design
├── script.js           # Interactive functionality
├── README.md           # Project documentation
│
└── assets/
    ├── images/         # Movie/show posters and backgrounds
    │   ├── background img.jpg
    │   ├── backgroun img-2.jpg
    │   ├── alb-1.webp
    │   ├── alb-2.webp
    │   └── ... (more album covers)
    │
    └── svgs/           # SVG icons and logo
        ├── logo.svg
        ├── Plus.svg
        └── fav-icon.webp
```

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No build tools or dependencies required!

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Khwajazeeshan/Netflix-Clone--Front-End.git
   cd Netflix-Clone--Front-End
   ```

2. **Open the project**
   ```bash
   # Simply open index.html in your browser
   # On Windows:
   start index.html
   
   # On macOS:
   open index.html
   
   # On Linux:
   xdg-open index.html
   ```

3. **Or use a local server** (recommended)
   ```bash
   # Using Python 3
   python -m http.server 8000
   
   # Using Node.js
   npx serve
   
   # Then visit: http://localhost:8000
   ```

## 💡 Key Improvements

This project includes several enhancements over basic Netflix clones:

### 🎨 Enhanced Styling
- **Netflix-Accurate Colors**: Exact color matching (#E50914 red, #000000 black)
- **Professional Typography**: Fluid font sizing with `clamp()` function
- **Smooth Transitions**: 0.3s ease transitions on all interactive elements
- **Modern Shadows**: Subtle box-shadows for depth and hierarchy

### 📱 Superior Responsiveness
- **Mobile-First Approach**: Optimized for all screen sizes
- **Breakpoints**: 
  - Desktop: 1200px+
  - Tablet: 768px - 1199px
  - Mobile: 500px - 767px
  - Small Mobile: < 500px
- **Flexible Layouts**: Grid and Flexbox adapt seamlessly
- **Touch-Friendly**: Larger tap targets on mobile devices

### ⚡ Better Performance
- **Optimized Images**: WebP format for smaller file sizes
- **Efficient CSS**: No redundant styles, well-organized selectors
- **Minimal JavaScript**: Lightweight, no external libraries
- **Fast Load Times**: < 1s initial load on average connection

### ♿ Accessibility
- **Semantic HTML**: Proper heading hierarchy (h1-h5)
- **ARIA Labels**: Screen reader support for inputs and selects
- **Alt Text**: Descriptive alt attributes for all images
- **Keyboard Navigation**: Full keyboard support for all interactions
- **Focus States**: Clear focus indicators for accessibility

## 📱 Responsive Design

### Desktop (1200px+)
- Full-width hero section with large typography
- Multi-column footer grid (4 columns)
- Large album covers (200px width)
- Spacious padding and margins

### Tablet (768px - 1199px)
- Adjusted navigation logo size
- Smaller album covers (180px)
- 3-column footer grid
- Optimized spacing

### Mobile (500px - 767px)
- Stacked email form layout
- 2-column footer grid
- Smaller album covers (160px)
- Reduced padding for better space usage
- Touch-optimized buttons

### Small Mobile (< 500px)
- Compact navigation
- Single-column footer
- Smallest album covers (140px)
- Minimal padding
- Optimized font sizes

## 🎨 Design Features

### Color Palette
```css
Primary Red:    #E50914
Background:     #000000
Dark Gray:      #2D2D2D
Medium Gray:    #414141
Light Gray:     #808080
White:          #FFFFFF
```

### Typography
- **Headings**: Netflix Sans (fallback: Helvetica Neue, Arial)
- **Font Sizes**: Responsive with clamp() - scales from mobile to desktop
- **Font Weights**: 400 (regular), 600 (semi-bold), 700 (bold), 900 (black)

### Animations
- **Hover Scale**: 1.05x scale on album covers
- **Button Hover**: Color darkening (#C11119)
- **Icon Rotation**: 45° rotation for FAQ toggle
- **Smooth Scrolling**: CSS scroll-behavior: smooth

## ⚡ Performance Optimizations

1. **CSS Optimizations**
   - Single CSS file (no @imports)
   - Efficient selectors
   - Hardware-accelerated transforms
   - Minimal repaints/reflows

2. **JavaScript Optimizations**
   - Event delegation where possible
   - Debounced scroll events
   - Minimal DOM queries
   - No memory leaks

3. **Image Optimizations**
   - WebP format for modern browsers
   - Proper image sizing
   - Lazy loading ready

4. **Code Quality**
   - Clean, commented code
   - Consistent naming conventions
   - Modular structure
   - No console errors

## 🔧 Customization

### Changing Colors
Edit the color values in `style.css`:
```css
/* Primary brand color */
background-color: #E50914; /* Change to your color */
```

### Adding More Content
Add new album items in `index.html`:
```html
<div class="alb-one">
    <a href="your-link">
        <img src="your-image.jpg" alt="Description">
    </a>
</div>
```

### Modifying FAQ
Edit the FAQ section in `index.html`:
```html
<div class="question" onclick="toggleAnswer(this)">
    <div class="que">Your Question?</div>
    <div class="svg"><img src="assets/svgs/Plus.svg" alt="Expand"></div>
</div>
<div class="answer">Your answer here.</div>
```

## 🐛 Known Issues

- Background images require proper file paths
- Email validation is client-side only (no backend)
- Links redirect to actual Netflix pages (not functional clone pages)

## 🚀 Future Enhancements

- [ ] Add more pages (Browse, Watch, Profile)
- [ ] Implement video player
- [ ] Add user authentication
- [ ] Create backend API
- [ ] Add search functionality
- [ ] Implement content filtering
- [ ] Add dark/light theme toggle
- [ ] Integrate with TMDB API for real content

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is created for educational purposes. Netflix and all related marks are trademarks of Netflix, Inc.

## 👨‍💻 Author

**Khwaja Zeeshan**
- GitHub: [@Khwajazeeshan](https://github.com/Khwajazeeshan)
- Project Link: [Netflix Clone - Front End](https://github.com/Khwajazeeshan/Netflix-Clone--Front-End)

## 🙏 Acknowledgments

- Netflix for the design inspiration
- The web development community for best practices
- All contributors who help improve this project

---

⭐ **Star this repo if you find it helpful!** ⭐

Made with ❤️ by Khwaja Zeeshan
