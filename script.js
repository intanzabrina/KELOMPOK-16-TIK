// script.js
document.addEventListener('DOMContentLoaded', function() {
    
    // 1. PERBAIKAN: Ambil elemen header yang sebelumnya hilang
    
    // Tentukan headerHeight, default 65px jika tidak ditemukan

    // 2. Smooth Scrolling
        anchor.addEventListener('click', function (e) {
            e.preventDefault(); 
            
            const targetId = this.getAttribute('href');
            
            // PERBAIKAN: Link ke #home harus ke paling atas (0)
            if (targetId === '#home' || targetId === '#') { 
                window.scrollTo({ 
                    top: 0, 
                    behavior: 'smooth' 
                });
                return;
            }
            
            const target = document.querySelector(targetId);

            if (target) {
                // Menggunakan getBoundingClientRect().top untuk mendapatkan posisi relatif
                const rect = target.getBoundingClientRect();
                const targetTop = rect.top + window.scrollY;

                // Hitung posisi akhir dengan offset header
                const offsetPosition = targetTop - headerHeight - 10; 

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 3. Animasi Scroll Reveal
    const observerOptions = {
        rootMargin: `-${headerHeight + 20}px 0px -100px 0px`, 
        threshold: 0.1 
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    document.querySelectorAll('.section, .dashboard-container, .hero').forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });

    // BONUS: Highlight active navigation berdasarkan scroll position
    function highlightActiveNav() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPosition = window.scrollY + headerHeight + 50;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                document.querySelectorAll('.nav-links a').forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', highlightActiveNav);
});