const desc = document.getElementById('baseDesc');
const toggleBtn = document.getElementById('toggleDesc');

let isOpen = false;

function checkDescription() {

    if (window.innerWidth > 800) {
        desc.style.height = "auto";
        toggleBtn.style.display = "none";
        return;
    }


    const fullHeight = desc.scrollHeight;
    const collapsedHeight = parseFloat(getComputedStyle(desc).lineHeight) * 5;

    if (fullHeight > collapsedHeight + 2) {
        desc.style.height = collapsedHeight + "px";
        toggleBtn.style.display = "inline";

    } else {

        toggleBtn.style.display = "none";

        desc.style.height = "auto";

    }

}

toggleBtn.addEventListener('click', () => {

    isOpen = !isOpen;

    if (isOpen) {

        desc.style.height = desc.scrollHeight + "px";
        toggleBtn.textContent = "Приховати текст";

    } else {

        desc.style.height = '5em';
        toggleBtn.textContent = "Показати повний текст...";

    }

});


window.addEventListener('load', checkDescription);
window.addEventListener('resize', checkDescription);