const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const navbar = document.querySelector('.navbar');
const navLinks = document.querySelector('.nav-links');
const navToggle = document.querySelector('.nav-toggle');

const closeMenu = () => {
    navLinks?.classList.remove('is-open');
    navToggle?.setAttribute('aria-expanded', 'false');
    navToggle?.setAttribute('aria-label', 'Buka menu navigasi');
};

document.querySelectorAll('.nav-links a, .btn, .logo, .site-footer a').forEach(anchor => {
    anchor.addEventListener('click', event => {
        const targetId = anchor.getAttribute('href');
        const targetSection = targetId?.startsWith('#')
            ? document.querySelector(targetId)
            : null;

        if (!targetSection) return;

        event.preventDefault();
        targetSection.scrollIntoView({
            behavior: reducedMotion.matches ? 'auto' : 'smooth',
            block: 'start'
        });
        closeMenu();
    });
});

navToggle?.addEventListener('click', () => {
    const isOpen = navLinks?.classList.toggle('is-open') ?? false;
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.setAttribute('aria-label', isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi');
});

navLinks?.addEventListener('click', event => {
    if (event.target instanceof Element && event.target.closest('a')) {
        closeMenu();
    }
});

document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeMenu();
});

const updateNavbar = () => {
    navbar?.classList.toggle('is-scrolled', window.scrollY > 10);
};

window.addEventListener('scroll', updateNavbar, { passive: true });
updateNavbar();

const filterButtons = [...document.querySelectorAll('.filter-button')];
const projectCards = [...document.querySelectorAll('.proyek-card[data-category]')];

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        const selectedFilter = button.dataset.filter;

        filterButtons.forEach(filterButton => {
            const isActive = filterButton === button;
            filterButton.classList.toggle('is-active', isActive);
            filterButton.setAttribute('aria-pressed', String(isActive));
        });

        projectCards.forEach(card => {
            card.hidden = selectedFilter !== 'semua' && card.dataset.category !== selectedFilter;
        });
    });
});

const fotoCarousel = document.querySelector('.foto-carousel');

if (fotoCarousel) {
    const track = fotoCarousel.querySelector('.foto-carousel-track');
    const slides = [...fotoCarousel.querySelectorAll('.foto-carousel-slide')];
    const dots = [...fotoCarousel.querySelectorAll('.foto-carousel-dot')];
    const counter = fotoCarousel.querySelector('.foto-carousel-count');
    const viewport = fotoCarousel.querySelector('.foto-carousel-viewport');
    let activeIndex = 0;
    let touchStartX = null;

    const showSlide = index => {
        if (!track || slides.length === 0) return;

        activeIndex = (index + slides.length) % slides.length;
        track.style.transform = `translateX(-${activeIndex * 100}%)`;
        dots.forEach((dot, dotIndex) => {
            const isActive = dotIndex === activeIndex;
            dot.classList.toggle('is-active', isActive);
            dot.setAttribute('aria-pressed', String(isActive));
        });
        if (counter) {
            counter.textContent = `Foto ${activeIndex + 1} dari ${slides.length}`;
        }
    };

    fotoCarousel.querySelectorAll('.foto-carousel-arrow').forEach(button => {
        button.addEventListener('click', () => {
            showSlide(activeIndex + Number(button.dataset.direction));
        });
    });

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => showSlide(index));
    });

    if (slides.length > 1) {
        window.setInterval(() => {
            if (
                reducedMotion.matches ||
                document.hidden ||
                fotoCarousel.matches(':hover') ||
                fotoCarousel.contains(document.activeElement)
            ) {
                return;
            }

            showSlide(activeIndex + 1);
        }, 4000);
    }

    viewport?.addEventListener('touchstart', event => {
        touchStartX = event.changedTouches[0]?.clientX ?? null;
    }, { passive: true });

    viewport?.addEventListener('touchend', event => {
        if (touchStartX === null) return;

        const distance = event.changedTouches[0].clientX - touchStartX;
        if (Math.abs(distance) > 40) {
            showSlide(activeIndex + (distance < 0 ? 1 : -1));
        }
        touchStartX = null;
    }, { passive: true });

    viewport?.addEventListener('touchcancel', () => {
        touchStartX = null;
    }, { passive: true });
}
