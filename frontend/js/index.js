document.addEventListener('DOMContentLoaded', () => {
    console.log('Index page loaded - 3D animations active');

    // 3D Parallax Effect for Hero Section
    const heroSection = document.querySelector('.hero');
    const heroContent = document.querySelector('.hero-content');
    const heroIllu = document.querySelector('.hero-illustration');
    const floatingElements = document.querySelectorAll('.floating-cube, .floating-sphere, .floating-cylinder');

    if (heroSection) {
        heroSection.addEventListener('mousemove', (e) => {
            const x = e.clientX / window.innerWidth;
            const y = e.clientY / window.innerHeight;

            // Move Content Text opposite to mouse
            if (heroContent) {
                heroContent.style.transform = `translate(${x * -20}px, ${y * -20}px)`;
            }

            // Move Illustration with mouse (depth)
            if (heroIllu) {
                heroIllu.style.transform = `translate(${x * 30}px, ${y * 30}px) rotateY(${x * 10}deg) rotateX(${y * -10}deg)`;
            }

            // Move Background Elements
            floatingElements.forEach((el, index) => {
                const speed = (index + 1) * 15;
                const moveX = (window.innerWidth - e.pageX * speed) / 100;
                const moveY = (window.innerHeight - e.pageY * speed) / 100;
                el.style.transform = `translateX(${moveX}px) translateY(${moveY}px) rotate(${moveX}deg)`;
            });
        });

        // Reset on mouse leave
        heroSection.addEventListener('mouseleave', () => {
            if (heroContent) heroContent.style.transform = 'none';
            if (heroIllu) heroIllu.style.transform = 'none';
        });
    }

    // 3D Card Hover Effect (Tilt)
    const cards = document.querySelectorAll('.card-3d');

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            // Calculate center
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            // Calculate tilt angle
            const rotateX = ((y - centerY) / centerY) * -10; // Max 10deg
            const rotateY = ((x - centerX) / centerX) * 10;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;

            // Adjust Glow
            const glow = card.querySelector('.card-glow');
            if (glow) {
                glow.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(99, 102, 241, 0.1), transparent 70%)`;
            }
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
            const glow = card.querySelector('.card-glow');
            if (glow) {
                glow.style.background = 'none';
            }
        });
    });
});