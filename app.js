const cards = [
  { n: "0", name: "Шут", symbol: "✧", light: "Позвольте себе начать без гарантии результата. В ситуации есть место любопытству и новому опыту." },
  { n: "I", name: "Маг", symbol: "✦", light: "Необходимые ресурсы уже рядом. Сфокусируйте волю и сделайте первый конкретный шаг." },
  { n: "II", name: "Верховная Жрица", symbol: "☾", light: "Не торопите ответ. Наблюдайте за деталями и доверьтесь тому, что чувствуете между строк." },
  { n: "III", name: "Императрица", symbol: "♢", light: "Дайте идее заботу и время. Рост приходит через терпение, творчество и бережность к себе." },
  { n: "VI", name: "Влюблённые", symbol: "♡", light: "Главная тема — осознанный выбор. Сверьте решение со своими ценностями, а не с чужими ожиданиями." },
  { n: "VII", name: "Колесница", symbol: "☼", light: "Направление важнее скорости. Соедините противоречивые желания и удерживайте выбранный курс." },
  { n: "VIII", name: "Сила", symbol: "∞", light: "Мягкая настойчивость окажется сильнее давления. Действуйте уверенно, но без борьбы с собой." },
  { n: "IX", name: "Отшельник", symbol: "△", light: "Небольшая пауза поможет услышать собственный голос. Ответ созревает в тишине и честном размышлении." },
  { n: "X", name: "Колесо Фортуны", symbol: "⊙", light: "Цикл меняется. Заметьте открывающееся окно возможностей и будьте готовы скорректировать план." },
  { n: "XI", name: "Справедливость", symbol: "⚖", light: "Посмотрите на факты без самообмана. Ясные границы и ответственность вернут ситуации равновесие." },
  { n: "XIV", name: "Умеренность", symbol: "◇", light: "Не выбирайте между крайностями. Решение появится через постепенное соединение разных подходов." },
  { n: "XVII", name: "Звезда", symbol: "☆", light: "Сохраняйте надежду, но подкрепляйте её небольшими действиями. Ваш ориентир уже виден." },
  { n: "XVIII", name: "Луна", symbol: "☽", light: "Не всё сейчас можно увидеть ясно. Отделяйте интуицию от тревоги и не делайте выводов в спешке." },
  { n: "XIX", name: "Солнце", symbol: "☀", light: "Ясность приходит через открытость. Покажите себя и позвольте радости стать частью решения." },
  { n: "XXI", name: "Мир", symbol: "◯", light: "Важный этап близок к завершению. Признайте пройденный путь и освободите место для следующего." }
];
const positions = ["ПРОШЛОЕ · ИСТОК", "НАСТОЯЩЕЕ · ФОКУС", "ПУТЬ · ВОЗМОЖНОСТЬ"];
const form = document.querySelector("#tarot-form");
const question = document.querySelector("#question");
const birthDate = document.querySelector("#birth-date");
birthDate.max = new Date().toISOString().slice(0, 10);
question.addEventListener("input", () => document.querySelector("#char-count").textContent = question.value.length);

function hash(text) { let h = 2166136261; for (const ch of text) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
function draw(seed) { const pool = [...cards]; const result = []; let state = seed; while (result.length < 3) { state = (Math.imul(state, 1664525) + 1013904223) >>> 0; result.push(pool.splice(state % pool.length, 1)[0]); } return result; }
function escapeHTML(value) { const node = document.createElement("div"); node.textContent = value; return node.innerHTML; }

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const name = data.get("firstName").trim();
  const chosen = draw(hash([...data.values()].join("|")));
  document.querySelector("#result-name").textContent = name;
  document.querySelector("#result-question").textContent = `«${data.get("question").trim()}»`;
  document.querySelector("#cards").innerHTML = chosen.map((card, i) => `<article class="card"><div class="card-art"><span class="number">${card.n}</span><span class="symbol">${card.symbol}</span></div><p class="position">${positions[i]}</p><h3>${card.name}</h3><p>${card.light}</p></article>`).join("");
  document.querySelector("#summary-text").innerHTML = `${escapeHTML(name)}, ваш расклад о сфере «${escapeHTML(data.get("topic"))}» предлагает не искать готового предсказания. <strong>${chosen[1].name}</strong> показывает главный фокус настоящего, а <strong>${chosen[2].name}</strong> — качество, которое может помочь двигаться дальше. Выберите одну мысль из карт и проверьте её небольшим действием.`;
  document.querySelector("#form-panel").hidden = true;
  const result = document.querySelector("#result"); result.hidden = false; result.scrollIntoView({ behavior: "smooth" });
});
document.querySelector("#again").addEventListener("click", () => { document.querySelector("#result").hidden = true; document.querySelector("#form-panel").hidden = false; document.querySelector("#form-panel").scrollIntoView({ behavior: "smooth" }); });
