// Inicializar íconos de Lucide
lucide.createIcons();

// Lógica para que los elementos aparezcan al hacer scroll
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Iniciar observador en las fotos e items
document.querySelectorAll('.reveal').forEach(el => {
    observer.observe(el);
});
