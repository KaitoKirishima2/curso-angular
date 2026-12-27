var produtos=[{nome: "Produto 1", preco: 100}, {nome: "Produto 2", preco: 200}, {nome: "Produto 3", preco: 300}];
function encontrarProduto(){
    return produtos.find(produto => produto.nome === "Produto 2");
}
function encontrarJaqueta(){
    const produto = produtos.find(produto => produto.nome === "Jaqueta");
    if (produto !== undefined) {
           return "Produto encontrado: " + produto.nome + ", Preço: " + produto.preco;
    }else{
        return "Produto não encontrado.";
    }

}
encontrarProduto();
console.log(encontrarProduto());
encontrarJaqueta();
console.log(encontrarJaqueta());

const numeros=[1, 2, 3, 4, 5];
interface produtosdaaula {
    nome: string;
    preco: number;
    estoque: number;
}
const produtosdaula: produtosdaaula[] = [{nome: "Produto 1", preco: 100, estoque: 10}, {nome: "Produto 2", preco: 200, estoque: 20}, {nome: "Produto 3", preco: 300, estoque: 30}];
function encontrarNumero(){
    return produtosdaula.reduce((acumulador, produto) => acumulador + produto.estoque, 0);
}
encontrarNumero();
console.log("Valor total do estoque: " + encontrarNumero());
function encontrarnumero2(){
    return produtosdaula.reduce((acumulador, produto) => acumulador + produto.preco * produto.estoque, 0);
}
encontrarnumero2();
console.log("Valor total do estoque: " + encontrarnumero2());
