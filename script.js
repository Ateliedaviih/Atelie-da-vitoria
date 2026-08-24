let carrinho = [];


/* =========================
   ABRIR CARRINHO
========================= */

function abrirCarrinho() {

    document
        .getElementById("cart")
        .classList
        .add("active");

    document
        .getElementById("overlay")
        .classList
        .add("active");

    document.body.style.overflow = "hidden";
}


/* =========================
   FECHAR CARRINHO
========================= */

function fecharCarrinho() {

    document
        .getElementById("cart")
        .classList
        .remove("active");

    document
        .getElementById("overlay")
        .classList
        .remove("active");

    document.body.style.overflow = "";

}


/* =========================
   ADICIONAR PRODUTO
========================= */

function adicionarProduto(nome, preco) {

    let produto = carrinho.find(
        item => item.nome === nome
    );


    if (produto) {

        produto.quantidade++;

    } else {

        carrinho.push({

            nome: nome,

            preco: preco,

            quantidade: 1

        });

    }


    atualizarCarrinho();

    abrirCarrinho();

}


/* =========================
   ALTERAR QUANTIDADE
========================= */

function alterarQuantidade(index, valor) {

    carrinho[index].quantidade += valor;


    if (
        carrinho[index].quantidade <= 0
    ) {

        carrinho.splice(index,1);

    }


    atualizarCarrinho();

}


/* =========================
   ATUALIZAR CARRINHO
========================= */

function atualizarCarrinho() {

    const container =
        document.getElementById("cartItems");


    const contador =
        document.getElementById("cartCount");


    const totalElemento =
        document.getElementById("cartTotal");


    if (carrinho.length === 0) {

        container.innerHTML = `

            <div class="empty-cart">

                Seu carrinho está vazio.

                <br>

                <span>
                    Escolha seus doces favoritos ♡
                </span>

            </div>

        `;

        contador.innerText = "0";

        totalElemento.innerText =
            "R$ 0,00";

        return;

    }


    let total = 0;

    let quantidadeTotal = 0;


    container.innerHTML = "";


    carrinho.forEach(
        (produto,index) => {

            total +=
                produto.preco *
                produto.quantidade;


            quantidadeTotal +=
                produto.quantidade;


            const item =
                document.createElement("div");


            item.className =
                "cart-item";


            item.innerHTML = `

                <div>

                    <h4>
                        ${produto.nome}
                    </h4>

                    <small>
                        R$ ${produto.preco.toFixed(2).replace(".",",")}
                        cada
                    </small>

                    <div class="qty">

                        <button
                            onclick="alterarQuantidade(${index},-1)">
                            −
                        </button>

                        <strong>
                            ${produto.quantidade}
                        </strong>

                        <button
                            onclick="alterarQuantidade(${index},1)">
                            +
                        </button>

                    </div>

                </div>


                <strong>

                    R$
                    ${(
                        produto.preco *
                        produto.quantidade
                    ).toFixed(2).replace(".",",")}

                </strong>

            `;


            container.appendChild(item);

        }
    );


    contador.innerText =
        quantidadeTotal;


    totalElemento.innerText =
        "R$ " +
        total
            .toFixed(2)
            .replace(".",",");
}


/* =========================
   FINALIZAR WHATSAPP
========================= */

function finalizarPedido() {

    if (carrinho.length === 0) {

        alert(
            "Seu carrinho está vazio!"
        );

        return;

    }


    let mensagem =
        "Olá! 💕 Quero fazer uma encomenda no Ateliê da Vitória.%0A%0A";


    let total = 0;


    carrinho.forEach(produto => {

        let subtotal =
            produto.preco *
            produto.quantidade;


        total += subtotal;


        mensagem +=
            `• ${produto.quantidade}x ${produto.nome} — R$ ${subtotal.toFixed(2).replace(".",",")}%0A`;

    });


    mensagem +=
        `%0A*Total: R$ ${total.toFixed(2).replace(".",",")}*%0A%0A`;


    mensagem +=
        "Gostaria de confirmar a disponibilidade e combinar a entrega/retirada. ❤️";


    const telefone =
        "5548920027159";


    const url =
        `https://wa.me/${telefone}?text=${mensagem}`;


    window.open(
        url,
        "_blank"
    );

}


atualizarCarrinho();