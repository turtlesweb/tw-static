// Turtles Web Main JS
document.addEventListener('DOMContentLoaded', () => {
    // Highlight active link based on current path
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (!href) return;
        
        if (currentPath === '/' && (href === '/' || href === 'index.html' || href === '#')) {
            link.classList.add('active');
        } else if (href !== '/' && href !== '#' && currentPath.includes(href.replace(/\/$/, ''))) {
            link.classList.add('active');
        }
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});
