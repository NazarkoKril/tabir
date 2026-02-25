document.addEventListener("DOMContentLoaded", () => {

  const items = document.querySelectorAll(".faq-item");

  items.forEach(item => {

    const btn = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");
    const inner = item.querySelector(".faq-answer-inner");

    gsap.set(answer, { height: 0 });

    btn.addEventListener("click", () => {

      const isOpen = item.classList.contains("active");

      // Закриваємо всі інші
      items.forEach(other => {
        if (other !== item) {
          other.classList.remove("active");
          const otherAnswer = other.querySelector(".faq-answer");

          gsap.to(otherAnswer, {
            height: 0,
            duration: 0.5,
            ease: "power3.inOut"
          });
        }
      });

      if (!isOpen) {
        item.classList.add("active");

        const height = inner.offsetHeight;

        gsap.to(answer, {
          height: height,
          duration: 0.6,
          ease: "power3.out"
        });

      } else {
        item.classList.remove("active");

        gsap.to(answer, {
          height: 0,
          duration: 0.5,
          ease: "power3.inOut"
        });
      }

    });

  });

});
