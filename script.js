// Dynamic portfolio interactions
document.addEventListener("DOMContentLoaded", () => {
    const navbar = document.querySelector(".navbar");

    // Smooth background opacity adjustment on scroll
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.style.backgroundColor = "rgba(15, 23, 42, 0.95)";
            navbar.style.boxShadow = "0 4px 20px rgba(0, 0, 0, 0.3)";
        } else {
            navbar.style.backgroundColor = "rgba(15, 23, 42, 0.9)";
            navbar.style.boxShadow = "none";
        }
    });
});