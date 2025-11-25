document.addEventListener('DOMContentLoaded', function() {
    
    // 1. INISIALISASI: Ambil elemen header dan tentukan tinggi (headerHeight)
    const header = document.querySelector('header');
    // Dapatkan tinggi header secara dinamis. Default ke 65px jika tidak ditemukan.
    const headerHeight = header ? header.offsetHeight : 65; 

    // Ambil semua link navigasi
    const navLinks = document.querySelectorAll('.nav-links a');

    // 2. Smooth Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault(); 
            
            const targetId = this.getAttribute('href');
            
            // Handle link ke #home atau # (paling atas)
            if (targetId === '#home' || targetId === '#') { 
                window.scrollTo({ 
                    top: 0, 
                    behavior: 'smooth' 
                });
                return;
            }
            
            const target = document.querySelector(targetId);

            if (target) {
                // Gunakan offsetTop karena lebih stabil untuk scroll target
                const targetTop = target.offsetTop;

                // Hitung posisi akhir dengan offset header (dan kurangi 10px untuk jarak)
                const offsetPosition = targetTop - headerHeight - 10; 

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });

                // BONUS: Update active class saat klik
                navLinks.forEach(link => link.classList.remove('active'));
                this.classList.add('active');
            }
        });
    });

    // 3. Scroll Reveal Animation (Menggunakan IntersectionObserver)
    const observerOptions = {
        // Root margin: -100px dari bawah viewport (konten muncul sebelum benar-benar di bagian bawah)
        rootMargin: '0px 0px -100px 0px', 
        threshold: 0.1 // Mulai tampil saat 10% elemen terlihat
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    // Persiapan elemen untuk animasi
    document.querySelectorAll('.section, .dashboard-container, .hero').forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        revealObserver.observe(element);
    });

    // 4. Highlight active navigation berdasarkan scroll position (Menggunakan IntersectionObserver yang lebih performatif)
    
    // Observer Options untuk Navigasi (Aktif saat section menyentuh bagian bawah header)
    const navObserverOptions = {
        // rootMargin: Mengatur batas atas viewport agar 5px di bawah header
        rootMargin: `-${headerHeight + 5}px 0px 0px 0px`, 
        threshold: 0 // Tidak perlu threshold karena kita fokus pada perpotongan dengan rootMargin
    };

    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            const id = entry.target.getAttribute('id');
            const navLink = document.querySelector(`.nav-links a[href="#${id}"]`);
            
            if (navLink) {
                // Jika elemen memotong root margin (berada di bawah header)
                if (entry.isIntersecting) {
                    navLinks.forEach(link => link.classList.remove('active'));
                    navLink.classList.add('active');
                }
                // Catatan: IntersectionObserver lebih baik untuk menandai elemen yang masuk
                // Namun, kita perlu logika tambahan untuk #home yang terletak di atas
                // Jika #home tidak digunakan sebagai section, kita akan menanganinya secara terpisah.
            }
        });
    }, navObserverOptions);

    // Amati semua elemen section yang memiliki ID (kecuali #home yang merupakan hero)
    document.querySelectorAll('section[id]:not(#home)').forEach(section => {
        navObserver.observe(section);
    });

    // Penanganan khusus untuk #home saat di paling atas
    window.addEventListener('scroll', function() {
        if (window.scrollY < headerHeight) {
            navLinks.forEach(link => link.classList.remove('active'));
            document.querySelector('.nav-links a[href="#home"]').classList.add('active');
        }
    });
    
    // Set #home aktif saat load pertama
    document.querySelector('.nav-links a[href="#home"]').classList.add('active');
});