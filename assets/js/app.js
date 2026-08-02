/*==============================
            APP
===============================*/

async function loadComponent(id, file) {
    const element = document.querySelector(id);
    if (!element) return;

    // Se a seção já possui conteúdo inline, não carrega novamente (evita duplicar)
    if (element.childElementCount > 0) {
        console.log(`[${id}] já possui conteúdo — pulando ${file}`);
        return;
    }

    try {
        const response = await fetch(file);
        if (!response.ok) {
            throw new Error(`Erro carregando ${file}`);
        }
        element.innerHTML = await response.text();
    } catch (error) {
        console.error(error);
    }
}

async function loadAllComponents() {
    await loadComponent("#empresas", "components/empresas.html");
    await loadComponent("#cursos", "components/cursos.html");
    await loadComponent("#estatisticas", "components/estatisticas.html");
    await loadComponent("#beneficios", "components/beneficios.html");
    await loadComponent("#como-funciona", "components/como-funciona.html");
    await loadComponent("#depoimentos", "components/depoimentos.html");
    await loadComponent("#faq", "components/faq.html");
    await loadComponent("#cta", "components/cta.html");
    await loadComponent("#contato", "components/contato.html");
    await loadComponent("#footer", "components/footer.html");
    await loadComponent("#whatsapp", "components/whatsapp.html");
}

function initAOS() {
    if (window.AOS) {
        AOS.refreshHard();
    }
}

document.addEventListener("DOMContentLoaded", () => {
    loadAllComponents().then(() => {
        // Re-inicializa animações depois que os componentes são carregados
        initAOS();

        if (typeof initCounters === "function") initCounters();
        if (typeof initForm === "function") initForm();
        if (typeof initTilt === "function") initTilt();
        if (typeof initWhatsapp === "function") initWhatsapp();
        if (typeof initNavbar === "function") initNavbar();
        if (typeof initParticles === "function") initParticles();
        if (typeof initTyping === "function") initTyping();
        updateFooterYear();
    });
});

// Atualiza o ano automático no rodapé
function updateFooterYear() {
    const yearEl = document.querySelector("#year");
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }
}

AOS.init({
    duration: 800,
    once: true
});

