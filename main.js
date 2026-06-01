const chat = document.getElementById("chat");
const mensagem = document.getElementById("mensagem");
const btnEnviar = document.getElementById("btnEnviar");

let mensagens = {};
let respostas = {};

let nome = localStorage.getItem("nome");

inicializar();

function inicializar(){
  carregarDados();
  adicionarEventos();
}

function carregarDados(){
  fetch("./mensagens.json")
  .then(response => response.json())
  .then(data => {
    mensagens = data;
    verificarUsuario();
  });

  fetch("./respostas.json")
  .then(response => response.json())
  .then(data => {
    respostas = data;
  });
}

function verificarUsuario(){
  let classe = "mensagem-bot";
  if(nome){
    criarMensagem(mensagens.boasVindas.replace("{nome}", nome), classe);
  } else {
    criarMensagem(mensagens.saudacao, classe);
  }
}

function adicionarEventos(){
  btnEnviar.addEventListener("click", enviarMensagem);
  mensagem.addEventListener("keypress", function (evento){
    if(evento.key === "Enter"){
      enviarMensagem();
    }

  });
}

function enviarMensagem(){

  const MENSAGEM = mensagem.value.trim();
  if(MENSAGEM === "") return;

  criarMensagem(MENSAGEM, "mensagem-usuario");
  mensagem.value = "";

  if(!nome){
    nome = MENSAGEM;
    localStorage.setItem("nome", nome);
    respostaBot(mensagens.primeiroAcesso.replace("{nome}", nome));
    return;
  }

  buscarResposta(MENSAGEM.toLowerCase());

}

function criarMensagem(texto, classe){

  const DIV = document.createElement("div");
  DIV.classList.add("mensagem");
  DIV.classList.add(classe);
  DIV.innerHTML = texto;
  chat.appendChild(DIV);
  rolarChat();

}

function respostaBot(texto){

  const DIGITANDO = document.createElement("div");
  const CLASSE = "mensagem-bot";

  DIGITANDO.classList.add("mensagem");
  DIGITANDO.classList.add(CLASSE);
  DIGITANDO.classList.add("digitando");

  DIGITANDO.innerHTML = mensagens.digitando;

  chat.appendChild(DIGITANDO);
  rolarChat();

  setTimeout(() => {
    DIGITANDO.remove();
    criarMensagem(texto, CLASSE);
  }, 1200);
  
}

function buscarResposta(pergunta){

  let resposta = "";

  for(let chave in respostas){
    if(pergunta.includes(chave)){
      resposta = `${nome}, ${respostas[chave]}`;
      break;
    }
  }

  if(resposta === ""){
    resposta = mensagens.naoEncontrado.replace("{nome}", nome);
  }

  respostaBot(resposta);

}

function rolarChat(){
  chat.scrollTop = chat.scrollHeight;
}