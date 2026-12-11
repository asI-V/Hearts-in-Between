/**
 * Sistema de Presentes de HEARTS IN BETWEEN
 * Cada presente possui reações personalizadas e impacto oculto por personagem.
 */
window.GAME_DATA = window.GAME_DATA || {};

window.GAME_DATA.gifts = [
  {
    id: 'espresso_beans',
    name: 'Grãos Especiais de Torra Escura',
    subtitle: 'Edição limitada de cafeteria artesanal',
    icon: '☕',
    description: 'Um pacote aromático de café de origem única, notas intensas de cacau amargo e zero doçura artificial.',
    preferredBy: ['rafael'],
    effects: {
      rafael: { affinity: 12, trust: 6, intimacy: 6, romance: 10 },
      caio: { affinity: 4, trust: 2, intimacy: 2, romance: 2 },
      henrique: { affinity: 6, trust: 4, intimacy: 2, romance: 3 }
    },
    reactions: {
      rafael: 'Rafael ergue uma sobrancelha, surpreso — mas o canto da boca se curva num sorriso genuíno. "Você realmente prestou atenção no que eu bebo... Perigoso da sua parte."',
      caio: 'Caio cheira o pacote e faz uma careta divertida. "Uau, isso tem cheiro de quem vira a noite trabalhando! Vou precisar de muito leite e caramelo nisso aqui."',
      henrique: 'Henrique examina o rótulo com interesse. "Torra escura de altitude elevada. Excelente escolha — embora eu ainda prefira chá depois das cinco."'
    }
  },
  {
    id: 'vinyl_indie',
    name: 'Vinil Raro de Trilha Sonora Indie',
    subtitle: 'Prensagem colorida com encarte ilustrado',
    icon: '💿',
    description: 'Um álbum instrumental melancólico e vibrante que toca baixo nos melhores cafés noturnos da cidade.',
    preferredBy: ['caio'],
    effects: {
      rafael: { affinity: 5, trust: 3, intimacy: 3, romance: 4 },
      caio: { affinity: 14, trust: 8, intimacy: 8, romance: 12 },
      henrique: { affinity: 7, trust: 5, intimacy: 4, romance: 5 }
    },
    reactions: {
      rafael: 'Rafael gira a capa entre os dedos com apreciação estética. "Design de capa interessante. Tem bom gosto quando não está tentando parecer modesto."',
      caio: 'Os olhos de Caio brilham atrás dos óculos antes mesmo de ele conseguir esconder o sorriso. "Espera... você achou essa edição?! Ei, não me faz ficar emocionado assim no meio do corredor!"',
      henrique: 'Henrique lê os créditos da contracapa com atenção. "A mixagem analógica desse estúdio é notável. Obrigado — vou ouvir enquanto reviso os manuscritos."'
    }
  },
  {
    id: 'oolong_linen',
    name: 'Kit Chá Oolong & Caderno de Linho',
    subtitle: 'Folhas inteiras de alta montanha + capa costurada',
    icon: '🍵',
    description: 'Chá oolong aromático acompanhado de um caderno minimalista de papel creme sem pauta.',
    preferredBy: ['henrique'],
    effects: {
      rafael: { affinity: 6, trust: 4, intimacy: 3, romance: 4 },
      caio: { affinity: 3, trust: 2, intimacy: 2, romance: 2 },
      henrique: { affinity: 14, trust: 10, intimacy: 8, romance: 12 }
    },
    reactions: {
      rafael: 'Rafael analisa o acabamento do linho. "Minimalista e bem feito. Combina bastante com seu jeito observador, na verdade."',
      caio: 'Caio ri baixinho folheando o caderno. "Que chique! Se eu escrever minhas ideias aqui, prometo tentar não rabiscar bonequinhos na margem."',
      henrique: 'Henrique fica em silêncio por um segundo a mais que o normal, os dedos tocando a capa de linho com cuidado quase reverente. "...Você lembrou até da textura de papel que eu prefiro. Isso é... mais do que atencioso."'
    }
  },
  {
    id: 'cufflinks_silver',
    name: 'Abotoaduras Minimalistas em Prata Escovada',
    subtitle: 'Peça arquitetônica de linha limpa',
    icon: '✨',
    description: 'Um par discreto e sofisticado de abotoaduras geométricas em prata fosca.',
    preferredBy: ['rafael'],
    effects: {
      rafael: { affinity: 14, trust: 8, intimacy: 10, romance: 14 },
      caio: { affinity: -2, trust: 0, intimacy: 0, romance: -2 },
      henrique: { affinity: 8, trust: 5, intimacy: 5, romance: 6 }
    },
    reactions: {
      rafael: 'Rafael prende a respiração por uma fração de segundo antes de sorrir devagar, os olhos cinzentos fixos nos seus. "Cuidado com o que você me dá, Lucas. Vou usar isso hoje mesmo — e todos vão perguntar quem escolheu."',
      caio: 'Caio coça a nuca atrás dos óculos, meio sem jeito. "Poxa, é bonito demais... acho que a última vez que usei camisa social foi num casamento há três anos. Mas vale pela intenção!"',
      henrique: 'Henrique inclina a cabeça analisando o corte geométrico. "Proporção áurea no fecho. É elegante, e surpreendentemente prático."'
    }
  },
  {
    id: 'caramel_film',
    name: 'Filme Analógico 35mm & Balas de Caramelo',
    subtitle: 'Combo espontâneo de bolso',
    icon: '🎞️',
    description: 'Um rolo de filme fotográfico de cores quentes junto de um pacotinho de caramelos artesanais.',
    preferredBy: ['caio'],
    effects: {
      rafael: { affinity: -3, trust: -1, intimacy: 0, romance: -3 },
      caio: { affinity: 12, trust: 9, intimacy: 10, romance: 12 },
      henrique: { affinity: 4, trust: 3, intimacy: 2, romance: 2 }
    },
    reactions: {
      rafael: 'Rafael olha para o pacote de caramelos como se fosse um enigma duvidoso. "Doce demais para o meu paladar. Mas guarde para quando precisar subornar alguém menos exigente."',
      caio: 'Caio solta uma risada alta e puxa você pelo pulso sem pensar duas vezes. "Caramelo E 35mm?! Tá tentando me conquistar oficial ou é só meu aniversário adiantado?"',
      henrique: 'Henrique pega o rolo de filme com curiosidade. "Sensibilidade ISO 400. Deve funcionar bem em fim de tarde nublado. Obrigado."'
    }
  },
  {
    id: 'fountain_ink',
    name: 'Tinteiro Azul-Noite & Marcador Metálico',
    subtitle: 'Edição de arquivo e escrita fina',
    icon: '✒️',
    description: 'Vidro facetado de tinta azul profunda e marcador fino gravado em latão escovado.',
    preferredBy: ['henrique'],
    effects: {
      rafael: { affinity: 8, trust: 5, intimacy: 4, romance: 6 },
      caio: { affinity: 4, trust: 3, intimacy: 2, romance: 2 },
      henrique: { affinity: 12, trust: 11, intimacy: 9, romance: 13 }
    },
    reactions: {
      rafael: 'Rafael aprova com um aceno elegante. "Azul-noite é uma cor com presença. Bom sinal."',
      caio: 'Caio gira o marcador nos dedos tentando equilibrá-lo. "Olha, parece coisa de filme antigo! Se eu derrubar tinta na mesa, você finge que não viu?"',
      henrique: 'As orelhas de Henrique ficam levemente ruborizadas enquanto ele ajusta o crachá. "Eu... estava justamente terminando meu último frasco. Você observa mais do que deixa transparecer, Lucas."'
    }
  }
];
