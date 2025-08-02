// script.js

let carrinho = [];
const listaCarrinho = document.getElementById('lista-carrinho');
const totalSpan = document.getElementById('total');
const linkFinalizar = document.getElementById('finalizar');

function adicionarAoCarrinho(nome, preco) {
  carrinho.push({ nome, preco });
  atualizarCarrinho();
}

function atualizarCarrinho() {
  listaCarrinho.innerHTML = '';
  let total = 0;

  carrinho.forEach((item) => {
    const li = document.createElement('li');
    li.textContent = `${item.nome} - R$ ${item.preco.toFixed(2)}`;
    listaCarrinho.appendChild(li);
    total += item.preco;
  });

  totalSpan.textContent = total.toFixed(2);

  const mensagem = `Olá! Quero fazer o seguinte pedido:\n` + carrinho
    .map(item => `- ${item.nome} (R$ ${item.preco.toFixed(2)})`)
    .join('\n') + `\nTotal: R$ ${total.toFixed(2)}`;

  const numeroWhatsApp = '5564993363339'; // Ex: 5562999999999 (sem espaços, traços ou +)
  const url = `https://wa.me/${5564993363339}?text=${encodeURIComponent(mensagem)}`;
  linkFinalizar.href = url;
}
