/*==============================
            APP
===============================*/

/**
 * Carrega um componente em um elemento.
 *
 * Primeiro tenta via fetch (funciona quando a página é servida por HTTP).
 * Se o fetch falhar (ex.: página aberta em file://, onde o navegador bloqueia
 * requisições locais por CORS), usa o fallback do componente registrado
 * via script tag em window.AcademiaTech — que funciona em qualquer cenário.
 */
async function loadComponent(id, file, key) {
    const element = document.querySelector(id);
    if (!element) return;

    // Se a seção já possui conteúdo inline, não carrega novamente
    if (element.childElementCount > 0) return;

    // 1) Tenta via fetch (requer servidor HTTP)
    try {
        const response = await fetch(file);
        if (response.ok) {
            element.innerHTML = await response.text();
            return;
        }
    } catch (error) {
        // fetch bloqueado (file://) — seguimos para o fallback
    }

    // 2) Fallback: componente registrado via script tag (funciona em file://)
    const component = window.AcademiaTech && window.AcademiaTech[key];
    if (component) {
        element.innerHTML = component;
    } else {
        console.warn(`[app.js] Componente "${key}" não encontrado.`);
    }
}

async function loadAllComponents() {
    await loadComponent("#empresas", "components/empresas.html", "empresas");
    await loadComponent("#cursos", "components/cursos.html", "cursos");
    await loadComponent("#estatisticas", "components/estatisticas.html", "estatisticas");
    await loadComponent("#beneficios", "components/beneficios.html", "beneficios");
    await loadComponent("#como-funciona", "components/como-funciona.html", "como-funciona");
    await loadComponent("#depoimentos", "components/depoimentos.html", "depoimentos");
    await loadComponent("#faq", "components/faq.html", "faq");
    await loadComponent("#cta", "components/cta.html", "cta");
    await loadComponent("#contato", "components/contato.html", "contato");
    await loadComponent("#footer", "components/footer.html", "footer");
    await loadComponent("#whatsapp", "components/whatsapp.html", "whatsapp");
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

