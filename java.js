// 1. Efek smooth scroll untuk navigasi
document.querySelectorAll('.nav-links a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        document.querySelector(targetId).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// 2. Validasi dan pesan sukses untuk form kontak
const messageForm = document.getElementById('messageForm');
messageForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Ambil nilai input
    const nama = this.querySelector('input[type="text"]').value;
    const email = this.querySelector('input[type="email"]').value;
    
    // Tampilkan pesan sukses
    alert(`Terima kasih ${nama}! Pesan Anda telah berhasil dikirim ke email ${email}. Kami akan menghubungi Anda segera.`);
    
    // Reset form setelah submit
    this.reset();
});

// 3. Efek muncul saat scroll (animasi sederhana)
const sections = document.querySelectorAll('section');
window.addEventListener('scroll', function() {
    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if (sectionTop < windowHeight * 0.8) {
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        }
    });
});

// Inisialisasi style awal untuk animasi scroll
sections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
});

// Paksa animasi home muncul saat halaman dimuat
document.querySelector('#home').style.opacity = '1';
document.querySelector('#home').style.transform = 'translateY(0)';