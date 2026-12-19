const ideas = [
  "Написать маленький скрипт, который меняет цвет фона страницы каждые 3 секунды.",
  "Сделать кнопку, которая считает клики и показывает их в заголовке вкладки.",
  "Собрать форму, проверяющую длину пароля прямо во время ввода.",
  "Нарисовать аналоговые часы через setInterval и стрелки на CSS-transform.",
  "Сделать карточку погоды с вымышленными данными и иконками.",
  "Написать таймер обратного отсчёта до полуночи."
];

let index = 0;
const idea = document.getElementById("idea");
const counter = document.getElementById("counter");
const like = document.getElementById("like");

function formatNumber(value) {
  return String(value + 1).padStart(2, "0");
}

document.getElementById("next")?.addEventListener("click", () => {
  index = (index + 1) % ideas.length;
  idea.textContent = ideas[index];
  counter.textContent = formatNumber(index) + " / " + formatNumber(ideas.length - 1);
});

like?.addEventListener("click", () => {
  const active = like.textContent === "♥";
  like.textContent = active ? "♡" : "♥";
  like.style.color = active ? "" : "#b94431";
});