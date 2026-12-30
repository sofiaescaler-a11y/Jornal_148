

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

    } catch (erro) {
        console.error("Erro ao carregar o menu:", erro);
    }

});
