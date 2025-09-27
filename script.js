document.addEventListener('DOMContentLoaded', () => {
  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.dot');
  const container = document.querySelector('.slides');
  let current = 0;
  let timer = setInterval(nextSlide, 5000);

  function resetAnimations(slide) {
    const h = slide.querySelector('h2');
    const p = slide.querySelector('p');
    if (!h || !p) return;
    h.className = '';
    p.className = '';
    h.style.opacity = 0;
    p.style.opacity = 0;
  }

  function applyAnimations(slide) {
    const h = slide.querySelector('h2');
    const p = slide.querySelector('p');
    if (!h || !p) return;

    if (slide.classList.contains('slide1')) {
      h.classList.add('animate-h-pop-left');
      p.classList.add('animate-p-zoom');
    } else if (slide.classList.contains('slide2')) {
      h.classList.add('animate-h-zoom');
      p.classList.add('animate-p-pop-bottom');
    } else if (slide.classList.contains('slide3')) {
      h.style.opacity = 1;
      p.style.opacity = 1;
    }
  }

  function showSlide(index) {
    index = (index + slides.length) % slides.length;

    // ✅ translate using viewport width instead of %
    container.style.transform = `translateX(-${index * 100}vw)`;

    dots.forEach((d, i) => d.classList.toggle('active', i === index));
    slides.forEach(resetAnimations);
    setTimeout(() => applyAnimations(slides[index]), 50);

    current = index;
  }

  function nextSlide() {
    showSlide(current + 1);
  }

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      clearInterval(timer);
      showSlide(i);
      timer = setInterval(nextSlide, 5000);
    });
  });

  showSlide(0);
});
// Trigger animations when in view
document.addEventListener('DOMContentLoaded', () => {
  const observers = document.querySelectorAll('.animate-on-scroll');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show');
          observer.unobserve(entry.target); // animate once
        }
      });
    },
    { threshold: 0.2 }
  );

  observers.forEach((el) => observer.observe(el));
});

document.addEventListener('DOMContentLoaded', () => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate');
          observer.unobserve(entry.target); // run once
        }
      });
    },
    { threshold: 0.2 }
  );

  document.querySelectorAll('.lifts-section h2, .lifts-gallery img').forEach((el) => {
    observer.observe(el);
  });
});

document.addEventListener('DOMContentLoaded', () => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  document
    .querySelectorAll('.products-section h2, .products-section p, .products-gallery img')
    .forEach((el) => observer.observe(el));
});
