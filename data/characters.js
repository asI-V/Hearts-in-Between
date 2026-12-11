/**
 * Perfis completos dos personagens de HEARTS IN BETWEEN
 */
window.GAME_DATA = window.GAME_DATA || {};

window.GAME_DATA.protagonist = {
  id: 'lucas',
  defaultName: 'Lucas',
  surname: 'Andrade',
  age: 24,
  role: 'Curador Júnior & Designer Editorial na Atelier Vesper',
  portrait: 'assets/characters/lucas_protagonist_cutout.png',
  avatar: 'assets/characters/lucas_protagonist.jpg',
  bio: 'Recém-chegado à cidade após aceitar uma vaga na renomada Atelier Vesper, você busca recomeçar do zero — construindo carreira, laços verdadeiros e descobrindo que o coração raramente segue o planejamento.'
};

window.GAME_DATA.characters = {
  rafael: {
    id: 'rafael',
    name: 'Rafael',
    surname: 'Montenegro',
    fullName: 'Rafael Montenegro',
    archetype: 'O Egocêntrico Encantador',
    age: 27,
    occupation: 'Diretor Criativo Sênior — Atelier Vesper',
    accentColor: '#7b93b8',
    badgeBg: 'rgba(123, 147, 184, 0.16)',
    portraits: {
      default: 'assets/characters/rafael_default_cutout.png',
      blush: 'assets/characters/rafael_blush_cutout.png',
      soft: 'assets/characters/rafael_blush_cutout.png'
    },
    appearance: '1,86m, cabelos pretos brilhantes penteados para trás com mechas soltas, maxilar marcado, olhos cinza-azulados penetrantes e terno/colete impecável de camisa entreaberta.',
    personality: 'Vaidoso, confiante, dramático, orgulhoso e competitivo. Provoca com facilidade, raramente admite um erro e esconde inseguranças profundas atrás de uma armadura impecável. Quando se apaixona, deseja a atenção exclusiva do protagonista sem saber pedir por ela.',
    history: 'Cresceu em uma família onde afeto era medido por prestígio e resultados. Aprendeu cedo a nunca mostrar fraqueza, usando o charme e o sarcasmo como escudo até conhecer alguém que enxerga através da fachada.',
    likes: ['Café espresso duplo sem açúcar', 'Vinhos tintos secos', 'Elogios sinceros ao seu olhar estético', 'Conversas tardias no terraço', 'Arquitetura noturna'],
    dislikes: ['Ser ignorado', 'Desleixo ou improviso preguiçoso', 'Pena', 'Perder apostas', 'Bebidas excessivamente doces'],
    flaws: ['Orgulho excessivo', 'Teimosia', 'Ciúme disfarçado de ironia'],
    qualities: ['Lealdade feroz a quem protege', 'Olhar criativo brilhante', 'Generosidade silenciosa nas crises'],
    voiceStyle: 'Cadência segura, frases polidas com duplo sentido, provocações elegantes e pausas calculadas.',
    romancePace: 'Lento na vulnerabilidade — reage bem a inteligência, segurança e sinceridade firme; recua diante de submissão vazia ou indiferença fria.'
  },

  caio: {
    id: 'caio',
    name: 'Caio',
    surname: 'Takahashi',
    fullName: 'Caio Takahashi',
    archetype: 'O Brincalhão Despreocupado',
    age: 25,
    occupation: 'Designer de Som & Fotógrafo Freelancer',
    accentColor: '#e2a36b',
    badgeBg: 'rgba(226, 163, 107, 0.16)',
    portraits: {
      default: 'assets/characters/caio_default_cutout.png',
      blush: 'assets/characters/caio_soft_cutout.png',
      soft: 'assets/characters/caio_soft_cutout.png'
    },
    appearance: '1,78m, cabelos escuros cacheados e bagunçados, óculos retangulares finos, olhos escuros luminosos e moletons confortáveis (especialmente o azul-marinho listrado).',
    personality: 'Espontâneo, divertido, extrovertido, impulsivo e curioso. Vive o momento, odeia regras sem sentido e às vezes ultrapassa limites sem notar. Por trás do riso fácil, guarda sentimentos profundos e inventa desculpas para estar sempre perto de quem ama.',
    history: 'Mudou de cidade várias vezes durante a juventude, tornando-se especialista em fazer amizades rápidas para disfarçar o medo de despedidas. Nunca criou raízes emocionais — até agora.',
    likes: ['Iced latte com caramelo', 'Discos de vinil e trilhas indie', 'Fotografia espontânea', 'Passeios sem roteiro', 'Jogos e apostas bobas'],
    dislikes: ['Burocracia rígida', 'Silêncios hostis', 'Falsidade social', 'Ser tratado como irresponsável quando está falando sério'],
    flaws: ['Impulsividade', 'Falta de filtro em momentos delicados', 'Tende a fugir de conversas pesadas com humor'],
    qualities: ['Calor humano contagiante', 'Presença acolhedora', 'Coragem afetiva genuína quando se entrega'],
    voiceStyle: 'Ágil, bem-humorada, cheia de apelidos improvisados e tropeços adoráveis quando fica sem graça.',
    romancePace: 'Aproxima-se rápido como amigo, mas demora a admitir medo de perder o vínculo; precisa de limites claros e afeto genuíno.'
  },

  henrique: {
    id: 'henrique',
    name: 'Henrique',
    surname: 'Seidel',
    fullName: 'Henrique Seidel',
    archetype: 'O Intelectual Desconcertante',
    age: 26,
    occupation: 'Estrategista de Pesquisa & Arquivista Editorial',
    accentColor: '#8db39e',
    badgeBg: 'rgba(141, 179, 158, 0.16)',
    portraits: {
      default: 'assets/characters/henrique_default_cutout.png',
      blush: 'assets/characters/henrique_default_cutout.png',
      soft: 'assets/characters/henrique_default_cutout.png'
    },
    appearance: '1,81m, cabelo loiro-cinza macio repartido com cuidado, olhos cor de avelã atentos, terno grafite bem alinhado, gravata azul-marinho de poás e crachá funcional.',
    personality: 'Analítico, inteligente, observador e questionador. Ama debates profundos, tem humor seco inesperado e detesta superficialidade. Não entende indiretas românticas, mas demonstra carinho lembrando de cada detalhe das necessidades do protagonista.',
    history: 'Sempre foi o "exemplo de racionalidade" desde criança. Acostumado a resolver a vida sozinho entre arquivos e ensaios, entra em curto-circuito quando descobre que o afeto não obedece à lógica.',
    likes: ['Chá oolong e infusões artesanais', 'Debates honestos tarde da noite', 'Cadernos encadernados em linho', 'Chuva contra a vidraça', 'Coerência entre fala e atitude'],
    dislikes: ['Conversas vazias', 'Jogos psicológicos', 'Barulho sem propósito', 'Indiretas ambíguas usadas para manipular'],
    flaws: ['Distanciamento aparente', 'Excesso de racionalização', 'Literalidade desconcertante no flerte'],
    qualities: ['Memória afetiva impecável para detalhes', 'Honestidade cristalina', 'Estabilidade emocional e cuidado silencioso'],
    voiceStyle: 'Precisa, calma e elegante, pontuada por observações secas surpreendentemente afetuosas.',
    romancePace: 'O mais lento e criterioso — só baixa as defesas com respeito intelectual, paciência e clareza sincera.'
  }
};

window.GAME_DATA.secondary = {
  marina: {
    id: 'marina',
    name: 'Marina',
    fullName: 'Marina Vasconcelos',
    role: 'Produtora Cultural',
    portrait: null,
    accentColor: '#c79b8e'
  },
  thiago: {
    id: 'thiago',
    name: 'Thiago',
    fullName: 'Thiago Moreira',
    role: 'Curador Convidado',
    portrait: null,
    accentColor: '#9c95a6'
  }
};
