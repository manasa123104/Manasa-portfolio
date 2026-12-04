// Build the gallery from the photographs already in the repository. Keeping the
// gallery data here lets the existing shared gallery filters and lightbox work
// without adding another dependency or duplicating their event handlers.
const galleryPhotos = [
    ['capture', 'autumn-leaf.jpeg'],
    ['capture', 'ben-and-jerrys-shake.jpeg'],
    ['capture', 'chocolate-smoothie.jpeg'],
    ['capture', 'coffee-to-go.jpeg'],
    ['capture', 'iced-coffee.jpeg'],
    ['capture', 'kokee-brown-sugar-boba.jpeg'],
    ['capture', 'kokee-matcha-boba.jpeg'],
    ['capture', 'kokee-tea-table.jpeg'],
    ['capture', 'pearl-black-tea-latte.jpeg'],
    ['capture', 'peets-coffee-cup.jpeg'],
    ['capture', 'purple-bubble-tea.jpeg'],
    ['capture', 'red-rose.jpeg'],
    ['capture', 'starbucks-drinks.jpeg'],
    ['capture', 'starbucks-matcha.jpeg'],
    ['capture', 'strawberry-frappuccino.jpeg'],
    ['see', 'autumn-tree.jpeg'],
    ['see', 'cherry-blossoms.jpeg'],
    ['see', 'deer-at-dusk.jpeg'],
    ['see', 'doe-and-fawn.jpeg'],
    ['see', 'eucalyptus-canopy.jpeg'],
    ['see', 'red-maple.jpeg'],
    ['see', 'snow-on-leaves.jpeg'],
    ['see', 'spotted-deer.jpeg'],
    ['travel', 'beach-day.jpeg'],
    ['travel', 'boardwalk-ferris-wheel.jpeg'],
    ['travel', 'capitol-at-night.jpeg'],
    ['travel', 'city-skyline.jpeg'],
    ['travel', 'clock-tower-street.jpeg'],
    ['travel', 'fairfax-mural.jpeg'],
    ['travel', 'forest-drive.jpeg'],
    ['travel', 'great-falls.jpeg'],
    ['travel', 'holiday-tree.jpeg'],
    ['travel', 'hyderabad-at-night.jpeg'],
    ['travel', 'lion-at-the-zoo.jpeg'],
    ['travel', 'rain-on-the-road.jpeg'],
    ['travel', 'river-valley.jpeg'],
    ['travel', 'snowy-road.jpeg'],
    ['travel', 'times-square.jpeg'],
    ['travel', 'union-station.jpeg'],
    ['travel', 'white-marble-temple.jpeg']
];

const gallerySection = document.getElementById('gallery');
if (!gallerySection) {
    const categoryNames = {
        capture: 'Little Moments',
        see: 'Nature & Scenery',
        travel: 'Travel & Places'
    };
    const photoMarkup = galleryPhotos.map(([album, filename], index) => {
        const caption = filename === 'white-marble-temple.jpeg'
            ? 'BAPS Shri Swaminarayan Mandir'
            : filename
                .replace(/\.jpeg$/i, '')
                .split('-')
                .map(word => word.charAt(0).toUpperCase() + word.slice(1))
                .join(' ');
        const path = `images/gallery/${album}/${filename}`;
        return `<button class="frame" type="button" data-album="${album}" data-full="${path}" aria-label="Enlarge ${caption}">
            <img src="${path}" alt="${caption}" loading="lazy" decoding="async"${index < 4 ? ' fetchpriority="low"' : ''}>
            <span>${caption}</span>
        </button>`;
    }).join('');

    const sectionMarkup = `<section class="gallery" id="gallery" aria-labelledby="gallery-title">
        <div class="container">
            <div class="section-header">
                <h2 class="section-title" id="gallery-title">Gallery</h2>
                <p class="section-subtitle">A few favorite moments, places, and views</p>
            </div>
            <div class="gallery-filters" role="tablist" aria-label="Filter photographs">
                <button class="gallery-filter is-active" type="button" role="tab" data-filter="all" aria-selected="true">All Photos</button>
                <button class="gallery-filter" type="button" role="tab" data-filter="capture" aria-selected="false">${categoryNames.capture}</button>
                <button class="gallery-filter" type="button" role="tab" data-filter="see" aria-selected="false">${categoryNames.see}</button>
                <button class="gallery-filter" type="button" role="tab" data-filter="travel" aria-selected="false">${categoryNames.travel}</button>
            </div>
            <div class="gallery-wall" aria-label="Photo gallery">${photoMarkup}</div>
        </div>
    </section>
    <div class="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="Enlarged photograph" hidden>
        <button class="lightbox-close" type="button" aria-label="Close enlarged photograph">&times;</button>
        <figure><img alt=""><figcaption></figcaption></figure>
    </div>`;
    const contactSection = document.getElementById('contact');
    if (contactSection) contactSection.insertAdjacentHTML('beforebegin', sectionMarkup);
}

// Navigation Toggle
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');

if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// Close menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu?.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Navbar background on scroll
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (!navbar) return;
    navbar.style.boxShadow = window.pageYOffset > 100
        ? '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
        : '0 1px 2px 0 rgba(0, 0, 0, 0.05)';
});

// Show each role in full, then move to the next one.
const typingText = document.querySelector('.typing-text');
const texts = ['Data Analytics Engineer', 'Machine Learning Enthusiast', 'Full-Stack Developer', 'Research Assistant'];
let textIndex = 0;

function showRole() {
    if (!typingText) return;
    typingText.textContent = texts[textIndex];
    textIndex = (textIndex + 1) % texts.length;
}

if (typingText) {
    showRole();
    setInterval(showRole, 2800);
}

// Intersection Observer for animations
if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('section').forEach(section => {
        if (section.id === 'projects' || section.id === 'gallery') {
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
            return;
        }
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
}

// Add active class to nav link based on scroll position
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function highlightNavLink() {
    const scrollY = window.pageYOffset;
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (scrollY > sectionTop && scrollY <= sectionTop + section.offsetHeight) {
            navLinks.forEach(link => {
                link.classList.toggle('active', link.getAttribute('href') === `#${section.id}`);
            });
        }
    });
}
window.addEventListener('scroll', highlightNavLink);

const style = document.createElement('style');
style.textContent = `.nav-link.active{color:var(--primary-color)}.nav-link.active::after{width:100%}`;
document.head.appendChild(style);

// Existing gallery filter and lightbox behavior, now used by all 40 photos.
const galleryFilters = document.querySelectorAll('.gallery-filter');
const frames = document.querySelectorAll('.gallery-wall .frame');
const lightbox = document.getElementById('lightbox');

galleryFilters.forEach(button => {
    button.addEventListener('click', () => {
        const filter = button.dataset.filter;
        galleryFilters.forEach(item => {
            const selected = item === button;
            item.classList.toggle('is-active', selected);
            item.setAttribute('aria-selected', selected ? 'true' : 'false');
        });
        frames.forEach(frame => {
            frame.classList.toggle('is-hidden', filter !== 'all' && frame.dataset.album !== filter);
        });
    });
});

if (lightbox) {
    const photo = lightbox.querySelector('img');
    const caption = lightbox.querySelector('figcaption');
    const closeButton = lightbox.querySelector('.lightbox-close');
    let lastFocusedElement;
    const closeLightbox = () => {
        lightbox.hidden = true;
        photo.removeAttribute('src');
        lastFocusedElement?.focus();
    };

    frames.forEach(frame => {
        frame.addEventListener('click', () => {
            const image = frame.querySelector('img');
            lastFocusedElement = frame;
            photo.src = frame.dataset.full;
            photo.alt = image.alt;
            caption.textContent = image.alt;
            lightbox.hidden = false;
            closeButton.focus();
        });
    });

    closeButton.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', event => {
        if (event.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && !lightbox.hidden) closeLightbox();
    });
}

const topButton = document.createElement('button');
topButton.className = 'to-top';
topButton.type = 'button';
topButton.setAttribute('aria-label', 'Back to top');
topButton.innerHTML = '<i class="fas fa-arrow-up"></i>';
document.body.appendChild(topButton);
topButton.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
window.addEventListener('scroll', () => {
    topButton.classList.toggle('is-visible', window.scrollY > 700);
});
