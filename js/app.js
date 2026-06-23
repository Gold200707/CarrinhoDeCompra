// let precoTotal;
// limpar();

// function adicionar() {
//     //Recuperar os valores (nome, quantidade e valor)
//     let produto = document.getElementById('produto').value;
//     console.log(produto);

//     let somenteNome = produto.split('-')[0];
//     console.log(somenteNome);

//     let somenteValor = produto.split('R$')[1];
//     console.log(somenteValor);

//     let quantidade = document.getElementById('quantidade').value;
//     console.log(quantidade);

//     //Calcular o preço (sub-total)
//     let preco = quantidade * somenteValor;
//     console.log(preco);

//     //Adicionar no carrinho
//     let listaDeProdutos = document.getElementById('lista-produtos');
//     listaDeProdutos.innerHTML = listaDeProdutos.innerHTML + `<section class="carrinho__produtos__produto">
//           <span class="texto-azul">${quantidade}x</span> ${somenteNome} <span class="texto-azul">R$${preco}</span>
//         </section>`;

//     //Colocar o valor total
//     precoTotal = precoTotal + preco;

//     let campoDePrecoTotal = document.getElementById('valor-total');
//     campoDePrecoTotal.textContent = `R$ ${precoTotal}`;

//     //Limpar campo de quantidade
//     document.getElementById('quantidade').value = '';
// }

// function limpar() {
//     precoTotal = 0;
//     document.getElementById('lista-produtos').innerHTML = '';
//     document.getElementById('valor-total').textContent = 'R$ 0';
// }

//Atividade 1
let precoTotal;
limpar();

function adicionar() {
    //Recuperar os valores (nome, quantidade e valor)
    let produto = document.getElementById('produto').value;
    console.log(produto);

    //Verificar se é válido o produto
    if (!produto || produto.trim() === '') {
        alert('Selecione um produto válido!');
        return;
    }

    let somenteNome = produto.split('-')[0];
    console.log(somenteNome);

    let somenteValor = produto.split('R$')[1];
    console.log(somenteValor);

    let quantidade = document.getElementById('quantidade').value;
    console.log(quantidade);

    //Verificar se a quantidade é válida
    if (isNaN(quantidade) || quantidade <= 0) {
        alert('Insira uma quantidade válida!');
        return;
    }

    //Calcular o preço (sub-total)
    let preco = quantidade * somenteValor;
    console.log(preco);

    //Adicionar no carrinho
    let listaDeProdutos = document.getElementById('lista-produtos');
    listaDeProdutos.innerHTML = listaDeProdutos.innerHTML + `<section class="carrinho__produtos__produto">
          <span class="texto-azul">${quantidade}x</span> ${somenteNome} <span class="texto-azul">R$${preco}</span>
        </section>`;

    //Colocar o valor total
    precoTotal = precoTotal + preco;

    let campoDePrecoTotal = document.getElementById('valor-total');
    campoDePrecoTotal.textContent = `R$ ${precoTotal}`;

    //Limpar campo de quantidade
    document.getElementById('quantidade').value = '';
}

function limpar() {
    precoTotal = 0;
    document.getElementById('lista-produtos').innerHTML = '';
    document.getElementById('valor-total').textContent = 'R$ 0';
}

//Atividade 2
// function capturarValores() {
//     let nome = document.getElementById('campoNome').value;
//     let idade =document.getElementById('campoIdade').value;

//     document.getElementById('mostraNome').textContent = `Nome: ${nome}, Idade: ${idade}`;
//     console.log(`Nome: ${nome}, Idade: ${idade}`);
// }

//Atividade 3
// function modificarConteudo() {
//     let paragrafo = document.getElementById('meuParagrafo');
//     paragrafo.textContent = 'Novo texto modificado dinamicamente!';
// }

//Atividade 4
// let num1 = 10;
// let num2 = 20;

// let soma = num1 + num2;
// let mensagem = `A soma de ${num1} e ${num2} é ${soma}`;

// console.log(mensagem);

//Atividade 5
// let duasSentencas = 'Criar o que não existe ainda deve ser a pretensão de todo sujeito que está vivo; A tarefa mais importante de uma pessoa que vem ao mundo é criar algo';
// let separarPontoEVirgula = duasSentencas.split(';');

// console.log(separarPontoEVirgula);

//Atividade 6
// let variosNumeros = '10,20,30,40,50';
// let separarVirgula = variosNumeros.split(',');

// console.log(separarVirgula);