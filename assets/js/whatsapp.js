/*==============================
          WHATSAPP
===============================*/

function initWhatsapp() {
    const button = document.querySelector("#whatsapp a");
    if (!button) return;

    button.addEventListener("click", (e) => {
        const number = button.dataset.number || "5511999999999";
        const message = button.dataset.message || "Olá! Quero saber mais sobre os cursos da Academia Tech.";
        const url = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
        window.open(url, "_blank");
    });
}

