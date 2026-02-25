// Inicializar íconos
lucide.createIcons();

// Animaciones reveal al hacer scroll
const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            obs.unobserve(entry.target);
        }
    });
}, { root: null, rootMargin: '0px', threshold: 0.12 });

document.querySelectorAll('.reveal, .reveal-scale').forEach(el => {
    observer.observe(el);
});
