'use strict';

const words = [
  ['LU-NA','🌙','luna'], ['MA-NO','✋','mano'], ['SO-LE','☀️','sole'],
  ['PE-RA','🍐','pera'], ['NA-SO','👃','naso'], ['ME-LA','🍎','mela'],
  ['RA-NA','🐸','rana'], ['PI-RA-TA','🏴‍☠️','bandiera dei pirati'],
  ['MA-RE','🌊','mare'], ['TO-PO','🐭','topo'], ['PA-NE','🍞','pane'],
  ['RA-MO','🌿','ramo'], ['TA-NA','🕳️','tana'], ['RA-PA', '🥬', 'rapa'], ['PI-NO','🌲','pino'],
  ['PE-LO','🐕','cane'], ['TI-MO-NE','⚓','nave'],
  ['LI-MO-NE','🍋','limone'], ['MA-TI-TA','✏️','matita'], ['PA-TA-TA','🥔','patata'],
  ['A-PE','🐝','ape'], ['PU-MA','🐈','puma'],
  ['MO-NE-TA','🪙','moneta'], ['SE-ME','🌱','seme'],
  ['TE-LA','🖼️','tela'], ['A-LA','🪽','ala'],
  ['U-NO','1️⃣','uno'], ['RE-MO','🛶','canoa'],

  ['A-MO', '🎣', 'amo da pesca'], ['A-RA', '🦜', 'pappagallo ara'],
  ['I-RA', '😡', 'viso arrabbiato'], ['O-RA', '🕐', 'orologio'],
  ['O-RO', '🥇', 'medaglia d’oro'], ['I-SO-LA', '🏝️', 'isola'],

  ['LA-MA', '🦙', 'lama'], ['LA-NA', '🧶', 'gomitolo di lana'],
  ['LA-TO', '🔺', 'lato di un triangolo'],
  ['LI-MA', '🪚', 'attrezzo per limare'], ['LI-RA', '💰', 'vecchia moneta'],
  ['LU-ME', '🪔', 'lume'], ['MA-LE', '🤕', 'bambino che si è fatto male'],
  ['ME-LO', '🍎', 'albero delle mele'], ['ME-TA', '🏁', 'traguardo'],
  ['MI-MO', '🎭', 'attore che fa gesti'], ['MI-RA', '🎯', 'bersaglio'],
  ['MI-TO', '📜', 'racconto antico'], ['MO-LO', '⚓', 'molo del porto'],
  ['MO-RA', '🫐', 'mora'], ['MO-TO', '🏍️', 'moto'],
  ['MU-LO', '🫏', 'mulo'], ['MU-RO', '🧱', 'muro di mattoni'], ['NE-RO', '⚫', 'cerchio nero'], ['NO-ME', '🏷️', 'targhetta con il nome'],
  ['NO-TA', '🎵', 'nota musicale'],
  ['PA-LO', '🚩', 'palo con bandiera'], ['PE-PE', '🧂', 'pepe'],
  ['PE-SO', '⚖️', 'bilancia per il peso'], ['PE-TO', '💨', 'sbuffo d’aria'],
  ['PI-LA', '🔋', 'pila'], ['PI-PA', '🫧', 'pipa per fare bolle'],
  ['PO-LO', '🧊', 'ghiaccio del polo'], ['RE-TE', '🥅', 'rete della porta'],
  ['RI-MA', '🎶', 'parole che finiscono con lo stesso suono'],
  ['RI-SA', '😄', 'viso che ride'], ['RI-SO', '🍚', 'ciotola di riso'], ['RO-SA', '🌹', 'rosa'], ['SA-LA', '🛋️', 'sala'], ['SA-LE', '🧂', 'sale'], ['SE-RA', '🌆', 'sera'], ['SE-TA', '🧣', 'sciarpa di seta'], ['SI-TO', '💻', 'sito web'],
  ['SU-MO', '🤼', 'lottatori di sumo'], ['TE-MA', '📝', 'tema da scrivere'], ['TI-RO', '⚽', 'tiro con il pallone'],
  ['TO-NO', '🎼', 'tono musicale'], ['TO-RO', '🐂', 'toro'], ['TU-TA', '🥋', 'tuta sportiva'],

  ['A-MA-RE', '❤️', 'cuore'], ['A-RE-NA', '🏟️', 'arena'],
  ['A-RI-A', '💨', 'aria che soffia'], ['A-SI-NO', '🫏', 'asino'], ['A-TO-MO', '⚛️', 'simbolo di un atomo'],
  ['E-RE-MO', '🏔️', 'rifugio solitario tra i monti'],
  ['LA-MI-NA', '🪙', 'sottile foglio di metallo'], ['LI-MA-RE', '🪚', 'attrezzo per limare'],
  ['LU-NA-RE', '🌕', 'qualcosa che riguarda la luna'],
  ['MA-LA-TA', '🤒', 'persona malata'], ['MA-LA-TO', '🤒', 'persona malata'], ['MA-NI-NA', '🤚', 'mano piccola'],
  ['MA-RE-A', '🌊', 'mare che sale'], ['MA-RI-NA', '⚓', 'barche della marina'],
  ['MA-RI-NO', '🐠', 'pesce marino'], ['ME-TA-NO', '🔥', 'fiamma del gas'], ['MI-NU-TO', '⏱️', 'cronometro'],
  ['MI-RI-NO', '🎯', 'mirino'],
  ['MO-TO-RE', '⚙️', 'ingranaggio del motore'],
  ['MU-LI-NO', '🌬️', 'vento che fa girare il mulino'],
  ['MU-RA-LE', '🎨', 'dipinto sul muro'],
  ['NU-ME-RO', '🔢', 'numero'], ['O-LI-O', '🫗', 'olio versato'], ['O-PE-RA', '🎭', 'opera a teatro'],
  ['O-RA-RI', '🗓️', 'tabella degli orari'],
  ['PA-LA-TO', '👄', 'interno della bocca'],
  ['PA-NA-RE', '🍞', 'pane per fare la panatura'], ['PA-NI-NO', '🥪', 'panino'],
  ['PA-RA-TA', '🧤', 'guanti del portiere che para'],
  ['PA-TA-TE', '🥔', 'patate'], ['PA-U-RA', '😨', 'viso spaventato'],
  ['PE-LA-RE', '🥔', 'patata da pelare'], ['PE-SA-RE', '⚖️', 'bilancia per pesare'], ['PI-NE-TA', '🌲', 'bosco di pini'],
  ['PI-RA-TI', '🏴‍☠️', 'bandiera dei pirati'],
  ['PO-LA-RE', '🐻‍❄️', 'orso polare'], ['PO-TA-RE', '✂️', 'forbici per potare'],
  ['PU-LI-RE', '🧽', 'spugna per pulire'], ['PU-LI-TO', '✨', 'qualcosa di pulito'], ['RE-MA-RE', '🚣', 'persona che rema'], ['RI-PE-TE', '🔁', 'gesto che si ripete'],
  ['RI-SA-TA', '😂', 'risata'], ['RI-SA-TE', '😆', 'risate'],
  ['RI-SA-LE', '🪜', 'persona che risale'],
  ['RO-SE-TO', '🌹', 'giardino di rose'], ['RO-TE-A', '🌀', 'qualcosa che gira'],
  ['RU-MO-RE', '💥', 'rumore forte'],
  ['SA-LA-RE', '🧂', 'sale da aggiungere'], ['SA-LA-TA', '🧂', 'pietanza salata'],
  ['SA-LA-TO', '🧂', 'cibo salato'], ['SA-LI-RE', '🪜', 'scala da salire'],
  ['SA-LU-TA', '👋', 'mano che saluta'], ['SA-LU-TE', '🩺', 'visita per la salute'], ['SA-PO-NE', '🧼', 'sapone'],
  ['SA-PO-RE', '😋', 'viso che assaggia'], ['SE-RA-TA', '🌃', 'serata in città'],
  ['SE-RE-NA', '😌', 'viso sereno'], ['SE-RE-NO', '🌤️', 'cielo sereno'],
  ['SO-LA-RE', '☀️', 'qualcosa che usa il sole'],
  ['SU-PE-RA', '🏃', 'corridore che supera'], ['TE-NE-RE', '🤲', 'mani che tengono'],
  ['TE-NE-RO', '🧸', 'orsetto tenero'],
  ['TE-SO-RO', '💎', 'tesoro'], ['TI-RA-RE', '🪢', 'corda da tirare'],
  ['TO-PI-NO', '🐭', 'topo piccolo'], ['U-MA-NO', '🧍', 'essere umano'], ['U-NI-RE', '🤝', 'mani che si uniscono'],
  ['U-RA-NO', '🪐', 'pianeta Urano'], ['U-SA-RE', '🛠️', 'attrezzi da usare'],
  ['U-TI-LE', '🔦', 'torcia utile al buio'],
  ['SA-LA-ME', '🍕', 'fette di salame'], ['PE-LO-SO', '🐻', 'orso peloso'],
  ['PA-PI-RO', '📜', 'rotolo di papiro'], ['PA-LA', '🪏', 'pala'],
  ['PE-NA', '😢', 'viso triste'], ['PO-SA', '📸', 'posa per una foto'],
  ['LI-MI-TE', '🚧', 'barriera al limite del percorso'], ['MI-NU-TI', '⏱️', 'minuti del cronometro']
];
const syllables = [...'AEIOU', ...[...'MNSTPRL'].flatMap(letter => [...'AEIOU'].map(vowel => letter + vowel))];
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
}

function play(parts, language = 'it') {
  stopAudio();
  const run = audioRun;
  const unavailable = () => {
    if (run !== audioRun) return;
    $('audioStatus').textContent = language === 'en'
      ? 'La voce inglese non è disponibile. Usa la parola scritta per continuare.'
      : 'La voce italiana non è disponibile. Prova con un altro browser o dispositivo.';
    $('audioStatus').hidden = false;
    if (language === 'en') $('colorHint').hidden = false;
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
      total, unlocked, level, mode, turn, solved, deck: deck.map(([word]) => word)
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
    turn = saved.turn;
    solved = saved.solved === true;
    return true;
  } catch {
    return false;
  }
}

function start(nextLevel, practiceMode, initial = false) {
  level = nextLevel;
  mode = levels[level]?.mode ?? practiceMode;
  turn = 0;
  solved = false;
  if (mode === 'colors') {
    deck = [...shuffle(colors), ...shuffle(colors)];
  } else if (level === 0 || level === 1) {
    const pool = level === 0 ? twoSyllables : threeSyllables;
    deck = initial ? [pool[0], ...shuffle(pool.slice(1)).slice(0, roundSize - 1)] : shuffle(pool).slice(0, roundSize);
  } else {
    const half = roundSize / 2;
    deck = shuffle([...shuffle(twoSyllables).slice(0, half), ...shuffle(threeSyllables).slice(0, half)]);
  }
  render(!initial);
  saveProgress();
}

function render(focus) {
  stopAudio();
  selected = [];
  updateRewards();
  modeButtons.forEach(item => item.setAttribute('aria-pressed', String(level === -1 && item.dataset.mode === mode)));
  const [split, picture, description] = deck[turn];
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
  $('picture').hidden = mode === 'listen';
  $('picture').textContent = picture;
  $('picture').setAttribute('aria-label', description);
  $('picture').setAttribute('role', 'img');
  $('picture').setAttribute('aria-hidden', String(mode === 'listen'));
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
