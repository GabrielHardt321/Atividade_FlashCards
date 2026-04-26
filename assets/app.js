function criarCartao(categoria, pergunta, resposta) {
    let container = document.getElementById('container');
    let cartao = document.createElement('article');
    cartao.className = 'cartao';

    cartao.innerHTML = `
        <div class="conteudo">
            <div class="pergunta">
                <h3>${categoria}</h3>
                <p>${pergunta}</p>
            </div>
            <div class="resposta">
                <h3>${categoria}</h3>
                <p>${resposta}</p>
            </div>
        </div>
    `;

    cartao.addEventListener('click', () => {
        cartao.classList.toggle('virado');
    });

    container.appendChild(cartao);
}

const btnNovo = document.getElementById('btn-novo-cartao');

btnNovo.addEventListener('click', () => {
    const categoria = prompt("Qual a categoria do cartão?");
    const pergunta = prompt("Qual a pergunta?");
    const resposta = prompt("Qual a resposta?");

    if (categoria && pergunta && resposta) {
        criarCartao(categoria, pergunta, resposta);
    } else {
        alert("Você precisa preencher todos os campos!");
    }
});