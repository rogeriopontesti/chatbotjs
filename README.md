# 🤖 ChatBot JavaScript com Memória (Sem IA)

Projeto desenvolvido utilizando apenas **HTML**, **CSS**, **JavaScript Puro (Vanilla JS)** e **LocalStorage**.

O objetivo deste projeto é demonstrar como criar um chatbot simples capaz de:

* Responder perguntas pré-configuradas.
* Exibir mensagens personalizadas.
* Simular digitação.
* Armazenar o nome do usuário.
* Lembrar o usuário mesmo após atualizar a página.
* Carregar perguntas e respostas a partir de arquivos JSON.

Tudo isso sem utilizar:

❌ Inteligência Artificial
❌ ChatGPT
❌ APIs Pagas
❌ Frameworks
❌ Bibliotecas externas

---

## 🎥 Vídeo Completo

Assista ao passo a passo completo no YouTube:

👉 https://youtu.be/bJQBGB9JBdY

---

## 🚀 Tecnologias Utilizadas

* HTML5
* CSS3
* Bootstrap 5
* JavaScript ES6+
* JSON
* LocalStorage

---

## 📁 Estrutura do Projeto

```text
/
├── index.html
├── style.css
├── script.js
├── mensagens.json
└── respostas.json
```

---

## 🧠 Como Funciona

### 1. Primeiro acesso

Quando o usuário entra pela primeira vez:

* O chatbot solicita o nome.
* O nome é armazenado no LocalStorage.
* O sistema passa a reconhecer o usuário.

Exemplo:

```text
Olá! Qual é o seu nome?
```

Usuário:

```text
Rogerio
```

ChatBot:

```text
Prazer em conhecê-lo, Rogerio!
```

---

### 2. Memória do usuário

Após atualizar a página:

```javascript
localStorage.getItem("nome");
```

O sistema recupera automaticamente o nome salvo.

Exemplo:

```text
Bem-vindo de volta, Rogerio!
```

---

### 3. Perguntas e respostas

As respostas são carregadas dinamicamente através do arquivo:

```json
{
    "javascript": "JavaScript é uma linguagem de programação amplamente utilizada na web.",
    "html": "HTML é a linguagem responsável pela estrutura das páginas."
}
```

O chatbot procura palavras-chave dentro da pergunta do usuário.

---

### 4. Simulação de digitação

Antes de responder, o sistema exibe:

```text
Digitando...
```

Utilizando:

```javascript
setTimeout()
```

Isso cria uma experiência mais próxima de um chatbot real.

---

## 📚 Conceitos Trabalhados

Durante o projeto são abordados conceitos importantes para iniciantes:

* Variáveis
* Constantes
* Funções
* Eventos
* Manipulação do DOM
* LocalStorage
* Arrays
* Objetos
* JSON
* Fetch API
* Condições
* Loops
* Template Strings
* Arrow Functions

---

## 🔥 Principais Funções do Projeto

### inicializar()

Responsável por iniciar o sistema.

```javascript
inicializar();
```

---

### carregarDados()

Carrega os arquivos JSON.

```javascript
fetch("./mensagens.json")
```

---

### verificarUsuario()

Verifica se o usuário já possui nome armazenado.

---

### enviarMensagem()

Captura e processa a mensagem enviada.

---

### buscarResposta()

Procura respostas compatíveis.

---

### respostaBot()

Simula a resposta do chatbot.

---

### criarMensagem()

Renderiza as mensagens na tela.

---

### rolarChat()

Mantém a conversa sempre visível na última mensagem.

---

## 💡 Possíveis Melhorias

Você pode evoluir este projeto adicionando:

* Integração com APIs de IA
* Histórico de conversas
* Banco de dados
* Login de usuários
* Reconhecimento de voz
* Temas claro e escuro
* Emojis automáticos
* Respostas contextuais

---

## 🎯 Objetivo Educacional

Este projeto foi criado para mostrar que muitas funcionalidades consideradas "inteligentes" podem ser construídas utilizando apenas lógica de programação e JavaScript puro.

Antes de utilizar ferramentas complexas, é importante compreender os fundamentos.

Quando você entende a lógica por trás, projetos aparentemente difíceis começam a fazer muito mais sentido.

---

## 📢 Canal Rogerio Pontes TI

Se você gosta de aprender programação através de projetos práticos, acompanhe o canal:

🎥 https://youtu.be/bJQBGB9JBdY

Novos conteúdos sobre:

* JavaScript
* HTML
* CSS
* Desenvolvimento Web
* Lógica de Programação
* Projetos Reais
* Carreira em TI

são publicados regularmente.

---

⭐ Se este projeto te ajudou, deixe uma estrela no repositório e compartilhe com outros desenvolvedores.

