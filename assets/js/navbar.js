/*==============================
            NAVBAR
===============================*/

function initNavbar() {
    const navbar = document.querySelector(".navbar");
    if (!navbar) return;

    const handleScroll = () => {
        if (window.scrollY > 40) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    // Fecha o menu mobile ao clicar em um link
    const collapse = document.querySelector("#menu");
    const links = document.querySelectorAll(".navbar-nav .nav-link");

    links.forEach(link => {
        link.addEventListener("click", () => {
            if (collapse && collapse.classList.contains("show")) {
                const toggler = document.querySelector(".navbar-toggler");
                if (toggler) toggler.click();
            }
        });
    });
}

