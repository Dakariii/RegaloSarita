// Inicializar íconos de Lucide
lucide.createIcons();

// Animaciones reveal al hacer scroll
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

document.querySelectorAll('.reveal').forEach(el => {
    observer.observe(el);
});

// Partículas cósmicas flotantes
const scene = document.querySelector('.cosmic-scene');
if (scene) {
    const particles = [
        { size: 4, top: 15, left: 20, color: 'rgba(212,175,55,0.6)', dur: 5, delay: 0 },
        { size: 3, top: 75, left: 15, color: 'rgba(30,58,138,0.5)', dur: 7, delay: 1 },
        { size: 5, top: 20, left: 75, color: 'rgba(212,175,55,0.4)', dur: 6, delay: 2 },
        { size: 3, top: 80, left: 78, color: 'rgba(30,58,138,0.6)', dur: 8, delay: 0.5 },
        { size: 2, top: 50, left: 5, color: 'rgba(212,175,55,0.5)', dur: 9, delay: 3 },
        { size: 2, top: 10, left: 50, color: 'rgba(30,58,138,0.4)', dur: 6, delay: 1.5 },
        { size: 4, top: 90, left: 50, color: 'rgba(212,175,55,0.5)', dur: 7, delay: 2.5 },
        { size: 3, top: 45, left: 92, color: 'rgba(30,58,138,0.5)', dur: 5, delay: 4 },
    ];

    particles.forEach(p => {
        const el = document.createElement('div');
        el.className = 'cosmic-particle';
        el.style.cssText = `
            width:${p.size}px; height:${p.size}px;
            top:${p.top}%; left:${p.left}%;
            background:${p.color};
            animation: float ${p.dur}s ease-in-out ${p.delay}s infinite;
            box-shadow: 0 0 ${p.size * 2}px ${p.color};
        `;
        scene.appendChild(el);
    });
}
