document.addEventListener('DOMContentLoaded', function() {
    const backgroundAnimation = document.getElementById('backgroundAnimation');
    const particles = [];
    const particleCount = 80;
    
    // Warna partikel yang cocok untuk tema restoran
    const colors = [
        'rgba(255, 215, 0, 0.3)',  // Emas
        'rgba(255, 165, 0, 0.2)',  // Oranye
        'rgba(255, 69, 0, 0.2)',   // Merah-oranye
        'rgba(255, 255, 255, 0.1)' // Putih transparan
    ];
    
    // Membuat partikel
    for (let i = 0; i < particleCount; i++) {
        createParticle();
    }
    
    function createParticle() {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // Ukuran acak antara 2px hingga 8px
        const size = Math.random() * 6 + 2;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        
        // Posisi awal acak
        particle.style.left = `${Math.random() * 100}vw`;
        particle.style.top = `${Math.random() * 100}vh`;
        
        // Warna acak dari array colors
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];
        
        // Kecepatan dan arah acak
        const speedX = (Math.random() - 0.5) * 0.5;
        const speedY = (Math.random() - 0.5) * 0.5;
        
        backgroundAnimation.appendChild(particle);
        
        particles.push({
            element: particle,
            x: parseFloat(particle.style.left),
            y: parseFloat(particle.style.top),
            speedX: speedX,
            speedY: speedY,
            size: size
        });
    }
    
    // Variabel untuk mengontrol kecepatan berdasarkan scroll
    let scrollSpeedMultiplier = 1;
    let targetScrollMultiplier = 1;
    let lastScrollY = window.scrollY;
    
    // Fungsi animasi
    function animateParticles() {
        particles.forEach(particle => {
            // Update posisi berdasarkan kecepatan dan multiplier scroll
            particle.x += particle.speedX * scrollSpeedMultiplier;
            particle.y += particle.speedY * scrollSpeedMultiplier;
            
            // Jika partikel keluar dari layar, munculkan dari sisi sebaliknya
            if (particle.x > 100) particle.x = 0;
            if (particle.x < 0) particle.x = 100;
            if (particle.y > 100) particle.y = 0;
            if (particle.y < 0) particle.y = 100;
            
            // Terapkan posisi baru
            particle.element.style.left = `${particle.x}vw`;
            particle.element.style.top = `${particle.y}vh`;
        });
        
        // Smooth transition untuk scroll multiplier
        scrollSpeedMultiplier += (targetScrollMultiplier - scrollSpeedMultiplier) * 0.1;
        
        requestAnimationFrame(animateParticles);
    }
    
    // Event listener untuk scroll
    window.addEventListener('scroll', function() {
        const currentScrollY = window.scrollY;
        const scrollDelta = Math.abs(currentScrollY - lastScrollY);
        
        // Atur multiplier berdasarkan kecepatan scroll
        targetScrollMultiplier = 1 + Math.min(scrollDelta / 50, 3);
        
        lastScrollY = currentScrollY;
        
        // Reset multiplier setelah beberapa waktu tanpa scroll
        clearTimeout(window.scrollTimeout);
        window.scrollTimeout = setTimeout(() => {
            targetScrollMultiplier = 1;
        }, 100);
    });
    
    // Mulai animasi
    animateParticles();
});
// Animasi untuk WhatsApp button
document.querySelector('.whatsapp-button').addEventListener('click', function() {
  this.style.transform = 'scale(0.9)';
  setTimeout(() => {
    this.style.transform = 'scale(1)';
  }, 200);
});