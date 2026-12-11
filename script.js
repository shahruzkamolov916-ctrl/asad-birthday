/* ========================================================================
   ДАННЫЕ САЙТА — ЛЕГКО РЕДАКТИРОВАТЬ ПОД СЕБЯ!
   ======================================================================== */

// 14 пожеланий для раздела №3
const WISHES_DATA = [
  { icon: "⚡", title: "Бесконечная энергия", text: "Чтобы сил хватало на всё: и на друзей, и на игры, и на крутые проекты!" },
  { icon: "🧠", title: "Мозг уровня Гений", text: "Пусть любая сложная тема даётся с первого раза и без зубрёжки." },
  { icon: "😂", title: "Смех до слёз", text: "Чтобы каждый день находился повод посмеяться так, как умеешь только ты." },
  { icon: "🏆", title: "Только победы", text: "В играх, в спорте, в спорах и в жизни — всегда забирай первое место!" },
  { icon: "💸", title: "Карманы с удачей", text: "Пусть деньги и крутые возможности сами находят дорогу к тебе." },
  { icon: "🤝", title: "Настоящие друзья", text: "Чтобы рядом всегда были люди, на которых можно положиться на 100%." },
  { icon: "🎮", title: "Пинг 1 мс и высокий FPS", text: "Никаких лагов ни в катке, ни в реальной жизни!" },
  { icon: "🐟", title: "Статус Мистера Фиша", text: "Оставайся таким же легендарным, оригинальным и неповторимым!" },
  { icon: "✈️", title: "Крутые путешествия", text: "Увидеть море новых мест, городов и собрать тонну ярких фото." },
  { icon: "🍕", title: "Вкуснейшая еда", text: "Пусть пицца всегда будет горячей, а любимые вкусняшки — в холодильнике." },
  { icon: "🛡️", title: "Железное здоровье", text: "Никаких простуд и плохого самочувствия — только бодрость и драйв!" },
  { icon: "🚀", title: "Смелые мечты", text: "Не бойся ставить огромные цели — в 14 лет самое время начинать!" },
  { icon: "😎", title: "Харизма 999+", text: "Чтобы ты заходил в комнату — и сразу становилось веселее." },
  { icon: "🎂", title: "Лучший 14-й год", text: "Пусть от 12 декабря 2026 до следующего ДР каждый день будет особенным!" }
];

// Мемы и приколы для раздела «Мистер Фиш»
const FISH_MEMES = [
  { top: "ФАКТ №1", quote: "Когда Асад заходит в чат — уровень веселья подскакивает на +500%.", caption: "Учёные до сих пор не поняли, как он это делает." },
  { top: "ФАКТ №2", quote: "Мистер Фиш не опаздывает. Он просто плывёт по течению времени красиво.", caption: "Оправдание, которое работает в 14 лет." },
  { top: "ФАКТ №3", quote: "Если кто-то спрашивает «кто тут главный?», просто покажи им этот сайт.", caption: "Официальный сертификат крутости." },
  { top: "ФАКТ №4", quote: "Секрет успеха Асада: 50% таланта, 50% юмора и 100% вайба Мистера Фиша.", caption: "Да, это 200%. Ему можно." }
];

const FISH_JOKES = [
  "🐟 Мистер Фиш заказал пиццу, и курьер попросил у него автограф!",
  "😂 У Асада в 14 лет Wi-Fi ловит даже под водой!",
  "⚡ Мистер Фиш не спит — он просто переходит в энергосберегающий режим легенды.",
  "🔥 Когда Асад шутит, даже будильник смеётся и забывает звонить."
];

// Вопросы для викторины (раздел №5)
const QUIZ_DATA = [
  {
    q: "Сколько лет исполняется Асаду 12 декабря 2026 года?",
    options: ["12 лет", "14 лет — идеальный возраст легенды!", "99 лет по уровню мудрости"],
    correct: 1,
    comment: "Точно! Ровно 14 лет! 🎂"
  },
  {
    q: "Какое секретное прозвище сегодня звучит чаще всего?",
    options: ["Капитан Картошка", "Мистер Фиш 🐟", "Агент 007"],
    correct: 1,
    comment: "Конечно же, Мистер Фиш! 🐟🔥"
  },
  {
    q: "Что нужно сделать перед тем, как гулять по остальным разделам сайта?",
    options: ["Прочитать поздравительное письмо!", "Перезагрузить роутер", "Станцевать лезгинку"],
    correct: 0,
    comment: "Иначе выскочит суровый Мистер Фиш с «НО НО НО!» 😂"
  },
  {
    q: "Главная суперсила Асада в компании друзей:",
    options: ["Исчезать, когда надо мыть посуду", "Делать любой момент смешным и крутым", "Спать с открытыми глазами"],
    correct: 1,
    comment: "100% правда — с тобой всегда весело! 😎"
  },
  {
    q: "Что должно быть на финальной странице этого сайта?",
    options: ["Домашнее задание по математике", "Огромное поздравление, торт и салют!", "Скучная таблица"],
    correct: 1,
    comment: "Именно! Праздник должен быть на максимуме! 🎆"
  }
];

// Секретные подарки (раздел №6)
const GIFTS_DATA = [
  { id: 1, title: "Купон на пиццу/вкусняшку 🍕", desc: "Предъяви этот скриншот другу — пора праздновать вкусно!" },
  { id: 2, title: "Золотая карта Мистера Фиша 🐟", desc: "Даёт +100 к удаче и иммунитет к скуке на весь 2027 год." },
  { id: 3, title: "Безлимит на крутые катки 🎮", desc: "Только победные матчи и ноль тильта!" },
  { id: 4, title: "Билет в 14-летие мечты 🎫", desc: "Секретный пропуск в год крутых историй и приключений." },
  { id: 5, title: "Звание «Главный краш компании» 😎", desc: "Официально подтверждено сегодняшним днём рождения." },
  { id: 6, title: "Секретное желание ✨", desc: "Закрой глаза, загадай одно желание — оно обязательно сбудется!" }
];

// Предсказания Оракула (раздел №7)
const ORACLE_PREDICTIONS = [
  "В ближайший месяц тебя ждёт неожиданный, но очень крутой подарок! 🎁",
  "В этом году ты освоишь навык, от которого все друзья скажут «Вау!» 🚀",
  "На следующей неделе случится момент, над которым вы будете смеяться весь год 😂",
  "Твоя удача в 14 лет вырастет в 14 раз — самое время пробовать новое! 🌟",
  "Мистер Фиш предсказывает: впереди яркое событие, которое ты запомнишь навсегда 🐟✨",
  "Скоро появится крутая идея — обязательно реализуй её, всё получится! 💡",
  "Тебя ждёт победа там, где ты даже не ожидал выиграть 🏆"
];

// Стартовые сообщения на стене пожеланий (раздел №8)
const DEFAULT_WALL = [
  { name: "Лучший друг", emoji: "🔥", text: "Асад, с 14-летием! Будь всегда на высоте, Мистер Фиш! Впереди только топ-моменты!", date: "12.12.2026" },
  { name: "Команда праздника", emoji: "🎂", text: "Желаем тебе горы подарков, весёлой компании и исполнения всех желаний!", date: "12.12.2026" }
];

/* ========================================================================
   СОСТОЯНИЕ ПРИЛОЖЕНИЯ И LOCALSTORAGE
   ======================================================================== */
const STORAGE_KEY_READ = "asad14_letter_read";
const STORAGE_KEY_LIKES = "asad14_wishes_liked";
const STORAGE_KEY_GIFTS = "asad14_gifts_opened";
const STORAGE_KEY_FISH = "asad14_fish_score";
const STORAGE_KEY_WALL = "asad14_wall_messages";

let isLetterRead = localStorage.getItem(STORAGE_KEY_READ) === "true";
let likedWishes = JSON.parse(localStorage.getItem(STORAGE_KEY_LIKES) || "[]");
let openedGifts = JSON.parse(localStorage.getItem(STORAGE_KEY_GIFTS) || "[]");
let fishScore = parseInt(localStorage.getItem(STORAGE_KEY_FISH) || "0", 10);
let wallMessages = JSON.parse(localStorage.getItem(STORAGE_KEY_WALL) || "null") || DEFAULT_WALL;

/* ========================================================================
   НАВИГАЦИЯ И ЗАЩИТА ОТ ПРОПУСКА ПОЗДРАВЛЕНИЯ
   ======================================================================== */
const navPills = document.querySelectorAll(".nav-pill");
const pageSections = document.querySelectorAll(".page-section");
const lockOverlay = document.getElementById("lock-overlay");

function updateLockUI() {
  navPills.forEach(pill => {
    const page = pill.dataset.page;
    if (page !== "home" && page !== "letter") {
      pill.classList.toggle("locked", !isLetterRead);
      const baseText = pill.textContent.replace(" 🔒", "");
      pill.textContent = isLetterRead ? baseText : baseText + " 🔒";
    }
  });

  const banner = document.getElementById("unlock-status-banner");
  if (isLetterRead) {
    banner.textContent = "🔓 Весь сайт разблокирован! Исследуй все 9 разделов, Мистер Фиш!";
    banner.style.background = "rgba(52, 211, 153, 0.16)";
    banner.style.borderColor = "rgba(52, 211, 153, 0.45)";
    banner.style.color = "#6ee7b7";
  }

  const letterFooter = document.getElementById("letter-footer");
  if (isLetterRead) {
    letterFooter.innerHTML = `
      <div class="read-done-badge">✅ Поздравление прочитано! Все разделы открыты 🎉</div>
      <div style="margin-top:16px;">
        <button class="btn btn-primary" onclick="navigateTo('wishes')">🌟 Перейти к 14 пожеланиям</button>
      </div>
    `;
  }
}

function navigateTo(pageId) {
  // ЗАЩИТА ОТ ПРОПУСКА ПОЗДРАВЛЕНИЯ
  if (!isLetterRead && pageId !== "home" && pageId !== "letter") {
    playSound("boing");
    lockOverlay.classList.add("show");
    return;
  }

  pageSections.forEach(sec => sec.classList.remove("active"));
  const target = document.getElementById("page-" + pageId);
  if (target) target.classList.add("active");

  navPills.forEach(p => p.classList.toggle("active", p.dataset.page === pageId));
  window.scrollTo({ top: 0, behavior: "smooth" });
  playSound("click");
}

navPills.forEach(pill => {
  pill.addEventListener("click", () => navigateTo(pill.dataset.page));
});

document.getElementById("lock-go-read-btn").addEventListener("click", () => {
  lockOverlay.classList.remove("show");
  navigateTo("letter");
});

document.getElementById("confirm-read-btn")?.addEventListener("click", () => {
  isLetterRead = true;
  localStorage.setItem(STORAGE_KEY_READ, "true");
  updateLockUI();
  launchConfetti(140);
  playSound("win");
  showToast("🎉 Ура! Все разделы сайта теперь открыты!");
});

/* ========================================================================
   ОБРАТНЫЙ ОТСЧЁТ ДО 12 ДЕКАБРЯ 2026
   ======================================================================== */
function updateCountdown() {
  const target = new Date("2026-12-12T00:00:00");
  const now = new Date();
  const diff = target - now;
  const titleEl = document.getElementById("countdown-title");

  // Проверяем, не наступил ли уже день рождения (12 декабря 2026)
  if (diff <= 0) {
    const isSameDay = now.getFullYear() === 2026 && now.getMonth() === 11 && now.getDate() === 12;
    titleEl.textContent = isSameDay
      ? "🎉 СЕГОДНЯ ДЕНЬ РОЖДЕНИЯ АСАДА! 14 ЛЕТ НАСТУПИЛО!"
      : "🎂 ДЕНЬ РОЖДЕНИЯ АСАДА (12.12.2026) СОСТОЯЛСЯ! ПРАЗДНУЕМ!";
    document.getElementById("cd-days").textContent = "14";
    document.getElementById("cd-hours").textContent = "12";
    document.getElementById("cd-mins").textContent = "12";
    document.getElementById("cd-secs").textContent = "🎉";
    return;
  }

  const d = Math.floor(diff / (1000 * 60 * 60 * 24));
  const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const m = Math.floor((diff / (1000 * 60)) % 60);
  const s = Math.floor((diff / 1000) % 60);

  document.getElementById("cd-days").textContent = String(d).padStart(2, "0");
  document.getElementById("cd-hours").textContent = String(h).padStart(2, "0");
  document.getElementById("cd-mins").textContent = String(m).padStart(2, "0");
  document.getElementById("cd-secs").textContent = String(s).padStart(2, "0");
}
setInterval(updateCountdown, 1000);
updateCountdown();

/* ========================================================================
   РЕНДЕР 14 ПОЖЕЛАНИЙ
   ======================================================================== */
function renderWishes() {
  const grid = document.getElementById("wishes-grid");
  const stats = document.getElementById("wishes-stats");
  grid.innerHTML = "";
  WISHES_DATA.forEach((w, idx) => {
    const isLiked = likedWishes.includes(idx);
    const card = document.createElement("div");
    card.className = "wish-card" + (isLiked ? " liked" : "");
    card.innerHTML = `
      <div class="wish-num">${idx + 1}</div>
      <div class="wish-icon">${w.icon}</div>
      <div class="wish-title">${w.title}</div>
      <div class="wish-text">${w.text}</div>
      <div style="margin-top:12px; font-size:0.85rem; font-weight:700; color:${isLiked ? '#fbbf24' : '#64748b'};">
        ${isLiked ? "⭐ В избранном!" : "☆ Нажми, чтобы отметить"}
      </div>
    `;
    card.addEventListener("click", () => {
      if (likedWishes.includes(idx)) {
        likedWishes = likedWishes.filter(i => i !== idx);
      } else {
        likedWishes.push(idx);
        playSound("win");
        launchConfetti(28);
      }
      localStorage.setItem(STORAGE_KEY_LIKES, JSON.stringify(likedWishes));
      renderWishes();
    });
    grid.appendChild(card);
  });
  stats.textContent = `Отмечено пожеланий: ${likedWishes.length} из 14 ⭐`;
}

/* ========================================================================
   РАЗДЕЛ «МИСТЕР ФИШ»
   ======================================================================== */
function renderMisterFish() {
  const memesGrid = document.getElementById("memes-grid");
  memesGrid.innerHTML = FISH_MEMES.map(m => `
    <div class="meme-card">
      <div class="meme-top">${m.top}</div>
      <div class="meme-quote">«${m.quote}»</div>
      <div class="meme-caption">${m.caption}</div>
    </div>
  `).join("");

  updateFishScoreUI();
}

function updateFishScoreUI() {
  document.getElementById("fish-score").textContent = fishScore;
  let rank = "Малёк-новичок";
  if (fishScore >= 10) rank = "Бодрый Карась 😎";
  if (fishScore >= 25) rank = "Королевский Лосось 👑";
  if (fishScore >= 50) rank = "Абсолютный МИСТЕР ФИШ 🐟⚡";
  document.getElementById("fish-rank").textContent = "Ранг: " + rank;
}

document.getElementById("fish-clicker-btn").addEventListener("click", () => {
  fishScore++;
  localStorage.setItem(STORAGE_KEY_FISH, String(fishScore));
  updateFishScoreUI();
  playSound("pop");
  if (fishScore % 15 === 0) {
    launchConfetti(45);
    showToast(`🐟 Буль-буль! Уже ${fishScore} очков Фиша!`);
  }
});

document.getElementById("random-fish-joke-btn").addEventListener("click", () => {
  const joke = FISH_JOKES[Math.floor(Math.random() * FISH_JOKES.length)];
  document.getElementById("fish-joke-output").textContent = joke;
  playSound("pop");
});

/* ========================================================================
   ВИКТОРИНА ОБ ИМЕНИННИКЕ
   ======================================================================== */
let quizIndex = 0;
let quizScore = 0;

function renderQuiz() {
  const box = document.getElementById("quiz-box");
  if (quizIndex >= QUIZ_DATA.length) {
    let verdict = "Хорошая попытка! Но Мистер Фиш способен на большее 😄";
    if (quizScore >= 3) verdict = "Отличный результат! Ты знаешь Асада на ура! 🔥";
    if (quizScore === QUIZ_DATA.length) verdict = "100% ПРОФИ! Абсолютный чемпион имени Асада! 🏆🐟";

    box.innerHTML = `
      <div style="text-align:center;">
        <div style="font-size:3.5rem; margin-bottom:10px;">🏆</div>
        <h3 style="font-size:1.7rem; margin-bottom:10px;">Результат: ${quizScore} из ${QUIZ_DATA.length}</h3>
        <p style="color:#cbd5e1; margin-bottom:24px;">${verdict}</p>
        <button class="btn btn-primary" onclick="restartQuiz()">🔄 Пройти викторину ещё раз</button>
      </div>
    `;
    launchConfetti(90);
    return;
  }

  const item = QUIZ_DATA[quizIndex];
  const progress = (quizIndex / QUIZ_DATA.length) * 100;

  box.innerHTML = `
    <div class="quiz-progress-wrap"><div class="quiz-progress-bar" style="width:${progress}%"></div></div>
    <div style="color:#94a3b8; font-size:0.9rem; margin-bottom:8px;">Вопрос ${quizIndex + 1} из ${QUIZ_DATA.length}</div>
    <div class="quiz-question">${item.q}</div>
    <div class="quiz-options">
      ${item.options.map((opt, i) => `<button class="quiz-opt" onclick="answerQuiz(${i}, this)">${opt}</button>`).join("")}
    </div>
    <div class="quiz-feedback" id="quiz-feedback"></div>
  `;
}

window.answerQuiz = function(selected, btnEl) {
  const item = QUIZ_DATA[quizIndex];
  const allBtns = document.querySelectorAll(".quiz-opt");
  allBtns.forEach(b => b.disabled = true);

  const fb = document.getElementById("quiz-feedback");
  fb.style.display = "block";

  if (selected === item.correct) {
    btnEl.classList.add("correct");
    quizScore++;
    fb.textContent = "✅ " + item.comment;
    fb.style.color = "#6ee7b7";
    playSound("win");
  } else {
    btnEl.classList.add("wrong");
    allBtns[item.correct].classList.add("correct");
    fb.textContent = "😅 Почти! " + item.comment;
    fb.style.color = "#fda4af";
    playSound("boing");
  }

  setTimeout(() => {
    quizIndex++;
    renderQuiz();
  }, 1350);
};

window.restartQuiz = function() {
  quizIndex = 0;
  quizScore = 0;
  renderQuiz();
};

/* ========================================================================
   СЕКРЕТНЫЕ ПОДАРКИ
   ======================================================================== */
function renderGifts() {
  const grid = document.getElementById("gifts-grid");
  grid.innerHTML = "";
  GIFTS_DATA.forEach(g => {
    const isOpened = openedGifts.includes(g.id);
    const box = document.createElement("div");
    box.className = "gift-box" + (isOpened ? " opened" : "");
    if (isOpened) {
      box.innerHTML = `
        <div class="gift-emoji">🎊</div>
        <div style="font-weight:800; font-size:1.08rem; color:#fde047; margin-bottom:6px;">${g.title}</div>
        <div style="font-size:0.92rem; color:#cbd5e1;">${g.desc}</div>
      `;
    } else {
      box.innerHTML = `
        <div class="gift-emoji">🎁</div>
        <div style="font-weight:800; font-size:1.05rem;">Секретный подарок #${g.id}</div>
        <div style="font-size:0.86rem; color:#94a3b8; margin-top:6px;">Нажми, чтобы открыть!</div>
      `;
      box.addEventListener("click", () => {
        openedGifts.push(g.id);
        localStorage.setItem(STORAGE_KEY_GIFTS, JSON.stringify(openedGifts));
        launchConfetti(60);
        playSound("win");
        showToast("🎁 Открыт подарок: " + g.title);
        renderGifts();
      });
    }
    grid.appendChild(box);
  });
}

/* ========================================================================
   ГЕНЕРАТОР СЛУЧАЙНЫХ ПРЕДСКАЗАНИЙ
   ======================================================================== */
document.getElementById("oracle-btn").addEventListener("click", () => {
  const orb = document.getElementById("oracle-orb");
  const res = document.getElementById("oracle-result");
  orb.classList.remove("spinning");
  void orb.offsetWidth;
  orb.classList.add("spinning");
  playSound("pop");

  setTimeout(() => {
    const pred = ORACLE_PREDICTIONS[Math.floor(Math.random() * ORACLE_PREDICTIONS.length)];
    res.textContent = pred;
    launchConfetti(35);
  }, 420);
});

/* ========================================================================
   СТЕНА ПОЖЕЛАНИЙ
   ======================================================================== */
function renderWall() {
  const container = document.getElementById("wall-messages");
  container.innerHTML = wallMessages.slice().reverse().map(msg => `
    <div class="wall-item">
      <div class="wall-item-head">
        <span class="wall-author">${msg.emoji} ${escapeHtml(msg.name)}</span>
        <span class="wall-date">${escapeHtml(msg.date)}</span>
      </div>
      <div style="color:#e2e8f0;">${escapeHtml(msg.text)}</div>
    </div>
  `).join("");
}

document.getElementById("wall-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("wall-name").value.trim();
  const emoji = document.getElementById("wall-emoji").value;
  const text = document.getElementById("wall-text").value.trim();
  if (!name || !text) return;

  const now = new Date().toLocaleDateString("ru-RU");
  wallMessages.push({ name, emoji, text, date: now });
  localStorage.setItem(STORAGE_KEY_WALL, JSON.stringify(wallMessages));

  e.target.reset();
  renderWall();
  launchConfetti(40);
  playSound("win");
  showToast("📝 Сообщение добавлено на стену!");
});

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, m => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;" }[m]));
}

/* ========================================================================
   ФИНАЛЬНАЯ СТРАНИЦА: ТОРТ И МЕГА-САЛЮТ
   ======================================================================== */
let candlesBlown = false;
document.getElementById("cake-btn").addEventListener("click", () => {
  candlesBlown = !candlesBlown;
  const cake = document.getElementById("cake-btn");
  const status = document.getElementById("cake-status");
  if (candlesBlown) {
    cake.textContent = "🍰✨";
    status.textContent = "💨 Фууух! Свечи задуты! Желание отправлено во Вселенную!";
    launchMegaSalute();
    playSound("win");
  } else {
    cake.textContent = "🎂";
    status.textContent = "🕯️ Свечи снова горят! Загадай ещё одно желание!";
  }
});

/* ========================================================================
   ПАСХАЛКИ И ВСПЛЫВАЮЩИЕ СООБЩЕНИЯ
   ======================================================================== */
function showToast(message) {
  const container = document.getElementById("toast-container");
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3400);
}

let secretClicks = 0;
document.getElementById("secret-14").addEventListener("click", () => {
  secretClicks++;
  playSound("pop");
  if (secretClicks === 5) {
    secretClicks = 0;
    launchMegaSalute();
    showToast("🕵️ ПАСХАЛКА НАЙДЕНА! Секретный код счастья Асада активирован! 🐟💎");
  }
});

document.getElementById("brand-logo").addEventListener("dblclick", () => {
  showToast("🐟 Мистер Фиш передаёт: «Ты лучший!»");
  launchConfetti(40);
});

document.getElementById("footer-secret-fish").addEventListener("click", () => {
  showToast("🤫 Секретное сообщение: Пусть в 14 лет сбудется даже то, о чём ты никому не говорил!");
  playSound("win");
  launchConfetti(60);
});

// Сброс прогресса (удобно для тестирования перед отправкой)
document.getElementById("reset-progress-btn").addEventListener("click", () => {
  if (confirm("Сбросить прогресс (письмо снова станет непрочитанным)?")) {
    localStorage.removeItem(STORAGE_KEY_READ);
    localStorage.removeItem(STORAGE_KEY_LIKES);
    localStorage.removeItem(STORAGE_KEY_GIFTS);
    localStorage.removeItem(STORAGE_KEY_FISH);
    location.reload();
  }
});

// Эффект искры при клике по любой кнопке
document.addEventListener("click", (e) => {
  if (e.target.closest("button")) {
    const dot = document.createElement("span");
    dot.className = "ripple-effect";
    dot.style.left = e.clientX + "px";
    dot.style.top = e.clientY + "px";
    document.body.appendChild(dot);
    setTimeout(() => dot.remove(), 550);
  }
});

/* ========================================================================
   МУЗЫКА И ЗВУКОВЫЕ ЭФФЕКТЫ (ЧИСТЫЙ WEB AUDIO API — БЕЗ ВНЕШНИХ ФАЙЛОВ)
   ======================================================================== */
let audioCtx = null;
let isMusicPlaying = false;
let musicTimer = null;
let noteStep = 0;

// Ноты весёлой праздничной мелодии («Happy Birthday» + аккорды)
const BIRTHDAY_MELODY = [
  [261.63, 0.25], [261.63, 0.25], [293.66, 0.5], [261.63, 0.5], [349.23, 0.5], [329.63, 0.9],
  [261.63, 0.25], [261.63, 0.25], [293.66, 0.5], [261.63, 0.5], [392.00, 0.5], [349.23, 0.9],
  [261.63, 0.25], [261.63, 0.25], [523.25, 0.5], [440.00, 0.5], [349.23, 0.5], [329.63, 0.5], [293.66, 0.9],
  [466.16, 0.25], [466.16, 0.25], [440.00, 0.5], [349.23, 0.5], [392.00, 0.5], [349.23, 1.0]
];

function ensureAudio() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === "suspended") audioCtx.resume();
}

function playTone(freq, dur, type = "triangle", vol = 0.08) {
  if (!audioCtx) return;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(vol, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + dur);
}

function playSound(kind) {
  if (!audioCtx) return;
  if (kind === "click") playTone(520, 0.07, "sine", 0.05);
  if (kind === "pop") playTone(660, 0.09, "triangle", 0.08);
  if (kind === "boing") playTone(190, 0.22, "sawtooth", 0.06);
  if (kind === "win") {
    playTone(523.25, 0.12, "triangle", 0.09);
    setTimeout(() => playTone(659.25, 0.12, "triangle", 0.09), 90);
    setTimeout(() => playTone(783.99, 0.25, "triangle", 0.1), 180);
  }
}

function playNextNote() {
  if (!isMusicPlaying) return;
  const [freq, dur] = BIRTHDAY_MELODY[noteStep % BIRTHDAY_MELODY.length];
  playTone(freq, dur * 0.9, "triangle", 0.07);
  noteStep++;
  musicTimer = setTimeout(playNextNote, dur * 520);
}

const musicBtn = document.getElementById("music-toggle");
musicBtn.addEventListener("click", () => {
  ensureAudio();
  isMusicPlaying = !isMusicPlaying;
  if (isMusicPlaying) {
    musicBtn.textContent = "🔊 Музыка: ВКЛ";
    musicBtn.classList.add("music-on");
    noteStep = 0;
    playNextNote();
    showToast("🎵 Праздничная музыка включена!");
  } else {
    musicBtn.textContent = "🔇 Музыка: ВЫКЛ";
    musicBtn.classList.remove("music-on");
    clearTimeout(musicTimer);
  }
});

/* ========================================================================
   CANVAS ДВИЖОК: КОНФЕТТИ И САЛЮТЫ
   ======================================================================== */
const canvas = document.getElementById("fx-canvas");
const ctx = canvas.getContext("2d");
let particles = [];
const COLORS = ["#22d3ee", "#fbbf24", "#f472b6", "#a855f7", "#34d399", "#ffffff"];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function launchConfetti(count = 80) {
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: -10 - Math.random() * 40,
      vx: (Math.random() - 0.5) * 6,
      vy: 2 + Math.random() * 5,
      size: 5 + Math.random() * 6,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      life: 160 + Math.random() * 60,
      type: "confetti"
    });
  }
}

function launchFireworksBurst(cx, cy) {
  const x = cx ?? (canvas.width * (0.2 + Math.random() * 0.6));
  const y = cy ?? (canvas.height * (0.2 + Math.random() * 0.4));
  const color = COLORS[Math.floor(Math.random() * COLORS.length)];
  for (let i = 0; i < 65; i++) {
    const angle = (Math.PI * 2 * i) / 65;
    const speed = 2 + Math.random() * 5.5;
    particles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      size: 3 + Math.random() * 3,
      color,
      life: 70 + Math.random() * 30,
      type: "spark"
    });
  }
}

function launchMegaSalute() {
  launchConfetti(140);
  for (let i = 0; i < 6; i++) {
    setTimeout(() => launchFireworksBurst(), i * 260);
  }
}

document.getElementById("confetti-btn").addEventListener("click", () => {
  ensureAudio();
  playSound("pop");
  launchConfetti(100);
});

function animateFX() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += p.type === "spark" ? 0.08 : 0.04;
    p.life--;

    ctx.globalAlpha = Math.max(0, Math.min(1, p.life / 60));
    ctx.fillStyle = p.color;
    if (p.type === "spark") {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillRect(p.x, p.y, p.size, p.size * 0.6);
    }

    if (p.life <= 0 || p.y > canvas.height + 30) {
      particles.splice(i, 1);
    }
  }
  ctx.globalAlpha = 1;
  requestAnimationFrame(animateFX);
}
animateFX();

/* ========================================================================
   ИНИЦИАЛИЗАЦИЯ ПРИ ЗАГРУЗКЕ
   ======================================================================== */
updateLockUI();
renderWishes();
renderMisterFish();
renderQuiz();
renderGifts();
renderWall();
// Небольшой приветственный салют конфетти при открытии
setTimeout(() => launchConfetti(50), 350);
