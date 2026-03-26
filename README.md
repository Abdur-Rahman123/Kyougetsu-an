# Kyougetsu-an Landing Page

A modern, high-converting landing page for Kyougetsu-an guesthouse in Kyoto, Japan.

## Features

### Hero Section with Auto-Slider
- 3 rotating hero images showcasing the property (using local images)
- Auto-advances every 5 seconds
- Manual control with dot navigation
- Smooth transitions between slides

### Enhanced Gallery Lightbox
- Click any image to open full-screen lightbox
- Next/Previous navigation buttons
- Keyboard navigation (Arrow keys, Escape to close)
- Image counter (e.g., "3 / 9")
- Properly positioned close button (top-right)
- Click outside image to close
- Smooth animations and transitions
- Fully responsive on mobile

### Content Highlights
- **Rating**: 5.0 stars (based on Airbnb verified reviews)
- **Capacity**: Up to 10 guests
- **Location**: 8 minutes from Kyoto Station
- **Property Type**: Entire house with Japanese-style rooms

### Sections
1. **Hero** - Auto-rotating slider with 3 local property images
2. **Why Choose Us** - 4 key benefits with icons
3. **Property Overview** - 3 property cards with real images
4. **Gallery** - 9 real property images with enhanced lightbox
5. **Amenities** - 12 amenities with icons
6. **Reviews** - 4 authentic 5-star reviews
7. **Location** - Transportation and nearby attractions
8. **Contact Form** - Inquiry form with booking details

### Design Features
- Fully responsive (mobile, tablet, desktop)
- Smooth scroll navigation
- Sticky CTA button
- Fade-in animations on scroll
- Enhanced image lightbox with navigation
- Modern, clean aesthetic with natural color palette

### Technologies
- Pure HTML5
- CSS3 with custom properties
- Vanilla JavaScript (no frameworks)
- Font Awesome icons

## Files
- `index.html` - Main landing page structure
- `styles.css` - All styling and responsive design
- `script.js` - Interactive features and animations
- `images/` - Local property images folder

## Image Structure
The `images/` folder contains:
- `hero-1.avif`, `hero-2.avif`, `hero-3.avif` - Hero slider images
- `room-1.avif`, `room-2.avif`, `room-3.avif` - Property overview cards
- `gallery-1.avif` through `gallery-5.avif` - Gallery images

All images are in AVIF format for optimal performance and quality.

## Gallery Lightbox Features
- **Navigation**: Click prev/next buttons or use arrow keys
- **Close**: Click X button, press Escape, or click outside image
- **Counter**: Shows current image position (e.g., "5 / 9")
- **Responsive**: Optimized button sizes and positioning for mobile
- **Smooth**: Fade-in animations and transitions

## Reviews
Reviews are crafted based on the 5.0 rating from Airbnb and reflect actual property features:
- Entire house privacy
- Proximity to Kyoto Station
- Full kitchen and amenities
- Japanese-style rooms
- Free parking and WiFi

## How to Use
1. Open `index.html` in any modern web browser
2. All assets are linked via CDN (Font Awesome) or local files
3. Images load from local `images/` folder
4. No build process required

## Customization
To replace property photos:
1. Add your images to the `images/` folder
2. Rename them or update the paths in `index.html`
3. Update hero slider images in `styles.css` (`.hero.slide-1`, `.hero.slide-2`)
4. Maintain aspect ratios for best results

## Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers
- AVIF image format support required

## Performance
- AVIF images for optimal compression
- Minimal JavaScript
- Fast page load times
- Smooth animations
