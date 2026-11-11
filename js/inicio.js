// Carrossel de fotos

const lista = document.querySelector(".list-photos");
const fotos = Array.from(lista.querySelectorAll(".card-clothes"));

const botaoAnterior = document.querySelector(".anterior");
const botaoProxima = document.querySelector(".proxima");
const carrossel = document.querySelector(".carrossel");

let paginaAtual = 0;
let fotosPorPagina = 4;
let totalPaginas = 0;
let intervalo;

// Monta as páginas do carrossel
function montarCarrossel() {

    lista.innerHTML = "";

    if (window.innerWidth <= 600) {
        fotosPorPagina = 1;
    } else if (window.innerWidth <= 900) {
        fotosPorPagina = 2;
    } else {
        fotosPorPagina = 4;
    }

    for (let i = 0; i < fotos.length; i += fotosPorPagina) {

        const pagina = document.createElement("div");
        pagina.classList.add("pagina");

        fotos.slice(i, i + fotosPorPagina).forEach(foto => {
            pagina.appendChild(foto);
        });

        lista.appendChild(pagina);
    }

    totalPaginas = Math.ceil(fotos.length / fotosPorPagina);

    paginaAtual = Math.min(paginaAtual, totalPaginas - 1);

    atualizarCarrossel();
}

// Atualiza a posição
function atualizarCarrossel() {

    lista.style.transform = `translateX(-${paginaAtual * 100}%)`;

    botaoAnterior.disabled = false;
    botaoProxima.disabled = false;

    botaoAnterior.style.opacity = "1";
    botaoProxima.style.opacity = "1";
}

// Avança uma página
function proximaPagina() {

    paginaAtual++;

    if (paginaAtual >= totalPaginas) {
        paginaAtual = 0;
    }

    atualizarCarrossel();
}

// Volta uma página
function paginaAnterior() {

    paginaAtual--;

    if (paginaAtual < 0) {
        paginaAtual = totalPaginas - 1;
    }

    atualizarCarrossel();
}

// Inicia a movimentação automática
function iniciarCarrossel() {

    clearInterval(intervalo);

    intervalo = setInterval(() => {
        proximaPagina();
    }, 3000);

}

// Reinicia o tempo após interação manual
function reiniciarCarrossel() {
    iniciarCarrossel();
}

// Botões de navegação
botaoProxima.addEventListener("click", () => {
    proximaPagina();
    reiniciarCarrossel();
});

botaoAnterior.addEventListener("click", () => {
    paginaAnterior();
    reiniciarCarrossel();
});

// Pausa quando o mouse estiver sobre o carrossel
carrossel.addEventListener("mouseenter", () => {
    clearInterval(intervalo);
});

// Retoma quando o mouse sair
carrossel.addEventListener("mouseleave", () => {
    iniciarCarrossel();
});

// Pausa enquanto o visitante interage com o carrossel pelo teclado
carrossel.addEventListener("focusin", () => {
    clearInterval(intervalo);
});

carrossel.addEventListener("focusout", () => {
    iniciarCarrossel();
});

// Reorganiza as fotos quando a tela muda de tamanho
let larguraAnterior = window.innerWidth;

window.addEventListener("resize", () => {

    if (window.innerWidth !== larguraAnterior) {

        larguraAnterior = window.innerWidth;

        montarCarrossel();
        iniciarCarrossel();

    }

});

// Inicialização do carrossel
montarCarrossel();
iniciarCarrossel();


// Menu de navegação ativo

const linksMenu = document.querySelectorAll('.menu-links a[href^="#"]');

const secoes = Array.from(linksMenu)
    .map(link => document.querySelector(link.getAttribute("href")))
    .filter(secao => secao !== null);


function atualizarMenuAtivo() {
    if (secoes.length === 0) return;

    // No topo, INÍCIO sempre fica ativo
    if (window.scrollY <= 10) {
        ativarLink("container-intro");
        return;
    }

    // No final da página, ativa CONTATO
    if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 5
    ) {
        ativarLink("container-contact");
        return;
    }

    const alturaMenu =
        document.querySelector(".menu")?.offsetHeight || 80;

    const pontoAtivacao = alturaMenu + 120;
    let secaoAtual = secoes[0];

    secoes.forEach(secao => {
        if (secao.getBoundingClientRect().top <= pontoAtivacao) {
            secaoAtual = secao;
        }
    });

    ativarLink(secaoAtual.id);
}

function ativarLink(id) {
    linksMenu.forEach(link => {
        link.classList.toggle(
            "ativo",
            link.getAttribute("href") === `#${id}`
        );
    });
}

// Atualiza durante a rolagem
window.addEventListener("scroll", atualizarMenuAtivo);
window.addEventListener("load", atualizarMenuAtivo);
window.addEventListener("resize", atualizarMenuAtivo);

// Atualiza ao clicar no menu
linksMenu.forEach(link => {
    link.addEventListener("click", () => {
        const id = link.getAttribute("href").substring(1);
        ativarLink(id);
    });
});

atualizarMenuAtivo();

// Menu Hamburguer

const menu = document.querySelector(".menu");
const botaoMenu = document.querySelector(".menu-hamburguer");
const linksMobile = document.querySelectorAll(".menu-links a");

botaoMenu.addEventListener("click", () => {
    const open = menu.classList.toggle("open");

    botaoMenu.setAttribute("aria-expanded", open);
    botaoMenu.setAttribute(
        "aria-label",
        open ? "Fechar menu" : "Abrir menu"
    );
});

// Fecha o menu ao selecionar uma seção
linksMobile.forEach(link => {
    link.addEventListener("click", () => {
        menu.classList.remove("open");

        botaoMenu.setAttribute("aria-expanded", "false");
        botaoMenu.setAttribute("aria-label", "Abrir menu");
    });
});

// Fecha o menu ao voltar para telas maiores
window.addEventListener("resize", () => {
    if (window.innerWidth > 600) {
        menu.classList.remove("open");
        botaoMenu.setAttribute("aria-expanded", "false");
        botaoMenu.setAttribute("aria-label", "Abrir menu");
    }
});
