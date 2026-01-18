// let index = 0;

// function showSlide(n) {
//     let slides = document.querySelectorAll(".slide");
//     let dots = document.querySelectorAll(".dot");

//     index = (n + slides.length) % slides.length;

//     slides.forEach(s => s.style.display = "none");
//     dots.forEach(d => d.style.opacity = "0.4");

//     slides[index].style.display = "block";
//     dots[index].style.opacity = "1";
// }

// function nextSlide() {
//     showSlide(index + 1);
// }

// function prevSlide() {
//     showSlide(index - 1);
// }

// function currentSlide(n) {
//     showSlide(n);
// }

// showSlide(index);



const header = document.querySelector('header'); // make sure your header exists
const slides = document.querySelector('.slides');
const dots = document.querySelectorAll('.dot');
let currentIndex = 0;

// Scroll effect for header
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.style.background = 'rgba(90, 46, 166, 0.5)';
        header.style.backdropFilter = 'blur(20px)';
        header.style.webkitBackdropFilter = 'blur(20px)';
    } else {
        header.style.background = 'rgba(90, 46, 166, 0.2)';
        header.style.backdropFilter = 'blur(15px)';
        header.style.webkitBackdropFilter = 'blur(15px)';
    }
});

// Slider functionality
setInterval(() => {
    currentIndex = (currentIndex + 1) % 3; // assumes 3 slides
    slides.style.transform = `translateX(-${currentIndex * 100}%)`; // use backticks
    dots.forEach((d, i) => d.classList.toggle('active', i === currentIndex));
}, 3000);
