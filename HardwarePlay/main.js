/* =========================
   MENU HAMBURGUER
========================= */

const menuBtn = document.getElementById("menuBtn");
const sideMenu = document.getElementById("sideMenu");

menuBtn.addEventListener("click", () => {

  sideMenu.classList.toggle("active");

});

/* =========================
   CARDS
========================= */

const cards = [

{
  icon: "▣",
  title: "PROCESSADOR (CPU)",
  description:
    "O processador é o cérebro do computador. Ele executa instruções e controla tarefas do sistema.",

  list: [
    "Executa programas e aplicativos",
    "Realiza cálculos",
    "Controla o sistema",
    "Trabalha com outros componentes"
  ],

  tip:
    "Utilize um bom cooler para melhorar o desempenho."
},

{
  icon: "◉",
  title: "PLACA DE VÍDEO (GPU)",
  description:
    "A GPU é responsável pelo processamento gráfico do computador.",

  list: [
    "Renderiza jogos",
    "Processa gráficos",
    "Melhora vídeos",
    "Auxilia em IA"
  ],

  tip:
    "Mantenha os drivers atualizados."
},

{
  icon: "⬛",
  title: "MEMÓRIA RAM",
  description:
    "A memória RAM armazena dados temporários usados pelo sistema.",

  list: [
    "Ajuda na multitarefa",
    "Melhora velocidade",
    "Evita travamentos",
    "Carrega programas rapidamente"
  ],

  tip:
    "16GB é ideal para uso moderno."
},

{
  icon: "⬢",
  title: "SSD",
  description:
    "O SSD é um armazenamento rápido para sistema e arquivos.",

  list: [
    "Inicialização rápida",
    "Abertura veloz de programas",
    "Melhora carregamentos",
    "Silencioso"
  ],

  tip:
    "Prefira SSD NVMe para mais desempenho."
},

{
  icon: "▤",
  title: "PLACA-MÃE",
  description:
    "A placa-mãe conecta todos os componentes do computador.",

  list: [
    "Liga os componentes",
    "Distribui energia",
    "Permite upgrades",
    "Gerencia conexões"
  ],

  tip:
    "Confira compatibilidade antes de comprar peças."
},

{
  icon: "⬡",
  title: "FONTE",
  description:
    "A fonte fornece energia para todas as peças do computador.",

  list: [
    "Distribui energia",
    "Protege componentes",
    "Mantém estabilidade",
    "Evita danos elétricos"
  ],

  tip:
    "Use fontes com selo 80 Plus."
},

{
  icon: "❄",
  title: "COOLER",
  description:
    "O cooler resfria o processador e reduz temperaturas.",

  list: [
    "Evita superaquecimento",
    "Melhora desempenho",
    "Reduz temperatura",
    "Aumenta vida útil"
  ],

  tip:
    "Limpe a poeira regularmente."
},

{
  icon: "▧",
  title: "GABINETE",
  description:
    "O gabinete protege e organiza os componentes do computador.",

  list: [
    "Protege hardware",
    "Melhora airflow",
    "Organiza cabos",
    "Facilita manutenção"
  ],

  tip:
    "Escolha modelos com boa ventilação."
}

];

/* =========================
   CONTROLE DOS CARDS
========================= */

let currentCard = 0;

function updateCard(index){

  document.getElementById("cardIcon").innerText =
    cards[index].icon;

  document.getElementById("cardTitle").innerText =
    cards[index].title;

  document.getElementById("cardDescription").innerText =
    cards[index].description;

  document.getElementById("cardTip").innerText =
    cards[index].tip;

  const list = document.getElementById("cardList");

  list.innerHTML = "";

  cards[index].list.forEach(item => {

    const li = document.createElement("li");

    li.innerText = item;

    list.appendChild(li);

  });

}

/* =========================
   TROCA MANUAL
========================= */

function changeCard(index){

  currentCard = index;

  updateCard(currentCard);

}

/* =========================
   TROCA AUTOMÁTICA
========================= */

setInterval(() => {

  currentCard++;

  if(currentCard >= cards.length){

    currentCard = 0;

  }

  updateCard(currentCard);

}, 20000);

/* =========================
   INICIAR PRIMEIRO CARD
========================= */

updateCard(currentCard);

/* =========================
   CARROSSEL
========================= */

const carousel = document.querySelector('.carousel');

const leftBtn = document.querySelector('.left');

const rightBtn = document.querySelector('.right');

leftBtn.addEventListener('click', () => {

  carousel.scrollBy({
    left: -320,
    behavior: 'smooth'
  });

});

rightBtn.addEventListener('click', () => {

  carousel.scrollBy({
    left: 320,
    behavior: 'smooth'
  });

});