let carrinho = [];
let total = 0;

/* CARRINHO */
function addCarrinho(nome, preco) {
    carrinho.push({ nome, preco });
    total += preco;
    atualizarCarrinho();
}

function atualizarCarrinho() {
    const lista = document.getElementById("lista-carrinho");
    lista.innerHTML = "";

    carrinho.forEach(item => {
        let li = document.createElement("li");
        li.textContent = `${item.nome} - R$ ${item.preco.toFixed(2)}`;
        lista.appendChild(li);
    });

    document.getElementById("total").textContent = total.toFixed(2);
}

document.getElementById("btn-carrinho").onclick = () => {
    document.getElementById("carrinho").classList.add("ativo");
};

document.getElementById("fechar-carrinho").onclick = () => {
    document.getElementById("carrinho").classList.remove("ativo");
};

/* FORMULARIO */
document.getElementById("form-pedido").onsubmit = (e) => {
    e.preventDefault();
    alert("Pedido enviado! O mercado entrará em contato.");
};

/* CARROSSEL */
let slideAtual = 0;
const slides = document.querySelectorAll(".slide");

function mudarSlide() {
    slides[slideAtual].classList.remove("ativo");
    slideAtual = (slideAtual + 1) % slides.length;
    slides[slideAtual].classList.add("ativo");
}

setInterval(mudarSlide, 3500);
