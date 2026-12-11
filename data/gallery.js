/**
 * Galeria de Ilustrações Desbloqueáveis (CGs) — HEARTS IN BETWEEN
 */
window.GAME_DATA = window.GAME_DATA || {};

window.GAME_DATA.gallery = [
  {
    id: 'cg_arrival',
    title: 'Novos Horizontes',
    subtitle: 'Prólogo — Chegada à Atelier Vesper',
    character: 'lucas',
    type: 'composite',
    bg: 'studio_day',
    portraits: ['assets/characters/lucas_protagonist_cutout.png'],
    mood: 'warm-morning',
    caption: 'Uma cidade nova, um caderno em branco e o primeiro passo antes de tudo mudar.'
  },
  {
    id: 'cg_rafael_rooftop',
    title: 'Fissuras na Armadura',
    subtitle: 'Rota Rafael — Evento 6: Um momento a sós',
    character: 'rafael',
    type: 'composite',
    bg: 'rooftop_night',
    portraits: ['assets/characters/rafael_blush_cutout.png', 'assets/characters/lucas_protagonist_cutout.png'],
    mood: 'twilight-tension',
    caption: 'Sob as luzes frias do terraço, o orgulho de Rafael cede por um segundo — revelando o medo silencioso por trás da ironia.'
  },
  {
    id: 'cg_rafael_kiss',
    title: 'Atenção Exclusiva',
    subtitle: 'Rota Rafael — Final Verdadeiro',
    character: 'rafael',
    type: 'composite_kiss',
    bg: 'rooftop_night',
    portraits: ['assets/characters/rafael_blush_cutout.png', 'assets/characters/lucas_protagonist_cutout.png'],
    mood: 'golden-twilight',
    caption: '"Se eu disser que não sei mais dividir você com ninguém... você para de fugir de mim?"'
  },
  {
    id: 'cg_caio_cafe',
    title: 'Chuva na Vitrine',
    subtitle: 'Rota Caio — Evento 6: Um momento a sós',
    character: 'caio',
    type: 'composite',
    bg: 'cafe',
    portraits: ['assets/characters/caio_soft_cutout.png', 'assets/characters/lucas_protagonist_cutout.png'],
    mood: 'amber-rain',
    caption: 'Sem piadas nem desculpas ensaiadas: apenas dois cafés esfriando e um olhar que diz tudo o que Caio temia perder.'
  },
  {
    id: 'cg_caio_kiss',
    title: 'O Agora em Dourado',
    subtitle: 'Rota Caio — Final Verdadeiro',
    character: 'caio',
    type: 'image',
    src: 'assets/cgs/cg_caio_kiss.jpg',
    mood: 'sunset-flare',
    caption: 'Entre o pôr do sol e a cidade lá embaixo, Caio finalmente deixa de fugir do futuro — porque o futuro está nos braços dele.'
  },
  {
    id: 'cg_henrique_evening',
    title: 'Variável Não Catalogada',
    subtitle: 'Rota Henrique — Evento 6: Um momento a sós',
    character: 'henrique',
    type: 'composite',
    bg: 'studio_day',
    portraits: ['assets/characters/henrique_default_cutout.png', 'assets/characters/lucas_protagonist_cutout.png'],
    mood: 'indigo-lamp',
    caption: 'Quando todas as anotações falham, restam apenas as mãos cuidadosas dele ajustando o casaco sobre seus ombros.'
  },
  {
    id: 'cg_henrique_kiss',
    title: 'Prova Definitiva',
    subtitle: 'Rota Henrique — Final Verdadeiro',
    character: 'henrique',
    type: 'composite_kiss',
    bg: 'apartment_night',
    portraits: ['assets/characters/henrique_default_cutout.png', 'assets/characters/lucas_protagonist_cutout.png'],
    mood: 'moonlight-amber',
    caption: '"Eu tentei reduzir o que sinto a um argumento lógico. Falhei em todas as tentativas — e nunca fiquei tão aliviado por errar."'
  }
];
