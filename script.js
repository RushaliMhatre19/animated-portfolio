// =====================================
// SMOOTH NAVBAR SCROLL
// =====================================

const navLinks = document.querySelectorAll(
    '.nav-links a, .home-buttons a, .about-content a, .contact-buttons a'
);

navLinks.forEach(link => {

    link.addEventListener("click", function (event) {

        const targetId = this.getAttribute("href");

        // Only handle internal section links
        if (!targetId || !targetId.startsWith("#") || targetId === "#") {
            return;
        }

        const targetSection = document.querySelector(targetId);

        if (!targetSection) {
            return;
        }

        event.preventDefault();

        const navbar = document.querySelector(".navbar");

        const navbarHeight = navbar
            ? navbar.offsetHeight
            : 0;

        // Extra gap below navbar
        const extraSpace = 15;

        const targetPosition =
            targetSection.getBoundingClientRect().top +
            window.pageYOffset -
            navbarHeight -
            extraSpace;

        window.scrollTo({
            top: targetPosition,
            behavior: "smooth"
        });

    });

});