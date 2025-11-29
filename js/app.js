import { Usuario } from "./classes.js";
import {
  validarUsuario,
  criarListaHTML,
  buscarUsuarioPorNome
} from "./utils.js";

const form = document.querySelector("#form-usuario");
const listaUsuarios = document.querySelector("#lista-usuarios");

let usuarios = [];

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const nome = document.querySelector("#nome").value;
  const idade = Number(document.querySelector("#idade").value);

  if (!validarUsuario(nome, idade)) {
    alert("Preencha os dados corretamente!");
    return;
  }

  const usuarioExistente = buscarUsuarioPorNome(usuarios, nome);
  if (usuarioExistente) {
    alert("Usuário já cadastrado!");
    return;
  }

  const novoUsuario = new Usuario(nome, idade);
  usuarios.push(novoUsuario);

  atualizarTela();
  form.reset();
});

function atualizarTela() {
  listaUsuarios.innerHTML = criarListaHTML(usuarios);
  console.log(usuarios);
}
