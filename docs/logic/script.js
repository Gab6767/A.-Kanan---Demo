// const toggle = document.querySelector('.menu-toggle');
// const nav = document.querySelector('.site-nav');

// if (toggle && nav) {
//   toggle.addEventListener('click', () => {
//     nav.classList.toggle('open');
//   });
// }

// const observer = new IntersectionObserver((entries) => {
//   entries.forEach((entry) => {
//     if (entry.isIntersecting) {
//       entry.target.classList.add('is-visible');
//       observer.unobserve(entry.target);
//     }
//   });
// }, { threshold: 0.18 });

// document.querySelectorAll('.reveal').forEach((item) => observer.observe(item));

document.addEventListener('DOMContentLoaded', () => {
  const track = document.querySelector('.hero-slider-track_chg');
  const pageCounter = document.querySelector('.page-counter_chg');
  const nextHeadline = document.querySelector('.next-headline_chg');
  const arrows = document.querySelectorAll('.arrow_chg');
  const slides = document.querySelectorAll('.hero-slider-track_chg .slide_chg');

  if (!track || !pageCounter || !slides.length) return;

  // const slideHeadlines = ['Brokage', 'Trading', 'Manufacturing', 'Manpower'];
  let currentIndex = 0;
  let autoSlideTimer;

  function updateSlider(index) {
    const safeIndex = (index + slides.length) % slides.length;
    currentIndex = safeIndex;
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
    pageCounter.textContent = `${currentIndex + 1} / ${slides.length}`;

    if (nextHeadline) {
      const nextIndex = (currentIndex + 1) % slides.length;
      nextHeadline.textContent = slideHeadlines[nextIndex] ?? `Slide ${nextIndex + 1}`;
    }
  }

  function startAutoSlide() {
    clearInterval(autoSlideTimer);
    autoSlideTimer = window.setInterval(() => {
      updateSlider(currentIndex + 1);
    }, 5000);
  }

  arrows.forEach((arrow, index) => {
    arrow.addEventListener('click', () => {
      const direction = index === 0 ? -1 : 1;
      updateSlider(currentIndex + direction);
      startAutoSlide();
    });
  });

  updateSlider(0);
  startAutoSlide();
});
