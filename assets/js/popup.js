document.addEventListener("DOMContentLoaded", () => {
    const popup = document.getElementById("popup");
    const popupBtn = document.getElementById("filterBtn");
    const closeBtn = document.getElementById("filtersClose");

    popupBtn.addEventListener("click", () => {
        popup.classList.add("active");
    });

    closeBtn.addEventListener("click", () => {
        popup.classList.remove("active");
    })


    popup.addEventListener("click", function (e) {
        if (e.target === this) {
            popup.classList.remove("active")
        }
    });
});