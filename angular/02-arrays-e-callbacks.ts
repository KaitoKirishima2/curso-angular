export {}; // Evita conflitos de nomes no escopo global
interface Produto {
    nome: string;
    preco: number;
}

interface Produtos {
    items: Produto[]
}

interface Produtos2{
    items2: [
        { nome: string}

    ]
}
const produtos2: Produtos2 = {
    items2: [
        { nome: "Calça" },
    ]
};
interface Produtos3{
    items2: [
        { nome: string}

    ]
}
const produtos3: Produtos3 = {
    items2: [
        { nome: "Calça" },
    ]
};

const produtos: Produtos = {
    items: [
        { nome: "Calça", preco: 30 },
        { nome: "Camiseta", preco: 20 },
        { nome: "Bermuda", preco: 25 },
        { nome: "Boné", preco: 15 }
    ],
    
};

// Callback nomeado
function mostrarProduto(produto: Produto): void {
    console.log(`${produto.nome} - R$ ${produto.preco}`);
}

// 1. Percorrendo com for...of
console.log("RELATÓRIO FOR...OF");

for (const produto of produtos.items) {
    console.log(`${produto.nome} - R$ ${produto.preco}`);
}

// 2. Percorrendo com forEach e índice
console.log("RELATÓRIO FOREACH");

produtos.items.forEach((produto, indice) => {
    console.log(`${indice + 1}. ${produto.nome} - R$ ${produto.preco}`);
});

// 3. Utilizando callback nomeado
console.log("CALLBACK NOMEADO");

produtos.items.forEach(mostrarProduto);


const novoArray = produtos.items.map((elemento, indice, array) => {
    return {
        nome: elemento.nome,
        preco: elemento.preco * 2
    };
});
const novoteste = produtos2.items2.map((elemento, indice, array) => {
    console.log("Isso é um teste");

    return {
        nome: elemento.nome
    };
});
var produtosSelecionados=[10,20,30,40,50];
const produtosFiltrados = produtosSelecionados.filter((produto) => produto > 20);
console.log(produtosFiltrados); // Saída: [30, 40, 50]