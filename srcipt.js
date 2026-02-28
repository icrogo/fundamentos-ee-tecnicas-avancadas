// FUNDAMENTOS

function verificarIdade() {
  let idade = prompt("Digite sua idade:");

  if (idade >= 18) {
    document.getElementById("resultado").innerText = "Você é maior de idade.";
  } else {
    document.getElementById("resultado").innerText = "Você é menor de idade.";
  }
}

// TÉCNICAS AVANÇADAS (POO)

class Pessoa {
  constructor(nome, idade) {
    this.nome = nome;
    this.idade = idade;
  }

  apresentar() {
    return `Meu nome é ${this.nome} e tenho ${this.idade} anos.`;
  }
}

function criarPessoa() {
  let nome = prompt("Digite o nome:");
  let idade = prompt("Digite a idade:");

  let pessoa = new Pessoa(nome, idade);
  document.getElementById("pessoaResultado").innerText = pessoa.apresentar();
}
