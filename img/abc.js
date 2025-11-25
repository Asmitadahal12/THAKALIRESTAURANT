document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', function (e) {
    e.preventDefault();
    const targetId = this.dataset.target;

    // Always scroll to home first
    const homeSection = document.getElementById('home');
    homeSection.scrollIntoView({ behavior: 'smooth' });

    // Then scroll to the target after a delay
    if (targetId !== 'home') {
      setTimeout(() => {
        const targetSection = document.getElementById(targetId);
        if (targetSection) {
          targetSection.scrollIntoView({ behavior: 'smooth' });
        }
      }, 800); // Adjust delay as needed (in milliseconds)
    }
  });
});
