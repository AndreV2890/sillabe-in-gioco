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
  'BA-LE-NA', 'BA-LE-NE', 'BI-RO', 'BA-LE-NO', 'BA-RI-LE', 'BA-U-LE', 'BA-NA-NO', 'A-BE-TE',
  'A-BE-TI',
  'FA-TA', 'FA-TE', 'FA-RO', 'FA-RI', 'FA-ME', 'FA-SE', 'FA-RE', 'FE-TA',
  'FI-LA', 'FI-LE', 'FI-LO', 'FI-LI', 'FI-NE', 'FI-NI', 'FO-RO', 'FO-RI',
  'FO-TO', 'FU-MO', 'FU-NE', 'FU-NI', 'FU-SO', 'FU-SA',
  'FA-NA-LE', 'FA-NA-LI', 'FA-RI-NA', 'FA-RI-NE', 'FA-MO-SO', 'FA-MO-SA',
  'FA-TA-LE', 'FA-RE-MO', 'FA-RE-TE', 'FE-LI-NO', 'FE-LI-NA', 'FE-RI-TA',
  'FE-RI-TO', 'FE-RI-TE', 'FE-RI-TI', 'FE-RI-RE', 'FI-LA-RE', 'FI-LA-TO',
  'FI-LA-TA', 'FI-LO-NE', 'FI-LO-NI', 'FI-NA-LE', 'FI-NA-LI', 'FI-NI-RE',
  'FI-NI-TO', 'FI-NI-TA', 'FO-LA-TA', 'FO-RA-RE', 'FO-RA-TO',
  'FO-RA-TA', 'FU-MA-TA', 'FU-NA-LE', 'FU-TU-RO', 'FU-TU-RA',
  'DA-DO', 'DA-DI', 'DA-MA', 'DA-ME', 'DA-RE', 'DA-TA', 'DA-TE', 'DA-TO', 'DA-TI',
  'DE-BO-LE', 'DE-NA-RO', 'DE-NA-RI', 'DE-PO-NE', 'DE-PO-NI', 'DE-PO-RE', 'DE-LU-SA', 'DE-LU-SO',
  'DI-TO', 'DI-TA', 'DI-RE', 'DI-TA-LE', 'DI-MO-RA', 'DI-MO-RE',
  'DO-NA', 'DO-NO', 'DO-NI', 'DO-TE', 'DO-TI', 'DO-NA-RE', 'DO-NA-TO', 'DO-NA-TA',
  'DO-LO-RE', 'DO-LO-RI', 'DO-MA-RE', 'DO-MA-NI', 'DO-MA-TO',
  'DU-NA', 'DU-NE', 'DU-RA', 'DU-RO', 'DU-RA-RE', 'DU-RA-TA', 'DU-RA-TO',
  'ZA-RI-NA', 'ZA-RI-NE', 'ZE-RO', 'ZE-RI', 'ZE-LO', 'ZI-A', 'ZI-E', 'ZI-O', 'ZI-I',
  'ZO-NA', 'ZO-NE', 'ZO-NA-LE', 'ZU-FO-LO', 'ZU-FO-LI', 'ZU-FO-LA',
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
  },
  {
    file: 'parole-4.webp', columns: 4, rows: 4, cards: {
      'A-BA-TE': [0, 'Un abate con il bastone pastorale'],
      'A-BI-TO': [1, 'Un abito blu su una gruccia'],
      'A-BI-TI': [2, 'Tre abiti di colori diversi'],
      'BI-BI-TE': [3, 'Tre bottiglie di bibite colorate'],
      'BO-LE-TO': [4, 'Un boleto con il cappello marrone'],
      'BU-TA-NO': [5, 'Una bombola di butano con fornello'],
      'BU-LI-NO': [6, 'Un bulino, attrezzo che serve per incidere'],
      'PE-RE': [10, 'Due pere'],
      'ME-LE': [11, 'Due mele rosse'],
      'LI-MO-NI': [12, 'Tre limoni'],
      'PA-NI-NI': [13, 'Due panini al formaggio'],
      'MA-TI-TE': [14, 'Tre matite di legno'],
      'A-SI-NI': [15, 'Due asini in un prato']
    }
  },
  {
    file: 'parole-5.webp', columns: 4, rows: 4, cards: {
      'LA-MA': [0, 'Un lama in montagna'],
      'LA-NA': [1, 'Un gomitolo di lana'],
      'MO-TO': [2, 'Una moto parcheggiata'],
      'MU-RO': [3, 'Un muro di mattoni'],
      'MO-RA': [4, 'Una mora matura'],
      'RE-TE': [5, 'La rete di una porta da calcio'],
      'RA-MO': [6, 'Un ramo con foglie verdi'],
      'ME-LO': [8, 'Un melo con le mele sui rami'],
      'PA-LO': [9, 'Un palo di legno piantato nel terreno'],
      'PE-PE': [10, 'Una ciotola di pepe in grani'],
      'PE-SO': [11, 'Una bilancia da cucina per misurare il peso'],
      'SE-TA': [12, 'Un rotolo di seta lucida'],
      'TO-RO': [13, 'Un toro in un prato'],
      'TI-MO-NE': [14, 'Il timone di una barca visto da poppa'],
      'TA-NA': [15, 'Una tana sotto le radici di un albero']
    }
  },
  {
    file: 'parole-6.webp', columns: 4, rows: 4, cards: {
      'BA-LE-NA': [0, 'Una balena salta fuori dall’acqua'],
      'BA-LE-NE': [1, 'Due balene affiorano dal mare'],
      'BI-RO': [2, 'Una biro con il fusto blu'],
      'BA-LE-NO': [3, 'Il baleno di un fulmine illumina il cielo'],
      'RU-BA-RE': [4, 'Una persona prende di nascosto una mela da una bancarella'],
      'PI-RA-TA': [8, 'Una persona in costume da pirata'],
      'SE-ME': [9, 'Un seme marrone in primo piano'],
      'A-LA': [10, 'L’ala spiegata di un uccello'],
      'MU-LO': [12, 'Un mulo marrone dalle orecchie lunghe'],
      'PU-MA': [13, 'Un puma'],
      'TE-SO-RO': [15, 'Un forziere pieno di monete d’oro']
    }
  },
  {
    file: 'parole-7.webp', columns: 4, rows: 4, cards: {
      'MO-TO-RE': [0, 'Il motore di una barca'],
      'MU-RA-LE': [1, 'Un murale colorato'],
      'LU-ME': [2, 'Un lume a olio acceso'],
      'O-LI-O': [3, 'Olio versato da una bottiglia'],
      'PE-LA-RE': [4, 'Una mano pela una patata'],
      'PO-TA-RE': [5, 'Una mano pota un ramo con le cesoie'],
      'PU-LI-RE': [6, 'Una persona pulisce uno scaffale con un panno'],
      'RE-MA-RE': [7, 'Una persona rema sul lago'],
      'RE-MA': [7, 'Una persona rema sul lago'],
      'RO-SE-TO': [8, 'Un roseto con fiori di vari colori'],
      'SA-LI-RE': [9, 'Una persona sale su una scala'],
      'SA-LA-ME': [10, 'Una fetta di salame'],
      'MI-NU-TO': [11, 'Un cronometro con il quadrante da un minuto'],
      'PA-PI-RO': [12, 'Un rotolo di papiro'],
      'PA-TA-TA': [13, 'Una patata'],
      'NE-RO': [14, 'Un tessuto nero']
    }
  },
  {
    file: 'parole-8.webp', columns: 4, rows: 4, cards: {
      'BA-RI-LE': [0, 'Un barile di legno cerchiato di metallo'],
      'BA-U-LE': [1, 'Un vecchio baule di legno'],
      'BA-NA-NO': [2, 'Un banano con i suoi frutti'],
      'A-BE-TE': [3, 'Un abete in un prato'],
      'A-BE-TI': [4, 'Abeti ricoperti di neve'],
      'LO-BO': [5, 'Il lobo, la parte bassa dell’orecchio'],
      'LO-BI': [6, 'I due lobi delle orecchie'],
      'BA-RE-NA': [7, 'Una barena erbosa nella laguna veneta'],
      'MU-LI-NI': [9, 'Due mulini a vento'],
      'RA-NE': [10, 'Tre rane su un sasso'],
      'TO-PI': [11, 'Due topi'],
      'RO-SE': [12, 'Un mazzo di rose rosse'],
      'SE-MI': [13, 'Una mano con diversi semi'],
      'PI-NI': [14, 'Due pini'],
      'MO-NE-TE': [15, 'Un gruppo di monete dorate']
    }
  },
  {
    file: 'parole-9.webp', columns: 4, rows: 4, cards: {
      'FA-TA': [0, 'Una fata con ali e bacchetta'],
      'FA-RO': [1, 'Un faro sulla costa'],
      'FE-TA': [2, 'Formaggio feta tagliato a cubetti'],
      'FI-LA': [3, 'Persone in fila'],
      'FI-LO': [4, 'Un rocchetto con del filo rosso'],
      'FO-RO': [5, 'Un foro rotondo in una tavola'],
      'FO-TO': [6, 'Una foto stampata con un paesaggio'],
      'FU-MO': [7, 'Fumo grigio che esce da un comignolo'],
      'FU-NE': [8, 'Una fune arrotolata'],
      'FU-SO': [9, 'Un fuso di legno per filare'],
      'FA-NA-LE': [10, 'Un fanale acceso'],
      'FA-RI-NA': [11, 'Un mucchietto di farina su un tavolo'],
      'FE-RI-TA': [12, 'Una piccola ferita su un dito'],
      'FE-LI-NO': [13, 'Un gatto, un piccolo felino'],
      'FO-RA-RE': [15, 'Una persona usa un trapano per fare un foro']
    }
  },
  {
    file: 'parole-10.webp', columns: 3, rows: 3, cards: {
      'DA-DO': [0, 'Un dado bianco'],
      'DA-DI': [1, 'Due dadi bianchi'],
      'DI-TO': [2, 'Un dito alzato'],
      'DI-TA': [3, 'Dita alzate']
    }
  },
  {
    file: 'parole-11.webp', columns: 3, rows: 3, cards: {
      'DU-NA': [0, 'Una duna di sabbia'],
      'DU-NE': [1, 'Dune di sabbia nel deserto'],
      'DE-NA-RO': [2, 'Monete e banconote in euro'],
      'DO-NO': [3, 'Un dono avvolto con un nastro'],
      'DO-NI': [4, 'Diversi doni incartati'],
      'DO-NA-RE': [5, 'Una persona porge un dono'],
      'DA-TA': [6, 'Una data cerchiata sul calendario'],
      'DI-MO-RA': [7, 'Una casa con il giardino'],
      'DI-RE': [8, 'Una persona parla con un’altra']
    }
  },
  {
    file: 'parole-12.webp', columns: 3, rows: 3, cards: {
      'ZE-RO': [2, 'Il numero zero in legno'],
      'ZI-A': [3, 'Una zia passeggia con la nipote'],
      'ZI-O': [4, 'Uno zio passeggia con il nipote'],
      'ZO-NA': [5, 'Una zona di un paese evidenziata'],
      'ZO-NE': [6, 'Una mappa con tre zone colorate'],
      'ZU-FO-LO': [7, 'Uno zufolo di legno'],
      'ZU-FO-LI': [8, 'Tre zufoli di legno']
    }
  }
];
const illustratedWords = new Set(pictureSheets.flatMap(sheet => Object.keys(sheet.cards)));
const syllables = [...'AEIOU', ...[...'BDFMNSTPRLZ'].flatMap(letter => [...'AEIOU'].map(vowel => letter + vowel))];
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
const matchWords = [
  'A-LA', 'A-PE', 'A-BE-TE', 'A-BI-TO', 'A-SI-NO', 'BA-LE-NA', 'BA-NA-NA',
  'BA-RI-LE', 'BA-U-LE', 'BI-BI-TA', 'BI-RO', 'BO-A', 'I-SO-LA', 'LA-MA',
  'LA-NA', 'LI-MO-NE', 'LU-NA', 'MA-NO', 'MA-RE', 'MA-TI-TA', 'ME-LA',
  'MO-NE-TA', 'MO-RA', 'MO-TO', 'MU-LI-NO', 'MU-RO', 'NA-SO', 'PA-LA',
  'PA-LO', 'PA-NE', 'PA-NI-NO', 'PA-TA-TA', 'PE-PE', 'PE-RA', 'PI-LA',
  'PI-NO', 'PU-MA', 'RA-MO', 'RA-NA', 'RA-PA', 'RE-MO', 'RE-TE', 'RI-SO',
  'RO-SA', 'RU-BI-NO', 'SA-PO-NE', 'SE-ME', 'SO-LE', 'TA-NA', 'TE-SO-RO',
  'TO-PO', 'TO-RO',
  'FA-TA', 'FA-RO', 'FE-TA', 'FI-LA', 'FI-LO', 'FO-RO', 'FO-TO', 'FU-MO',
  'FU-NE', 'FU-SO', 'FA-NA-LE', 'FA-RI-NA', 'FE-LI-NO', 'FO-RA-RE',
  'DA-DO', 'DA-DI', 'DI-TO', 'DI-TA', 'DU-NA', 'DU-NE',
  'DE-NA-RO', 'DO-NO', 'DO-NI', 'DO-NA-RE', 'DA-TA', 'DI-MO-RA',
  'ZE-RO', 'ZI-A', 'ZI-O', 'ZO-NA', 'ZO-NE', 'ZU-FO-LO', 'ZU-FO-LI'
];
const matchSize = 4;
let matching = false;
let handwriting = false;
let matchRound = null;
let chosenPhoto = null;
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

let syllableContext;
let syllableAudio;
const activeSyllables = new Set();

async function playRecordedSyllables(parts, run) {
  const AudioContext = window.AudioContext ?? window.webkitAudioContext;
  if (!AudioContext) throw new Error('Audio preregistrato non disponibile');
  syllableContext ??= new AudioContext();
  // Resume within the tap event so iPad Safari permits playback.
  const resumed = syllableContext.resume();
  syllableAudio ??= Promise.all([
    fetch('./sillabe-audio.json').then(response => {
      if (!response.ok) throw new Error('Indice audio non disponibile');
      return response.json();
    }),
    fetch('./sillabe-audio.mp3').then(response => {
      if (!response.ok) throw new Error('File audio non disponibile');
      return response.arrayBuffer();
    }).then(data => syllableContext.decodeAudioData(data))
  ]).catch(error => {
    syllableAudio = null;
    throw error;
  });
  const [, [clips, buffer]] = await Promise.all([resumed, syllableAudio]);
  if (run !== audioRun) return;

  const segments = parts.map(part => clips[part]);
  if (segments.some(segment => !segment)) throw new Error('Sillaba audio non disponibile');
  let time = syllableContext.currentTime + .06;
  for (const [offset, duration] of segments) {
    const source = syllableContext.createBufferSource();
    source.buffer = buffer;
    source.connect(syllableContext.destination);
    source.onended = () => {
      activeSyllables.delete(source);
      source.disconnect();
    };
    source.start(time, offset, duration);
    activeSyllables.add(source);
    time += duration + .35;
  }
}

function stopAudio() {
  audioRun++;
  speech?.cancel();
  for (const source of activeSyllables) source.stop();
  activeSyllables.clear();
  $('audioStatus').hidden = true;
  $('audioWord').hidden = true;
}

function play(parts, language = 'it') {
  stopAudio();
  const run = audioRun;
  if (language === 'it' && parts.length > 1) {
    playRecordedSyllables(parts, run).catch(() => {
      if (run === audioRun) speakParts(parts, language, run);
    });
  } else {
    speakParts(parts, language, run);
  }
}

function speakParts(parts, language, run) {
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
  const offline = navigator.onLine === false;
  const suitable = voices.filter(item =>
    item.lang.toLowerCase().split(/[-_]/)[0] === language && (!offline || item.localService));
  const preferred = language === 'en' ? 'en-gb' : 'it-it';
  const voice = suitable.find(item => item.localService && item.lang.toLowerCase() === preferred)
    ?? suitable.find(item => item.localService)
    ?? suitable.find(item => item.lang.toLowerCase() === preferred)
    ?? suitable[0];
  if (!voice && voices.length) return unavailable();
  const segmented = parts.length > 1;
  const text = segmented ? parts.join(', ') + '. ' + parts.join('') + '.' : parts[0];
  const utterance = new SpeechSynthesisUtterance(text.toLowerCase());
  utterance.lang = voice?.lang ?? (language === 'en' ? 'en-GB' : 'it-IT');
  if (voice) utterance.voice = voice;
  utterance.rate = segmented ? .76 : .87;
  utterance.onerror = unavailable;
  speech.speak(utterance);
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
    if ((matching || handwriting) && index === level) leaveItalianActivity();
    else if (index !== level) start(index);
  });
});
$('levels').append(...levelButtons);

function updateRewards() {
  $('stars').textContent = '⭐ ' + total + (total === 1 ? ' stella' : ' stelle');
  levelButtons.forEach((element, index) => {
    element.disabled = index > unlocked;
    element.setAttribute('aria-pressed', String(!matching && !handwriting && index === level));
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
      total, unlocked, level, mode, turn, solved, drawnWords, matching, matchRound, illustratedOpening: true, deck: deck.map(([word]) => word)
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
    const pair = saved.matchRound;
    if (Array.isArray(pair?.words) && pair.words.length === matchSize &&
        new Set(pair.words).size === matchSize && pair.words.every(word => matchWords.includes(word)) &&
        Array.isArray(pair.photos) && pair.photos.length === matchSize &&
        new Set(pair.photos).size === matchSize && pair.photos.every(word => pair.words.includes(word)) &&
        Array.isArray(pair.matched) && new Set(pair.matched).size === pair.matched.length &&
        pair.matched.every(word => pair.words.includes(word))) {
      matchRound = pair;
      matching = saved.matching === true;
    }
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
    turn = saved.turn;
    solved = saved.solved === true;
    if (!saved.illustratedOpening) prepareOpening(turn + Number(solved));
    if (mode !== 'colors') rememberWords(deck);
    if (!saved.illustratedOpening) saveProgress();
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
  const buckets = new Map();
  for (const entry of pool) {
    const letter = entry[0].match(/[ZBDF]/)?.[0] ?? '';
    if (!buckets.has(letter)) buckets.set(letter, []);
    buckets.get(letter).push(entry);
  }
  function take(entries, size) {
    const unseen = shuffle(entries.filter(([word]) => !drawnWords.includes(word)));
    if (unseen.length >= size) return unseen.slice(0, size);
    const oldest = entries.filter(([word]) => drawnWords.includes(word))
      .sort(([first], [second]) => drawnWords.indexOf(first) - drawnWords.indexOf(second));
    return [...unseen, ...oldest].slice(0, size);
  }
  const quota = Math.max(1, count / 4);
  const recent = take(buckets.get('Z') ?? [], quota);
  const otherFeatured = shuffle(['B', 'D', 'F'].flatMap(letter => take(buckets.get(letter) ?? [], quota)));
  const featured = [...recent, ...otherFeatured.slice(0, count - recent.length - 1)];
  return [...featured, ...take(buckets.get('') ?? [], count - featured.length)];
}

function prepareOpening(first) {
  ensurePicture(first);
  ensurePicture(first + 1);
}

function ensurePicture(first) {
  if (mode === 'listen' || mode === 'colors' || first >= deck.length) return;
  const pictured = ([word]) => illustratedWords.has(word);
  if (pictured(deck[first])) return;

  const found = deck.findIndex((entry, index) => index > first && pictured(entry));
  if (found !== -1) {
    [deck[first], deck[found]] = [deck[found], deck[first]];
    return;
  }

  const [original] = deck[first];
  const alternatives = shuffle(words.filter(entry => {
    const [word] = entry;
    return pictured(entry) && !deck.includes(entry) &&
      word.split('-').length === original.split('-').length &&
      ['B', 'D', 'F', 'Z'].every(letter => word.includes(letter) === original.includes(letter));
  }));
  const unseen = alternatives.find(([word]) => !drawnWords.includes(word));
  if (unseen) deck[first] = unseen;
  else if (alternatives.length) {
    alternatives.sort(([a], [b]) => drawnWords.indexOf(a) - drawnWords.indexOf(b));
    deck[first] = alternatives[0];
  }
}

function start(nextLevel, practiceMode, initial = false) {
  matching = false;
  handwriting = false;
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
    prepareOpening(0);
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
  paintPhoto(picture, sheet, word);
}

function paintPhoto(picture, sheet, word) {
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
  updateItalianPanels();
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
  if ((matching || handwriting) && level === -1 && mode === item.dataset.mode) leaveItalianActivity();
  else if (level !== -1 || mode !== item.dataset.mode) start(-1, item.dataset.mode);
});

function updateItalianPanels() {
  $('matching').hidden = !matching;
  $('handwriting').hidden = !handwriting;
  $('word-exercise').hidden = matching || handwriting;
  $('open-handwriting').setAttribute('aria-pressed', String(handwriting));
  $('open-match').setAttribute('aria-pressed', String(matching));
  modeButtons.forEach(item => {
    item.setAttribute('aria-pressed', String(!matching && !handwriting && level === -1 && item.dataset.mode === mode));
  });
}

function leaveItalianActivity() {
  matching = false;
  handwriting = false;
  render(true);
  saveProgress();
}

function newMatchRound() {
  const previous = matchRound?.words ?? [];
  const available = matchWords.filter(word => !previous.includes(word));
  const featured = ['Z', ...shuffle(['B', 'D', 'F']).slice(0, 2)]
    .map(letter => shuffle(available.filter(word => word.includes(letter)))[0]);
  const roundWords = shuffle([...featured, ...shuffle(available.filter(word => !featured.includes(word))).slice(0, matchSize - featured.length)]);
  const photos = shuffle(roundWords);
  if (photos.every((word, index) => word === roundWords[index])) photos.push(photos.shift());
  matchRound = { words: roundWords, photos, matched: [] };
  chosenPhoto = null;
}

function photoElement(word) {
  const photo = document.createElement('span');
  photo.className = 'match-photo';
  paintPhoto(photo, pictureSheets.find(sheet => Object.hasOwn(sheet.cards, word)), word);
  return photo;
}

function renderMatching(message = '') {
  updateItalianPanels();
  updateRewards();
  const { words, photos, matched } = matchRound;
  $('match-count').textContent = matched.length + ' di ' + matchSize + ' coppie';
  $('match-progress').value = matched.length;
  $('match-next').hidden = matched.length !== matchSize;
  $('match-feedback').textContent = message || (matched.length === matchSize ? 'Giro completato! 🎉' : '');
  $('match-cards').replaceChildren(...photos.map((word, index) => {
    const card = button('', 'match-card', () => {
      chosenPhoto = chosenPhoto === word ? null : word;
      refreshPhotoSelection();
      $('match-feedback').textContent = chosenPhoto ? 'Ora tocca la parola giusta.' : '';
    });
    card.dataset.photo = word;
    card.style.gridColumn = String(index + 1);
    if (matched.includes(word)) {
      card.disabled = true;
      card.hidden = true;
    } else {
      const photo = photoElement(word);
      card.setAttribute('aria-label', photo.getAttribute('aria-label'));
      photo.setAttribute('aria-hidden', 'true');
      card.append(photo);
      enableMatchDrag(card, '[data-match-word]:enabled', () => photoElement(word), target => {
        chosenPhoto = word;
        refreshPhotoSelection();
        submitMatch(word, target.dataset.matchWord);
      });
    }
    return card;
  }));
  $('match-targets').replaceChildren(...words.map(word => {
    const found = matched.includes(word);
    const target = button('', 'match-target', () => submitMatch(chosenPhoto, word));
    target.dataset.matchWord = word;
    target.disabled = found;
    const slot = found ? photoElement(word) : document.createElement('span');
    slot.classList.add('match-slot');
    slot.setAttribute('aria-hidden', 'true');
    const label = document.createElement('span');
    label.textContent = word.replaceAll('-', '');
    target.append(slot, label);
    if (found) target.setAttribute('aria-label', label.textContent + ', abbinata');
    return target;
  }));
  refreshPhotoSelection();
}

function refreshPhotoSelection() {
  for (const card of $('match-cards').children) {
    card.setAttribute('aria-pressed', String(card.dataset.photo === chosenPhoto));
  }
}

function submitMatch(photo, word) {
  const { matched } = matchRound;
  if (matched.includes(word) || matched.includes(photo)) return;
  if (!photo || photo !== word) {
    $('match-feedback').textContent = photo ? 'Rileggi la parola e riprova.' : 'Scegli una foto prima.';
    return;
  }
  matched.push(word);
  chosenPhoto = null;
  total++;
  saveProgress();
  const finished = matched.length === matchSize;
  renderMatching(finished ? 'Giro completato! 🎉' : 'Ben fatto! ⭐');
  const focus = finished ? $('match-next') : $('match-cards').querySelector('button:not([hidden])');
  focus?.focus();
}

function enableMatchDrag(card, selector, createGhost, drop) {
  let drag = null;
  let suppressClick = false;
  const select = card.onclick;
  card.onclick = event => {
    if (!suppressClick || !event.detail) select();
    suppressClick = false;
  };

  function targetAt(event) {
    return document.elementFromPoint(event.clientX, event.clientY)?.closest(selector);
  }

  card.onpointerdown = event => {
    if (!event.isPrimary || event.button !== 0) return;
    suppressClick = false;
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, ghost: null, target: null };
    card.setPointerCapture(event.pointerId);
  };
  card.onpointermove = event => {
    if (event.pointerId !== drag?.id) return;
    if (!drag.ghost && Math.hypot(event.clientX - drag.x, event.clientY - drag.y) < 8) return;
    if (!drag.ghost) {
      drag.ghost = createGhost();
      drag.ghost.classList.add('match-ghost');
      drag.ghost.setAttribute('aria-hidden', 'true');
      document.body.append(drag.ghost);
    }
    drag.ghost.style.left = event.clientX + 'px';
    drag.ghost.style.top = event.clientY + 'px';
    drag.target?.classList.remove('match-over');
    drag.target = targetAt(event);
    drag.target?.classList.add('match-over');
  };

  function finishDrag(event, dropped) {
    if (event.pointerId !== drag?.id) return;
    const moved = Boolean(drag.ghost);
    const target = moved && dropped ? targetAt(event) : null;
    drag.ghost?.remove();
    drag.target?.classList.remove('match-over');
    drag = null;
    suppressClick = moved;
    if (target) drop(target);
  }

  card.onpointerup = event => finishDrag(event, true);
  card.onpointercancel = event => finishDrag(event, false);
  card.onlostpointercapture = event => finishDrag(event, false);
}

$('open-match').onclick = () => {
  if (matching) return;
  matching = true;
  handwriting = false;
  stopAudio();
  if (!matchRound) newMatchRound();
  renderMatching();
  saveProgress();
  $('match-task').focus();
};
$('match-next').onclick = () => {
  newMatchRound();
  renderMatching();
  saveProgress();
  $('match-task').focus();
};
if (restoreProgress()) {
  render(false);
  if (matching) renderMatching();
} else {
  start(Math.min(unlocked, levels.length - 1), undefined, unlocked === 0);
}

// Scrittura a mano
{
  const strokes = [];
  let canvases = [];
  let activePointer = null;
  let revision = 0;
  let handWord = null;
  let missing = false;
  let blankIndex = 0;

  function redrawWriting() {
    for (const canvas of canvases) {
      const context = canvas.getContext('2d');
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.strokeStyle = '#39205f';
      context.lineWidth = 6;
      context.lineCap = 'round';
      context.lineJoin = 'round';
      canvas.classList.remove('hand-unclear', 'hand-wrong');
    }
    for (const { canvas, points } of strokes) {
      const context = canvas.getContext('2d');
      const [x, y] = points[0];
      context.beginPath();
      context.moveTo(x, y);
      if (points.length === 1) context.lineTo(x + .1, y);
      for (const [px, py] of points.slice(1)) context.lineTo(px, py);
      context.stroke();
    }
    revision++;
    const empty = strokes.length === 0;
    for (const id of ['hand-undo', 'hand-clear', 'hand-reveal', 'hand-check']) $(id).disabled = empty;
    if (empty) $('hand-model').hidden = true;
    $('hand-result').textContent = '';
    $('hand-result').className = '';
  }

  function expectedWriting() {
    const parts = handWord.split('-');
    return missing ? parts[blankIndex] : parts.join('');
  }

  function writingPoint(event, canvas) {
    const rect = canvas.getBoundingClientRect();
    return [
      (event.clientX - rect.left) * canvas.width / rect.width,
      (event.clientY - rect.top) * canvas.height / rect.height
    ];
  }

  function nextWritingWord() {
    stopAudio();
    $('hand-audio-status').hidden = true;
    const pool = matchWords.filter(word => word !== handWord);
    handWord = pool[Math.floor(Math.random() * pool.length)];
    const parts = handWord.split('-');
    blankIndex = Math.floor(Math.random() * parts.length);
    $('hand-instruction').textContent = missing
      ? 'Scrivi la sillaba mancante in stampatello. Metti una lettera in ogni casella.'
      : 'Scrivi la parola in stampatello. Metti una lettera in ogni casella.';
    const clue = $('hand-clue');
    clue.replaceChildren(photoElement(handWord));
    if (missing) {
      const prompt = document.createElement('span');
      prompt.className = 'hand-pattern';
      prompt.textContent = parts.map((part, index) => index === blankIndex ? '___' : part).join(' · ');
      prompt.setAttribute('aria-label', parts.map((part, index) => index === blankIndex ? 'Sillaba mancante' : part).join(', '));
      clue.append(prompt);
    }
    $('hand-whole').setAttribute('aria-pressed', String(!missing));
    $('hand-missing').setAttribute('aria-pressed', String(missing));
    $('hand-model').hidden = true;
    activePointer = null;
    strokes.length = 0;
    canvases = Array.from(expectedWriting(), (_, index) => writingCell(index));
    $('hand-cells').replaceChildren(...canvases);
    redrawWriting();
  }

  function writingCell(index) {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 128;
    canvas.className = 'hand-cell';
    canvas.setAttribute('aria-label', 'Casella ' + (index + 1));
    canvas.onpointerdown = event => {
      if (!event.isPrimary || event.button !== 0 || activePointer !== null) return;
      activePointer = event.pointerId;
      canvas.setPointerCapture(activePointer);
      strokes.push({ canvas, points: [writingPoint(event, canvas)] });
      redrawWriting();
    };
    canvas.onpointermove = event => {
      const stroke = strokes.at(-1);
      if (event.pointerId !== activePointer || stroke?.canvas !== canvas) return;
      const points = event.getCoalescedEvents?.();
      for (const point of points?.length ? points : [event]) stroke.points.push(writingPoint(point, canvas));
      redrawWriting();
    };
    canvas.onpointerup = canvas.onpointercancel = canvas.onlostpointercapture = event => {
      if (event.pointerId === activePointer) activePointer = null;
    };
    return canvas;
  }

  $('hand-check').onclick = async () => {
    const result = $('hand-result');
    const inputs = canvases.map(normalizeHandwrittenLetter);
    if (inputs.some(input => !input)) {
      result.className = '';
      result.textContent = 'Scrivi una lettera ben visibile in ogni casella.';
      return;
    }
    const checkRevision = ++revision;
    $('hand-check').disabled = true;
    result.textContent = 'Sto leggendo le lettere…';
    try {
      const model = await loadHandwritingModel();
      if (checkRevision !== revision) return;
      const read = inputs.map(vector => classifyHandwrittenLetter(vector, model)).join('');
      const expected = expectedWriting();
      const uncertain = read.includes('?');
      result.className = read === expected ? 'correct' : '';
      result.textContent = read === expected ? 'Ben fatto! Hai scritto ' + read + '.'
        : 'Leggo ' + read + '. Riprova nelle caselle evidenziate.';
      canvases.forEach((canvas, index) => {
        canvas.classList.toggle('hand-unclear', read[index] === '?');
        canvas.classList.toggle('hand-wrong', !uncertain && read[index] !== expected[index]);
      });
    } catch {
      if (checkRevision === revision) result.textContent = 'Lettura non disponibile. Puoi usare Mostra il modello.';
    } finally {
      if (checkRevision === revision) $('hand-check').disabled = false;
    }
  };

  $('open-handwriting').onclick = () => {
    if (handwriting) return;
    handwriting = true;
    matching = false;
    chosenPhoto = null;
    stopAudio();
    updateItalianPanels();
    updateRewards();
    saveProgress();
    if (!handWord) nextWritingWord();
    $('hand-task').focus();
  };
  $('hand-whole').onclick = () => {
    if (!missing) return;
    missing = false;
    nextWritingWord();
  };
  $('hand-missing').onclick = () => {
    if (missing) return;
    missing = true;
    nextWritingWord();
  };
  $('hand-hear').onclick = () => {
    stopAudio();
    const run = audioRun;
    $('hand-audio-status').hidden = true;
    playRecordedSyllables(handWord.split('-'), run).catch(() => {
      if (run !== audioRun) return;
      $('hand-audio-status').textContent = 'Audio non disponibile. Guarda l’immagine o mostra il modello dopo aver scritto.';
      $('hand-audio-status').hidden = false;
    });
  };
  $('hand-undo').onclick = () => {
    strokes.pop();
    redrawWriting();
  };
  $('hand-clear').onclick = () => {
    strokes.length = 0;
    redrawWriting();
  };
  $('hand-reveal').onclick = () => {
    const parts = handWord.split('-');
    const model = $('hand-model');
    model.textContent = missing
      ? 'Sillaba da scrivere: ' + parts[blankIndex] + ' · Parola: ' + parts.join('')
      : 'Confronta con il modello: ' + parts.join('');
    model.hidden = false;
  };
  $('hand-next').onclick = nextWritingWord;
}

// Matematica
{
  const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  const names = ['UNO', 'DUE', 'TRE', 'QUATTRO', 'CINQUE', 'SEI', 'SETTE', 'OTTO', 'NOVE'];
  const skills = {
    count: ['Quanti pallini ci sono?', 'Conta i pallini e tocca la cifra giusta.'],
    digit: ['Scrivi la cifra', 'Leggi la parola e scrivi il numero in cifre.'],
    name: ['Scrivi in lettere', 'Guarda la cifra e scrivi il nome del numero.'],
    match: ['Abbina le quantità', 'Conta gli oggetti. Trascina la cifra giusta sul gruppo, oppure tocca prima la cifra e poi il gruppo.'],
    order: ['Metti in ordine da 1 a 9', 'Trascina le cifre in ordine da sinistra a destra, poi continua nella seconda riga. Puoi anche toccare una cifra e poi una casella.']
  };
  const key = 'sillabe-in-gioco-math-v1';
  const subjectButtons = { italian: $('subject-italian'), math: $('subject-math') };
  const mathButtons = [...document.querySelectorAll('[data-math-mode]')];
  let subject = 'italian';
  let skill = 'count';
  const rounds = {};
  const objects = [
    ['🍎', 'Mela'], ['🍐', 'Pera'], ['🍋', 'Limone'], ['🍌', 'Banana'], ['🍓', 'Fragola'], ['🍑', 'Pesca'], ['🥝', 'Kiwi'], ['🥕', 'Carota'], ['🍅', 'Pomodoro']
  ];
  let stars = 0;
  const placementSkills = ['match', 'order'];
  const placements = {};
  const isPlacement = () => placementSkills.includes(skill);
  let chosenDigit = null;

  function newMathRound() {
    return { order: shuffle(numbers), index: 0, solved: false };
  }

  function restoreNumberOrder(order) {
    if (!Array.isArray(order) || order.length < 4 || order.length > numbers.length ||
        !numbers.slice(0, order.length).every(number => order.includes(number))) return null;
    return [...order, ...numbers.slice(order.length)];
  }

  function restoreMath() {
    try {
      const saved = JSON.parse(localStorage.getItem(key));
      if (!saved) return;
      if (saved.subject === 'math') subject = 'math';
      if (Object.hasOwn(skills, saved.skill)) skill = saved.skill;
      if (Number.isSafeInteger(saved.stars) && saved.stars >= 0) stars = saved.stars;
      for (const id of placementSkills) {
        const placement = saved.placements?.[id] ?? (id === 'match' ? saved.quantityRound : null);
        const groups = restoreNumberOrder(placement?.groups);
        const digits = restoreNumberOrder(placement?.digits);
        if (groups && digits &&
            Array.isArray(placement.matched) && new Set(placement.matched).size === placement.matched.length &&
            placement.matched.every(number => numbers.includes(number))) placements[id] = { ...placement, groups, digits };
      }
      for (const id of ['count', 'digit', 'name']) {
        const round = saved.rounds?.[id];
        const order = restoreNumberOrder(round?.order);
        if (order &&
            Number.isInteger(round.index) && round.index >= 0 && round.index < numbers.length &&
            typeof round.solved === 'boolean') rounds[id] = { ...round, order };
      }
    } catch {
      // The game can still run when browser storage is unavailable.
    }
  }

  function saveMath() {
    try {
      localStorage.setItem(key, JSON.stringify({ subject, skill, stars, rounds, placements }));
    } catch {
      // Continue this session even if browser storage is unavailable.
    }
  }

  function showStars() {
    $('stars').textContent = '⭐ ' + stars + (stars === 1 ? ' stella' : ' stelle');
  }

  function showSubject(nextSubject, focus = false) {
    subject = nextSubject;
    for (const [id, control] of Object.entries(subjectButtons)) {
      $(id).hidden = id !== subject;
      control.setAttribute('aria-pressed', String(id === subject));
    }
    if (subject === 'math') {
      stopAudio();
      renderMath(focus);
    } else {
      updateRewards();
      if (focus) $(handwriting ? 'hand-task' : matching ? 'match-task' : 'task').focus();
    }
    saveMath();
  }

  function renderMath(focus) {
    const [title, instruction] = skills[skill];
    mathButtons.forEach(control => {
      control.setAttribute('aria-pressed', String(control.dataset.mathMode === skill));
    });
    showStars();
    $('math-task').textContent = title;
    $('math-instruction').textContent = instruction;
    if (focus) $('math-task').focus();
    if (isPlacement()) {
      renderPlacement();
      return;
    }
    const round = rounds[skill] ??= newMathRound();
    const number = round.order[round.index];
    const name = names[number - 1];
    $('math-position').textContent = 'Esercizio ' + (round.index + 1) + ' di ' + numbers.length;
    $('math-progress').value = round.index;
    $('math-feedback').textContent = '';
    $('math-feedback').className = '';
    $('math-next').hidden = true;
    const prompt = $('math-prompt');
    const answer = $('math-answer');
    prompt.replaceChildren();
    answer.replaceChildren();

    if (skill === 'count') {
      const dots = document.createElement('div');
      dots.className = 'math-dots';
      dots.setAttribute('role', 'group');
      dots.setAttribute('aria-label', 'Pallini da contare');
      for (let index = 0; index < number; index++) {
        const dot = document.createElement('span');
        dot.className = 'math-dot';
        dot.setAttribute('role', 'img');
        dot.setAttribute('aria-label', 'Pallino');
        dots.append(dot);
      }
      prompt.append(dots);
      const choices = document.createElement('div');
      choices.className = 'tiles';
      choices.append(...numbers.map(choice =>
        button(String(choice), 'tile', () => checkMath(choice === number))));
      answer.append(choices);
    } else {
      const clue = document.createElement('span');
      clue.className = 'number-clue';
      clue.textContent = skill === 'digit' ? name : String(number);
      prompt.append(clue);

      const form = document.createElement('form');
      form.className = 'writing';
      const input = document.createElement('input');
      input.setAttribute('aria-label', skill === 'digit' ? 'Scrivi la cifra' : 'Scrivi in lettere');
      input.inputMode = skill === 'digit' ? 'numeric' : 'text';
      input.autocomplete = 'off';
      input.setAttribute('autocorrect', 'off');
      input.spellcheck = false;
      input.maxLength = skill === 'digit' ? 1 : 12;
      input.required = true;
      const submit = button('Controlla', 'primary', null);
      submit.type = 'submit';
      form.onsubmit = event => {
        event.preventDefault();
        const expected = skill === 'digit' ? String(number) : name;
        checkMath(input.value.trim().toUpperCase() === expected);
        if (!round.solved) input.focus();
      };
      form.append(input, submit);
      answer.append(form);
    }

    if (round.solved) showMathResult();
  }

  function newPlacementRound() {
    const digits = shuffle(numbers);
    if (skill === 'order' && digits.every((digit, index) => digit === numbers[index])) {
      digits.push(digits.shift());
    }
    return { groups: skill === 'order' ? [...numbers] : shuffle(numbers), digits, matched: [] };
  }

  function refreshDigitSelection() {
    for (const tile of $('math-prompt').firstElementChild.children) {
      tile.setAttribute('aria-pressed', String(Number(tile.dataset.digit) === chosenDigit));
    }
  }

  function renderPlacement(message = '') {
    const { groups, digits, matched } = placements[skill] ??= newPlacementRound();
    const ordering = skill === 'order';
    const finished = matched.length === numbers.length;
    $('math-position').textContent = matched.length + ' di ' + numbers.length + (ordering ? ' cifre' : ' gruppi');
    $('math-progress').value = matched.length;
    $('math-feedback').className = '';
    $('math-feedback').textContent = message || (finished ? 'Giro completato! 🎉' : '');
    $('math-next').hidden = !finished;
    $('math-next').textContent = 'Nuovo giro';

    const tray = document.createElement('div');
    tray.className = 'match-cards digit-tray';
    tray.setAttribute('aria-label', 'Cifre da abbinare');
    tray.setAttribute('role', 'group');
    tray.append(...digits.map((digit, index) => {
      const tile = button(String(digit), 'match-card digit-tile', () => {
        chosenDigit = chosenDigit === digit ? null : digit;
        refreshDigitSelection();
        $('math-feedback').textContent = chosenDigit ? (ordering ? 'Ora tocca la casella giusta.' : 'Ora tocca il gruppo giusto.') : '';
      });
      tile.dataset.digit = String(digit);
      tile.style.gridColumn = String(index % 5 + 1);
      tile.style.gridRow = String(Math.floor(index / 5) + 1);
      tile.hidden = matched.includes(digit);
      if (!tile.hidden) {
        enableMatchDrag(tile, '[data-quantity]:enabled', () => {
          const ghost = document.createElement('span');
          ghost.className = 'digit-ghost';
          ghost.textContent = String(digit);
          return ghost;
        }, target => {
          chosenDigit = digit;
          refreshDigitSelection();
          submitPlacement(Number(target.dataset.quantity));
        });
      }
      return tile;
    }));
    $('math-prompt').replaceChildren(tray);
    refreshDigitSelection();

    const targets = document.createElement('div');
    targets.className = ordering ? 'match-targets order-targets' : 'match-targets quantity-targets';
    targets.setAttribute('role', 'group');
    targets.setAttribute('aria-label', ordering ? 'Caselle da sinistra a destra' : 'Gruppi di oggetti');
    targets.append(...groups.map((quantity, index) => {
      const found = matched.includes(quantity);
      const target = button('', 'match-target quantity-target', () => submitPlacement(quantity));
      target.dataset.quantity = String(quantity);
      target.disabled = found;
      const slot = document.createElement('span');
      slot.className = 'match-slot quantity-slot';
      if (ordering) {
        target.classList.add('order-target');
        target.setAttribute('aria-label', ['Prima', 'Seconda', 'Terza', 'Quarta', 'Quinta', 'Sesta', 'Settima', 'Ottava', 'Nona'][index] +
          ' casella' + (found ? ', cifra ' + quantity : ', vuota'));
        target.append(slot);
      }
      slot.setAttribute('aria-hidden', 'true');
      if (found) {
        slot.classList.add('filled');
        slot.textContent = String(quantity);
      }
      if (ordering) return target;
      const [symbol, description] = objects[index];
      const group = document.createElement('span');
      group.className = 'quantity-objects';
      for (let count = 0; count < quantity; count++) {
        const item = document.createElement('span');
        item.textContent = symbol;
        item.setAttribute('role', 'img');
        item.setAttribute('aria-label', description);
        group.append(item);
      }
      target.append(slot, group);
      return target;
    }));
    $('math-answer').replaceChildren(targets);
  }

  function submitPlacement(quantity) {
    const { matched } = placements[skill];
    if (matched.includes(quantity)) return;
    if (chosenDigit !== quantity) {
      $('math-feedback').textContent = chosenDigit
        ? (skill === 'order' ? 'Pensa all’ordine da 1 a 9 e riprova.' : 'Conta ancora, un oggetto alla volta.')
        : 'Scegli una cifra prima.';
      return;
    }
    matched.push(quantity);
    chosenDigit = null;
    stars++;
    saveMath();
    showStars();
    const finished = matched.length === numbers.length;
    renderPlacement(finished ? 'Giro completato! 🎉' : 'Ben fatto! ⭐');
    const next = finished ? $('math-next') : $('math-prompt').querySelector('button:not([hidden])');
    next?.focus();
  }

  function checkMath(correct) {
    const round = rounds[skill];
    if (round.solved) return;
    if (!correct) {
      $('math-feedback').textContent = skill === 'count' ? 'Conta ancora, un pallino alla volta.' : 'Guarda il numero e riprova.';
      return;
    }
    round.solved = true;
    stars++;
    saveMath();
    showStars();
    showMathResult();
    $('math-next').focus();
  }

  function showMathResult() {
    const round = rounds[skill];
    const number = round.order[round.index];
    const finished = round.index === numbers.length - 1;
    $('math-progress').value = round.index + 1;
    $('math-feedback').className = 'correct';
    $('math-feedback').textContent = (finished ? 'Giro completato! ' : 'Ben fatto! ') + number + ' = ' + names[number - 1];
    $('math-answer').querySelectorAll('button, input').forEach(control => { control.disabled = true; });
    $('math-next').textContent = finished ? 'Rigioca' : 'Prossimo esercizio';
    $('math-next').hidden = false;
  }

  $('math-next').onclick = () => {
    if (isPlacement()) {
      placements[skill] = newPlacementRound();
      chosenDigit = null;
      renderMath(true);
      saveMath();
      return;
    }
    const round = rounds[skill];
    if (round.index === numbers.length - 1) rounds[skill] = newMathRound();
    else {
      round.index++;
      round.solved = false;
    }
    renderMath(true);
    saveMath();
  };
  mathButtons.forEach(control => {
    control.onclick = () => {
      skill = control.dataset.mathMode;
      renderMath(true);
      saveMath();
    };
  });
  for (const [id, control] of Object.entries(subjectButtons)) {
    control.onclick = () => showSubject(id, true);
  }
  restoreMath();
  showSubject(subject);
}
