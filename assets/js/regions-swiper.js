document.addEventListener("DOMContentLoaded", function () {

  const swiperEl = document.querySelector(".regions-swiper");
  const slides = swiperEl.querySelectorAll(".swiper-slide");
  const slideCount = slides.length;
  const isDesktop = window.innerWidth >= 800;
  let swiper = null;

  if (isDesktop && slideCount <= 2 || !isDesktop && slideCount === 1) {

    swiperEl.classList.add("regions-static");

  } else {

    swiper = new Swiper(".regions-swiper", {

      slidesPerView: "auto",
      slidesPerGroup: 1,
      spaceBetween: 17,

      breakpoints: {
        1250: {
          spaceBetween: 0
        }
      },

      navigation: {
        nextEl: ".regions-swiper__next",
        prevEl: ".regions-swiper__prev",
      },

      pagination: {
        el: ".regions-swiper__pagination",
        clickable: true,
        type: "custom",

      renderCustom: function (swiper, current, total) {

  let html = "";

  // якщо всього 1
  if (total === 1) {
    return `<span class="swiper-pagination-bullet active">1</span>`;
  }

  // якщо всього 2
  if (total <= 3) {
    for (let i = 1; i <= total; i++) {
      html += `<span class="swiper-pagination-bullet ${i === current ? "active" : ""}" data-index="${i - 1}">${i}</span>`;
    }
    return html;
  }

  // завжди перша
  html += `<span class="swiper-pagination-bullet ${current === 1 ? "active" : ""}" data-index="0">1</span>`;

  // якщо ми на 1 або 2
  if (current <= 2) {

    html += `
      <span class="swiper-pagination-bullet ${current === 2 ? "active" : ""}" data-index="1">2</span>
      <span class="pagination-dots">...</span>
      <span class="swiper-pagination-bullet" data-index="${total - 1}">${total}</span>
    `;

    return html;
  }

  // якщо ми на останніх двох
  if (current >= total - 1) {

    html += `
      <span class="pagination-dots">...</span>
      <span class="swiper-pagination-bullet ${current === total - 1 ? "active" : ""}" data-index="${total - 2}">${total - 1}</span>
      <span class="swiper-pagination-bullet ${current === total ? "active" : ""}" data-index="${total - 1}">${total}</span>
    `;

    return html;
  }

  // середина
  html += `
    <span class="pagination-dots">...</span>
    <span class="swiper-pagination-bullet active" data-index="${current - 1}">${current}</span>
    <span class="pagination-dots">...</span>
    <span class="swiper-pagination-bullet" data-index="${total - 1}">${total}</span>
  `;

  return html;
}

      },
    });

  }

  document.querySelector(".swiper-pagination").addEventListener("click", function (e) {
    if (e.target.classList.contains("swiper-pagination-bullet")) {
      swiper.slideTo(parseInt(e.target.dataset.index));
    }
  });

});
