// ==========================================================================
// BASTIASCID.CL — SPATIAL UI INTERACTIONS & ANIMATIONS
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
    // 1. Menú Móvil Overlay Espacial
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileCloseBtn = document.getElementById('mobileCloseBtn');
    const mobileOverlay = document.getElementById('mobileOverlay');
    const mobileLinkItems = document.querySelectorAll('.mobile-link-item');

    if (mobileMenuBtn && mobileOverlay && mobileCloseBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileOverlay.classList.add('active');
            mobileOverlay.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
        });

        const closeMobileNav = () => {
            mobileOverlay.classList.remove('active');
            mobileOverlay.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
        };

        mobileCloseBtn.addEventListener('click', closeMobileNav);
        mobileLinkItems.forEach(link => {
            link.addEventListener('click', closeMobileNav);
        });
    }

    // 2. Barra de Navegación Flotante (Scroll State)
    const navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // 3. Scroll Reveal Espacial (Intersection Observer)
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const revealElements = document.querySelectorAll('.spatial-reveal');

    if (!prefersReducedMotion && 'IntersectionObserver' in window) {
        const observerConfig = {
            root: null,
            threshold: 0.1,
            rootMargin: '0px 0px -40px 0px'
        };

        const spatialObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target);
                }
            });
        }, observerConfig);

        revealElements.forEach(el => spatialObserver.observe(el));
    } else {
        revealElements.forEach(el => {
            el.classList.add('active');
            el.style.opacity = '1';
            el.style.transform = 'none';
        });
    }

    // 4. Resaltado de Sección Activa en el Menú
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.spatial-nav-links a');

    window.addEventListener('scroll', () => {
        let currentSection = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    });
});

// 5. Manejador del Formulario Espacial hacia WhatsApp
function handleFormSubmit(event) {
    event.preventDefault();
    const name = document.getElementById('formName').value.trim();
    const email = document.getElementById('formEmail').value.trim();
    const message = document.getElementById('formMessage').value.trim();

    if (!name || !email || !message) {
        alert('Por favor completa todos los campos requeridos.');
        return;
    }

    const textPayload = `¡Hola Cristian! Mi nombre es ${name} (${email}). Te escribo desde tu portafolio bastiascid.cl: ${message}`;
    const whatsappUrl = `https://wa.me/56983638533?text=${encodeURIComponent(textPayload)}`;

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
}
