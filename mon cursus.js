document.addEventListener("DOMContentLoaded", function () {

    /* =========================
       1. Smooth scroll menu
    ==========================*/
    const links = document.querySelectorAll(".menu a");

    links.forEach(link => {
        link.addEventListener("click", function (e) {
            e.preventDefault();

            const targetId = this.getAttribute("href");
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    });

    /* =========================
       2. Animation au scroll
    ==========================*/
    const sections = document.querySelectorAll(".section");

    function revealSections() {
        const triggerBottom = window.innerHeight * 0.85;

        sections.forEach(section => {
            const sectionTop = section.getBoundingClientRect().top;

            if (sectionTop < triggerBottom) {
                section.style.opacity = "1";
                section.style.transform = "translateY(0)";
            }
        });
    }

    // style initial
    sections.forEach(section => {
        section.style.opacity = "0";
        section.style.transform = "translateY(40px)";
        section.style.transition = "0.6s ease";
    });

    window.addEventListener("scroll", revealSections);
    revealSections();

    /* =========================
       3. Navbar effet scroll
    ==========================*/
    const navbar = document.querySelector(".navbar");

    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.style.background = "rgba(0,0,0,0.95)";
            navbar.style.boxShadow = "0 5px 20px rgba(0,0,0,0.4)";
        } else {
            navbar.style.background = "rgba(0,0,0,0.85)";
            navbar.style.boxShadow = "none";
        }
    });

    /* =========================
       4. Animation photo profil
    ==========================*/
    const photo = document.querySelector(".photo");

    if (photo) {
        photo.addEventListener("mouseenter", () => {
            photo.style.transform = "scale(1.05)";
            photo.style.transition = "0.3s";
        });

        photo.addEventListener("mouseleave", () => {
            photo.style.transform = "scale(1)";
        });
    }

});