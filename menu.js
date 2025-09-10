console.log("oii, mundo!");
const readline = require('readline');
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

function Funcao1() {
  rl.question("Digite a idade do nadador: ", function(idade) {
    idade = parseInt(idade);
    if (idade >= 5 && idade <= 7) console.log("Categoria: Infantil A");
    else if (idade >= 8 && idade <= 10) console.log("Categoria: Infantil B");
    else if (idade >= 11 && idade <= 13) console.log("Categoria: Juvenil A");
    else if (idade >= 14 && idade <= 17) console.log("Categoria: Juvenil B");
    else if (idade >= 18) console.log("Categoria: Adulto");
    else console.log("Idade inválida");
    mostrarMenu();
  });
}

// Outras funções de exemplo
function Funcao2() { console.log("Função 2"); mostrarMenu(); }
function Funcao3() { console.log("Função 3"); mostrarMenu(); }
function Funcao4() { console.log("Função 4"); mostrarMenu(); }
function Funcao5() { console.log("Saindo do programa..."); rl.close(); }

let opcao;

function mostrarMenu() {
  console.log("\n=== MENU ===");
  console.log("1. Classificar nadador");
  console.log("2. Função 2");
  console.log("3. Função 3");
  console.log("4. Função 4");
  console.log("5. Sair");
  rl.question("Escolha uma opção (1-5): ", function(input) {
    opcao = parseInt(input);
    switch(opcao) {
      case 1: Funcao1(); break;
      case 2: Funcao2(); break;
      case 3: Funcao3(); break;
      case 4: Funcao4(); break;
      case 5: Funcao5(); break;
      default: console.log("Opção inválida!"); mostrarMenu();
    }
  });
}

// Inicia o programa
mostrarMenu();

