export {}; // Evita conflitos de nomes no escopo global
interface Produto{
    nome:string;
    preco:number;
    quantidade:number;
    ativo:boolean;
}
const Produto1: Produto = {
    nome: "Camiseta",
    preco: 50.00,
    quantidade: 10,
    ativo: true
};
const Produto2: Produto = {
    nome: "Calça jeans",
    preco: 60.00,
    quantidade: 5,
    ativo: true
};
const Produto3: Produto = {
    nome: "Bermuda",
    preco: 48.00,
    quantidade: 8,
    ativo: false
};
function somar1(produto1: number, produto2: number): number {
  return produto1 + produto2;
}
console.log(somar1(Produto1.preco, 20)); // Exemplo de uso da função somar1
console.log(`Camiseta: R$ ${Produto1.preco * Produto1.quantidade}`);
console.log(`Calça jeans: R$ ${Produto2.preco * Produto2.quantidade}`);
console.log(`Bermuda: R$ ${Produto3.preco * Produto3.quantidade}`);
console.log(`Camiseta disponível: ${Produto1.ativo}`); // Exemplo de uso da propriedade ativo do Produto1
interface Dispositivo{
    ip:string;
    nome:string;
    online:boolean;
}
const roteador: Dispositivo = {
    ip: "192.168.1.1",
    nome: "Roteador Principal",
    online: true
};
const dispositivos:Dispositivo[]=[
    {
        ip:"192.168.1.1",
        nome:"Roteador Principal",
        online:true
    },
    {
        ip:"192.168.1.2",
        nome:"Impressora",
        online:false
    }
]
function somar(a: number, b: number): number {
  return a + b;
}
function verificarConexão(dispositivo: Dispositivo): string {
  return dispositivo.online ? "Conectado" : "Desconectado";
}