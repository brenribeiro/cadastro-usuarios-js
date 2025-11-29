export class Usuario {
  constructor(nome, idade) {
    this.nome = nome;
    this.idade = idade;
  }

  isMaiorDeIdade() {
    return this.idade >= 18;
  }
}
