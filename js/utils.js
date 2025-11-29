export function validarUsuario(nome, idade) {
  return nome.trim() !== "" && idade > 0;
}

export function criarListaHTML(usuarios) {
  return usuarios
    .map(
      (usuario) =>
        `<li>${usuario.nome} - ${usuario.idade} anos</li>`
    )
    .join("");
}

export function buscarUsuarioPorNome(usuarios, nome) {
  return usuarios.find((usuario) => usuario.nome === nome);
}
