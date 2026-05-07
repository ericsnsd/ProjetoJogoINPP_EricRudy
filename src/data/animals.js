// ==============================================================
// ANIMAIS DO PANTANAL — 12 espécies em 3 categorias (4 + 4 + 4)
// ==============================================================
// Cada animal tem:
//   - id, name, scientific, category, emoji, color
//   - facts: ARRAY de curiosidades (pode ter 1 ou mais).
//     A primeira é a "destaque" usada no Game Over.
//     Para adicionar nova curiosidade, basta acrescentar string ao array.
//   - synth: assinatura sintética (rede de segurança)
//   - audioFile / imageFile: nomes dos arquivos em /public/
//   - focus: enquadramento da foto (object-position do CSS).
//     Valores: 'center' (padrão), 'top', 'bottom', 'left', 'right',
//     ou combinados: 'top right', 'bottom left', etc.
//     Use 'top' quando a cabeça do animal está em cima da foto e o
//     crop padrão a corta. Se omitido, usa 'center'.

export const ANIMALS = [
  // ─────────────  MAMÍFEROS  ─────────────
  {
    id: 'onca-pintada',
    name: 'Onça-pintada',
    scientific: 'Panthera onca',
    category: 'Mamífero',
    emoji: '🐆',
    color: '#d4a23c',
    facts: [
      'É o maior felino das Américas e o terceiro maior do mundo. Tem a mordida mais forte entre todos os felinos do planeta.',
    ],
    synth: { type: 'sawtooth', baseFreq: 110, duration: 1.2, vibrato: 8, sweep: -30 },
    audioFile: 'onca.m4a',
    imageFile: 'oncapintada.png',
    focus: 'center',
  },
  {
    id: 'capivara',
    name: 'Capivara',
    scientific: 'Hydrochoerus hydrochaeris',
    category: 'Mamífero',
    emoji: '🦫',
    color: '#a04a25',
    facts: [
      'É o maior roedor do mundo. Vive em grupos perto da água e seus dentes nunca param de crescer.',
    ],
    synth: { type: 'square', baseFreq: 320, duration: 0.5, vibrato: 0, sweep: 80 },
    audioFile: 'capivara.m4a',
    imageFile: 'capivara.png',
    focus: 'bottom',
  },
  {
    id: 'anta',
    name: 'Anta',
    scientific: 'Tapirus terrestris',
    category: 'Mamífero',
    emoji: '🦏',
    color: '#7a5230',
    facts: [
      'É o maior mamífero terrestre do Brasil. Chamada de "jardineira da floresta" por dispersar sementes através das fezes.',
    ],
    synth: { type: 'triangle', baseFreq: 480, duration: 0.9, vibrato: 0, sweep: -160 },
    audioFile: 'anta.m4a',
    imageFile: 'anta.png',
    focus: 'center',
  },
  {
    id: 'lobo-guara',
    name: 'Lobo-guará',
    scientific: 'Chrysocyon brachyurus',
    category: 'Mamífero',
    emoji: '🐺',
    color: '#c9622f',
    facts: [
      'Tem pernas longas para enxergar acima do capim alto do Cerrado e Pantanal. Seu uivo característico é chamado de "aboio".',
    ],
    synth: { type: 'sine', baseFreq: 220, duration: 1.4, vibrato: 4, sweep: 80 },
    audioFile: 'loboguara.mp3',
    imageFile: 'loboguara.png',
    focus: 'top',
  },

  // ─────────────  AVES  ─────────────
  {
    id: 'tuiuiu',
    name: 'Tuiuiú',
    scientific: 'Jabiru mycteria',
    category: 'Ave',
    emoji: '🦩',
    color: '#1e6091',
    facts: [
      'É a ave-símbolo do Pantanal. Pode chegar a 1,4 m de altura e fazer ninhos de até 2 metros de diâmetro no topo de árvores.',
    ],
    synth: { type: 'square', baseFreq: 150, duration: 0.4, vibrato: 0, sweep: 0, repeats: 4, gap: 0.18 },
    audioFile: 'tuiuiu.mp3',
    imageFile: 'tuiuiu.png',
    focus: 'top',
  },
  {
    id: 'arara-azul',
    name: 'Arara-azul',
    scientific: 'Anodorhynchus hyacinthinus',
    category: 'Ave',
    emoji: '🦜',
    color: '#1e6091',
    facts: [
      'É a maior arara do mundo. Está classificada como vulnerável e se alimenta principalmente de cocos de duas palmeiras: acuri e bocaiúva.',
    ],
    synth: { type: 'sawtooth', baseFreq: 880, duration: 0.6, vibrato: 18, sweep: -100 },
    audioFile: 'araraazul.m4a',
    imageFile: 'araraazul.png',
    focus: 'top',
  },
  {
    id: 'tucano-toco',
    name: 'Tucano-toco',
    scientific: 'Ramphastos toco',
    category: 'Ave',
    emoji: '🦤',
    color: '#f2a30f',
    facts: [
      'É o maior tucano do mundo. Usa o bicão colorido para regular a temperatura do corpo, irradiando calor.',
    ],
    synth: { type: 'triangle', baseFreq: 720, duration: 0.25, vibrato: 0, sweep: 0, repeats: 5, gap: 0.12 },
    audioFile: 'tucano.m4a',
    imageFile: 'tucano.png',
    focus: 'top',
  },
  {
    id: 'seriema',
    name: 'Seriema',
    scientific: 'Cariama cristata',
    category: 'Ave',
    emoji: '🐓',
    color: '#d4a23c',
    facts: [
      'Corre mais do que voa, alcançando 70 km/h. Seu canto agudo e repetitivo é ouvido a mais de 1 km de distância.',
    ],
    synth: { type: 'sine', baseFreq: 1200, duration: 0.18, vibrato: 0, sweep: -200, repeats: 6, gap: 0.1 },
    audioFile: 'seriema.m4a',
    imageFile: 'seriema.png',
    focus: 'top right',
  },

  // ─────────────  RÉPTEIS E ANFÍBIOS  ─────────────
  {
    id: 'jacare',
    name: 'Jacaré-do-Pantanal',
    scientific: 'Caiman yacare',
    category: 'Réptil',
    emoji: '🐊',
    color: '#3f5236',
    facts: [
      'Há cerca de 10 milhões de jacarés no Pantanal — uma das maiores populações de crocodilianos do planeta.',
    ],
    synth: { type: 'sawtooth', baseFreq: 75, duration: 1.6, vibrato: 16, sweep: -10 },
    audioFile: 'jacare.m4a',
    imageFile: 'jacare.png',
    focus: 'top',
  },
  {
    id: 'sucuri',
    name: 'Sucuri',
    scientific: 'Eunectes murinus',
    category: 'Réptil',
    emoji: '🐍',
    color: '#3f5236',
    facts: [
      'É a maior serpente do Brasil em massa. Pode pesar mais de 200 kg e dá à luz filhotes vivos dentro da água.',
    ],
    synth: { type: 'sawtooth', baseFreq: 200, duration: 1.8, vibrato: 0, sweep: 0, noiseGain: 0.4 },
    audioFile: 'sucuri.m4a',
    imageFile: 'sucuri.png',
    focus: 'center',
  },
  {
    id: 'sapo-cururu',
    name: 'Sapo-cururu',
    scientific: 'Rhinella schneideri',
    category: 'Anfíbio',
    emoji: '🐸',
    color: '#7a8a6a',
    facts: [
      'Um dos maiores sapos do Brasil. Possui glândulas paratoides atrás dos olhos que liberam toxinas como defesa.',
    ],
    synth: { type: 'square', baseFreq: 180, duration: 0.18, vibrato: 30, sweep: 0, repeats: 8, gap: 0.08 },
    audioFile: 'sapocururu.m4a',
    imageFile: 'sapocururu.png',
    focus: 'top',
  },
  {
    id: 'ra-pimenta',
    name: 'Rã-pimenta',
    scientific: 'Leptodactylus labyrinthicus',
    category: 'Anfíbio',
    emoji: '🐸',
    color: '#7a8a6a',
    facts: [
      'Conhecida por seu coaxar agudo nas noites de chuva no Pantanal. Os girinos podem ser canibais quando há pouca comida.',
    ],
    synth: { type: 'triangle', baseFreq: 540, duration: 0.12, vibrato: 0, sweep: 60, repeats: 10, gap: 0.06 },
    audioFile: 'rapimenta.m4a',
    imageFile: 'rapimenta.png',
    focus: 'center',
  },
];

// Helper: encontra um animal por id
export const findAnimal = (id) => ANIMALS.find((a) => a.id === id);

// Helper: retorna conjunto de N animais (para níveis fácil/médio).
// Garante diversidade — pega N proporcional de cada categoria.
export const getAnimalsForDifficulty = (count) => {
  if (count >= ANIMALS.length) return ANIMALS;

  const byCategory = ANIMALS.reduce((acc, a) => {
    (acc[a.category] = acc[a.category] || []).push(a);
    return acc;
  }, {});

  const categories = Object.keys(byCategory);
  const perCategory = Math.floor(count / categories.length);
  const remainder = count - perCategory * categories.length;

  const selected = [];
  categories.forEach((cat, i) => {
    const take = perCategory + (i < remainder ? 1 : 0);
    selected.push(...byCategory[cat].slice(0, take));
  });
  return selected;
};

// Helper: agrupa todos os animais por categoria
// (usado pela tela "Curiosidades" / Hall das Curiosidades)
export const groupAnimalsByCategory = () => {
  const groups = {};
  for (const a of ANIMALS) {
    if (!groups[a.category]) groups[a.category] = [];
    groups[a.category].push(a);
  }
  return groups;
};
