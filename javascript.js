// Create full‑screen overlay
const overlay = document.createElement('div');
overlay.style.position = 'fixed';
overlay.style.top = '0';
overlay.style.left = '0';
overlay.style.width = '100%';
overlay.style.height = '100%';
overlay.style.display = 'flex';
overlay.style.justifyContent = 'center';
overlay.style.alignItems = 'start';  // align top
overlay.style.backgroundColor = 'rgba(0,0,0,0.6)';
overlay.style.backdropFilter = 'blur(8px)';
overlay.style.webkitBackdropFilter = 'blur(8px)';
overlay.style.zIndex = '10000';

// Create the message box
const box = document.createElement('div');
box.style.backgroundColor = '#fff';
box.style.padding = '30px 40px';
box.style.borderRadius = '12px';
box.style.textAlign = 'center';
box.style.maxWidth = '450px';
box.style.width = '90%';
box.style.color = '#4a0909';
box.style.boxShadow = '0 8px 24px rgba(0,0,0,0.2)';
box.style.fontFamily = "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif";
box.style.marginTop = '-200px';           // start above view
box.style.opacity = '0';
box.style.transition = 'margin-top 1.2s ease-out, opacity 1.2s ease-out';

// Heading
const heading = document.createElement('h2');
heading.textContent = 'Welcome to DalVat Diaries!';
heading.style.margin = '0 0 20px';
heading.style.fontSize = '28px';
heading.style.color = '#8b1f1f';

// Message
const message = document.createElement('p');
message.textContent = 'We are glad you are here-enjoy our authentic Thakali flavours!';
message.style.fontSize = '18px';
message.style.lineHeight = '1.4';
message.style.margin = '0 0 30px';

// OK Button
const okButton = document.createElement('button');
okButton.textContent = 'OK';
okButton.style.padding = '12px 24px';
okButton.style.fontSize = '17px';
okButton.style.backgroundColor = '#a32c2c';
okButton.style.color = '#fff';
okButton.style.border = 'none';
okButton.style.borderRadius = '6px';
okButton.style.cursor = 'pointer';
okButton.style.transition = 'background-color 200ms ease';
okButton.addEventListener('mouseover', () => okButton.style.backgroundColor = '#822121');
okButton.addEventListener('mouseout', () => okButton.style.backgroundColor = '#a32c2c');

// Append
box.appendChild(heading);
box.appendChild(message);
box.appendChild(okButton);
overlay.appendChild(box);
document.body.appendChild(overlay);

// On OK clicked: remove overlay
okButton.addEventListener('click', () => {
  overlay.remove();
});

// Show overlay and animate box when page loads
window.addEventListener('load', () => {
  overlay.style.display = 'flex';
  // trigger animation
  requestAnimationFrame(() => {
    box.style.marginTop = '100px';  // slide down to 100px from top
    box.style.opacity = '1';
  });
});

// SLIDER
 
let slideIndex = 0;
const slides = document.querySelectorAll('.slides .slide');
const dots = document.querySelectorAll('.dots .dot');

function showSlide(index) {
    if (index >= slides.length) slideIndex = 0;
    if (index < 0) slideIndex = slides.length - 1;
    else slideIndex = index;

    const offset = -slideIndex * 100;
    document.querySelector('.slides').style.transform = `translateX(${offset}%)`;

    dots.forEach(dot => dot.classList.remove('active'));
    dots[slideIndex].classList.add('active');
}

// Next / Prev
function nextSlide() { showSlide(slideIndex + 1); }
function prevSlide() { showSlide(slideIndex - 1); }
function currentSlide(n) { showSlide(n); }

// Auto slide every 6 seconds
setInterval(() => { nextSlide(); }, 9000);

showSlide(slideIndex);


