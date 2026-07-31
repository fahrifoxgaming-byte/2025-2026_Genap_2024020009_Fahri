// Tombol Kembali ke Atas
const btnTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
    btnTop.classList.toggle('aktif', window.scrollY > 300);
});
btnTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Slider Hero
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
const btnPrev = document.querySelector('.prev');
const btnNext = document.querySelector('.next');
let indeks = 0;

function gantiSlide(i) {
    slides[indeks].classList.remove('active');
    dots[indeks].classList.remove('active');
    indeks = (i + slides.length) % slides.length;
    slides[indeks].classList.add('active');
    dots[indeks].classList.add('active');
}

btnPrev.addEventListener('click', () => gantiSlide(indeks - 1));
btnNext.addEventListener('click', () => gantiSlide(indeks + 1));
dots.forEach((dot, i) => dot.addEventListener('click', () => gantiSlide(i)));
setInterval(() => gantiSlide(indeks + 1), 5000);