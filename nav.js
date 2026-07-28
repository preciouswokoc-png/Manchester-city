const navToggle = document.querySelector('.nav-toggle');
const navbar = document.querySelector('.navbar');
const navLinks = document.querySelectorAll('.nav-links a');

function setMenuState(isOpen) {
  navbar.classList.toggle('open', isOpen);
  navToggle.setAttribute('aria-expanded', isOpen.toString());
  navToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
}

if (navToggle && navbar) {
  navToggle.addEventListener('click', () => {
    const isOpen = !navbar.classList.contains('open');
    setMenuState(isOpen);
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      setMenuState(false);
    });
  });

  document.addEventListener('click', (event) => {
    if (!navbar.contains(event.target) && navbar.classList.contains('open')) {
      setMenuState(false);
    }
  });
}
