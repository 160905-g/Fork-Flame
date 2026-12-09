var navbar = document.querySelector(".navbar");
var company = document.querySelector(".company");

window.onscroll = function () {
    if (window.scrollY > 50) {
        company.style.fontSize = "25px";
        navbar.style.height = "80px";
        navbar.style.padding = "10px 20px";
    } else {
        company.style.fontSize = "30px";
        navbar.style.height = "100px";
        navbar.style.padding = "15px 20px";
    }
}
let slideIndex = 1;
let autoSlideInterval;

function showSlides(n) {
    let i;
    let slides = document.getElementsByClassName("mySlides");
    let dots = document.getElementsByClassName("dot");

    if (n > slides.length) { 
        slideIndex = 1; // Loop back to the first slide if n is greater than the number of slides
    } 
    if (n < 1) { 
        slideIndex = slides.length; // Loop to the last slide if n is less than 1
    }

    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none"; // Hide all slides
    }
    for (i = 0; i < dots.length; i++) {
        dots[i].className = dots[i].className.replace(" active", ""); // Remove "active" class from dots
    }

    slides[slideIndex - 1].style.display = "block"; // Show the active slide
    dots[slideIndex - 1].className += " active"; // Highlight the active dot
}

// Next/previous controls
function plusSlides(n) {
    showSlides(slideIndex += n);
}

// Thumbnail image controls
function currentSlide(n) {
    showSlides(slideIndex = n);
}

// Automatic sliding
function startAutoSlide() {
    autoSlideInterval = setInterval(() => {
        plusSlides(1); // Move forward by 1 slide
    }, 5000); // Change slide every 3 seconds
}

// Stop the automatic sliding
function stopAutoSlide() {
    clearInterval(autoSlideInterval);
}

// Initialize the slideshow
showSlides(slideIndex); // Show the first slide
startAutoSlide(); // Start the automatic sliding
