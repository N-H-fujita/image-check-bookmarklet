const thumbsSwiper = new Swiper(".thumb-swiper", {
  slidesPerView: 4,
  spaceBetween: 8,
  watchSlidesProgress: true,
});

const mainSwiper = new Swiper(".main-swiper", {
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  thumbs: {
    swiper: thumbsSwiper,
  },
});
