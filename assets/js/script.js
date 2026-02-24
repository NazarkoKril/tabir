document.addEventListener("DOMContentLoaded", () => {

  const burger = document.querySelector(".hamburger");
  const mobileContainer = document.querySelector(".header-mobile-container");
  const closeBtn = document.querySelector(".header-close");
  const body = document.body;
  const headerContainer = document.querySelector(".header-container");

  if (burger && mobileContainer && closeBtn) {
    burger.addEventListener("click", () => {
      mobileContainer.classList.add("active");
      body.style.overflow = "hidden";
    });

    closeBtn.addEventListener("click", () => {
      mobileContainer.classList.remove("active");
      body.style.overflow = "";
    });
  }

  if (headerContainer) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 200) {
        headerContainer.classList.add("active");
      } else {
        headerContainer.classList.remove("active");
      }
    });
  }

});



document.addEventListener("DOMContentLoaded", () => {
AOS.init({
    delay: 100,
    duration: 1000, 
    easing: 'ease-out',
    once: true,
	offset: 50,
	disable: 'mobile'
});
});