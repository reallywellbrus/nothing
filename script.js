'use strict';

/* ==================================================================
   Данные секретов
================================================================== */

const letterData = [
  ['l1', 'З', 'Сейчас', 'живые часы', 'clock'],
  ['l2', 'Д', 'Дверь', 'настоящие двери в другие места', 'portal'],
  ['l3', 'Е', 'Погода', 'что происходит за окном', 'weather'],
  ['l4', 'С', 'Судьба', 'монетка или кубик', 'fate'],
  ['l5', 'Ь', 'Мягкий режим', 'пустота становится мягкой', 'soft'],
  ['l6', 'Н', 'Настроение', 'цвет пустоты на выбор', 'theme'],
  ['l7', 'И', 'Игра', 'поймай лапу за 15 секунд', 'game'],
  ['l8', 'Ч', 'Черновик', 'нарисуй что-нибудь', 'draw'],
  ['l9', 'Е', 'Ерунда', 'генератор бесполезных фактов', 'facts'],
  ['l10', 'Г', 'Город', 'карта и координаты', 'map'],
  ['l11', 'О', 'Орбита', 'планеты вокруг кота', 'orbit'],
  ['l12', 'Н', 'Наоборот', 'мир переворачивается', 'mirror'],
  ['l13', 'Е', 'Если', 'магический шар отвечает', 'ball'],
  ['l14', 'Т', 'Тишина', '20 секунд ничего', 'timer'],
  ['l15', 'У', 'Угадай', 'число от 1 до 20', 'guess']
];

const SECRETS = Object.create(null);

for (const [id, char, title, tagline, action] of letterData) {
  SECRETS[id] = {
    kind: 'letter',
    char,
    title,
    tagline,
    action,
    hint: `Нажмите на букву «${char}» — ${tagline}.`,
    selector: `[data-secret="${id}"]`
  };
}

Object.assign(SECRETS, {
  dot: {
    kind: 'object',
    title: 'Точки',
    tagline: 'след из точек',
    action: 'trail',
    hint: 'В конце заголовка стоит точка. Нажмите — и она оставит след.',
    selector: '[data-secret="dot"]'
  },
  label: {
    kind: 'object',
    title: 'Табличка',
    tagline: 'перевернуть смысл',
    action: 'sign',
    hint: 'Надпись «Тут нечего искать» тоже кому-то принадлежит. Проверьте слово «табличка».',
    selector: '[data-secret="label"]'
  },
  counter: {
    kind: 'object',
    title: 'Счётчик',
    tagline: 'испытание на 5 секунд',
    action: 'clicker',
    hint: 'Счётчик в левом верхнем углу выглядит очень уверенным. Ткните в него.',
    selector: '[data-secret="counter"]'
  },
  percent: {
    kind: 'object',
    title: 'Проценты',
    tagline: 'статистика пустоты',
    action: 'stats',
    hint: 'Внизу слева написано, сколько уже осмотрено. Это число можно нажать.',
    selector: '[data-secret="percent"]'
  },
  star: {
    kind: 'object',
    title: 'Звезда',
    tagline: 'настоящее небо',
    action: 'star',
    hint: 'В левой верхней части страницы мерцает одинокая звезда.',
    selector: '[data-secret="star"]'
  },
  paw: {
    kind: 'object',
    title: 'Кошачий след',
    tagline: 'Барбарис',
    action: 'cat',
    cat: 2,
    hint: 'В левом нижнем углу остался кошачий след. Барбарис уже прошёл.',
    selector: '[data-secret="paw"]'
  },
  whiskers: {
    kind: 'object',
    title: 'Едва заметные усы',
    tagline: 'Брусника',
    action: 'cat',
    cat: 1,
    hint: 'В правом верхнем углу кто-то оставил усы. Похоже, это Брусника.',
    selector: '[data-secret="whiskers"]'
  },
  fish: {
    kind: 'object',
    title: 'Рыбья косточка',
    tagline: 'Брусника · второй кадр',
    action: 'cat',
    cat: 3,
    hint: 'В правом нижнем углу лежит рыбья косточка. Брусника говорит, что не при делах.',
    selector: '[data-secret="fish"]'
  },
  audio: {
    kind: 'object',
    title: 'Запись № 8_2',
    tagline: 'тишина с мурлыканьем',
    action: 'audio',
    hint: 'У правого края экрана спрятался маленький динамик. У него есть что сказать.',
    selector: '[data-secret="audio"]'
  },
  keyhole: {
    kind: 'object',
    title: 'Замок без двери',
    tagline: 'комната с фонариком',
    action: 'room',
    hint: 'Внизу по центру висит замочная скважина. У неё нет двери, но есть комната.',
    selector: '[data-secret="keyhole"]'
  },
  night: {
    kind: 'object',
    title: 'Выключатель',
    tagline: 'ночной режим',
    action: 'night',
    hint: 'Внизу написано «не нажимать». Это, конечно, не инструкция, а приглашение.',
    selector: '[data-secret="night"]'
  },
  void: {
    kind: 'object',
    title: 'Пустота',
    tagline: 'чёрная дыра',
    action: 'void',
    hint: 'Нажмите пять раз в любое пустое место. Пустоте это нравится.',
    selector: null
  },
  typed: {
    kind: 'object',
    title: 'Запретное слово',
    tagline: 'котопад',
    action: 'typed',
    hint: 'Наберите «кот» на клавиатуре. Или нажмите крошечную клавишу «кот» у нижнего края.',
    selector: '[data-secret="typed"]'
  }
});

const TOTAL = Object.keys(SECRETS).length;

const CATS = [
  {
    num: 1,
    img: 'assets/cat-3.jpg',
    name: 'Брусника',
    kind: 'кошка',
    snap: 'Брусника · очень внимательная',
    title: 'Специалист по мягким знакам',
    subtitle: 'рыжая и очень внимательная',
    text: 'Брусника — рыжая хозяйка пустоты. Отвечает за мягкость, проверяет все коробки и делает вид, что не позирует.',
    quote: '«Я не рыжая. Я золотая.»'
  },
  {
    num: 2,
    img: 'assets/cat-2.jpg',
    name: 'Барбарис',
    kind: 'кот',
    snap: 'Барбарис · главный по секретикам',
    title: 'Главный по секретикам',
    subtitle: 'мраморный и очень серьёзный',
    text: 'Барбарис — мраморный кот, который знает, где лежит каждый секрет. Делает вид, что не знает. Это входит в должностные обязанности.',
    quote: '«Я? Ничего не прятал. Оно само.»'
  },
  {
    num: 3,
    img: 'assets/cat-1.jpg',
    name: 'Брусника',
    kind: 'кошка',
    snap: 'Брусника · рыжая, но занята',
    title: 'Сторож пустоты',
    subtitle: 'второй кадр с той же звездой',
    text: 'Вторая фотография Брусники: она вылизывает лапу и охраняет пустоту. Совмещать это сложно, но она справляется.',
    quote: '«Всё спокойно. Ничего не обнаружено. Мур.»'
  }
];

const HINT_ORDER = [
  'dot',
  'label',
  'star',
  'paw',
  'whiskers',
  'fish',
  'audio',
  'keyhole',
  'night',
  'counter',
  'percent',
  'void',
  'typed',
  ...letterData.map(([id]) => id)
];

const SHIMMER_ORDER = ['star', 'whiskers', 'audio', 'paw', 'fish', 'keyhole', 'typed'];

/* ==================================================================
   Бюро Н: дело № 000-Н
================================================================== */

const ARCHIVE_LEVELS = ['посетитель', 'наблюдатель', 'аудитор', 'допущен', 'смотритель', 'смотритель 0'];

const ARCHIVE_ENTRIES = [
  {
    threshold: 0,
    title: 'Что это',
    body: `
      <p>Бюро Н не существует. Это официальная позиция.</p>
      <p>Неофициально — организация, которая следит, чтобы пустота оставалась пустой. Объект 000 — эта страница. Вы — посетитель.</p>
      <p>Буква Н ничего не означает. Это официально.</p>
      <p>Пока.</p>
    `
  },
  {
    threshold: 5,
    title: 'Устав, § 0',
    body: `
      <p>Ничего не должно становиться чем-то. Если стало — оформить как аномалию.</p>
      <p>Запрещено заполнять пустоту вещами, воспоминаниями и котами. Коты — исключение, если они на службе.</p>
      <p>Директор: <span class="redacted" aria-hidden="true">██████</span>. Должность: Ноль.</p>
    `
  },
  {
    threshold: 10,
    title: 'Протокол «Тишина»',
    body: `
      <p>Об аномалии нельзя говорить прямо. Только намёками, табличками и сайтами.</p>
      <p>Если посетитель задаёт вопросы — считать его аудитором. Если находит 28 аномалий — считать своим.</p>
      <p>Не объясняйте, почему табличка врёт. Табличка знает.</p>
    `
  },
  {
    threshold: 16,
    title: 'Сотрудники',
    body: `
      <p>Брусника — стабилизатор мягкого уровня. Мурчание снижает тревожность пустоты.</p>
      <p>Барбарис — контролёр утечек. Не теряет ничего, кроме терпения.</p>
      <p>Оба числятся котами только для внешних документов. Третья фотография — не третий кот. Это допуск.</p>
    `
  },
  {
    threshold: 22,
    title: 'Инцидент 28',
    body: `
      <p>В 03:33 на объекте 000 зафиксировано 28 микроутечек.</p>
      <p>Причина: посетитель, который нажимал на всё подряд.</p>
      <p>Статус: не устранено. Наблюдение продолжается. Не сообщайте посетителю, что он и есть утечка.</p>
    `
  },
  {
    threshold: 28,
    title: 'Вы',
    body: `
      <p>Вы — 28-я утечка. Бюро Н не смогло вас удалить.</p>
      <p>Поэтому ваш допуск повышен до смотрителя объекта 000. Брусника и Барбарис закреплены за вами.</p>
      <p>Пустота под вашей ответственностью. Не заполняйте её. И не спрашивайте, кто был до вас.</p>
      <p>Пароль: <span class="redacted" aria-hidden="true">БН-000-28</span>. Не записывайте.</p>
    `
  }
];

const CASE_NOTES = {
  l1: 'Отклонение по времени: +0,28 секунды. Бюро Н не комментирует.',
  l2: 'Внешние двери разрешены только для отвлечения. Не запоминайте адреса.',
  l3: 'Погода — это утечка атмосферы. Официально её нет.',
  l4: 'Случайность — официальная версия. Всё уже решено.',
  l6: 'Цвет пустоты не должен быть замечен. Если заметили — выберите другой.',
  l7: 'Игра — допустимая форма наблюдения. Кот не пострадал.',
  l8: 'Не оставляйте следов. Если оставили — подпишите их.',
  l9: 'Факты предоставлены отделом дезинформации. Правда — в несуществующем приложении.',
  l10: 'Карта не должна совпадать с местностью. Так безопаснее.',
  l11: 'Объект 000 вращается вокруг кота. Или наоборот.',
  l13: 'Шар не является сотрудником. Но его ответы заверены.',
  l14: '20 секунд тишины — норма. 21 — уже тревога.',
  l15: 'Кот загадал число. Оно совпадает с номером вашего дела.',
  counter: 'Счётчик пересчитывает утечки. Не сбивайте его.',
  percent: 'Статистика засекречена. Эти цифры — для успокоения.',
  star: 'Звёзды — дыры в пустоте. Не смотрите дольше 8 секунд.',
  keyhole: 'Комната существует, только когда в неё смотрят.',
  audio: 'Запись 8_2 — не тишина. Это голос объекта.'
};

const CAT_NOTES = {
  1: 'Сотрудник БН. Стабилизатор мягкого уровня. Мурчание сертифицировано.',
  2: 'Сотрудник БН. Контролёр утечек. Не теряет ничего, кроме терпения.',
  3: 'Сотрудник БН. Второй кадр допуска. Не считать третьим котом.'
};

/* ==================================================================
   Состояние и элементы
================================================================== */

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

const state = {
  found: new Set(),
  cats: new Set(),
  sound: true,
  emptyClicks: 0,
  typed: '',
  modalOpen: false,
  finalOpen: false,
  pendingFinal: false,
  busyEffects: 0,
  gameBest: 0,
  trailActive: false,
  trailListener: null,
  trailTimer: 0,
  mirrorTimer: 0,
  theme: 'warm',
  activeSecret: null,
  archiveSeen: 1
};

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const counterBtn = $('#counterBtn');
const counterText = $('#counterText');
const percentBtn = $('#percentBtn');
const percentText = $('#percentText');
const progressBar = $('#progressBar');
const hintBtn = $('#hintBtn');
const soundBtn = $('#soundBtn');
const archiveBtn = $('#archiveBtn');
const archiveDot = $('#archiveDot');
const nightBtn = $('#nightBtn');
const toast = $('#toast');
const toastKicker = $('#toastKicker');
const toastCount = $('#toastCount');
const toastTitle = $('#toastTitle');
const toastText = $('#toastText');
const modal = $('#modal');
const modalContent = $('#modalContent');
const final = $('#final');
const finalConfetti = $('#confetti');
const polaroids = $('#polaroids');
const secretAudio = $('#secretAudio');
const themeColor = $('meta[name="theme-color"]');
const modeBar = $('#modeBar');
const lede = $('#lede');
const lieWord = $('#lieWord');
const ledeSmall = $('#ledeSmall');

secretAudio.volume = 0.85;

let audioContext = null;
let toastTimer = 0;
let modalClearTimer = 0;
let finalTimer = 0;
let hintTimer = 0;
let hintedElement = null;
let hintCursor = 0;
let lastFocused = null;
let modalCleanup = null;

/* ==================================================================
   Утилиты
================================================================== */

function randomItem(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const minutes = Math.floor(seconds / 60);
  const rest = Math.floor(seconds % 60);
  return `${minutes}:${String(rest).padStart(2, '0')}`;
}

function setupCanvas(canvas, width, height) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, width, height };
}

/* ==================================================================
   Звук
================================================================== */

function getAudioContext() {
  if (!state.sound) return null;
  if (!audioContext) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    audioContext = new Ctx();
  }
  if (audioContext.state === 'suspended') {
    audioContext.resume().catch(() => {});
  }
  return audioContext;
}

function tone(frequency, when = 0, duration = 0.09, volume = 0.025, type = 'sine') {
  const ctx = getAudioContext();
  if (!ctx) return;

  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();
  const start = ctx.currentTime + when;

  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, start);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

  oscillator.connect(gain);
  gain.connect(ctx.destination);
  oscillator.start(start);
  oscillator.stop(start + duration + 0.02);
}

function playFindSound() {
  if (!state.sound) return;
  const notes = [523.25, 587.33, 659.25, 783.99, 880];
  const note = notes[state.found.size % notes.length];
  tone(note, 0, 0.11, 0.022, 'sine');
  tone(note * 2, 0.055, 0.08, 0.009, 'triangle');
}

function playCatSound() {
  if (!state.sound) return;
  tone(392, 0, 0.12, 0.022);
  tone(523.25, 0.09, 0.13, 0.022);
  tone(659.25, 0.19, 0.18, 0.018);
}

function playFinalSound() {
  if (!state.sound) return;
  [523.25, 659.25, 783.99, 1046.5].forEach((note, i) => {
    tone(note, i * 0.1, 0.32, 0.018, 'sine');
  });
}

function setSound(on, options = {}) {
  state.sound = Boolean(on);
  secretAudio.muted = !state.sound;

  soundBtn.setAttribute('aria-pressed', String(state.sound));
  soundBtn.setAttribute('aria-label', state.sound ? 'Выключить звук' : 'Включить звук');

  if (state.sound && options.chime) {
    tone(740, 0, 0.06, 0.014);
  }
}

/* ==================================================================
   Интерфейс и подсказки
================================================================== */

function updateHud() {
  const count = state.found.size;
  const percent = Math.round((count / TOTAL) * 100);

  counterText.textContent = `${count} / ${TOTAL}`;
  counterBtn.setAttribute(
    'aria-label',
    `Найдено секретов: ${count} из ${TOTAL}. ${count === TOTAL ? 'Все секреты найдены.' : 'Нажмите, чтобы открыть испытание счётчика.'}`
  );
  counterBtn.classList.toggle('is-active', count > 0);

  percentText.textContent = `осмотрено ${percent}%`;
  percentBtn.setAttribute(
    'aria-label',
    `Найдено ${percent} процентов. ${count === TOTAL ? 'Инвентаризация завершена.' : 'Нажмите, чтобы посмотреть статистику пустоты.'}`
  );

  progressBar.style.transform = `scaleX(${count / TOTAL})`;

  if (count > 0) {
    counterBtn.classList.remove('is-bumped');
    void counterBtn.offsetWidth;
    counterBtn.classList.add('is-bumped');
  }

  updateArchiveButton();
}

function archiveLevel() {
  return ARCHIVE_ENTRIES.filter((entry) => state.found.size >= entry.threshold).length;
}

function updateArchiveButton() {
  const level = archiveLevel();
  const hasNew = level > state.archiveSeen;

  archiveBtn.classList.toggle('has-new', hasNew);
  archiveDot?.setAttribute('aria-hidden', 'true');
  archiveBtn.setAttribute(
    'aria-label',
    `Открыть архив Бюро Н. Доступно ${level} из ${ARCHIVE_ENTRIES.length} фрагментов.${hasNew ? ' Есть новые документы.' : ''}`
  );
}

function caseNoteHtml(text) {
  if (!text) return '';
  return `
    <div class="case-note">
      <span class="case-note__mark" aria-hidden="true">БН</span>
      <p>${text}</p>
      <span class="case-note__code">000-${String(state.found.size).padStart(2, '0')}</span>
    </div>
  `;
}

function openArchive() {
  const level = archiveLevel();
  state.archiveSeen = level;
  updateArchiveButton();

  const entries = ARCHIVE_ENTRIES.map((entry, index) => {
    const unlocked = state.found.size >= entry.threshold;
    const status = unlocked ? 'доступ разрешён' : `закрыто · ${entry.threshold} секретов`;

    return `
      <article class="archive-entry ${unlocked ? 'is-open' : 'is-locked'}">
        <div class="archive-entry__num">${String(index).padStart(2, '0')}</div>
        <div class="archive-entry__body">
          <div class="archive-entry__head">
            <h3>${entry.title}</h3>
            <span>${status}</span>
          </div>
          ${
            unlocked
              ? entry.body
              : `
                <span class="archive-bars" aria-hidden="true">██████████ ██████ ████ █████████</span>
                <p class="archive-lock">Фрагмент рассекретится после ${entry.threshold} найденных секретов.</p>
              `
          }
        </div>
      </article>
    `;
  }).join('');

  modalContent.innerHTML = `
    <div class="archive-app">
      <div class="archive-head">
        <div>
          <p class="eyebrow">Бюро Н · дело № 000-Н</p>
          <h2 id="modalTitle">Архив</h2>
        </div>
        <div class="archive-stamp" aria-hidden="true">БН<br>000-Н</div>
      </div>

      <div class="archive-status">
        <div class="archive-status__item">
          <span>допуск</span>
          <strong>${ARCHIVE_LEVELS[Math.min(level - 1, ARCHIVE_LEVELS.length - 1)]}</strong>
        </div>
        <div class="archive-status__item">
          <span>аномалий</span>
          <strong>${state.found.size} / ${TOTAL}</strong>
        </div>
        <div class="archive-progress" aria-hidden="true"><span style="transform:scaleX(${state.found.size / TOTAL})"></span></div>
      </div>

      <div class="archive-list">${entries}</div>

      <p class="archive-code">БН · 000-Н · 28 <span>ничего не происходит без нас</span></p>
      <button class="btn btn--ghost archive-close" type="button" data-close-modal>Закрыть дело</button>
    </div>
  `;

  openModal();
}

function showToast({ kicker = 'секрет найден', title, text, count = `${state.found.size} / ${TOTAL}`, hint = false, duration = 5600 }) {
  window.clearTimeout(toastTimer);
  toast.classList.remove('is-visible', 'is-hint');
  void toast.offsetWidth;

  toastKicker.textContent = kicker;
  toastCount.textContent = count;
  toastTitle.textContent = title;
  toastText.textContent = text;
  toast.style.setProperty('--toast-time', `${duration}ms`);
  toast.classList.toggle('is-hint', hint);
  toast.classList.add('is-visible');

  toastTimer = window.setTimeout(() => {
    toast.classList.remove('is-visible');
  }, duration);
}

function clearHint() {
  window.clearTimeout(hintTimer);
  if (hintedElement) {
    hintedElement.classList.remove('is-hinted');
    hintedElement = null;
  }
}

function showHint() {
  clearHint();

  const remaining = HINT_ORDER.filter((id) => !state.found.has(id));

  if (!remaining.length) {
    showToast({
      kicker: 'подсказка',
      title: 'Всё найдено',
      text: 'Каждый секрет уже что-то сделал. Больше подсказывать нечего.',
      count: `${TOTAL} / ${TOTAL}`,
      hint: true
    });
    return;
  }

  const id = remaining[hintCursor % remaining.length];
  hintCursor += 1;
  const secret = SECRETS[id];

  showToast({
    kicker: 'подсказка',
    title: 'Куда смотреть',
    text: secret.hint,
    count: `${remaining.length} осталось`,
    hint: true,
    duration: 7600
  });

  if (secret.selector) {
    const element = document.querySelector(secret.selector);
    if (element) {
      hintedElement = element;
      element.classList.add('is-hinted');
      hintTimer = window.setTimeout(() => {
        element.classList.remove('is-hinted');
        if (hintedElement === element) hintedElement = null;
      }, 7100);
    }
  }
}

function addModeBadge(id, label, onRemove) {
  let badge = $(`#mode-badge-${id}`, modeBar);

  if (!badge) {
    badge = document.createElement('button');
    badge.type = 'button';
    badge.id = `mode-badge-${id}`;
    badge.className = 'mode-pill';
    modeBar.appendChild(badge);
  }

  badge.innerHTML = `<span class="mode-pill__dot" aria-hidden="true"></span><span>${label}</span><span class="mode-pill__x" aria-hidden="true">×</span>`;
  badge.onclick = onRemove;
}

function removeModeBadge(id) {
  const badge = $(`#mode-badge-${id}`, modeBar);
  if (badge) badge.remove();
}

/* ==================================================================
   Модальные окна
================================================================== */

function openModal(options = {}) {
  if (state.finalOpen) return;

  window.clearTimeout(modalClearTimer);
  lastFocused = document.activeElement;
  state.modalOpen = true;
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  modal.classList.toggle('modal--wide', Boolean(options.wide));
  document.body.classList.add('is-locked');

  const baseCleanup = options.cleanup || null;
  modalCleanup = baseCleanup;

  window.setTimeout(() => {
    const closeButton = $('.modal__close', modal);
    if (!closeButton) return;
    if (document.activeElement && modal.contains(document.activeElement)) return;
    closeButton.focus({ preventScroll: true });
  }, 80);
}

function closeModal(options = {}) {
  if (!state.modalOpen) return;

  if (typeof modalCleanup === 'function') {
    try {
      modalCleanup();
    } catch (error) {
      /* уборка не должна ломать закрытие */
    }
    modalCleanup = null;
  }

  state.modalOpen = false;
  modal.classList.remove('is-open', 'modal--wide');
  modal.setAttribute('aria-hidden', 'true');
  secretAudio.pause();

  if (!state.finalOpen) document.body.classList.remove('is-locked');

  if (options.restoreFocus !== false && lastFocused && typeof lastFocused.focus === 'function') {
    lastFocused.focus({ preventScroll: true });
  }

  window.clearTimeout(modalClearTimer);
  modalClearTimer = window.setTimeout(() => {
    if (!state.modalOpen && !state.finalOpen) modalContent.innerHTML = '';
  }, 380);

  maybeOpenFinal();
}

function openApp({ title, tagline = '', body, className = '', mount = null, cleanup = null }) {
  const eyebrow = `секрет ${Math.min(state.found.size, TOTAL)} / ${TOTAL}${tagline ? ` · ${tagline}` : ''}`;

  modalContent.innerHTML = `
    <div class="experience ${className}">
      <p class="eyebrow">${eyebrow}</p>
      <h2 id="modalTitle">${title}</h2>
      ${body}
      ${caseNoteHtml(CASE_NOTES[state.activeSecret])}
    </div>
  `;

  openModal({ cleanup });

  if (mount) {
    const extraCleanup = mount(modalContent);
    if (typeof extraCleanup === 'function') {
      const previous = modalCleanup;
      modalCleanup = () => {
        if (typeof previous === 'function') previous();
        extraCleanup();
      };
    }
  }
}

/* ==================================================================
   Коты и полароиды
================================================================== */

function revealCat(num) {
  if (state.cats.has(num)) return;

  const cat = CATS.find((item) => item.num === num);
  if (!cat) return;

  state.cats.add(num);
  if (state.sound) playCatSound();

  const card = document.createElement('button');
  card.type = 'button';
  card.className = `polaroid polaroid--${cat.num}`;
  card.dataset.cat = String(cat.num);
  card.setAttribute('aria-label', `Открыть фотографию: ${cat.name} — ${cat.title}`);
  card.innerHTML = `
    <span class="polaroid__tape" aria-hidden="true"></span>
    <img src="${cat.img}" alt="${cat.name} — ${cat.title}" loading="eager">
    <span class="polaroid__caption">${cat.snap}</span>
  `;

  card.addEventListener('click', () => openCatModal(cat));
  polaroids.appendChild(card);
  requestAnimationFrame(() => card.classList.add('is-visible'));
}

function openCatModal(cat) {
  if (state.finalOpen) return;

  const allCats = state.cats.size >= CATS.length;
  const extra = allCats
    ? '<p class="cat-modal__extra">Все три кадра найдены. Брусника и Барбарис официально обжили пустоту.</p>'
    : '';

  modalContent.innerHTML = `
    <div class="cat-modal">
      <div class="cat-modal__photo">
        <img src="${cat.img}" alt="${cat.name} — ${cat.title}">
        <span class="cat-modal__snap">${cat.name}</span>
      </div>
      <div class="cat-modal__body">
        <p class="eyebrow">кадр ${cat.num} / 3 · ${cat.name}</p>
        <h2 id="modalTitle">${cat.name}</h2>
        <p class="cat-modal__role">${cat.title} · ${cat.subtitle}</p>
        <p class="cat-modal__text">${cat.text}</p>
        <blockquote class="cat-modal__quote">${cat.quote}</blockquote>
        <div class="cat-modal__meta">
          <span>морда: довольная</span>
          <span>лап: 4</span>
          <span>секретов: все</span>
        </div>
        ${caseNoteHtml(CAT_NOTES[cat.num])}
        ${extra}
      </div>
    </div>
  `;

  openModal();
}

/* ==================================================================
   Аудиосекрет
================================================================== */

function buildWaveform() {
  const waveform = $('#waveform');
  if (!waveform) return;

  const bars = 54;
  const markup = [];

  for (let i = 0; i < bars; i += 1) {
    const height = Math.round(12 + Math.abs(Math.sin(i * 1.63) * Math.cos(i * 0.37)) * 76);
    markup.push(`<span style="--h:${height};--i:${i}"></span>`);
  }

  waveform.innerHTML = markup.join('');
}

function updateAudioUi() {
  const audioModal = $('#audioModal');
  if (!audioModal) return;

  const playButton = $('#audioPlay');
  const timeLabel = $('#audioTime');
  const playing = !secretAudio.paused && !secretAudio.ended;

  audioModal.classList.toggle('is-playing', playing);

  if (playButton) {
    playButton.innerHTML = playing
      ? '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg><span>Пауза</span>'
      : '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l10-6.5-10-6.5Z"/></svg><span>Слушать</span>';
  }

  if (timeLabel) {
    timeLabel.textContent = `${formatTime(secretAudio.currentTime)} / ${formatTime(secretAudio.duration)}`;
  }
}

function openAudioModal() {
  if (state.finalOpen) return;

  modalContent.innerHTML = `
    <div class="audio-modal" id="audioModal">
      <p class="eyebrow">секрет ${Math.min(state.found.size, TOTAL)} / ${TOTAL} · аудио</p>
      <h2 id="modalTitle">Тишина, которая<br>не совсем тишина</h2>
      <p>Мы оставили микрофон в пустой комнате. На записи слышно, как кто-то очень старается мурлыкать шёпотом.</p>
      <div class="waveform" id="waveform" aria-hidden="true"></div>
      <div class="audio-controls">
        <button class="audio-play" id="audioPlay" type="button">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l10-6.5-10-6.5Z"/></svg>
          <span>Слушать</span>
        </button>
        <span class="audio-time" id="audioTime">0:00 / 0:00</span>
      </div>
      ${caseNoteHtml(CASE_NOTES.audio)}
    </div>
  `;

  buildWaveform();
  openModal();

  const playButton = $('#audioPlay');
  if (playButton) {
    playButton.addEventListener('click', () => {
      if (secretAudio.paused) {
        setSound(true);
        secretAudio.play().catch(() => {});
      } else {
        secretAudio.pause();
      }
    });
  }

  setSound(true);
  try {
    secretAudio.currentTime = 0;
  } catch (error) {
    /* метаданные ещё не загрузились */
  }

  const playAttempt = secretAudio.play();
  if (playAttempt && typeof playAttempt.catch === 'function') {
    playAttempt.catch(() => {});
  }

  updateAudioUi();
}

/* ==================================================================
   Приложения секретов
================================================================== */

/* ---------- Часы ---------- */

const CLOCK_ZONES = [
  { label: 'Москва', zone: 'Europe/Moscow' },
  { label: 'Токио', zone: 'Asia/Tokyo' },
  { label: 'Нью-Йорк', zone: 'America/New_York' },
  { label: 'Лиссабон', zone: 'Europe/Lisbon' },
  { label: 'Новосибирск', zone: 'Asia/Novosibirsk' }
];

function openClock() {
  let zoneIndex = 0;

  openApp({
    title: 'Сейчас',
    tagline: 'живые часы',
    className: 'clock-app',
    body: `
      <p class="app-lede">Время идёт, даже когда кажется, что не происходит ничего.</p>
      <div class="clock-dial" id="clockDial">
        <div class="clock-dial__time" id="clockTime">--:--:--</div>
        <div class="clock-dial__zone" id="clockZone">Москва</div>
      </div>
      <p class="clock-date" id="clockDate">—</p>
      <div class="app-actions">
        <button class="btn btn--primary" id="clockNext" type="button">Другой город</button>
      </div>
    `,
    mount: (root) => {
      const timeEl = $('#clockTime', root);
      const dateEl = $('#clockDate', root);
      const zoneEl = $('#clockZone', root);
      const dial = $('#clockDial', root);

      const update = () => {
        const { zone, label } = CLOCK_ZONES[zoneIndex];
        const now = new Date();
        const time = new Intl.DateTimeFormat('ru-RU', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          timeZone: zone,
          hour12: false
        }).format(now);
        const date = new Intl.DateTimeFormat('ru-RU', {
          weekday: 'long',
          day: 'numeric',
          month: 'long',
          year: 'numeric',
          timeZone: zone
        }).format(now);

        timeEl.textContent = time;
        dateEl.textContent = date;
        zoneEl.textContent = `${label} · ${zone}`;

        const seconds = now.getSeconds() + now.getMilliseconds() / 1000;
        dial.style.setProperty('--second-angle', `${seconds * 6}deg`);
      };

      update();
      const timer = window.setInterval(update, 250);

      $('#clockNext', root).addEventListener('click', () => {
        zoneIndex = (zoneIndex + 1) % CLOCK_ZONES.length;
        update();
        if (state.sound) tone(660, 0, 0.05, 0.01);
      });

      return () => window.clearInterval(timer);
    }
  });
}

/* ---------- Двери ---------- */

const DOORS = [
  {
    title: 'Случайная Википедия',
    note: 'одна статья, которую вы не искали',
    href: 'https://ru.wikipedia.org/wiki/Служебная:Случайная_страница',
    mark: 'В'
  },
  {
    title: 'The Useless Web',
    note: 'бесполезно, но затягивает',
    href: 'https://theuselessweb.com/',
    mark: 'U'
  },
  {
    title: 'NASA APOD',
    note: 'картинка дня из космоса',
    href: 'https://apod.nasa.gov/apod/astropix.html',
    mark: 'N'
  },
  {
    title: 'Кошка в Википедии',
    note: 'научный подход к мурчанию',
    href: 'https://ru.wikipedia.org/wiki/Кошка',
    mark: 'К'
  },
  {
    title: 'OpenStreetMap',
    note: 'весь мир на одном сайте',
    href: 'https://www.openstreetmap.org/',
    mark: 'O'
  }
];

function openPortal() {
  const doorCards = DOORS.map(
    (door, index) => `
      <a class="door-card" href="${door.href}" target="_blank" rel="noopener noreferrer" style="--i:${index}">
        <span class="door-card__mark">${door.mark}</span>
        <span class="door-card__title">${door.title}</span>
        <span class="door-card__note">${door.note}</span>
        <span class="door-card__arrow" aria-hidden="true">↗</span>
      </a>
    `
  ).join('');

  openApp({
    title: 'Дверь',
    tagline: 'пять выходов',
    className: 'portal-app',
    body: `
      <p class="app-lede">Здесь нет ничего. Зато за дверью может быть что-то. Выбирайте.</p>
      <div class="door-grid">${doorCards}</div>
      <p class="app-note">Ссылки откроются в новой вкладке. Это не ловушка. Почти.</p>
    `
  });
}

/* ---------- Погода ---------- */

const WEATHER_CITIES = [
  { id: 'moscow', label: 'Москва', lat: 55.7558, lon: 37.6173 },
  { id: 'spb', label: 'Петербург', lat: 59.9343, lon: 30.3351 },
  { id: 'vladivostok', label: 'Владивосток', lat: 43.1155, lon: 131.8855 },
  { id: 'tokyo', label: 'Токио', lat: 35.6762, lon: 139.6503 },
  { id: 'newyork', label: 'Нью-Йорк', lat: 40.7128, lon: -74.006 }
];

const weatherCache = new Map();

function weatherIconSvg(code) {
  const cloud = `
    <path d="M22 48h28a10 10 0 0 0 .7-20A15 15 0 0 0 21.5 31 8.5 8.5 0 0 0 22 48Z"
      fill="currentColor" fill-opacity=".1" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>
  `;
  const sun = `
    <circle cx="36" cy="34" r="11" fill="none" stroke="currentColor" stroke-width="2.4"/>
    <g stroke="currentColor" stroke-width="2.1" stroke-linecap="round">
      <path d="M36 12v7M36 49v7M14 34h7M51 34h7M20 18l5 5M47 45l5 5M52 18l-5 5M25 45l-5 5"/>
    </g>
  `;
  const partly = `
    <circle cx="27" cy="27" r="8" fill="none" stroke="currentColor" stroke-width="2.2"/>
    <g stroke="currentColor" stroke-width="2" stroke-linecap="round">
      <path d="M27 11v5M27 38v3M11 27h5M38 27h4M16 16l4 4M38 38l3 3M38 16l-3 3M16 38l-3 3"/>
    </g>
    <path d="M26 49h27a8.5 8.5 0 0 0 .5-17A13 13 0 0 0 28 34a7 7 0 0 0-2 15Z"
      fill="currentColor" fill-opacity=".1" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"/>
  `;
  const rain = `
    ${cloud}
    <g stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
      <path d="m25 54-3 8M36 54l-3 8M47 54l-3 8"/>
    </g>
  `;
  const snow = `
    ${cloud}
    <g fill="currentColor">
      <circle cx="25" cy="58" r="2"/><circle cx="36" cy="61" r="2"/><circle cx="47" cy="58" r="2"/>
      <circle cx="31" cy="63" r="1.4"/><circle cx="42" cy="64" r="1.4"/>
    </g>
  `;
  const thunder = `
    ${cloud}
    <path d="m37 52-7 11h6l-3 10 10-14h-6l4-7Z" fill="currentColor"/>
  `;
  const fog = `
    ${cloud}
    <g stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
      <path d="M20 57h33M16 64h38"/>
    </g>
  `;

  let content = cloud;
  if (code === 0) content = sun;
  else if (code === 1 || code === 2) content = partly;
  else if (code === 3) content = cloud;
  else if (code === 45 || code === 48) content = fog;
  else if (code >= 51 && code <= 67) content = rain;
  else if (code >= 71 && code <= 77) content = snow;
  else if (code >= 80 && code <= 82) content = rain;
  else if (code >= 85 && code <= 86) content = snow;
  else if (code >= 95) content = thunder;

  return `<svg class="weather-icon__svg" viewBox="0 0 72 72" fill="none" aria-hidden="true">${content}</svg>`;
}

function weatherInfo(code) {
  if (code === 0) return { icon: weatherIconSvg(code), label: 'ясно' };
  if (code === 1) return { icon: weatherIconSvg(code), label: 'почти ясно' };
  if (code === 2) return { icon: weatherIconSvg(code), label: 'переменная облачность' };
  if (code === 3) return { icon: weatherIconSvg(code), label: 'облачно' };
  if (code === 45 || code === 48) return { icon: weatherIconSvg(code), label: 'туман' };
  if (code >= 51 && code <= 57) return { icon: weatherIconSvg(code), label: 'морось' };
  if (code >= 61 && code <= 67) return { icon: weatherIconSvg(code), label: 'дождь' };
  if (code >= 71 && code <= 77) return { icon: weatherIconSvg(code), label: 'снег' };
  if (code >= 80 && code <= 82) return { icon: weatherIconSvg(code), label: 'ливень' };
  if (code >= 85 && code <= 86) return { icon: weatherIconSvg(code), label: 'снегопад' };
  if (code >= 95) return { icon: weatherIconSvg(code), label: 'гроза' };
  return { icon: weatherIconSvg(code), label: 'что-то с погодой' };
}

function weatherAdvice(temp, code) {
  if (code >= 95) return 'Гроза. Кот рекомендует не высовываться и ничего не делать.';
  if (code >= 71 && code <= 77) return 'Снег. Идеальная погода, чтобы смотреть в окно и никуда не идти.';
  if (code >= 61 && code <= 67) return 'Дождь. Возьмите зонт или кота. Кот лучше.';
  if (temp <= -10) return 'Очень холодно. Пустота хотя бы не продувается.';
  if (temp <= 0) return 'Морозно. Шапка, шарф и что-нибудь тёплое в животе.';
  if (temp >= 25) return 'Жарко. Кот уже распластался на полу. Берите пример.';
  return 'Погода нормальная. Можно выйти и сделать что-нибудь небольшое.';
}

function openWeather() {
  let token = 0;
  let selected = 'moscow';

  openApp({
    title: 'Погода',
    tagline: 'за окном',
    className: 'weather-app',
    body: `
      <div class="city-tabs" role="tablist" aria-label="Город">
        ${WEATHER_CITIES.map(
          (city) =>
            `<button class="city-tab${city.id === 'moscow' ? ' is-active' : ''}" type="button" data-city="${city.id}" role="tab" aria-selected="${city.id === 'moscow'}">${city.label}</button>`
        ).join('')}
      </div>
      <div class="weather-card" id="weatherCard">
        <div class="weather-loading"><span class="loading-dot"></span><span class="loading-dot"></span><span class="loading-dot"></span><span>смотрим в окно…</span></div>
      </div>
    `,
    mount: (root) => {
      const card = $('#weatherCard', root);

      const render = (city, data) => {
        if (!card || !document.body.contains(card)) return;
        const info = weatherInfo(data.weather_code);
        const temp = Math.round(data.temperature_2m);
        const feels = Math.round(data.apparent_temperature);
        const wind = Math.round(data.wind_speed_10m);

        card.innerHTML = `
          <div class="weather-main">
            <span class="weather-icon" aria-hidden="true">${info.icon}</span>
            <div class="weather-temp-wrap">
              <span class="weather-temp">${temp > 0 ? '+' : ''}${temp}°</span>
              <span class="weather-label">${info.label}</span>
            </div>
          </div>
          <div class="weather-meta">
            <span>${city.label}</span>
            <span>ощущается ${feels > 0 ? '+' : ''}${feels}°</span>
            <span>ветер ${wind} км/ч</span>
          </div>
          <p class="weather-advice">${weatherAdvice(temp, data.weather_code)}</p>
          <button class="text-button" id="weatherRefresh" type="button">Обновить</button>
        `;

        $('#weatherRefresh', card).addEventListener('click', () => load(city, true));
      };

      const renderError = (city, message) => {
        if (!card || !document.body.contains(card)) return;
        card.innerHTML = `
          <div class="weather-error">
            <span class="weather-error__icon">${weatherIconSvg(3)}</span>
            <p><strong>Погода спряталась.</strong><br>${message}</p>
            <button class="text-button" id="weatherRetry" type="button">Попробовать ещё</button>
          </div>
        `;
        $('#weatherRetry', card).addEventListener('click', () => load(city, true));
      };

      const load = async (city, force = false) => {
        const currentToken = ++token;
        selected = city.id;

        $$('.city-tab', root).forEach((tab) => {
          const active = tab.dataset.city === city.id;
          tab.classList.toggle('is-active', active);
          tab.setAttribute('aria-selected', String(active));
        });

        if (weatherCache.has(city.id) && !force) {
          render(city, weatherCache.get(city.id));
          return;
        }

        if (card) {
          card.innerHTML = '<div class="weather-loading"><span class="loading-dot"></span><span class="loading-dot"></span><span class="loading-dot"></span><span>смотрим в окно…</span></div>';
        }

        const controller = new AbortController();
        const timeout = window.setTimeout(() => controller.abort(), 9000);

        try {
          const params = new URLSearchParams({
            latitude: String(city.lat),
            longitude: String(city.lon),
            current: 'temperature_2m,apparent_temperature,weather_code,wind_speed_10m',
            timezone: 'auto'
          });
          const response = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`, {
            signal: controller.signal
          });
          if (!response.ok) throw new Error('Сервер не захотел отвечать');
          const payload = await response.json();
          if (!payload.current) throw new Error('В ответе нет погоды');
          weatherCache.set(city.id, payload.current);
          if (currentToken === token) render(city, payload.current);
        } catch (error) {
          if (currentToken === token) {
            renderError(city, 'Похоже, интернет тоже решил ничего не делать. Проверьте соединение и попробуйте снова.');
          }
        } finally {
          window.clearTimeout(timeout);
        }
      };

      $$('.city-tab', root).forEach((tab) => {
        tab.addEventListener('click', () => {
          const city = WEATHER_CITIES.find((item) => item.id === tab.dataset.city);
          if (city) load(city);
        });
      });

      const initial = WEATHER_CITIES.find((city) => city.id === selected);
      load(initial);

      return () => {
        token += 1;
      };
    }
  });
}

/* ---------- Судьба ---------- */

const DICE_FACES = ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅'];

function openFate() {
  let mode = 'coin';
  let coinStats = { heads: 0, tails: 0 };
  let diceStats = [0, 0, 0, 0, 0, 0];
  const timers = new Set();

  openApp({
    title: 'Судьба',
    tagline: 'случай решает',
    className: 'fate-app',
    body: `
      <p class="app-lede">Когда ничего не остаётся, остаётся случай. Выберите, во что верить.</p>
      <div class="segmented" role="tablist" aria-label="Инструмент судьбы">
        <button class="segmented__item is-active" type="button" data-fate="coin" role="tab" aria-selected="true">Монетка</button>
        <button class="segmented__item" type="button" data-fate="dice" role="tab" aria-selected="false">Кубик</button>
      </div>
      <div class="fate-stage">
        <div class="coin" id="coin" aria-hidden="true"><span class="coin__face">ОРЁЛ</span></div>
        <div class="dice-face" id="diceFace" aria-hidden="true">⚀</div>
        <div class="fate-result" id="fateResult">Нажмите кнопку — судьба не любит ждать.</div>
      </div>
      <div class="app-actions">
        <button class="btn btn--primary" id="fateGo" type="button">Бросить монетку</button>
      </div>
      <p class="app-note" id="fateStats">орёл 0 · решка 0</p>
    `,
    cleanup: () => {
      timers.forEach((timer) => window.clearTimeout(timer));
      timers.clear();
    },
    mount: (root) => {
      const coin = $('#coin', root);
      const dice = $('#diceFace', root);
      const result = $('#fateResult', root);
      const stats = $('#fateStats', root);
      const go = $('#fateGo', root);

      const setMode = (next) => {
        mode = next;
        $$('.segmented__item', root).forEach((button) => {
          const active = button.dataset.fate === mode;
          button.classList.toggle('is-active', active);
          button.setAttribute('aria-selected', String(active));
        });
        coin.classList.toggle('is-hidden', mode !== 'coin');
        dice.classList.toggle('is-hidden', mode !== 'dice');
        result.textContent = mode === 'coin' ? 'Монетка ждёт броска.' : 'Кубик ждёт броска.';
        go.textContent = mode === 'coin' ? 'Бросить монетку' : 'Бросить кубик';
      };

      $$('.segmented__item', root).forEach((button) => {
        button.addEventListener('click', () => setMode(button.dataset.fate));
      });

      go.addEventListener('click', () => {
        if (mode === 'coin') {
          coin.classList.remove('is-flipping');
          void coin.offsetWidth;
          coin.classList.add('is-flipping');
          result.textContent = 'Монетка в воздухе…';
          const timer = window.setTimeout(() => {
            timers.delete(timer);
            const heads = Math.random() >= 0.5;
            if (heads) coinStats.heads += 1;
            else coinStats.tails += 1;
            coin.querySelector('.coin__face').textContent = heads ? 'ОРЁЛ' : 'РЕШКА';
            result.textContent = heads ? 'Орёл. Значит, да. Наверное.' : 'Решка. Значит, нет. Или да, но позже.';
            stats.textContent = `орёл ${coinStats.heads} · решка ${coinStats.tails}`;
            if (state.sound) tone(heads ? 740 : 440, 0, 0.08, 0.012);
          }, 720);
          timers.add(timer);
        } else {
          dice.classList.remove('is-rolling');
          void dice.offsetWidth;
          dice.classList.add('is-rolling');
          result.textContent = 'Кубик катится…';
          const timer = window.setTimeout(() => {
            timers.delete(timer);
            const value = randomInt(1, 6);
            diceStats[value - 1] += 1;
            dice.textContent = DICE_FACES[value - 1];
            result.textContent = `Выпало ${value}. Это число теперь официально важное.`;
            stats.textContent = diceStats.map((count, index) => `${index + 1}:${count}`).join(' · ');
            if (state.sound) tone(330 + value * 60, 0, 0.08, 0.012);
          }, 720);
          timers.add(timer);
        }
      });

      setMode('coin');
    }
  });
}

/* ---------- Мягкий режим ---------- */

function toggleSoft() {
  const on = !document.body.classList.contains('soft');
  document.body.classList.remove('night', 'theme-mint', 'theme-rose', 'theme-lavender');
  document.body.classList.toggle('soft', on);
  state.theme = on ? 'soft' : 'warm';
  updateThemeChrome();

  if (on) {
    addModeBadge('soft', 'мягкий режим · выключить', toggleSoft);
    showToast({ kicker: 'БН · режим', title: 'Мягкий режим', text: 'Теперь пустота мягкая, округлая и немного розовая.', count: 'секрет сработал' });
    if (state.sound) {
      tone(392, 0, 0.16, 0.015);
      tone(523.25, 0.12, 0.2, 0.012);
    }
  } else {
    removeModeBadge('soft');
    showToast({ kicker: 'БН · режим', title: 'Снова как было', text: 'Пустота вернулась к обычной форме. Почти.', count: 'секрет сработал' });
  }
}

/* ---------- Настроение ---------- */

const THEMES = [
  { id: 'warm', title: 'Тёплое', note: 'бумага и кофе', colors: ['#f2ede4', '#171512', '#df5427'] },
  { id: 'night', title: 'Ночное', note: 'ничего не видно', colors: ['#141210', '#f2ede4', '#ff7247'] },
  { id: 'mint', title: 'Мятное', note: 'прохладно и спокойно', colors: ['#e5efe9', '#16231d', '#2f7d61'] },
  { id: 'rose', title: 'Розовое', note: 'мягко и немного неловко', colors: ['#f7e8e8', '#2a1719', '#c95c6c'] },
  { id: 'lavender', title: 'Лавандовое', note: 'тихое и немного сонное', colors: ['#ece8f5', '#211c2a', '#7057a8'] }
];

function currentTheme() {
  if (document.body.classList.contains('night')) return 'night';
  if (document.body.classList.contains('soft')) return 'soft';
  if (document.body.classList.contains('theme-mint')) return 'mint';
  if (document.body.classList.contains('theme-rose')) return 'rose';
  if (document.body.classList.contains('theme-lavender')) return 'lavender';
  return 'warm';
}

function updateThemeChrome() {
  const theme = currentTheme();
  const isNight = theme === 'night';
  nightBtn.setAttribute('aria-pressed', String(isNight));
  if (themeColor) {
    themeColor.setAttribute('content', isNight ? '#141210' : theme === 'mint' ? '#e5efe9' : theme === 'rose' ? '#f7e8e8' : theme === 'lavender' ? '#ece8f5' : theme === 'soft' ? '#f9eee9' : '#f2ede4');
  }
}

function applyTheme(theme) {
  document.body.classList.remove('night', 'soft', 'theme-mint', 'theme-rose', 'theme-lavender');
  state.theme = theme;

  if (theme === 'night') document.body.classList.add('night');
  if (theme === 'mint') document.body.classList.add('theme-mint');
  if (theme === 'rose') document.body.classList.add('theme-rose');
  if (theme === 'lavender') document.body.classList.add('theme-lavender');
  if (theme === 'soft') {
    document.body.classList.add('soft');
    addModeBadge('soft', 'мягкий режим · выключить', toggleSoft);
  } else {
    removeModeBadge('soft');
  }

  updateThemeChrome();
}

function openTheme() {
  openApp({
    title: 'Настроение',
    tagline: 'цвет пустоты',
    className: 'theme-app',
    body: `
      <p class="app-lede">У ничего тоже бывает настроение. Выберите цвет — он применится сразу.</p>
      <div class="theme-grid">
        ${THEMES.map(
          (theme) => `
            <button class="theme-card" type="button" data-theme="${theme.id}">
              <span class="theme-card__swatches">${theme.colors.map((color) => `<span style="background:${color}"></span>`).join('')}</span>
              <span class="theme-card__title">${theme.title}</span>
              <span class="theme-card__note">${theme.note}</span>
              <span class="theme-card__check" aria-hidden="true">✓</span>
            </button>
          `
        ).join('')}
      </div>
      <p class="app-note">Ночной режим тоже можно включить внизу страницы. Или здесь.</p>
    `,
    mount: (root) => {
      const sync = () => {
        const active = currentTheme();
        $$('.theme-card', root).forEach((card) => {
          card.classList.toggle('is-active', card.dataset.theme === active);
        });
      };

      $$('.theme-card', root).forEach((card) => {
        card.addEventListener('click', () => {
          applyTheme(card.dataset.theme);
          sync();
          if (state.sound) tone(520, 0, 0.07, 0.012);
        });
      });

      sync();
    }
  });
}

/* ---------- Игра «Поймай лапу» ---------- */

function openPawGame() {
  let running = false;
  let score = 0;
  let timeLeft = 15;
  let tickTimer = 0;
  let moveTimer = 0;
  let cleanup = () => {};

  openApp({
    title: 'Поймай лапу',
    tagline: '15 секунд',
    className: 'game-app',
    body: `
      <div class="game-hud">
        <span>лапы: <strong id="gameScore">0</strong></span>
        <span>время: <strong id="gameTime">15</strong></span>
        <span>рекорд: <strong id="gameBest">${state.gameBest}</strong></span>
      </div>
      <div class="paw-playground" id="playground">
        <button class="paw-target" id="pawTarget" type="button" aria-label="Поймать лапу">🐾</button>
        <div class="game-overlay is-visible" id="gameOverlay">
          <p>Кот спрятал лапу в пустоте.<br>Найдите её 15 секунд.</p>
          <button class="btn btn--primary" id="gameStart" type="button">Начать</button>
        </div>
      </div>
    `,
    cleanup: () => cleanup(),
    mount: (root) => {
      const playground = $('#playground', root);
      const target = $('#pawTarget', root);
      const overlay = $('#gameOverlay', root);
      const scoreEl = $('#gameScore', root);
      const timeEl = $('#gameTime', root);
      const bestEl = $('#gameBest', root);

      const moveTarget = () => {
        const pad = 8;
        const rect = playground.getBoundingClientRect();
        const size = target.offsetWidth || 54;
        const x = randomInt(pad, Math.max(pad, Math.floor(rect.width - size - pad)));
        const y = randomInt(pad, Math.max(pad, Math.floor(rect.height - size - pad)));
        target.style.left = `${x}px`;
        target.style.top = `${y}px`;
      };

      const finish = () => {
        running = false;
        window.clearInterval(tickTimer);
        window.clearInterval(moveTimer);
        target.classList.remove('is-visible');
        if (score > state.gameBest) state.gameBest = score;
        bestEl.textContent = String(state.gameBest);
        overlay.classList.add('is-visible');
        overlay.innerHTML = `
          <p><strong>${score}</strong> ${score === 1 ? 'лапа' : score >= 2 && score <= 4 ? 'лапы' : 'лап'} поймано.</p>
          <p class="game-verdict">${score === 0 ? 'Кот победил. Он и не сомневался.' : score < 8 ? 'Неплохо. Кот немного удивлён.' : 'Отличный охотник. Кот уважает.'}</p>
          <button class="btn btn--primary" id="gameStart" type="button">Ещё раз</button>
        `;
        $('#gameStart', overlay).addEventListener('click', start);
      };

      const start = () => {
        running = true;
        score = 0;
        timeLeft = 15;
        scoreEl.textContent = '0';
        timeEl.textContent = '15';
        overlay.classList.remove('is-visible');
        target.classList.add('is-visible');
        moveTarget();

        window.clearInterval(tickTimer);
        window.clearInterval(moveTimer);

        tickTimer = window.setInterval(() => {
          timeLeft -= 1;
          timeEl.textContent = String(Math.max(0, timeLeft));
          if (timeLeft <= 0) finish();
        }, 1000);

        moveTimer = window.setInterval(() => {
          if (running) moveTarget();
        }, 850);
      };

      target.addEventListener('click', () => {
        if (!running) return;
        score += 1;
        scoreEl.textContent = String(score);
        if (state.sound) tone(700 + score * 20, 0, 0.04, 0.008);
        moveTarget();
      });

      $('#gameStart', overlay).addEventListener('click', start);

      cleanup = () => {
        window.clearInterval(tickTimer);
        window.clearInterval(moveTimer);
      };
    }
  });
}

/* ---------- Черновик ---------- */

function openDraw() {
  openApp({
    title: 'Черновик',
    tagline: 'нарисуйте что-нибудь',
    className: 'draw-app',
    body: `
      <p class="app-lede">Здесь точно ничего нет. Пока вы не начнёте рисовать.</p>
      <div class="draw-board">
        <canvas id="drawCanvas" aria-label="Поле для рисования"></canvas>
      </div>
      <div class="draw-tools">
        <div class="swatch-row" role="group" aria-label="Цвет">
          <button class="swatch is-active" type="button" data-color="#171512" style="--swatch:#171512" aria-label="Чёрный"></button>
          <button class="swatch" type="button" data-color="#df5427" style="--swatch:#df5427" aria-label="Оранжевый"></button>
          <button class="swatch" type="button" data-color="#2f6b60" style="--swatch:#2f6b60" aria-label="Зелёный"></button>
          <button class="swatch" type="button" data-color="#d7a33d" style="--swatch:#d7a33d" aria-label="Жёлтый"></button>
          <button class="swatch" type="button" data-color="#5b6ed6" style="--swatch:#5b6ed6" aria-label="Синий"></button>
        </div>
        <label class="brush-label">кисть <input type="range" id="brushSize" min="2" max="30" value="8"></label>
        <button class="text-button" id="drawClear" type="button">Стереть</button>
        <button class="text-button" id="drawSave" type="button">Скачать</button>
      </div>
    `,
    mount: (root) => {
      const canvas = $('#drawCanvas', root);
      const { ctx, width, height } = setupCanvas(canvas, 900, 420);
      const brush = $('#brushSize', root);
      let color = '#171512';
      let drawing = false;
      let lastX = 0;
      let lastY = 0;

      const paper = getComputedStyle(document.body).getPropertyValue('--paper').trim() || '#f2ede4';
      ctx.fillStyle = paper;
      ctx.fillRect(0, 0, width, height);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = color;
      ctx.lineWidth = Number(brush.value);

      const point = (event) => {
        const rect = canvas.getBoundingClientRect();
        return {
          x: ((event.clientX - rect.left) / rect.width) * width,
          y: ((event.clientY - rect.top) / rect.height) * height
        };
      };

      const pointerDown = (event) => {
        drawing = true;
        const p = point(event);
        lastX = p.x;
        lastY = p.y;
        ctx.beginPath();
        ctx.arc(p.x, p.y, Number(brush.value) / 2, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
        canvas.setPointerCapture?.(event.pointerId);
      };

      const pointerMove = (event) => {
        if (!drawing) return;
        const p = point(event);
        ctx.strokeStyle = color;
        ctx.lineWidth = Number(brush.value);
        ctx.beginPath();
        ctx.moveTo(lastX, lastY);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
        lastX = p.x;
        lastY = p.y;
      };

      const pointerUp = () => {
        drawing = false;
      };

      canvas.addEventListener('pointerdown', pointerDown);
      canvas.addEventListener('pointermove', pointerMove);
      canvas.addEventListener('pointerup', pointerUp);
      canvas.addEventListener('pointercancel', pointerUp);
      canvas.addEventListener('pointerleave', pointerUp);

      $$('.swatch', root).forEach((swatch) => {
        swatch.addEventListener('click', () => {
          color = swatch.dataset.color;
          $$('.swatch', root).forEach((item) => item.classList.toggle('is-active', item === swatch));
        });
      });

      brush.addEventListener('input', () => {
        ctx.lineWidth = Number(brush.value);
      });

      $('#drawClear', root).addEventListener('click', () => {
        ctx.fillStyle = paper;
        ctx.fillRect(0, 0, width, height);
        if (state.sound) tone(320, 0, 0.06, 0.01);
      });

      $('#drawSave', root).addEventListener('click', () => {
        const link = document.createElement('a');
        link.download = 'ничего.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
      });
    }
  });
}

/* ---------- Ерунда ---------- */

const FACTS = [
  'В космосе нет звука. Поэтому никто не слышит, как пустота мурлычет.',
  'Кот может спать до 16 часов в сутки. Остальное время он делает вид, что занят.',
  'Если ничего не делать, это тоже действие. Просто очень медленное.',
  'У осьминога три сердца. У пустоты — ни одного, и она прекрасно справляется.',
  'Банан — это ягода, а пустота — это состояние души.',
  'Самая большая пустота в квартире — это пакет из-под кошачьего корма.',
  'Коты не понимают слово «нет». Они понимают слово «позже».',
  'На Луне нет атмосферы, поэтому там очень тихо. Идеально для медитации.',
  'Мёд не портится. Пустота тоже. Совпадение?',
  'Кошка может издавать около 100 разных звуков. Собака — около 10. Вывод очевиден.',
  'Если нажать на все кнопки сразу, получится новая кнопка. Это не точно.',
  'В среднем человек за жизнь проводит около 6 месяцев в ожидании. Пустота ждёт дольше.',
  'Снежинки всегда шестиконечные, а секретики — всегда чуть-чуть не там, где ищешь.',
  'Пустота не имеет цвета. Но если долго смотреть, она становится уютной.',
  'Коты приносят в дом не только грязь на лапах, но и ощущение, что кто-то главный.',
  'Самое тихое место в доме — там, где спит кот. Проверять не рекомендуется.',
  'Некоторые звёзды, которые мы видим, уже погасли. Пустота умеет ждать.',
  'Обнимать кота полезно. Это не шутка, это терапия.',
  'Если долго смотреть в пустоту, она начнёт смотреть в тебя. И попросит есть.',
  'Вода не имеет вкуса, но у воды из чужой чашки он почему-то есть.',
  'Средний кот весит 4–5 кг. Средняя пустота — неизвестно, но явно больше.',
  'Чем больше коробка, тем меньше кот, который в неё поместится. Это закон.',
  'Секрет, который никто не нашёл, всё равно существует. Как и кот в тёмной комнате.',
  'Ничего не делать 20 секунд подряд может быть сложнее, чем кажется. Проверьте на букве «Т».'
];

function openFacts() {
  let bag = shuffle(FACTS);
  let index = 0;

  openApp({
    title: 'Ерунда',
    tagline: 'генератор фактов',
    className: 'facts-app',
    body: `
      <p class="app-lede">Иногда, чтобы найти что-то, нужно сначала узнать что-то бесполезное.</p>
      <div class="fact-card">
        <span class="fact-card__counter" id="factCounter">01 / ${FACTS.length}</span>
        <p class="fact-card__text" id="factText">${bag[0]}</p>
      </div>
      <div class="app-actions">
        <button class="btn btn--primary" id="factNext" type="button">Ещё ерунду</button>
        <button class="text-button" id="factCopy" type="button">Скопировать</button>
      </div>
    `,
    mount: (root) => {
      const text = $('#factText', root);
      const counter = $('#factCounter', root);
      const next = $('#factNext', root);
      const copy = $('#factCopy', root);

      const render = () => {
        text.textContent = bag[index];
        counter.textContent = `${String(index + 1).padStart(2, '0')} / ${FACTS.length}`;
      };

      next.addEventListener('click', () => {
        index += 1;
        if (index >= bag.length) {
          bag = shuffle(FACTS);
          index = 0;
        }
        render();
        if (state.sound) tone(480 + Math.random() * 120, 0, 0.05, 0.01);
      });

      copy.addEventListener('click', async () => {
        const original = copy.textContent;
        try {
          await navigator.clipboard.writeText(bag[index]);
          copy.textContent = 'Скопировано';
        } catch (error) {
          copy.textContent = 'Не вышло :(';
        }
        window.setTimeout(() => {
          copy.textContent = original;
        }, 1400);
      });

      render();
    }
  });
}

/* ---------- Карта ---------- */

function openMap() {
  const defaultLat = 55.7558;
  const defaultLon = 37.6173;

  const mapSrc = (lat, lon) => {
    const d = 0.02;
    return `https://www.openstreetmap.org/export/embed.html?bbox=${lon - d}%2C${lat - d / 2}%2C${lon + d}%2C${lat + d / 2}&layer=mapnik&marker=${lat}%2C${lon}`;
  };

  openApp({
    title: 'Где вы?',
    tagline: 'карта и координаты',
    className: 'map-app',
    body: `
      <p class="app-lede">Пустота не имеет адреса. Но у вас, скорее всего, есть.</p>
      <div class="map-frame">
        <iframe id="mapFrame" title="Карта" loading="eager" src="${mapSrc(defaultLat, defaultLon)}"></iframe>
      </div>
      <div class="map-meta">
        <p id="mapCoords">Москва · 55.7558, 37.6173</p>
        <a id="mapLink" href="https://www.openstreetmap.org/?mlat=${defaultLat}&mlon=${defaultLon}#map=12/${defaultLat}/${defaultLon}" target="_blank" rel="noopener noreferrer">Открыть карту ↗</a>
      </div>
      <div class="app-actions">
        <button class="btn btn--primary" id="geoBtn" type="button">Определить меня</button>
      </div>
      <p class="app-note" id="geoNote">Или останьтесь в Москве. Здесь тоже есть коты.</p>
    `,
    mount: (root) => {
      const frame = $('#mapFrame', root);
      const coords = $('#mapCoords', root);
      const link = $('#mapLink', root);
      const note = $('#geoNote', root);
      const button = $('#geoBtn', root);

      const update = (lat, lon, label) => {
        frame.src = mapSrc(lat, lon);
        coords.textContent = `${label} · ${lat.toFixed(4)}, ${lon.toFixed(4)}`;
        link.href = `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=12/${lat}/${lon}`;
      };

      button.addEventListener('click', () => {
        if (!navigator.geolocation) {
          note.textContent = 'Браузер не умеет определять местоположение. Остаёмся в Москве.';
          return;
        }

        button.disabled = true;
        button.textContent = 'Ищем…';
        note.textContent = 'Браузер спросит разрешение. Это только для карты.';

        navigator.geolocation.getCurrentPosition(
          (position) => {
            const { latitude, longitude } = position.coords;
            update(latitude, longitude, 'Вы примерно здесь');
            note.textContent = `Координаты получены. До пустоты отсюда всё равно далеко.`;
            button.disabled = false;
            button.textContent = 'Определить снова';
          },
          () => {
            note.textContent = 'Не получилось. Возможно, вы находитесь в пустоте. Вот Москва.';
            button.disabled = false;
            button.textContent = 'Попробовать снова';
          },
          { enableHighAccuracy: false, timeout: 9000, maximumAge: 60000 }
        );
      });
    }
  });
}

/* ---------- Орбита ---------- */

function openOrbit() {
  openApp({
    title: 'Орбита',
    tagline: 'планеты вокруг кота',
    className: 'orbit-app',
    body: `
      <p class="app-lede">У пустоты тоже есть гравитация. Нажмите на поле, чтобы добавить планету.</p>
      <div class="orbit-stage">
        <canvas id="orbitCanvas" aria-label="Орбитальная система с котом в центре"></canvas>
      </div>
      <div class="orbit-controls">
        <label class="range-label">скорость <input type="range" id="orbitSpeed" min="0.2" max="2.5" value="1" step="0.1"></label>
        <button class="text-button" id="orbitAdd" type="button">Добавить планету</button>
      </div>
    `,
    mount: (root) => {
      const canvas = $('#orbitCanvas', root);
      const { ctx, width, height } = setupCanvas(canvas, 900, 420);
      const speedInput = $('#orbitSpeed', root);
      const addButton = $('#orbitAdd', root);
      const cx = width / 2;
      const cy = height / 2;
      const planets = [];
      let speed = 1;
      let frame = 0;
      let running = true;

      const colors = ['#df5427', '#2f6b60', '#d7a33d', '#5b6ed6', '#c95c6c', '#7a8f4c'];

      const addPlanet = (radius, angle, color) => {
        planets.push({
          radius: radius || randomInt(58, 190),
          angle: angle ?? Math.random() * Math.PI * 2,
          size: randomInt(5, 11),
          speed: (0.35 + Math.random() * 0.8) * (Math.random() > 0.15 ? 1 : -1),
          color: color || randomItem(colors)
        });
        if (planets.length > 16) planets.shift();
      };

      for (let i = 0; i < 3; i += 1) {
        addPlanet(62 + i * 34, (i * Math.PI * 2) / 3, colors[i]);
      }

      const draw = () => {
        if (!running) return;
        ctx.clearRect(0, 0, width, height);

        const bg = ctx.createRadialGradient(cx, cy, 20, cx, cy, 260);
        bg.addColorStop(0, 'rgba(223, 84, 39, .08)');
        bg.addColorStop(1, 'rgba(223, 84, 39, 0)');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, width, height);

        for (let i = 0; i < 60; i += 1) {
          const x = (i * 137.5) % width;
          const y = (i * 73.3) % height;
          ctx.globalAlpha = 0.12 + (i % 4) * 0.05;
          ctx.fillStyle = '#171512';
          ctx.beginPath();
          ctx.arc(x, y, 1.2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;

        planets.forEach((planet) => {
          ctx.beginPath();
          ctx.strokeStyle = 'rgba(23, 21, 18, .15)';
          ctx.lineWidth = 1;
          ctx.arc(cx, cy, planet.radius, 0, Math.PI * 2);
          ctx.stroke();
        });

        ctx.beginPath();
        ctx.fillStyle = '#171512';
        ctx.arc(cx, cy, 26, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = '30px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('🐈', cx, cy + 2);

        planets.forEach((planet) => {
          planet.angle += 0.006 * planet.speed * speed;
          const x = cx + Math.cos(planet.angle) * planet.radius;
          const y = cy + Math.sin(planet.angle) * planet.radius * 0.72;

          ctx.beginPath();
          ctx.fillStyle = planet.color;
          ctx.arc(x, y, planet.size, 0, Math.PI * 2);
          ctx.fill();

          ctx.beginPath();
          ctx.fillStyle = 'rgba(255, 250, 241, .65)';
          ctx.arc(x - planet.size * 0.28, y - planet.size * 0.3, planet.size * 0.28, 0, Math.PI * 2);
          ctx.fill();
        });

        frame = requestAnimationFrame(draw);
      };

      speedInput.addEventListener('input', () => {
        speed = Number(speedInput.value);
      });

      addButton.addEventListener('click', () => {
        addPlanet();
        if (state.sound) tone(520, 0, 0.06, 0.01);
      });

      canvas.addEventListener('pointerdown', (event) => {
        const rect = canvas.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width) * width - cx;
        const y = ((event.clientY - rect.top) / rect.height) * height - cy;
        const radius = Math.max(38, Math.sqrt(x * x + (y / 0.72) ** 2));
        addPlanet(Math.min(200, radius), Math.atan2(y / 0.72, x));
        if (state.sound) tone(440, 0, 0.06, 0.01);
      });

      draw();

      return () => {
        running = false;
        cancelAnimationFrame(frame);
      };
    }
  });
}

/* ---------- Наоборот ---------- */

function stopMirror(options = {}) {
  document.body.classList.remove('mirror');
  window.clearTimeout(state.mirrorTimer);
  state.mirrorTimer = 0;
  removeModeBadge('mirror');
  if (!options.silent) {
    showToast({ kicker: 'БН · режим', title: 'Наоборот закончился', text: 'Мир вернулся на место. Почти.', count: 'секрет сработал' });
  }
}

function startMirror() {
  if (document.body.classList.contains('mirror')) {
    stopMirror();
    return;
  }

  document.body.classList.add('mirror');
  addModeBadge('mirror', 'зеркало · вернуть', () => stopMirror());
  showToast({ kicker: 'БН · режим', title: 'Наоборот', text: 'Всё перевернулось. Через 8 секунд вернётся.', count: 'секрет сработал' });

  window.clearTimeout(state.mirrorTimer);
  state.mirrorTimer = window.setTimeout(() => stopMirror({ silent: true }), 8000);
  if (state.sound) tone(392, 0, 0.14, 0.015);
}

/* ---------- Магический шар ---------- */

const BALL_ANSWERS = [
  'Да, но не сегодня.',
  'Нет. И кот подтверждает.',
  'Спросите снова после ужина.',
  'Определённо да. Наверное.',
  'Вероятность есть. Как у снега в июле.',
  'Не стоит. Пустота против.',
  'Да, если вы готовы к последствиям.',
  'Ответ где-то рядом. Посмотрите под столом.',
  'Кот говорит «мяу». Толкуйте сами.',
  'Сначала накормите кота.',
  'Это случится неожиданно. Так всегда бывает.',
  'Нет. Но это не точно.',
  'Всё получится, если перестать спрашивать шар.',
  'Шар устал. Дайте ему отдохнуть.',
  'Да. И даже два раза.',
  'Не сейчас. Попробуйте, когда стемнеет.',
  'Скорее да, чем нет. Но кота всё равно покормите.',
  'Пустота не даёт ответов. Она даёт пространство.',
  'Спросите у другого шара. Этот занят.',
  'Безусловно. Вы же уже начали.'
];

function openBall() {
  let timer = 0;

  openApp({
    title: 'Магический шар',
    tagline: 'спросите что угодно',
    className: 'ball-app',
    body: `
      <p class="app-lede">Шар не всеведущ, но у него есть мнение. Иногда даже правильное.</p>
      <div class="ball-stage">
        <div class="magic-ball" id="magicBall"><span>8</span></div>
        <p class="ball-answer" id="ballAnswer">Задайте вопрос и нажмите «Спросить».</p>
      </div>
      <div class="ball-form">
        <input class="text-input" id="ballQuestion" type="text" maxlength="90" placeholder="Например: стоит ли мне это делать?" aria-label="Ваш вопрос">
        <button class="btn btn--primary" id="ballAsk" type="button">Спросить</button>
      </div>
      <p class="app-note">Шар не несёт ответственности за решения. Кот тоже.</p>
    `,
    cleanup: () => window.clearTimeout(timer),
    mount: (root) => {
      const input = $('#ballQuestion', root);
      const answer = $('#ballAnswer', root);
      const ball = $('#magicBall', root);
      const ask = $('#ballAsk', root);

      const askQuestion = () => {
        const question = input.value.trim();
        if (!question) {
          answer.textContent = 'Сначала задайте вопрос. Шар не умеет читать мысли.';
          input.focus();
          return;
        }

        window.clearTimeout(timer);
        ball.classList.remove('is-shaking');
        void ball.offsetWidth;
        ball.classList.add('is-shaking');
        answer.classList.remove('is-visible');
        answer.textContent = 'Шар думает…';

        timer = window.setTimeout(() => {
          answer.textContent = randomItem(BALL_ANSWERS);
          answer.classList.add('is-visible');
          if (state.sound) tone(300, 0, 0.12, 0.015);
        }, 760);
      };

      ask.addEventListener('click', askQuestion);
      input.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') askQuestion();
      });
      input.focus();
    }
  });
}

/* ---------- Таймер ---------- */

function openTimer() {
  let duration = 20;
  let remaining = duration;
  let timer = 0;
  let running = false;

  openApp({
    title: 'Тишина',
    tagline: '20 секунд ничего',
    className: 'timer-app',
    body: `
      <p class="app-lede">Ничего не делать — тоже навык. Проверьте его.</p>
      <div class="timer-stage">
        <div class="timer-ring" id="timerRing" style="--progress:1">
          <div class="timer-ring__inner">
            <span class="timer-time" id="timerTime">0:20</span>
            <span class="timer-phase" id="timerPhase">нажмите «старт»</span>
          </div>
        </div>
      </div>
      <div class="app-actions">
        <button class="btn btn--primary" id="timerStart" type="button">Старт</button>
        <button class="text-button" id="timerReset" type="button">Сброс</button>
      </div>
    `,
    cleanup: () => window.clearInterval(timer),
    mount: (root) => {
      const ring = $('#timerRing', root);
      const timeEl = $('#timerTime', root);
      const phase = $('#timerPhase', root);
      const start = $('#timerStart', root);
      const reset = $('#timerReset', root);

      const render = () => {
        timeEl.textContent = formatTime(remaining);
        ring.style.setProperty('--progress', String(remaining / duration));
        const elapsed = duration - remaining;
        phase.textContent = remaining <= 0 ? 'ничего не произошло' : Math.floor(elapsed / 4) % 2 === 0 ? 'вдох' : 'выдох';
      };

      const stop = () => {
        running = false;
        window.clearInterval(timer);
        start.textContent = 'Старт';
      };

      const tick = () => {
        remaining = Math.max(0, remaining - 0.1);
        render();
        if (remaining <= 0) {
          stop();
          phase.textContent = 'всё. можно ничего не делать';
          if (state.sound) {
            tone(523.25, 0, 0.2, 0.015);
            tone(783.99, 0.18, 0.3, 0.012);
          }
        }
      };

      start.addEventListener('click', () => {
        if (running) {
          stop();
          return;
        }
        if (remaining <= 0) remaining = duration;
        running = true;
        start.textContent = 'Пауза';
        window.clearInterval(timer);
        timer = window.setInterval(tick, 100);
      });

      reset.addEventListener('click', () => {
        stop();
        remaining = duration;
        render();
      });

      render();
    }
  });
}

/* ---------- Угадай число ---------- */

function openGuess() {
  let target = randomInt(1, 20);
  let attempts = 0;

  openApp({
    title: 'Угадай число',
    tagline: 'от 1 до 20',
    className: 'guess-app',
    body: `
      <p class="app-lede">Кот загадал число. Он не признается, но будет подсказывать.</p>
      <div class="number-grid" id="numberGrid">
        ${Array.from({ length: 20 }, (_, i) => `<button class="number-key" type="button" data-number="${i + 1}">${i + 1}</button>`).join('')}
      </div>
      <p class="guess-feedback" id="guessFeedback">Попыток: 0. Выбирайте.</p>
      <div class="app-actions">
        <button class="text-button" id="guessReset" type="button">Начать заново</button>
      </div>
    `,
    mount: (root) => {
      const grid = $('#numberGrid', root);
      const feedback = $('#guessFeedback', root);

      const reset = () => {
        target = randomInt(1, 20);
        attempts = 0;
        feedback.textContent = 'Попыток: 0. Выбирайте.';
        $$('.number-key', root).forEach((button) => {
          button.disabled = false;
          button.classList.remove('is-wrong', 'is-right');
        });
      };

      grid.addEventListener('click', (event) => {
        const button = event.target.closest('.number-key');
        if (!button || button.disabled) return;

        const value = Number(button.dataset.number);
        attempts += 1;

        if (value === target) {
          button.classList.add('is-right');
          $$('.number-key', root).forEach((item) => {
            item.disabled = true;
          });
          feedback.textContent = `Да! Это ${target}. Угадано с ${attempts}-й попытки. Кот впечатлён.`;
          if (state.sound) {
            tone(659.25, 0, 0.12, 0.018);
            tone(880, 0.1, 0.2, 0.014);
          }
        } else {
          button.classList.add('is-wrong');
          button.disabled = true;
          feedback.textContent = `${value} — ${value < target ? 'мало. Кот загадал больше.' : 'много. Кот загадал меньше.'} Попыток: ${attempts}.`;
          if (state.sound) tone(220, 0, 0.08, 0.012);
        }
      });

      $('#guessReset', root).addEventListener('click', reset);
    }
  });
}

/* ---------- Точки ---------- */

function spawnTrailDot(x, y) {
  const dot = document.createElement('span');
  dot.className = 'trail-dot';
  dot.style.left = `${x}px`;
  dot.style.top = `${y}px`;
  dot.style.setProperty('--dot-color', randomItem(['var(--accent)', 'var(--teal)', '#d7a33d']));
  dot.style.setProperty('--dot-size', `${randomInt(4, 10)}px`);
  document.body.appendChild(dot);
  window.setTimeout(() => dot.remove(), 850);
}

function toggleTrail() {
  if (state.trailActive) {
    state.trailActive = false;
    removeModeBadge('trail');
    window.clearTimeout(state.trailTimer);
    if (state.trailListener) {
      document.removeEventListener('pointermove', state.trailListener);
      document.removeEventListener('pointerdown', state.trailListener);
      state.trailListener = null;
    }
    showToast({ kicker: 'БН · наблюдение', title: 'Точки закончились', text: 'След исчез. Как и всё остальное.', count: 'секрет сработал' });
    return;
  }

  state.trailActive = true;
  addModeBadge('trail', 'точки · выключить', toggleTrail);

  let last = 0;
  state.trailListener = (event) => {
    const now = performance.now();
    if (now - last < 28) return;
    last = now;
    if (event.type === 'pointerdown') {
      for (let i = 0; i < 3; i += 1) {
        spawnTrailDot(event.clientX + randomInt(-10, 10), event.clientY + randomInt(-10, 10));
      }
    } else {
      spawnTrailDot(event.clientX, event.clientY);
    }
  };

  document.addEventListener('pointermove', state.trailListener, { passive: true });
  document.addEventListener('pointerdown', state.trailListener, { passive: true });

  showToast({ kicker: 'БН · наблюдение', title: 'Точки', text: 'Теперь за курсором остаётся след. Нажмите на точку, чтобы выключить.', count: 'секрет сработал' });

  window.clearTimeout(state.trailTimer);
  state.trailTimer = window.setTimeout(() => {
    if (state.trailActive) toggleTrail();
  }, 12000);
}

/* ---------- Табличка ---------- */

function flipSign() {
  const isTruth = !lede.classList.contains('is-truth');
  lede.classList.toggle('is-truth', isTruth);
  lieWord.textContent = isTruth ? 'не врёт' : 'врёт';
  ledeSmall.textContent = isTruth ? 'Здесь есть всё. Абсолютно всё.' : 'Тут нечего искать. Совсем.';

  showToast({
    kicker: 'БН · табличка',
    title: isTruth ? 'Табличка призналась' : 'Табличка снова врёт',
    text: isTruth ? 'Оказывается, здесь действительно что-то есть. Кто бы мог подумать.' : 'Вернули как было. Так спокойнее.',
    count: 'секрет сработал'
  });

  if (state.sound) tone(isTruth ? 740 : 440, 0, 0.08, 0.012);
}

/* ---------- Испытание счётчика ---------- */

function openClicker() {
  let running = false;
  let clicks = 0;
  let remaining = 5;
  let interval = 0;
  let timeout = 0;
  const goal = 20;

  openApp({
    title: 'Счётчик',
    tagline: '20 нажатий за 5 секунд',
    className: 'clicker-app',
    body: `
      <p class="app-lede">Счётчик считает всё. Даже то, чего нет. Помогите ему.</p>
      <div class="clicker-hud">
        <span>нажатий: <strong id="clickerCount">0</strong> / ${goal}</span>
        <span>время: <strong id="clickerTime">5.0</strong></span>
      </div>
      <div class="clicker-stage">
        <button class="clicker-button" id="clickerButton" type="button">нажимай</button>
      </div>
      <p class="clicker-result" id="clickerResult">Нажмите «Старт» и успейте 20 раз.</p>
      <div class="app-actions">
        <button class="btn btn--primary" id="clickerStart" type="button">Старт</button>
      </div>
    `,
    cleanup: () => {
      window.clearInterval(interval);
      window.clearTimeout(timeout);
    },
    mount: (root) => {
      const count = $('#clickerCount', root);
      const time = $('#clickerTime', root);
      const button = $('#clickerButton', root);
      const result = $('#clickerResult', root);
      const start = $('#clickerStart', root);

      const finish = () => {
        running = false;
        window.clearInterval(interval);
        button.disabled = true;
        start.disabled = false;
        start.textContent = 'Ещё раз';
        result.textContent = clicks >= goal
          ? `Готово: ${clicks} нажатий. Счётчик доволен.`
          : `Только ${clicks} из ${goal}. Счётчик немного разочарован.`;
        if (state.sound) tone(clicks >= goal ? 880 : 220, 0, 0.2, 0.018);
      };

      const begin = () => {
        running = true;
        clicks = 0;
        remaining = 5;
        count.textContent = '0';
        time.textContent = '5.0';
        button.disabled = false;
        result.textContent = 'Давайте. Счётчик верит в вас.';
        start.disabled = true;

        window.clearInterval(interval);
        interval = window.setInterval(() => {
          remaining = Math.max(0, remaining - 0.1);
          time.textContent = remaining.toFixed(1);
          if (remaining <= 0) finish();
        }, 100);
      };

      button.addEventListener('click', () => {
        if (!running) return;
        clicks += 1;
        count.textContent = String(clicks);
        if (state.sound) tone(520 + (clicks % 8) * 40, 0, 0.025, 0.006);
        if (clicks >= goal) finish();
      });

      start.addEventListener('click', begin);
    }
  });
}

/* ---------- Проценты ---------- */

function openStats() {
  let bars = [];

  openApp({
    title: 'Статистика пустоты',
    tagline: 'научный подход',
    className: 'stats-app',
    body: `
      <p class="app-lede">Мы измерили пустоту. Погрешность — примерно всё.</p>
      <div class="stat-bars" id="statBars"></div>
      <div class="app-actions">
        <button class="btn btn--primary" id="statsRecalc" type="button">Пересчитать</button>
      </div>
      <p class="app-note" id="statsNote">Найдено ${state.found.size} из ${TOTAL} секретов. Остальное — воздух.</p>
    `,
    mount: (root) => {
      const container = $('#statBars', root);
      const note = $('#statsNote', root);

      const render = () => {
        const raw = Array.from({ length: 4 }, () => 4 + Math.random() * 30);
        const rawTotal = raw.reduce((sum, value) => sum + value, 0);
        const values = raw.map((value) => Math.round((value / rawTotal) * 100));
        let overflow = values[0] + values[1] + values[2] + values[3] - 100;
        values[3] -= overflow;
        if (values[3] < 0) {
          values[2] = Math.max(0, values[2] + values[3]);
          values[3] = 0;
        }

        bars = [
          { label: 'воздух', value: values[0], color: 'var(--accent)' },
          { label: 'коты', value: values[1], color: 'var(--teal)' },
          { label: 'пыль', value: values[2], color: '#d7a33d' },
          { label: 'неизвестно', value: values[3], color: '#8e8173' }
        ];

        container.innerHTML = bars
          .map(
            (bar) => `
              <div class="stat-row">
                <span class="stat-label">${bar.label}</span>
                <span class="stat-track"><span class="stat-fill" style="--value:0;background:${bar.color}"></span></span>
                <span class="stat-value">${bar.value}%</span>
              </div>
            `
          )
          .join('');

        requestAnimationFrame(() => {
          $$('.stat-fill', container).forEach((fill, index) => {
            fill.style.setProperty('--value', bars[index].value);
          });
        });
      };

      const recalc = () => {
        render();
        note.textContent = `Найдено ${state.found.size} из ${TOTAL} секретов. Остальное — воздух.`;
        if (state.sound) tone(420, 0, 0.06, 0.01);
      };

      render();
      $('#statsRecalc', root).addEventListener('click', recalc);
    }
  });
}

/* ---------- Звезда ---------- */

function openStar() {
  openApp({
    title: 'Звезда',
    tagline: 'настоящее небо',
    className: 'star-app',
    body: `
      <p class="app-lede">Даже в пустоте есть звёзды. Вот одна из них — и ещё несколько тысяч.</p>
      <div class="star-stage">
        <canvas id="starCanvas" aria-label="Звёздное небо"></canvas>
        <span class="star-stage__label">водите мышью по небу</span>
      </div>
      <div class="app-actions">
        <a class="btn btn--primary" href="https://stellarium-web.org/" target="_blank" rel="noopener noreferrer">Открыть всё небо ↗</a>
        <a class="btn btn--ghost" href="https://apod.nasa.gov/apod/astropix.html" target="_blank" rel="noopener noreferrer">Картинка дня NASA ↗</a>
      </div>
    `,
    mount: (root) => {
      const canvas = $('#starCanvas', root);
      const { ctx, width, height } = setupCanvas(canvas, 900, 420);
      const stars = Array.from({ length: 180 }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.8 + 0.4,
        phase: Math.random() * Math.PI * 2,
        depth: Math.random() * 0.8 + 0.2
      }));
      let offsetX = 0;
      let offsetY = 0;
      let frame = 0;
      let running = true;

      const draw = (time) => {
        if (!running) return;
        ctx.clearRect(0, 0, width, height);
        ctx.fillStyle = '#0d0c0b';
        ctx.fillRect(0, 0, width, height);

        stars.forEach((star) => {
          const alpha = 0.35 + Math.sin(time / 900 + star.phase) * 0.3;
          ctx.globalAlpha = Math.max(0.05, alpha);
          ctx.fillStyle = '#fff7df';
          ctx.beginPath();
          ctx.arc(star.x + offsetX * star.depth, star.y + offsetY * star.depth, star.r, 0, Math.PI * 2);
          ctx.fill();
        });

        ctx.globalAlpha = 1;
        frame = requestAnimationFrame(draw);
      };

      const move = (event) => {
        const rect = canvas.getBoundingClientRect();
        offsetX = ((event.clientX - rect.left) / rect.width - 0.5) * -30;
        offsetY = ((event.clientY - rect.top) / rect.height - 0.5) * -20;
      };

      canvas.addEventListener('pointermove', move);

      frame = requestAnimationFrame(draw);

      return () => {
        running = false;
        cancelAnimationFrame(frame);
      };
    }
  });
}

/* ---------- Комната с фонариком ---------- */

function openRoom() {
  openApp({
    title: 'Комната ничего',
    tagline: 'фонарик',
    className: 'room-app',
    body: `
      <p class="app-lede">Внутри нет ничего. Но если посветить, кое-что может найтись.</p>
      <div class="room-scene" id="roomScene">
        <img class="room-scene__cat" src="${CATS[0].img}" alt="Кот в тёмной комнате">
        <div class="room-scene__dark" id="roomDark"></div>
        <span class="room-scene__hint">водите фонариком</span>
      </div>
      <p class="app-note">Комната пуста. Кот об этом не знает.</p>
    `,
    mount: (root) => {
      const scene = $('#roomScene', root);
      if (!scene) return;

      const move = (event) => {
        const rect = scene.getBoundingClientRect();
        const x = Math.max(0, Math.min(rect.width, event.clientX - rect.left));
        const y = Math.max(0, Math.min(rect.height, event.clientY - rect.top));
        scene.style.setProperty('--lx', `${x}px`);
        scene.style.setProperty('--ly', `${y}px`);
      };

      const init = () => {
        scene.style.setProperty('--lx', '50%');
        scene.style.setProperty('--ly', '50%');
      };

      scene.addEventListener('pointermove', move);
      scene.addEventListener('pointerdown', move);
      init();
    }
  });
}

/* ---------- Ночь ---------- */

function toggleNight() {
  const isNight = !document.body.classList.contains('night');
  applyTheme(isNight ? 'night' : 'warm');

  if (isNight) {
    removeModeBadge('soft');
    showToast({ kicker: 'БН · режим', title: 'Ночной режим', text: 'Теперь тут темно. Ничего не видно, но оно всё ещё тут.', count: 'секрет сработал' });
    if (state.sound) tone(196, 0, 0.16, 0.014);
  } else {
    showToast({ kicker: 'БН · режим', title: 'Свет включён', text: 'Ничего снова видно. Оно и не пряталось.', count: 'секрет сработал' });
    if (state.sound) tone(523.25, 0, 0.12, 0.014);
  }
}

/* ---------- Чёрная дыра ---------- */

function runBlackHole() {
  if (reduceMotion) {
    showToast({ kicker: 'пустота', title: 'Пустота открылась', text: 'Вы потрогали её пять раз. Она ответила.', count: 'секрет сработал' });
    return;
  }

  if (document.querySelector('.black-hole-layer')) return;

  state.busyEffects += 1;

  const layer = document.createElement('div');
  layer.className = 'black-hole-layer';
  layer.innerHTML = '<canvas></canvas><span class="black-hole-label">ничего</span><span class="black-hole-case">БН · 000-Н · протокол 0</span>';
  document.body.appendChild(layer);
  document.body.classList.add('void-shake');

  const canvas = layer.querySelector('canvas');
  const { ctx, width, height } = setupCanvas(canvas, window.innerWidth, window.innerHeight);
  const cx = width / 2;
  const cy = height / 2;
  const particles = Array.from({ length: 220 }, () => {
    const angle = Math.random() * Math.PI * 2;
    const radius = 120 + Math.random() * Math.max(width, height) * 0.75;
    return {
      angle,
      radius,
      speed: 0.008 + Math.random() * 0.025,
      size: 0.6 + Math.random() * 2.2,
      color: Math.random() > 0.35 ? '223, 84, 39' : '242, 237, 228'
    };
  });

  const started = performance.now();
  let frame = 0;
  let running = true;

  const draw = (time) => {
    if (!running) return;
    const elapsed = (time - started) / 1000;
    ctx.fillStyle = 'rgba(10, 9, 7, 0.18)';
    ctx.fillRect(0, 0, width, height);

    const core = 30 + Math.min(1, elapsed / 1.6) * 40;
    const glow = ctx.createRadialGradient(cx, cy, core * 0.4, cx, cy, core * 5);
    glow.addColorStop(0, 'rgba(255, 122, 71, .35)');
    glow.addColorStop(0.4, 'rgba(223, 84, 39, .12)');
    glow.addColorStop(1, 'rgba(10, 9, 7, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, width, height);

    particles.forEach((particle) => {
      particle.angle += particle.speed;
      particle.radius *= 0.992;
      if (particle.radius < 34) particle.radius = 34;

      const squash = 0.82;
      const x = cx + Math.cos(particle.angle) * particle.radius;
      const y = cy + Math.sin(particle.angle) * particle.radius * squash;

      ctx.beginPath();
      ctx.fillStyle = `rgba(${particle.color}, ${0.3 + Math.min(0.7, elapsed / 4)})`;
      ctx.arc(x, y, particle.size, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.beginPath();
    ctx.fillStyle = '#050403';
    ctx.arc(cx, cy, core, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.strokeStyle = 'rgba(255, 122, 71, .5)';
    ctx.lineWidth = 1;
    ctx.arc(cx, cy, core + 7, 0, Math.PI * 2);
    ctx.stroke();

    frame = requestAnimationFrame(draw);
  };

  frame = requestAnimationFrame(draw);
  document.body.classList.add('void-shake');
  if (state.sound) {
    tone(80, 0, 1.4, 0.02, 'sawtooth');
    tone(55, 0.4, 2.4, 0.012, 'sine');
  }

  window.setTimeout(() => {
    running = false;
    cancelAnimationFrame(frame);
    document.body.classList.remove('void-shake');
    layer.classList.add('is-closing');
    window.setTimeout(() => {
      layer.remove();
      state.busyEffects = Math.max(0, state.busyEffects - 1);
      maybeOpenFinal();
    }, 700);
  }, 4100);
}

/* ---------- Котопад ---------- */

function catRain() {
  if (reduceMotion) return;

  state.busyEffects += 1;

  const layer = document.createElement('div');
  layer.className = 'cat-rain';
  layer.setAttribute('aria-hidden', 'true');

  for (let i = 0; i < 14; i += 1) {
    const cat = CATS[i % CATS.length];
    const card = document.createElement('div');
    const size = randomInt(54, 100);
    card.className = 'falling-cat';
    card.style.left = `${Math.random() * 92}vw`;
    card.style.width = `${size}px`;
    card.style.setProperty('--fall-duration', `${3.6 + Math.random() * 2.4}s`);
    card.style.setProperty('--fall-delay', `${Math.random() * 1.4}s`);
    card.style.setProperty('--fall-rotate', `${-25 + Math.random() * 50}deg`);
    card.style.setProperty('--fall-drift', `${-60 + Math.random() * 120}px`);
    card.innerHTML = `<img src="${cat.img}" alt=""><span>${cat.name}</span>`;
    layer.appendChild(card);
  }

  document.body.appendChild(layer);
  if (state.sound) {
    tone(523.25, 0, 0.08, 0.015);
    tone(659.25, 0.09, 0.08, 0.015);
    tone(783.99, 0.18, 0.12, 0.015);
  }

  window.setTimeout(() => {
    layer.classList.add('is-closing');
    window.setTimeout(() => {
      layer.remove();
      state.busyEffects = Math.max(0, state.busyEffects - 1);
      maybeOpenFinal();
    }, 600);
  }, 4200);
}

/* ==================================================================
   Реестр действий
================================================================== */

const ACTIONS = {
  clock: openClock,
  portal: openPortal,
  weather: openWeather,
  fate: openFate,
  soft: toggleSoft,
  theme: openTheme,
  game: openPawGame,
  draw: openDraw,
  facts: openFacts,
  map: openMap,
  orbit: openOrbit,
  mirror: startMirror,
  ball: openBall,
  timer: openTimer,
  guess: openGuess,
  trail: toggleTrail,
  sign: flipSign,
  clicker: openClicker,
  stats: openStats,
  star: openStar,
  cat: (secret) => {
    const cat = CATS.find((item) => item.num === secret.cat);
    if (cat) openCatModal(cat);
  },
  audio: openAudioModal,
  room: openRoom,
  night: toggleNight,
  void: runBlackHole,
  typed: catRain
};

/* ==================================================================
   Запуск секрета
================================================================== */

function triggerSecret(id, sourceElement = null) {
  const secret = SECRETS[id];
  if (!secret) return false;

  const isNew = !state.found.has(id);

  if (isNew) {
    state.found.add(id);
    if (sourceElement) sourceElement.classList.add('found');
    if (id === 'typed') $$('[data-secret="typed"]').forEach((element) => element.classList.add('found'));
    updateHud();
    if (state.sound) playFindSound();
    if (secret.cat) revealCat(secret.cat);
    if (sourceElement && !reduceMotion) sparkle(sourceElement);
    if (hintedElement && sourceElement === hintedElement) clearHint();
  }

  const action = ACTIONS[secret.action];
  state.activeSecret = id;
  if (action) {
    try {
      action(secret, sourceElement);
    } catch (error) {
      console.error(error);
      showToast({ kicker: 'ой', title: 'Секрет сломался', text: 'Но он всё равно считается найденным. Попробуйте ещё раз.', count: `${state.found.size} / ${TOTAL}` });
    }
  }

  if (isNew && state.found.size === TOTAL) {
    state.pendingFinal = true;
    maybeOpenFinal();
  }

  return isNew;
}

/* ==================================================================
   Финал
================================================================== */

function buildConfetti() {
  if (reduceMotion) return;

  finalConfetti.innerHTML = '';
  const symbols = ['✦', '·', '●', '✧', '◆'];
  const pieces = 74;

  for (let i = 0; i < pieces; i += 1) {
    const piece = document.createElement('span');
    const isPaw = i % 9 === 0;
    piece.className = `confetti${i % 4 === 0 ? ' confetti--star' : ''}`;
    piece.textContent = isPaw ? '🐾' : symbols[i % symbols.length];
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.setProperty('--size', `${isPaw ? 14 + Math.random() * 10 : 6 + Math.random() * 14}px`);
    piece.style.setProperty('--duration', `${4.5 + Math.random() * 4}s`);
    piece.style.setProperty('--delay', `${Math.random() * 2.8}s`);
    piece.style.setProperty('--drift', `${-90 + Math.random() * 180}px`);
    piece.style.setProperty('--spin', `${-540 + Math.random() * 1080}deg`);
    finalConfetti.appendChild(piece);
  }

  window.setTimeout(() => {
    finalConfetti.innerHTML = '';
  }, 11500);
}

function openFinal() {
  if (state.finalOpen) return;
  if (state.modalOpen || state.busyEffects > 0) {
    state.pendingFinal = true;
    return;
  }

  state.pendingFinal = false;
  state.finalOpen = true;
  window.clearTimeout(finalTimer);

  window.clearTimeout(toastTimer);
  toast.classList.remove('is-visible');
  secretAudio.pause();

  final.classList.add('is-open');
  final.setAttribute('aria-hidden', 'false');
  document.body.classList.add('is-locked');
  final.scrollTop = 0;

  playFinalSound();
  buildConfetti();

  window.setTimeout(() => {
    const stayButton = $('#stayBtn');
    if (stayButton) stayButton.focus({ preventScroll: true });
  }, 420);
}

function maybeOpenFinal() {
  if (!state.pendingFinal || state.modalOpen || state.finalOpen || state.busyEffects > 0) return;

  state.pendingFinal = false;
  window.clearTimeout(finalTimer);

  finalTimer = window.setTimeout(() => {
    if (state.modalOpen || state.busyEffects > 0) {
      state.pendingFinal = true;
      return;
    }
    openFinal();
  }, 1000);
}

function closeFinal() {
  if (!state.finalOpen) return;

  state.finalOpen = false;
  final.classList.remove('is-open');
  final.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('is-locked');

  showToast({
    kicker: 'пустота',
    title: 'Вы всё ещё здесь',
    text: 'Коты не против. Здесь и правда есть всё, что нужно.',
    count: `${TOTAL} / ${TOTAL}`,
    duration: 5200
  });

  window.setTimeout(() => counterBtn.focus({ preventScroll: true }), 80);
}

/* ==================================================================
   Эффекты
================================================================== */

function sparkle(element) {
  if (reduceMotion) return;

  const rect = element.getBoundingClientRect();
  if (!rect.width || !rect.height) return;

  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  const glyphs = ['✦', '·', '✧', '●'];

  for (let i = 0; i < 5; i += 1) {
    const particle = document.createElement('span');
    particle.className = 'fly';
    particle.textContent = glyphs[i % glyphs.length];
    particle.style.left = `${centerX + (Math.random() - 0.5) * rect.width * 0.55}px`;
    particle.style.top = `${centerY + (Math.random() - 0.5) * rect.height * 0.45}px`;
    particle.style.fontSize = `${8 + Math.random() * 10}px`;
    particle.style.color = i % 2 === 0 ? 'var(--accent)' : 'var(--teal)';
    particle.style.setProperty('--dx', `${-45 + Math.random() * 90}px`);
    particle.style.setProperty('--dy', `${-45 - Math.random() * 70}px`);
    particle.style.setProperty('--spin', `${-90 + Math.random() * 180}deg`);
    document.body.appendChild(particle);
    window.setTimeout(() => particle.remove(), 1000);
  }
}

function ripple(x, y) {
  if (reduceMotion) return;

  const ring = document.createElement('span');
  ring.className = 'ripple';
  ring.style.left = `${x}px`;
  ring.style.top = `${y}px`;
  document.body.appendChild(ring);
  window.setTimeout(() => ring.remove(), 850);
}

function createStars() {
  const sky = $('#nightSky');
  if (!sky) return;

  const fragment = document.createDocumentFragment();

  for (let i = 0; i < 58; i += 1) {
    const star = document.createElement('i');
    const size = 1 + Math.random() * 1.8;
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.opacity = `${0.18 + Math.random() * 0.65}`;
    star.style.animationDelay = `${-Math.random() * 5}s`;
    star.style.animationDuration = `${3 + Math.random() * 4}s`;
    fragment.appendChild(star);
  }

  sky.appendChild(fragment);
}

/* ==================================================================
   События
================================================================== */

document.addEventListener('click', (event) => {
  if (state.modalOpen || state.finalOpen) return;

  const secretElement = event.target.closest('[data-secret]');

  if (secretElement) {
    triggerSecret(secretElement.dataset.secret, secretElement);
    return;
  }

  if (event.target.closest('button, a, input, textarea, select, [role="button"], .modal, .final, .mode-bar')) {
    return;
  }

  ripple(event.clientX, event.clientY);

  state.emptyClicks += 1;
  if (state.emptyClicks === 5) {
    triggerSecret('void');
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    if (state.modalOpen) {
      closeModal();
      return;
    }
    if (state.finalOpen) {
      closeFinal();
      return;
    }
  }

  if (event.key === 'Tab') {
    if (state.modalOpen) {
      trapFocus(modal, event);
      return;
    }
    if (state.finalOpen) {
      trapFocus(final, event);
      return;
    }
  }

  if (state.modalOpen || state.finalOpen) return;
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  if (typeof event.key !== 'string' || event.key.length !== 1) return;

  state.typed = `${state.typed}${event.key.toLowerCase()}`.slice(-16);

  if (/(кот|kot|cat)/.test(state.typed)) {
    state.typed = '';
    triggerSecret('typed');
  }
});

function trapFocus(container, event) {
  const focusable = $$(
    'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
    container
  ).filter((element) => element.getClientRects().length > 0);

  if (!focusable.length) return;

  const first = focusable[0];
  const last = focusable[focusable.length - 1];

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

modal.addEventListener('click', (event) => {
  if (event.target.closest('[data-close-modal]')) {
    closeModal();
  }
});

hintBtn.addEventListener('click', showHint);

archiveBtn.addEventListener('click', openArchive);

soundBtn.addEventListener('click', () => {
  setSound(!state.sound, { chime: true });
});

$('#againBtn').addEventListener('click', () => {
  secretAudio.pause();
  window.location.reload();
});

$('#stayBtn').addEventListener('click', closeFinal);

secretAudio.addEventListener('loadedmetadata', updateAudioUi);
secretAudio.addEventListener('play', updateAudioUi);
secretAudio.addEventListener('pause', updateAudioUi);
secretAudio.addEventListener('ended', updateAudioUi);
secretAudio.addEventListener('timeupdate', updateAudioUi);

if (window.matchMedia('(pointer: fine)').matches && !reduceMotion) {
  window.addEventListener(
    'pointermove',
    (event) => {
      const x = event.clientX / window.innerWidth - 0.5;
      const y = event.clientY / window.innerHeight - 0.5;
      document.documentElement.style.setProperty('--mx', x.toFixed(3));
      document.documentElement.style.setProperty('--my', y.toFixed(3));
    },
    { passive: true }
  );
}

window.setInterval(() => {
  if (state.modalOpen || state.finalOpen || document.hidden) return;

  const remaining = SHIMMER_ORDER.filter((id) => !state.found.has(id));
  if (!remaining.length) return;

  const id = remaining[Math.floor(Math.random() * remaining.length)];
  const element = document.querySelector(`[data-secret="${id}"]`);

  if (!element) return;

  element.classList.add('is-shimmer');
  window.setTimeout(() => element.classList.remove('is-shimmer'), 1700);
}, 7600);

/* ==================================================================
   Старт
================================================================== */

createStars();
updateHud();
updateThemeChrome();
setSound(true);
updateAudioUi();

$$('[data-final-cat]').forEach((image) => {
  const cat = CATS.find((item) => item.num === Number(image.dataset.finalCat));
  if (cat) image.src = cat.img;
});

console.info(
  '%cБН · 000-Н%c\nЕсли вы это читаете, вы уже часть дела.\nНичего не происходит без нас.',
  'color:#df5427;font-family:monospace;font-size:13px;font-weight:bold;',
  'color:#7d6a63;font-family:monospace;font-size:11px;line-height:1.5;'
);
