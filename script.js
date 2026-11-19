// ==========================================================================
// BASTIASCID.CL — MAXIMALIST INTERACTIONS & ANIMATIONS
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
    // 1. Menú Móvil Overlay
    const menuToggleBtn = document.getElementById('menuToggleBtn');
    const mobileCloseBtn = document.getElementById('mobileCloseBtn');
    const mobileOverlay = document.getElementById('mobileOverlay');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');

    if (menuToggleBtn && mobileOverlay && mobileCloseBtn) {
        menuToggleBtn.addEventListener('click', () => {
            mobileOverlay.classList.add('active');
            mobileOverlay.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
        });

        const closeMobileMenu = () => {
            mobileOverlay.classList.remove('active');
            mobileOverlay.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
        };

        mobileCloseBtn.addEventListener('click', closeMobileMenu);

        mobileLinks.forEach(link => {
            link.addEventListener('click', closeMobileMenu);
        });
    }

    // 2. Navbar Scrolled State
    const navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 60) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // 3. Scroll Reveal Animations (Intersection Observer)
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const revealItems = document.querySelectorAll('.reveal-item');

    if (!prefersReducedMotion && 'IntersectionObserver' in window) {
        const observerOptions = {
            root: null,
            threshold: 0.1,
            rootMargin: '0px 0px -40px 0px'
        };

        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        revealItems.forEach(item => {
            revealObserver.observe(item);
        });
    } else {
        // Accesibilidad: Si el usuario prefiere movimiento reducido
        revealItems.forEach(item => {
            item.classList.add('active');
            item.style.opacity = '1';
            item.style.transform = 'none';
        });
    }
});

// 4. Manejador del Formulario de Contacto Directo hacia WhatsApp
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
