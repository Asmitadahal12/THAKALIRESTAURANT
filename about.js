// Display a time-based greeting
const greeting = document.getElementById('greeting');
const hour = new Date().getHours();

let message;
if (hour < 12) {
  message = "Good morning! Discover our story over a cup of chiya.";
} else if (hour < 18) {
  message = "Good afternoon! Learn more about the flavors we serve.";
} else {
  message = "Good evening! Get to know Thakali Delights.";
}

greeting.textContent = message;
  

let index = 0;

function showSlide(n) {
    let slides = document.querySelectorAll(".slide");
    let dots = document.querySelectorAll(".dot");

    index = (n + slides.length) % slides.length;

    slides.forEach(s => s.style.display = "none");
    dots.forEach(d => d.style.opacity = "0.4");

    slides[index].style.display = "block";
    dots[index].style.opacity = "1";
}

function nextSlide() {
    showSlide(index + 1);
}

function prevSlide() {
    showSlide(index - 1);
}

function currentSlide(n) {
    showSlide(n);
}

showSlide(index);