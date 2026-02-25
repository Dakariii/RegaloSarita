// Inicializar íconos
lucide.createIcons();

// Lógica para que los elementos aparezcan al hacer scroll
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.12
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
    observer.observe(el);
});

// Efecto Parallax con requestAnimationFrame (solo corre 1 vez por frame, no en cada pixel)
if (window.innerWidth > 768) {
    let ticking = false;
    let mouseX = 0, mouseY = 0;

    const polaroid = document.querySelector('.photo-polaroid');
    const arch = document.querySelector('.photo-arch');

    document.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX / window.innerWidth - 0.5) * 15;
        mouseY = (e.clientY / window.innerHeight - 0.5) * 15;

        if (!ticking) {
            requestAnimationFrame(() => {
                if (polaroid) polaroid.style.transform = `rotate(-3deg) translate(${mouseX}px, ${mouseY}px)`;
                if (arch) arch.style.transform = `translate(${-mouseX * 0.5}px, ${-mouseY * 0.5}px)`;
                ticking = false;
            });
            ticking = true;
        }
    });
}
