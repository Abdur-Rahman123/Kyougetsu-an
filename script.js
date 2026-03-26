// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Hero Slider
const hero = document.querySelector('.hero');
const dots = document.querySelectorAll('.hero-slider-dots .dot');
let currentSlide = 0;
const slides = ['', 'slide-1', 'slide-2'];

function changeSlide(index) {
    // Remove all slide classes
    hero.classList.remove('slide-1', 'slide-2');
    
    // Add new slide class if not the first slide
    if (slides[index]) {
        hero.classList.add(slides[index]);
    }
    
    // Update dots
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
    
    currentSlide = index;
}

// Auto-advance slides
setInterval(() => {
    currentSlide = (currentSlide + 1) % slides.length;
    changeSlide(currentSlide);
}, 5000);

// Manual slide control
dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        changeSlide(index);
    });
});

// Sticky CTA visibility
const stickyCta = document.getElementById('stickyCta');

window.addEventListener('scroll', () => {
    const heroBottom = hero.offsetTop + hero.offsetHeight;
    
    if (window.scrollY > heroBottom) {
        stickyCta.classList.add('visible');
    } else {
        stickyCta.classList.remove('visible');
    }
});

// Navbar scroll effect
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;
    
    if (currentScroll > 100) {
        navbar.style.padding = '0.5rem 0';
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.padding = '1rem 0';
    }
    
    lastScroll = currentScroll;
});

// Mobile menu toggle
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navLinks = document.querySelector('.nav-links');

mobileMenuToggle.addEventListener('click', () => {
    navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
    
    if (navLinks.style.display === 'flex') {
        navLinks.style.position = 'absolute';
        navLinks.style.top = '100%';
        navLinks.style.left = '0';
        navLinks.style.right = '0';
        navLinks.style.background = 'white';
        navLinks.style.flexDirection = 'column';
        navLinks.style.padding = '1rem';
        navLinks.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
    }
});

// Form submission handler
const inquiryForm = document.getElementById('inquiryForm');

inquiryForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(inquiryForm);
    
    // Show success message (in a real application, this would send data to a server)
    alert('Thank you for your inquiry! We will get back to you within 24 hours.');
    
    // Reset form
    inquiryForm.reset();
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.feature-card, .property-card, .review-card, .amenity-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Gallery lightbox with navigation
const galleryItems = document.querySelectorAll('.gallery-item');
let currentImageIndex = 0;
let lightboxElement = null;

function createLightbox() {
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.innerHTML = `
        <button class="lightbox-close" aria-label="Close">&times;</button>
        <button class="lightbox-prev" aria-label="Previous">
            <i class="fas fa-chevron-left"></i>
        </button>
        <button class="lightbox-next" aria-label="Next">
            <i class="fas fa-chevron-right"></i>
        </button>
        <div class="lightbox-content">
            <img src="" alt="">
            <div class="lightbox-counter"></div>
        </div>
    `;
    return lightbox;
}

function showLightbox(index) {
    currentImageIndex = index;
    
    if (!lightboxElement) {
        lightboxElement = createLightbox();
        document.body.appendChild(lightboxElement);
        
        // Close button
        lightboxElement.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
        
        // Previous button
        lightboxElement.querySelector('.lightbox-prev').addEventListener('click', () => {
            currentImageIndex = (currentImageIndex - 1 + galleryItems.length) % galleryItems.length;
            updateLightboxImage();
        });
        
        // Next button
        lightboxElement.querySelector('.lightbox-next').addEventListener('click', () => {
            currentImageIndex = (currentImageIndex + 1) % galleryItems.length;
            updateLightboxImage();
        });
        
        // Click outside to close
        lightboxElement.addEventListener('click', (e) => {
            if (e.target === lightboxElement) {
                closeLightbox();
            }
        });
        
        // Keyboard navigation
        document.addEventListener('keydown', handleKeyboard);
    }
    
    updateLightboxImage();
    lightboxElement.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function updateLightboxImage() {
    const img = galleryItems[currentImageIndex].querySelector('img');
    const lightboxImg = lightboxElement.querySelector('.lightbox-content img');
    const counter = lightboxElement.querySelector('.lightbox-counter');
    
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    counter.textContent = `${currentImageIndex + 1} / ${galleryItems.length}`;
}

function closeLightbox() {
    if (lightboxElement) {
        lightboxElement.classList.remove('active');
        document.body.style.overflow = 'auto';
        document.removeEventListener('keydown', handleKeyboard);
    }
}

function handleKeyboard(e) {
    if (!lightboxElement || !lightboxElement.classList.contains('active')) return;
    
    if (e.key === 'Escape') {
        closeLightbox();
    } else if (e.key === 'ArrowLeft') {
        currentImageIndex = (currentImageIndex - 1 + galleryItems.length) % galleryItems.length;
        updateLightboxImage();
    } else if (e.key === 'ArrowRight') {
        currentImageIndex = (currentImageIndex + 1) % galleryItems.length;
        updateLightboxImage();
    }
}

// Attach click handlers to gallery items
galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => {
        showLightbox(index);
    });
});

// Add loading animation for images
document.querySelectorAll('img').forEach(img => {
    img.addEventListener('load', function() {
        this.style.opacity = '1';
    });
    
    if (!img.complete) {
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.3s ease';
    }
});

// Scroll progress indicator (optional enhancement)
const createScrollProgress = () => {
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 70px;
        left: 0;
        height: 3px;
        background: linear-gradient(90deg, #d4a574, #8b7355);
        z-index: 999;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (window.scrollY / windowHeight) * 100;
        progressBar.style.width = scrolled + '%';
    });
};

createScrollProgress();
