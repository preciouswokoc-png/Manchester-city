const slider = document.getElementById('main-slider');
const slides = Array.from(slider.querySelectorAll('.slide'));
const prevButton = document.querySelector('.slider-btn.prev');
const nextButton = document.querySelector('.slider-btn.next');
const dotsContainer = document.getElementById('slider-dots');
let activeIndex = 0;
let autoSlideInterval = null;

function updateSlider() {
  slides.forEach((slide, index) => {
    slide.classList.toggle('active', index === activeIndex);
  });
  const dots = Array.from(dotsContainer.children);
  dots.forEach((dot, index) => {
    dot.classList.toggle('active', index === activeIndex);
  });
}

function goToSlide(index) {
  activeIndex = (index + slides.length) % slides.length;
  updateSlider();
}

function nextSlide() {
  goToSlide(activeIndex + 1);
}

function prevSlide() {
  goToSlide(activeIndex - 1);
}

function startAutoSlide() {
  stopAutoSlide();
  autoSlideInterval = setInterval(nextSlide, 5000);
}

function stopAutoSlide() {
  if (autoSlideInterval) {
    clearInterval(autoSlideInterval);
    autoSlideInterval = null;
  }
}

function createDots() {
  slides.forEach((_, index) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.addEventListener('click', () => {
      goToSlide(index);
      startAutoSlide();
    });
    dotsContainer.appendChild(dot);
  });
}

if (slider && slides.length > 0) {
  createDots();
  updateSlider();
  startAutoSlide();

  nextButton.addEventListener('click', () => {
    nextSlide();
    startAutoSlide();
  });

  prevButton.addEventListener('click', () => {
    prevSlide();
    startAutoSlide();
  });

  slider.addEventListener('mouseenter', stopAutoSlide);
  slider.addEventListener('mouseleave', startAutoSlide);
}
