/*==============================
            FORM
===============================*/

function initForm() {
    const form = document.querySelector("#contactForm");
    if (!form) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const status = document.querySelector("#formStatus");
        const name = form.querySelector("#name");
        const email = form.querySelector("#email");
        const message = form.querySelector("#message");

        const setStatus = (type, text) => {
            if (!status) return;
            status.className = "form-status " + type;
            status.textContent = text;
            status.scrollIntoView({ behavior: "smooth", block: "nearest" });
        };

        if (!name.value.trim() || !email.value.trim() || !message.value.trim()) {
            setStatus("error", "Preencha todos os campos para continuar.");
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.value.trim())) {
            setStatus("error", "Informe um e-mail válido.");
            return;
        }

        // Simulação de envio (integre com seu backend/API aqui)
        const btn = form.querySelector('button[type="submit"]');
        const originalText = btn ? btn.textContent : "";

        if (btn) {
            btn.disabled = true;
            btn.textContent = "Enviando...";
        }

        setTimeout(() => {
            setStatus("success", "Mensagem enviada com sucesso! Entraremos em contato em breve.");
            form.reset();

            if (btn) {
                btn.disabled = false;
                btn.textContent = originalText;
            }
        }, 1200);
    });
}

