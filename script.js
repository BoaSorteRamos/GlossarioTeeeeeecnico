document.addEventListener("DOMContentLoaded", function() {
    const buttons = document.querySelectorAll(".accordion-btn");

    buttons.forEach(btn => {
        btn.addEventListener("click", function() {
            const content = this.nextElementSibling;

            // Fecha outros conteúdos
            document.querySelectorAll(".accordion-content").forEach(c => {
                if (c !== content) c.style.display = "none";
            });

            // Alterna exibição do conteúdo clicado
            if (content.style.display === "block") {
                content.style.display = "none";
            } else {
                content.style.display = "block";
            }
        });
    });
});
