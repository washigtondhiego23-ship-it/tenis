// ===============================
// BLECK STUNT - CARRINHO
// ===============================

let carrinho = JSON.parse(localStorage.getItem("bleckstunt_cart")) || [];

const cart = document.getElementById("cart");
const overlay = document.getElementById("overlay");
const cartIcon = document.querySelector(".cart-icon");
const closeCart = document.getElementById("closeCart");
const toast = document.getElementById("toast");
const contador = document.getElementById("cart-count");
const totalElement = document.getElementById("total");
const cartItems = document.getElementById("cartItems");

if (!cart || !overlay || !cartIcon || !closeCart || !toast || !contador || !totalElement || !cartItems) {
    console.warn("Elementos do carrinho não encontrados.");
} else {
    cartIcon.addEventListener("click", () => {
        cart.classList.add("active");
        overlay.classList.add("active");
    });

    closeCart.addEventListener("click", fecharCarrinho);
    overlay.addEventListener("click", fecharCarrinho);

    function fecharCarrinho() {
        cart.classList.remove("active");
        overlay.classList.remove("active");
    }

    function mostrarToast(texto) {
        toast.textContent = texto;
        toast.classList.add("show");
        clearTimeout(toast.timer);
        toast.timer = setTimeout(() => {
            toast.classList.remove("show");
        }, 2500);
    }

    function atualizarContador() {
        const total = carrinho.reduce((acumulador, item) => acumulador + item.quantidade, 0);
        contador.textContent = total;
    }

    function atualizarTotal() {
        const total = carrinho.reduce((acumulador, item) => acumulador + item.preco * item.quantidade, 0);
        totalElement.textContent = total.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });
    }

    function salvarCarrinho() {
        localStorage.setItem("bleckstunt_cart", JSON.stringify(carrinho));
    }

    function renderizarCarrinho() {
        if (carrinho.length === 0) {
            cartItems.innerHTML = '<p class="empty">Seu carrinho está vazio.</p>';
            atualizarTotal();
            return;
        }

        cartItems.innerHTML = "";

        carrinho.forEach((produto, index) => {
            cartItems.innerHTML += `
                <div class="cart-item">
                    <img src="${produto.img}" alt="${produto.nome}">
                    <div class="cart-info">
                        <h4>${produto.nome}</h4>
                        <p>R$ ${produto.preco.toFixed(2).replace(".", ",")}</p>
                        <div class="qty">
                            <button class="menos" data-index="${index}">-</button>
                            <span>${produto.quantidade}</span>
                            <button class="mais" data-index="${index}">+</button>
                        </div>
                        <button class="remove" data-index="${index}">Remover</button>
                    </div>
                </div>
            `;
        });

        atualizarTotal();
    }

    function adicionarAoCarrinho(botao) {
        const nome = botao.dataset.nome;
        const existente = carrinho.find((item) => item.nome === nome);

        if (existente) {
            existente.quantidade++;
        } else {
            carrinho.push({
                nome,
                preco: Number(botao.dataset.preco),
                img: botao.dataset.img,
                quantidade: 1
            });
        }

        salvarCarrinho();
        atualizarContador();
        renderizarCarrinho();
        mostrarToast(`${nome} adicionado!`);
    }

    document.querySelectorAll(".comprar").forEach((botao) => {
        botao.addEventListener("click", () => adicionarAoCarrinho(botao));
    });

    cartItems.addEventListener("click", (event) => {
        const botao = event.target;
        const index = Number(botao.dataset.index);

        if (!Number.isInteger(index)) return;

        if (botao.classList.contains("mais")) {
            carrinho[index].quantidade++;
        } else if (botao.classList.contains("menos")) {
            if (carrinho[index].quantidade > 1) {
                carrinho[index].quantidade--;
            } else {
                carrinho.splice(index, 1);
            }
        } else if (botao.classList.contains("remove")) {
            carrinho.splice(index, 1);
        }

        salvarCarrinho();
        atualizarContador();
        renderizarCarrinho();
    });

    atualizarContador();
    renderizarCarrinho();
}







// Estado inicial
 renderizarCarrinho()
// ===============================
// Eventos de quantidade
// ===============================

cartItems.addEventListener("click",(e)=>{

    const index = e.target.dataset.index;

    if(index === undefined) return;

    // Aumentar

    if(e.target.classList.contains("mais")){

        carrinho[index].quantidade++;

        atualizarContador();

        renderizarCarrinho();

    }

    // Diminuir

    if(e.target.classList.contains("menos")){

        if(carrinho[index].quantidade > 1){

            carrinho[index].quantidade--;

        }else{

            carrinho.splice(index,1);

        }

        atualizarContador();

        renderizarCarrinho();
// Remover

if(e.target.classList.contains("remove")){

    carrinho.splice(index,1);

    atualizarContador();

    renderizarCarrinho();

}
    }

});
renderizarCarrinho();

atualizarContador();

atualizarTotal();
// ===============================
// Eventos de quantidade
// ===============================

cartItems.addEventListener("click",(e)=>{

    const index = e.target.dataset.index;

    if(index === undefined) return;

    // Aumentar

    if(e.target.classList.contains("mais")){

        carrinho[index].quantidade++;

        atualizarContador();

        renderizarCarrinho();

    }

    // Diminuir

    if(e.target.classList.contains("menos")){

        if(carrinho[index].quantidade > 1){

            carrinho[index].quantidade--;

        }else{

            carrinho.splice(index,1);

        }

        atualizarContador();

        renderizarCarrinho();

    }

});
// ===============================
// Finalizar Compra
// ===============================

const checkout = document.getElementById("checkout");

checkout.addEventListener("click",()=>{

    if(carrinho.length==0){

        mostrarToast("Seu carrinho está vazio!");

        return;

    }

    mostrarToast("Compra realizada com sucesso! 🎉");

    carrinho=[];

    salvarCarrinho();

    atualizarContador();

    renderizarCarrinho();

    atualizarTotal();

    fecharCarrinho();

});