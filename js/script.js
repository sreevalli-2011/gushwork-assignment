const carousels = document.querySelectorAll(".panel-left");

carousels.forEach((carousel) => {

  const mainImage = carousel.querySelector(".currentImage");
  const thumbnails = carousel.querySelectorAll(".thumb");
  const leftBtn = carousel.querySelector(".arrow.left");
  const rightBtn = carousel.querySelector(".arrow.right");

  let currentIndex = 0;

  const images = Array.from(thumbnails).map(img => img.src);

  // Thumbnail click
  thumbnails.forEach((thumb, index) => {
    thumb.addEventListener("click", () => {
      currentIndex = index;
      updateImage();
    });
  });

  // Right arrow
  if (rightBtn) {
    rightBtn.addEventListener("click", () => {
      currentIndex = (currentIndex + 1) % images.length;
      updateImage();
    });
  }

  // Left arrow
  if (leftBtn) {
    leftBtn.addEventListener("click", () => {
      currentIndex = (currentIndex - 1 + images.length) % images.length;
      updateImage();
    });
  }

  function updateImage() {
    mainImage.src = images[currentIndex];

    thumbnails.forEach(t => t.classList.remove("active"));
    thumbnails[currentIndex].classList.add("active");
  }

});

/* nav */

const toggle = document.getElementById("menu-toggle");
const menu = document.querySelector(".nav ul");

if (toggle && menu) {
  toggle.addEventListener("click", function () {
    menu.classList.toggle("active");
  });
}

/* Applications Carousel */

const appsCarousel = document.querySelector('.apps-carousel');
const appsNextBtn = document.querySelector('.nav-circle.next');
const appsPrevBtn = document.querySelector('.nav-circle.prev');

if (appsCarousel && appsNextBtn && appsPrevBtn) {
  const cardWidth = 420 + 24; // card width + gap

  appsNextBtn.addEventListener('click', () => {
    appsCarousel.scrollBy({ left: cardWidth, behavior: 'smooth' });
  });

  appsPrevBtn.addEventListener('click', () => {
    appsCarousel.scrollBy({ left: -cardWidth, behavior: 'smooth' });
  });
}

/* Testimonials Carousel */

const testimonialsCarousel = document.querySelector('.testimonials-carousel');
const testimonialsNextBtn = document.querySelector('.nav-btn.next-btn');
const testimonialsPrevBtn = document.querySelector('.nav-btn.prev-btn');

if (testimonialsCarousel && testimonialsNextBtn && testimonialsPrevBtn) {
  const cardWidth = 420 + 24; // card width + gap

  testimonialsNextBtn.addEventListener('click', () => {
    testimonialsCarousel.scrollBy({ left: cardWidth, behavior: 'smooth' });
  });

  testimonialsPrevBtn.addEventListener('click', () => {
    testimonialsCarousel.scrollBy({ left: -cardWidth, behavior: 'smooth' });
  });
}


