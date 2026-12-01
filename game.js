'use strict';

const words = [
  'LU-NA', 'MA-NO', 'SO-LE', 'PE-RA', 'NA-SO', 'ME-LA', 'RA-NA', 'PI-RA-TA',
  'MA-RE', 'TO-PO', 'PA-NE', 'RA-MO', 'TA-NA', 'RA-PA', 'PI-NO', 'PE-LO',
  'TI-MO-NE', 'LI-MO-NE', 'MA-TI-TA', 'PA-TA-TA', 'A-PE', 'PU-MA', 'MO-NE-TA', 'SE-ME',
  'TE-LA', 'A-LA', 'U-NO', 'RE-MO', 'A-MO', 'A-RA', 'I-RA', 'O-RA',
  'O-RO', 'I-SO-LA', 'LA-MA', 'LA-NA', 'LA-TO', 'LI-MA', 'LI-RA', 'LU-ME',
  'MA-LE', 'ME-LO', 'ME-TA', 'MI-MO', 'MI-RA', 'MI-TO', 'MO-LO', 'MO-RA',
  'MO-TO', 'MU-LO', 'MU-RO', 'NE-RO', 'NO-ME', 'NO-TA', 'PA-LO', 'PE-PE',
  'PE-SO', 'PE-TO', 'PI-LA', 'PI-PA', 'PO-LO', 'RE-TE', 'RI-MA', 'RI-SA',
  'RI-SO', 'RO-SA', 'SA-LA', 'SA-LE', 'SE-RA', 'SE-TA', 'SI-TO', 'SU-MO',
  'TE-MA', 'TI-RO', 'TO-NO', 'TO-RO', 'TU-TA', 'A-MA-RE', 'A-RE-NA', 'A-RI-A',
  'A-SI-NO', 'A-TO-MO', 'E-RE-MO', 'LA-MI-NA', 'LI-MA-RE', 'LU-NA-RE', 'MA-LA-TA', 'MA-LA-TO',
  'MA-NI-NA', 'MA-RE-A', 'MA-RI-NA', 'MA-RI-NO', 'ME-TA-NO', 'MI-NU-TO', 'MI-RI-NO', 'MO-TO-RE',
  'MU-LI-NO', 'MU-RA-LE', 'NU-ME-RO', 'O-LI-O', 'O-PE-RA', 'O-RA-RI', 'PA-LA-TO', 'PA-NA-RE',
  'PA-NI-NO', 'PA-RA-TA', 'PA-TA-TE', 'PA-U-RA', 'PE-LA-RE', 'PE-SA-RE', 'PI-NE-TA', 'PI-RA-TI',
  'PO-LA-RE', 'PO-TA-RE', 'PU-LI-RE', 'PU-LI-TO', 'RE-MA-RE', 'RI-PE-TE', 'RI-SA-TA', 'RI-SA-TE',
  'RI-SA-LE', 'RO-SE-TO', 'RO-TE-A', 'RU-MO-RE', 'SA-LA-RE', 'SA-LA-TA', 'SA-LA-TO', 'SA-LI-RE',
  'SA-LU-TA', 'SA-LU-TE', 'SA-PO-NE', 'SA-PO-RE', 'SE-RA-TA', 'SE-RE-NA', 'SE-RE-NO', 'SO-LA-RE',
  'SU-PE-RA', 'TE-NE-RE', 'TE-NE-RO', 'TE-SO-RO', 'TI-RA-RE', 'TO-PI-NO', 'U-MA-NO', 'U-NI-RE',
  'U-RA-NO', 'U-SA-RE', 'U-TI-LE', 'SA-LA-ME', 'PE-LO-SO', 'PA-PI-RO', 'PA-LA', 'PE-NA',
  'PO-SA', 'LI-MI-TE', 'MI-NU-TI', 'BA-NA-NA', 'BA-NA-NE', 'BA-RE-NA', 'BA-RA-RE', 'BA-SA-LE',
  'BA-SA-RE', 'BA-TA-TA', 'BE-NE', 'BE-RE', 'BI-BI-TA', 'BI-BI-TE', 'BO-A', 'BO-LE-TO',
  'BO-LO', 'BU-TA-NO', 'BU-LI-NO', 'A-BI-TO', 'A-BI-TA', 'A-BA-TE', 'SA-BA-TO', 'SU-BI-TO',
  'SU-BI-RE', 'RU-BA-RE', 'RU-BA-TO', 'TA-BA-RO', 'LO-BO', 'LO-BI', 'LI-BA-RE', 'RU-BI-NO',
  'RU-BA', 'A-BI-TI', 'PA-RA-RE', 'PA-RE-RE', 'PA-RE-TE', 'MO-RA-LE', 'MO-LE', 'TA-LA-RE',
  'TA-TA', 'TO-TA-LE', 'RA-NE', 'RA-MI', 'RO-SE', 'SE-MI', 'SE-PA-RA', 'SE-RA-TE',
  'SE-TE', 'SA-LI-TA', 'SA-LI-TE', 'SA-LU-TO', 'SA-LU-TI', 'SA-LA-MI', 'SA-PO-NI', 'MA-TI-TE',
  'LI-MO-NI', 'PA-NI-NI', 'MO-NE-TE', 'MA-NI', 'ME-LE', 'PE-RE', 'NA-SI', 'PI-NI',
  'TO-PI', 'TE-LE', 'A-SI-NI', 'U-MA-NI', 'A-RE-NE', 'O-PE-RE', 'MI-RA-RE', 'MI-RA-TA',
  'MI-RA-TO', 'MI-NA', 'MI-NE', 'MI-SU-RA', 'MU-LI-NI', 'MU-RA', 'MU-RI', 'MO-TO-RI',
  'PA-RE', 'TI-RA', 'TE-MI', 'TE-ME-RE', 'TE-SO-RI', 'PO-TA-TO', 'PU-LI-TA', 'PU-LI-TI',
  'RE-MA', 'RE-MI', 'RI-PE-TA', 'RI-SA-LI', 'NO-TE', 'NO-TA-RE', 'U-SA-TA', 'U-SA-TO',
  'U-SO', 'U-SI', 'U-TI-LI', 'A-MA-TI', 'A-MA-TA', 'A-MA-TO', 'A-MA-TE', 'O-SA-RE',
].map(word => [word]);
const pictureSheets = [
  {
    file: 'parole-1.webp', columns: 5, rows: 4, cards: {
      'BA-NA-NA': [0, 'Una banana gialla'],
      'BE-RE': [7, 'Un bambino beve da un bicchiere'],
      'SA-LU-TA': [8, 'Una persona saluta con la mano'],
      'SA-LU-TO': [8, 'Una persona saluta con la mano'],
      'LU-NA': [10, 'Luna nel cielo notturno'],
      'RA-NA': [11, 'Una rana verde'],
      'ME-LA': [12, 'Una mela rossa'],
      'PE-RA': [13, 'Una pera verde'],
      'TO-PO': [14, 'Un piccolo topo'],
      'TO-PI-NO': [14, 'Un piccolo topo'],
      'A-PE': [15, 'Un’ape'],
      'LI-MO-NE': [16, 'Un limone giallo'],
      'PA-NE': [17, 'Pane appena sfornato'],
      'SA-PO-NE': [18, 'Una saponetta'],
      'MA-TI-TA': [19, 'Una matita di legno']
    }
  },
  {
    file: 'parole-2.webp', columns: 4, rows: 4, cards: {
      'RE-MO': [1, 'Un remo di legno'],
      'A-SI-NO': [2, 'Un asino'],
      'PA-LA': [3, 'Una pala'],
      'RA-PA': [7, 'Una rapa bianca e viola'],
      'TE-LA': [9, 'Un pezzo di tela intrecciata'],
      'MO-NE-TA': [11, 'Una moneta dorata'],
      'MU-LI-NO': [13, 'Un mulino a vento'],
      'PI-LA': [14, 'Una pila'],
      'PI-NO': [15, 'Un pino']
    }
  },
  {
    file: 'parole-3.webp', columns: 4, rows: 4, cards: {
      'BI-BI-TA': [0, 'Un bicchiere con una bibita arancione'],
      'BO-A': [1, 'Un serpente boa'],
      'BA-NA-NE': [2, 'Un casco di banane'],
      'RU-BI-NO': [3, 'Un rubino rosso'],
      'NA-SO': [4, 'Un naso'],
      'MA-NO': [5, 'Una mano aperta'],
      'MA-RE': [6, 'Il mare con le onde'],
      'SO-LE': [7, 'Il sole nel cielo'],
      'PA-TA-TE': [8, 'Tre patate'],
      'I-SO-LA': [9, 'Un’isola con le palme'],
      'RO-SA': [10, 'Una rosa rosa'],
      'BA-TA-TA': [11, 'Una patata dolce a polpa arancione'],
      'RI-SO': [12, 'Una ciotola di riso'],
      'PA-NI-NO': [14, 'Un panino con il formaggio']
    }
  }
];
const illustratedWords = new Set(pictureSheets.flatMap(sheet => Object.keys(sheet.cards)));
const syllables = [...'AEIOU', ...[...'BMNSTPRL'].flatMap(letter => [...'AEIOU'].map(vowel => letter + vowel))];
const modes = {
  build: ['Metti in ordine le sillabe', 'Ascolta la parola. Tocca le sillabe nell’ordine giusto.'],
  write: ['Scrivi la parola', 'Ascolta, ripeti a voce alta e scrivi la parola tutta unita.'],
  listen: ['Quale parola hai sentito?', 'Ascolta e ripeti a voce alta. Poi scegli la parola giusta.']
};
const roundSize = 8;
const levels = [
  { id: 'two', title: 'Due sillabe', mode: 'build', sticker: '🐝', name: 'Ape' },
  { id: 'three', title: 'Tre sillabe', mode: 'build', sticker: '🐸', name: 'Rana' },
  { id: 'dictation', title: 'Piccolo dettato', mode: 'write', sticker: '🏅', name: 'Medaglia' },
  { id: 'colors', title: 'Colori in inglese', mode: 'colors', sticker: '🌈', name: 'Arcobaleno' }
];
const colors = [
  ['RED', '#d72e3d', 'rosso'], ['BLUE', '#2268da', 'blu'],
  ['YELLOW', '#ffdb3d', 'giallo'], ['GREEN', '#188345', 'verde'],
  ['ORANGE', '#f68728', 'arancione'], ['PURPLE', '#813eb6', 'viola']
];
const storageKey = 'sillabe-in-gioco-progress-v1';
const twoSyllables = words.filter(([word]) => word.split('-').length === 2);
const threeSyllables = words.filter(([word]) => word.split('-').length === 3);
const $ = id => document.getElementById(id);
const modeButtons = [...document.querySelectorAll('[data-mode]')];
let mode = 'build';
let level = 0;
let unlocked = 0;
let drawnWords = [];
let deck = [];
let turn = 0;
let total = 0;
let solved = false;
let selected = [];
let tiles = [];
let audioRun = 0;
const speech = window.speechSynthesis;

function shuffle(values) {
  const copy = [...values];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function stopAudio() {
  audioRun++;
  speech?.cancel();
  $('audioStatus').hidden = true;
  $('audioWord').hidden = true;
}

function play(parts, language = 'it') {
  stopAudio();
  const run = audioRun;
  const unavailable = () => {
    if (run !== audioRun) return;
    $('audioStatus').textContent = language === 'en'
      ? 'La voce inglese non è disponibile. Usa la parola scritta per continuare.'
      : 'La voce italiana non è disponibile. Leggi la parola qui sotto per continuare.';
    $('audioStatus').hidden = false;
    if (language === 'en') $('colorHint').hidden = false;
    else {
      $('audioWord').textContent = deck[turn][0].replaceAll('-', '');
      $('audioWord').hidden = false;
    }
  };
  if (!speech || !window.SpeechSynthesisUtterance) return unavailable();
  const voices = speech.getVoices();
  const voice = voices.find(item => item.lang.toLowerCase() === (language === 'en' ? 'en-gb' : 'it-it'))
    ?? voices.find(item => item.lang.toLowerCase().split(/[-_]/)[0] === language);
  if (voices.length && !voice) return unavailable();
  function say(index) {
    if (run !== audioRun || index >= parts.length) return;
    const utterance = new SpeechSynthesisUtterance(parts[index].toLowerCase());
    utterance.lang = voice?.lang ?? (language === 'en' ? 'en-GB' : 'it-IT');
    if (voice) utterance.voice = voice;
    utterance.rate = parts.length > 1 ? .72 : .87;
    utterance.onend = () => setTimeout(() => say(index + 1), 320);
    utterance.onerror = unavailable;
    speech.speak(utterance);
  }
  say(0);
}

speech?.getVoices();

function button(label, className, action) {
  const element = document.createElement('button');
  element.type = 'button';
  element.textContent = label;
  element.className = className;
  element.onclick = action;
  return element;
}

const levelButtons = levels.map((entry, index) => {
  const label = index === levels.length - 1 ? 'Bonus · ' + entry.title : (index + 1) + '. ' + entry.title;
  return button(label, 'level', () => {
    if (index !== level) start(index);
  });
});
$('levels').append(...levelButtons);

function updateRewards() {
  $('stars').textContent = '⭐ ' + total + (total === 1 ? ' stella' : ' stelle');
  levelButtons.forEach((element, index) => {
    element.disabled = index > unlocked;
    element.setAttribute('aria-pressed', String(index === level));
  });
  $('stickers').replaceChildren(...levels.map((entry, index) => {
    const sticker = document.createElement('li');
    const earned = index < unlocked;
    sticker.className = earned ? 'earned' : '';
    sticker.textContent = (earned ? entry.sticker : '🔒') + ' ' + entry.name;
    sticker.setAttribute('aria-label', entry.name + (earned ? ', ottenuto' : ', da sbloccare'));
    return sticker;
  }));
}

function saveProgress() {
  try {
    localStorage.setItem(storageKey, JSON.stringify({
      total, unlocked, level, mode, turn, solved, drawnWords, deck: deck.map(([word]) => word)
    }));
  } catch {
    $('storageStatus').textContent = 'Il browser non riesce a salvare i progressi.';
  }
}

function restoreProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (!saved || !Number.isSafeInteger(saved.total) || saved.total < 0 ||
        !Number.isInteger(saved.unlocked) || saved.unlocked < 0 || saved.unlocked > levels.length) return false;
    total = saved.total;
    unlocked = saved.unlocked;
    if (Array.isArray(saved.drawnWords)) {
      const knownWords = new Set(words.map(([word]) => word));
      drawnWords = [...new Set(saved.drawnWords.filter(word => knownWords.has(word)))];
    }
    if (!Number.isInteger(saved.level) || saved.level < -1 || saved.level >= levels.length ||
        saved.level > unlocked || !Array.isArray(saved.deck)) return false;
    const expectedMode = levels[saved.level]?.mode;
    if (expectedMode ? saved.mode !== expectedMode : !Object.hasOwn(modes, saved.mode)) return false;
    const pool = saved.mode === 'colors' ? colors : words;
    const restored = saved.deck.map(word => pool.find(([key]) => key === word));
    const length = saved.mode === 'colors' ? colors.length * 2 : roundSize;
    if (restored.length !== length || restored.includes(undefined) ||
        !Number.isInteger(saved.turn) || saved.turn < 0 || saved.turn >= length) return false;
    mode = saved.mode;
    level = saved.level;
    deck = restored;
    if (mode !== 'colors') rememberWords(deck);
    turn = saved.turn;
    solved = saved.solved === true;
    return true;
  } catch {
    return false;
  }
}

function rememberWords(entries) {
  const keys = entries.map(([word]) => word);
  drawnWords = [...drawnWords.filter(word => !keys.includes(word)), ...keys];
}

function draw(pool, count) {
  const [withB, withoutB] = [
    pool.filter(([word]) => word.includes('B')),
    pool.filter(([word]) => !word.includes('B'))
  ];
  function take(entries, size) {
    const unseen = shuffle(entries.filter(([word]) => !drawnWords.includes(word)));
    if (unseen.length >= size) return unseen.slice(0, size);
    const oldest = entries.filter(([word]) => drawnWords.includes(word))
      .sort(([first], [second]) => drawnWords.indexOf(first) - drawnWords.indexOf(second));
    return [...unseen, ...oldest].slice(0, size);
  }
  const bCount = Math.min(withB.length, Math.max(1, count / 4));
  const picked = [...take(withB, bCount), ...take(withoutB, count - bCount)];
  if (mode !== 'listen' && !picked.some(([word]) => illustratedWords.has(word))) {
    const illustrated = shuffle(pool.filter(([word]) => illustratedWords.has(word) && !drawnWords.includes(word)))[0];
    if (illustrated) {
      const index = illustrated[0].includes('B') ? 0 : bCount;
      picked[index] = illustrated;
    }
  }
  return picked;
}

function start(nextLevel, practiceMode, initial = false) {
  level = nextLevel;
  mode = levels[level]?.mode ?? practiceMode;
  turn = 0;
  solved = false;
  if (mode === 'colors') {
    deck = [...shuffle(colors), ...shuffle(colors)];
  } else {
    const half = roundSize / 2;
    const entries = level === 0 ? draw(twoSyllables, roundSize)
      : level === 1 ? draw(threeSyllables, roundSize)
      : [...draw(twoSyllables, half), ...draw(threeSyllables, half)];
    deck = shuffle(entries);
    rememberWords(deck);
  }
  render(!initial);
  saveProgress();
}

function showPicture(word) {
  const picture = $('picture');
  const sheet = pictureSheets.find(item => Object.hasOwn(item.cards, word));
  picture.hidden = mode === 'listen' || !sheet;
  picture.setAttribute('aria-hidden', String(picture.hidden));
  if (picture.hidden) return;
  const [tile, description] = sheet.cards[word];
  const column = tile % sheet.columns;
  const row = Math.floor(tile / sheet.columns);
  picture.style.backgroundImage = 'url("' + sheet.file + '")';
  picture.style.backgroundSize = sheet.columns * 100 + '% ' + sheet.rows * 100 + '%';
  picture.style.backgroundPosition = column * 100 / (sheet.columns - 1) + '% ' + row * 100 / (sheet.rows - 1) + '%';
  picture.setAttribute('role', 'img');
  picture.setAttribute('aria-label', description);
}

function render(focus) {
  stopAudio();
  selected = [];
  updateRewards();
  modeButtons.forEach(item => item.setAttribute('aria-pressed', String(level === -1 && item.dataset.mode === mode)));
  const [split] = deck[turn];
  const parts = split.split('-');
  const word = parts.join('');
  $('position').textContent = 'Parola ' + (turn + 1) + ' di ' + deck.length;
  $('progress').max = deck.length;
  $('progress').value = turn;
  $('feedback').textContent = '';
  $('feedback').className = '';
  $('next').hidden = true;
  $('replay').hidden = true;
  $('slow').hidden = mode === 'colors';
  const exercise = $('exercise');
  exercise.replaceChildren();
  if (mode === 'colors') {
    renderColors();
    if (solved) showResult(split);
    else if (focus) $('task').focus();
    return;
  }
  $('hear').textContent = '🔊 Ascolta la parola';
  $('task').textContent = modes[mode][0];
  $('instruction').textContent = modes[mode][1];
  showPicture(split);
  $('hear').onclick = () => play([word]);
  $('slow').onclick = () => play(parts);
  if (mode === 'build') {
    const extras = shuffle(syllables.filter(part => !parts.includes(part))).slice(0, 2);
    tiles = shuffle([...parts, ...extras]);
    const slots = document.createElement('div');
    slots.className = 'slots';
    slots.setAttribute('aria-label', 'Sillabe scelte');
    const bank = document.createElement('div');
    bank.className = 'tiles';
    const undo = button('Togli l’ultima', 'secondary', () => {
      const index = selected.pop();
      $('feedback').textContent = '';
      refresh();
      bank.children[index]?.focus();
    });
    const verify = button('Controlla', 'primary', () => check(selected.map(index => tiles[index]).join('-') === split, split));
    function refresh() {
      slots.replaceChildren(...parts.map((_, index) => {
        const tile = document.createElement('span');
        tile.className = 'slot' + (index < selected.length ? ' filled' : '');
        tile.textContent = tiles[selected[index]] ?? '·';
        return tile;
      }));
      [...bank.children].forEach((element, index) => {
        element.disabled = solved || selected.includes(index) || selected.length === parts.length;
      });
      undo.disabled = solved || !selected.length;
      verify.disabled = solved || selected.length !== parts.length;
    }
    tiles.forEach((tile, index) => bank.append(button(tile, 'tile', () => {
      selected.push(index);
      $('feedback').textContent = '';
      refresh();
      if (!verify.disabled) verify.focus();
      else bank.querySelector('button:enabled')?.focus();
    })));
    exercise.append(slots, bank, undo, ' ', verify);
    refresh();
  } else if (mode === 'write') {
    exercise.append(writingForm(word, split, 'it'));
  } else {
    const choices = document.createElement('div');
    choices.className = 'tiles';
    const sameLength = words.filter(([candidate]) => candidate !== split && candidate.split('-').length === parts.length);
    const alternatives = shuffle(sameLength).slice(0, 2).map(([candidate]) => candidate);
    shuffle([split, ...alternatives]).forEach(candidate => {
      choices.append(button(candidate.replaceAll('-', ''), 'tile choice', () => check(candidate === split, split)));
    });
    exercise.append(choices);
  }
  if (solved) showResult(split);
  else if (focus) $('task').focus();
}

function writingForm(word, answer, language) {
  const form = document.createElement('form');
  form.className = 'writing';
  const input = document.createElement('input');
  input.setAttribute('aria-label', 'Scrivi la parola');
  input.lang = language;
  input.placeholder = 'SCRIVI QUI';
  input.autocomplete = 'off';
  input.setAttribute('autocorrect', 'off');
  input.spellcheck = false;
  input.maxLength = 20;
  input.required = true;
  const verify = button('Controlla', 'primary', null);
  verify.type = 'submit';
  form.onsubmit = event => {
    event.preventDefault();
    check(input.value.trim().toUpperCase() === word, answer);
    if (!solved) input.focus();
  };
  form.append(input, verify);
  return form;
}

function renderColors() {
  const [word, color, italian] = deck[turn];
  const writing = turn >= colors.length;
  $('task').textContent = writing ? 'Scrivi il colore in inglese' : 'Quale colore hai sentito?';
  $('instruction').textContent = writing
    ? 'Ascolta e scrivi il nome del colore. Inizia con ' + word[0] + '.'
    : 'Ascolta la parola in inglese e tocca il colore giusto.';
  $('hear').textContent = '🔊 Ascolta in inglese';
  $('hear').onclick = () => play([word], 'en');
  $('picture').hidden = true;
  const exercise = $('exercise');
  const hint = document.createElement('p');
  hint.id = 'colorHint';
  hint.lang = 'en';
  hint.textContent = word;
  hint.hidden = true;
  if (writing) {
    const swatch = document.createElement('div');
    swatch.className = 'swatch sample';
    swatch.style.backgroundColor = color;
    swatch.setAttribute('role', 'img');
    swatch.setAttribute('aria-label', italian);
    exercise.append(swatch, writingForm(word, word, 'en'));
  } else {
    const choices = document.createElement('div');
    choices.className = 'tiles';
    const alternatives = shuffle(colors.filter(([key]) => key !== word)).slice(0, 2);
    shuffle([deck[turn], ...alternatives]).forEach(([key, shade, label]) => {
      const choice = button('', 'swatch', () => check(key === word, word));
      choice.style.backgroundColor = shade;
      choice.setAttribute('aria-label', label);
      choices.append(choice);
    });
    exercise.append(choices);
  }
  exercise.append(button('Mostra la parola', 'secondary hint', () => { hint.hidden = false; }), hint);
}

function check(correct, answer) {
  if (solved) return;
  if (!correct) {
    $('feedback').textContent = mode === 'build'
      ? 'Riascolta la parola e prova a cambiare l’ordine o le sillabe.'
      : 'Riascolta la parola e riprova!';
    return;
  }
  solved = true;
  total++;
  if (turn === deck.length - 1 && level === unlocked) unlocked++;
  saveProgress();
  updateRewards();
  showResult(answer);
  $('next').focus();
}

function showResult(answer) {
  const finished = turn === deck.length - 1;
  const canContinue = finished && level >= 0 && level < levels.length - 1;
  $('progress').value = turn + 1;
  $('exercise').querySelectorAll('button, input').forEach(element => element.disabled = true);
  const feedback = $('feedback');
  feedback.className = 'correct';
  feedback.textContent = 'Ben fatto! ' + answer.replaceAll('-', ' · ');
  if (finished && level >= 0) {
    const { sticker, name } = levels[level];
    feedback.append(' — Livello completato! ' + sticker + ' ' + name + ' nel tuo album.');
  }
  $('next').textContent = canContinue ? 'Continua' : finished ? 'Rigioca' : 'Prossima parola';
  $('next').hidden = false;
  $('replay').hidden = !canContinue;
}

$('next').onclick = () => {
  if (turn === deck.length - 1) {
    const advance = level >= 0 && level < levels.length - 1;
    start(advance ? level + 1 : level, mode);
  } else {
    turn++;
    solved = false;
    render(true);
    saveProgress();
  }
};
$('replay').onclick = () => start(level);
modeButtons.forEach(item => item.onclick = () => {
  if (level !== -1 || mode !== item.dataset.mode) start(-1, item.dataset.mode);
});
if (restoreProgress()) render(false);
else start(Math.min(unlocked, levels.length - 1), undefined, unlocked === 0);
