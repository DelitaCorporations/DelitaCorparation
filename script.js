const track = document.getElementById("sliderTrack");
const nextButton = document.getElementById("next");
const prevButton = document.getElementById("prev");

const slides = document.querySelectorAll(".slide");

let currentSlide = 0;

function updateSlider() {

    track.style.transform =
        `translateX(-${currentSlide * 100}%)`;

}

nextButton.addEventListener("click", () => {

    currentSlide++;

    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }

    updateSlider();

});


prevButton.addEventListener("click", () => {

    currentSlide--;

    if (currentSlide < 0) {
        currentSlide = slides.length - 1;
    }

    updateSlider();

});


/* Автоматическая смена картинок */

setInterval(() => {

    currentSlide++;

    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }

    updateSlider();

}, 2000);


/* ================= MOBILE MENU ================= */

const menuButton = document.getElementById("menuButton");

menuButton.addEventListener("click", () => {

    document.querySelector(".nav-links").classList.toggle("mobile-menu");

});