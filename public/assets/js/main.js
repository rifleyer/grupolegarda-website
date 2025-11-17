/* =================================================================
   JAVASCRIPT PRINCIPAL - GRUPOLEGARDA
   ÍNDICE:
   1. Función: initJsDetection
   2. Función: initMobileMenu
   3. Función: initScrollAnimations
   4. Función: initSmoothScroll
   5. Función: initContactModal (NUEVO)
   6. Event Listener: DOMContentLoaded (Actualizado)
================================================================= */

/**
 * 1. Detección de JS
 */
function initJsDetection() {
    document.documentElement.classList.remove('no-js');
    document.documentElement.classList.add('js');
}

/**
 * 2. Controlador del Menú Móvil
 */
function initMobileMenu() {
    const toggleButton = document.querySelector('.nav-mobile-toggle');
    const body = document.body;

    if (!toggleButton) {
        console.warn('No se encontró el botón del menú móvil.');
        return;
    }

    toggleButton.addEventListener('click', () => {
        body.classList.toggle('nav-open');
        const isExpanded = body.classList.contains('nav-open');
        toggleButton.setAttribute('aria-expanded', isExpanded);
        toggleButton.setAttribute('aria-label', isExpanded ? 'Cerrar menú' : 'Abrir menú');
    });
}

/**
 * 3. Animaciones de "Fade-in" al hacer Scroll
 */
function initScrollAnimations() {
    const fadeElements = document.querySelectorAll('.fade-in');
    if (fadeElements.length === 0) return;

    const options = { root: null, rootMargin: '0px', threshold: 0.1 };

    const callback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    };

    const observer = new IntersectionObserver(callback, options);
    fadeElements.forEach(element => observer.observe(element));
}

/**
 * 4. Smooth Scroll con Offset para el Header Fijo
 */
function initSmoothScroll() {
    const header = document.querySelector('.main-header');
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    if (!header || navLinks.length === 0) return;

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');

            // IGNORAMOS los enlaces de contacto, serán manejados por el modal
            if (href === '#' || href === '#contacto') {
                return;
            }

            const targetElement = document.querySelector(href);

            if (targetElement) {
                e.preventDefault();
                const headerHeight = header.offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset;
                const finalPosition = targetPosition - headerHeight - 20;

                window.scrollTo({
                    top: finalPosition,
                    behavior: 'smooth'
                });

                // Si el menú móvil está abierto, lo cerramos
                if (document.body.classList.contains('nav-open')) {
                    document.body.classList.remove('nav-open');
                    document.querySelector('.nav-mobile-toggle')?.setAttribute('aria-expanded', 'false');
                    document.querySelector('.nav-mobile-toggle')?.setAttribute('aria-label', 'Abrir menú');
                }
            }
        });
    });
}

/**
 * 5. Controlador de la Ventana Modal de Contacto (NUEVO)
 * Controla la apertura y cierre del formulario modal.
 */
function initContactModal() {
    const modal = document.querySelector('.modal-overlay');
    if (!modal) return;

    // Todos los botones que pueden abrir el modal
    const openButtons = document.querySelectorAll(
        '#open-contact-modal, #nav-contact-button, #mobile-contact-button, #hero-contact-button, a[href="#contacto"]'
    );
    const closeButton = modal.querySelector('.modal-close-btn');
    const body = document.body;
    
    // Función para abrir el modal
    const openModal = (e) => {
        e.preventDefault(); // Previene que el enlace #contacto salte
        modal.classList.add('is-open');
        modal.setAttribute('aria-hidden', 'false');
        body.classList.add('modal-open');
    };

    // Función para cerrar el modal
    const closeModal = () => {
        modal.classList.remove('is-open');
        modal.setAttribute('aria-hidden', 'true');
        body.classList.remove('modal-open');
    };

    // Asignar evento a todos los botones de apertura
    openButtons.forEach(button => {
        button.addEventListener('click', openModal);
    });

    // Asignar evento al botón de cierre
    if (closeButton) {
        closeButton.addEventListener('click', closeModal);
    }

    // Cerrar al hacer clic fuera (en el overlay)
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Cerrar con la tecla 'Escape'
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('is-open')) {
            closeModal();
        }
    });
}

/**
 * 6. EJECUTOR PRINCIPAL
 */
document.addEventListener('DOMContentLoaded', () => {
    initJsDetection();
    initMobileMenu();
    initScrollAnimations();
    initSmoothScroll();
    initContactModal(); // Añadido
});