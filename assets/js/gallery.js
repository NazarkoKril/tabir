// Малий свайпер
const gallerySwiper = new Swiper('.gallery-swiper', {
    slidesPerView: "auto",
    spaceBetween: 8,

    navigation: {
        nextEl: '.gallery-swiper__next',
        prevEl: '.gallery-swiper__prev'
    },

    breakpoints: {
        768: {
            spaceBetween: 48
        }
    }
});


// Popup swiper
const lightboxSwiper = new Swiper('.lightbox-swiper', {
    slidesPerView: 1,
    spaceBetween: 30,

    navigation: {
        nextEl: '.lightbox-next',
        prevEl: '.lightbox-prev'
    }
});


// відкриття popup

const images = document.querySelectorAll('.gallery-img');
const popup = document.querySelector('.gallery-lightbox');
const closeBtn = document.querySelector('.lightbox-close');

images.forEach((img, index) => {

    img.addEventListener('click', () => {

        popup.classList.add('active');

        lightboxSwiper.slideTo(index);

        document.body.style.overflow = 'hidden';

    });

});


closeBtn.addEventListener('click', () => {

    popup.classList.remove('active');

    document.body.style.overflow = '';

});

popup.addEventListener('click', (e) => {
    if (e.target === popup) {
        popup.classList.remove('active');
        document.body.style.overflow = '';
    }
});