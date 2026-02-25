    const items = document.querySelectorAll('.nav-item');

    items.forEach(item => {
    item.addEventListener('click', e => {
        e.preventDefault();
        items.forEach(i => i.classList.remove('active'));
        item.classList.add('active');

        // spawn sparks
        spawnSparks(item);
    });
    });

    // Subtle 3D parallax on mouse move
    const dockWrapper = document.querySelector('.dock-wrapper');
    document.addEventListener('mousemove', e => {
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    const dx = (e.clientX - cx) / cx;
    const dy = (e.clientY - cy) / cy;

    const rotX = 12 - dy * 4;
    const rotY = dx * 5;

    dockWrapper.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;
    dockWrapper.style.transition = 'transform 0.1s ease-out';
    });

    document.addEventListener('mouseleave', () => {
    dockWrapper.style.transform = 'rotateX(12deg) rotateY(0deg)';
    dockWrapper.style.transition = 'transform 0.6s ease';
    });

    // Spark effect
    function spawnSparks(parent) {
    const rect = parent.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    for (let i = 0; i < 10; i++) {
        const spark = document.createElement('div');
        spark.style.cssText = `
        position: fixed;
        width: 4px; height: 4px;
        border-radius: 50%;
        background: hsl(${35 + Math.random()*30}, 100%, 55%);
        left: ${cx}px; top: ${cy}px;
        pointer-events: none;
        z-index: 9999;
        box-shadow: 0 0 8px currentColor;
        `;
        document.body.appendChild(spark);

        const angle = (Math.random() * Math.PI * 2);
        const dist = 30 + Math.random() * 50;
        const tx = Math.cos(angle) * dist;
        const ty = Math.sin(angle) * dist;

        spark.animate([
        { transform: 'translate(0,0) scale(1)', opacity: 1 },
        { transform: `translate(${tx}px, ${ty}px) scale(0)`, opacity: 0 }
        ], {
        duration: 400 + Math.random() * 300,
        easing: 'cubic-bezier(.2,.8,.2,1)',
        fill: 'forwards'
        }).onfinish = () => spark.remove();
    }
    }