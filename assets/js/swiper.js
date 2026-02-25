// Малий свайпер
const gallerySwiper1 = new Swiper('.when-swiper', {
    slidesPerView: "auto",
    spaceBetween: 8,

    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev'
    },

    breakpoints: {
        768: {
            spaceBetween: 48
        }
    }
});

const gallerySwiper2 = new Swiper('.image-swiper', {
    slidesPerView: "1",
    spaceBetween: 8,

    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev'
    },

    breakpoints: {
        768: {
            spaceBetween: 48
        }
    }
});


const gallerySwiper3 = new Swiper('.review-swiper', {
   slidesPerView: "auto",
    spaceBetween: 40,

    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev'
    },

    breakpoints: {
        768: {
            spaceBetween: 48
        }
    }
});

const gallerySwiper4 = new Swiper('.cert-swiper', {
   slidesPerView: "auto",
    spaceBetween: 40,

    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev'
    },

    breakpoints: {
        768: {
            spaceBetween: 40
        }
    }
});




