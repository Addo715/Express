document.addEventListener("DOMContentLoaded", function() {
    // Array of backgrounds
    const backgrounds = [
        {
            background: "url('banner7.jpg')",
            // heading: "NBA Infinite.",
            // description: "A competitive basketball game with real-time action and top-tier graphics."
        },
        {
            background: "url('banner2.jpg')",
            // heading: "Call of Duty",
            // description: " A fast-paced shooter with epic campaigns and multiplayer battles"
        },
        {
            background: "url('banner.jpg')",
            // heading: "Need For Speed",
            // description: "A high-speed racing game with intense chases and car customization."
        }
    ];

    let currentSlide = 0;
    const slider = document.getElementById('slider');
    const sliderHeading = document.getElementById('slider-heading');
    const sliderDescription = document.getElementById('slider-description');

    if (slider && sliderHeading && sliderDescription) {
        // Function to update background and text
        function updateBackground() {
            console.log(`Changing to slide ${currentSlide}: ${backgrounds[currentSlide].background}`);
            slider.style.backgroundImage = backgrounds[currentSlide].background;
            sliderHeading.textContent = backgrounds[currentSlide].heading;
            sliderDescription.textContent = backgrounds[currentSlide].description;
        }

        // Select buttons correctly
        const nextBtn = document.querySelector('.next');
        const prevBtn = document.querySelector('.prev');

        if (nextBtn && prevBtn) {
            nextBtn.addEventListener('click', () => {
                currentSlide = (currentSlide + 1) % backgrounds.length;
                updateBackground();
            });

            prevBtn.addEventListener('click', () => {
                currentSlide = (currentSlide - 1 + backgrounds.length) % backgrounds.length;
                updateBackground();
            });
        }

        // Load the first slide
        updateBackground();
    } else {
        console.error("Slider or text elements not found!");
    }
});

// dropdown-menu 

// document.addEventListener ("click", function (){
//     const menuBtn = document.getElementById("menu-btn");
//     const mobileMenu = document.getElementById("mobile-btn");

//     menuBtn.addEventListener("click", funtion () {
//         mobileMenu.classList.toggle("hidden");

//     });
// });

document.addEventListener("click", function () {
    const menuBtn = document.getElementById("menu-btn");
    const mobileMenu = document.getElementById("mobile-menu");
    // const openIcon = document.getElementById("open-icon");
    // const closeIcon = document.getElementById("close-icon");

    menuBtn.addEventListener("click", function () {
        mobileMenu.classList.toggle("hidden");
        // openIcon.classList.toggle("hidden");
        // closeIcon.classList.toggle("hidden");
    });
});


