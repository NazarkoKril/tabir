document.addEventListener("DOMContentLoaded", () => {
    const video = document.querySelector(".video");
    const playBtn = document.querySelector(".video-play");

    playBtn.addEventListener("click", () => {
        video.play();
        playBtn.style.display = "none";
    });

    video.addEventListener("pause", () => {
        playBtn.style.display = "flex";
    });
});
