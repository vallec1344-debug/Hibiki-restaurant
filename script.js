// script.js
document.addEventListener('DOMContentLoaded', () => {
    const header = document.getElementById('header');
    const mobileMenu = document.getElementById('mobile-menu');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-menu a');
    const logoText = document.querySelector('.logo-text');

    // Funcionalidad del Header Sticky (Fijo al hacer scroll)
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('sticky');
        } else {
            header.classList.remove('sticky');
        }
    });

    // Toggle del Menú Hamburguesa para móviles
    mobileMenu.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        // Ajustar color del header cuando se abre el menú sobre el hero (sin scroll)
        if (navMenu.classList.contains('active') && window.scrollY <= 50) {
           header.style.backgroundColor = 'var(--color-white)';
           if(logoText) logoText.style.color = 'var(--color-primary)';
        } else if (!navMenu.classList.contains('active') && window.scrollY <= 50) {
           header.style.backgroundColor = 'transparent';
           if(logoText) logoText.style.color = 'var(--color-white)';
        }
    });

    // Cerrar el menú al hacer clic en un enlace de navegación
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            navMenu.classList.remove('active');
            
            // Restaurar el estilo del header si estamos en la parte superior
            if (window.scrollY <= 50) {
                header.style.backgroundColor = 'transparent';
                if(logoText) logoText.style.color = 'var(--color-white)';
            }
        });
    });

    // Animaciones al hacer scroll (Intersection Observer)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.2 // Se dispara cuando el 20% del elemento es visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Dejar de observar una vez animado
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.fade-in, .slide-up');
    animatedElements.forEach(el => observer.observe(el));
});
