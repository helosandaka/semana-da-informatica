let scoreA = 0;
let scoreB = 0;
let currentIndex = 0;

const questions = [
  { q: "O que significa HTML?", options: ["Hyper Trainer Markup Language", "Hyper Text Markup Language", "High Text Markup Language", "Hyperlink Text Markup Language"], answer: 1 },
  { q: "Qual linguagem é usada para estilizar páginas web?", options: ["HTML", "Python", "CSS", "Java"], answer: 2 },
  { q: "O que significa CSS?", options: ["Cascading Style Sheets", "Computer Style Sheets", "Creative Style System", "Cascading System Style"], answer: 0 },
  { q: "O que é JavaScript?", options: ["Linguagem de marcação", "Banco de dados", "Linguagem de programação", "Sistema Operacional"], answer: 2 },
  { q: "Qual é a função do PHP?", options: ["Front-end", "Back-end", "Design", "Banco de dados"], answer: 1 },
  { q: "O que é Git?", options: ["Editor de texto", "Sistema de versionamento", "Navegador", "Banco de dados"], answer: 1 },
  { q: "Qual comando cria uma pasta no terminal?", options: ["mkdir", "rmdir", "cd", "ls"], answer: 0 },
  { q: "Qual protocolo é usado para navegação segura na web?", options: ["HTTP", "FTP", "HTTPS", "SMTP"], answer: 2 },
  { q: "O que significa SQL?", options: ["Structured Query Language", "Simple Query Language", "Sequential Query Language", "Standard Query Logic"], answer: 0 },
  { q: "O que é uma variável em programação?", options: ["Um valor fixo", "Um espaço para armazenar dados", "Um tipo de função", "Um tipo de banco de dados"], answer: 1 }
];

// Sons
const soundCorrect = new Audio("certa.mp3");
const soundWrong = new Audio("errada.mp3");
const soundShowDoMilhao = new Audio("showdomilhao.mp3");
soundShowDoMilhao.loop = true; 

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

function showQuestion() {
  if (currentIndex >= questions.length) {
    currentIndex = 0;
    shuffle(questions);
  }

  const q = questions[currentIndex];
  const questionText = document.getElementById("questionText");
  const optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";
  questionText.innerText = q.q;

  const row1 = document.createElement("div");
  const row2 = document.createElement("div");
  row1.classList.add("columns");
  row2.classList.add("columns");

  q.options.forEach((opt, idx) => {
    const col = document.createElement("div");
    col.classList.add("column", "is-half");

    const btn = document.createElement("button");
    btn.classList.add("button", "is-primary", "is-fullwidth");
    btn.innerText = opt;
    btn.style.opacity = 0;
    btn.onclick = () => selectAnswer(idx, q.answer, optionsDiv);
    col.appendChild(btn);

    if (idx < 2) row1.appendChild(col);
    else row2.appendChild(col);

    setTimeout(() => {
      btn.style.transition = "opacity 0.8s";
      btn.style.opacity = 1;
    }, idx * 500);
  });

  optionsDiv.appendChild(row1);
  optionsDiv.appendChild(row2);
}

function selectAnswer(selected, correct, container) {
  const feedback = document.getElementById("feedback");
  const buttons = container.querySelectorAll("button");
  buttons.forEach(btn => btn.disabled = true);

  buttons.forEach((btn, idx) => {
    if (idx === correct) {
      btn.classList.remove("is-primary");
      btn.classList.add("is-success");
    } else if (idx === selected && selected !== correct) {
      btn.classList.remove("is-primary");
      btn.classList.add("is-danger");
    }
  });

  if (selected === correct) {
    feedback.innerHTML = '<div class="notification is-success">✅ Resposta correta!</div>';
    soundCorrect.play();
  } else {
    feedback.innerHTML = '<div class="notification is-danger">❌ Errado! Você vai levar tortada na cara! <br><img src="torta.png" alt="Torta na cara"></div>';
    soundWrong.play();
  }

  soundShowDoMilhao.pause();

  setTimeout(() => {
    feedback.innerHTML = "";
    currentIndex++;
    showQuestion();
    soundShowDoMilhao.currentTime = 0;
    soundShowDoMilhao.play();
  }, 5000);
}

function addPoint(team) {
  if (team === 'A') scoreA++;
  if (team === 'B') scoreB++;
  updateScore();
}
function removePoint(team) {
  if (team === 'A' && scoreA > 0) scoreA--;
  if (team === 'B' && scoreB > 0) scoreB--;
  updateScore();
}
function updateScore() {
  document.getElementById("scoreA").innerText = scoreA;
  document.getElementById("scoreB").innerText = scoreB;
}

// Inicialização com botão
document.addEventListener("DOMContentLoaded", () => {
  const startBtn = document.getElementById("startBtn");
  startBtn.addEventListener("click", () => {
    startBtn.style.display = "none";
    shuffle(questions);
    showQuestion();
    soundShowDoMilhao.currentTime = 0;
    soundShowDoMilhao.play();
  });
});
