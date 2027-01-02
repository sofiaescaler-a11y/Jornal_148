

document.addEventListener("DOMContentLoaded", async () => {

    const menu = document.getElementById("menu-container");

    if (!menu) {
        console.error("Não encontrei o elemento menu-container!");
        return;
    }

    try {
        const resposta = await fetch("componentes/menu.html");

        if (!resposta.ok) {
            throw new Error("Erro ao carregar o menu: " + resposta.status);
        }

        menu.innerHTML = await resposta.text();

        console.log("Menu carregado com sucesso!");

        const paginaAtual = window.location.pathname.split("/").pop() || "index.html";

        const links = menu.querySelectorAll("nav a");

        links.forEach(link => {

            const endereco = link.getAttribute("href");

            if (!endereco || endereco === "#") {
                return;
            }

            const destino = new URL(endereco, window.location.href).pathname.split("/").pop();

            if (destino === paginaAtual) {
                const item = link.closest("li");

                if (item) {
                    item.classList.add("pagina-ativa");
                }
            }

        });

    } catch (erro) {
        console.error("Erro ao carregar o menu:", erro);
    }

});
