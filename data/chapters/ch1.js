/**
 * CAPÍTULO 1 — PRIMEIROS ENCONTROS
 * Contém exatamente 3 eventos decisórios:
 *   Evento 1 — Um encontro inesperado
 *   Evento 2 — O convite
 *   Evento 3 — Uma escolha importante
 */
window.GAME_DATA = window.GAME_DATA || {};
window.GAME_DATA.chapters = window.GAME_DATA.chapters || {};

window.GAME_DATA.chapters[1] = {
  id: 1,
  title: 'Capítulo 1 — Primeiros Encontros',
  subtitle: 'Uma nova cidade, chuva na vitrine e três olhares impossíveis de ignorar.',
  nodes: {
    // =========================================================
    // EVENTO 1 — UM ENCONTRO INESPERADO
    // =========================================================
    c1_start: {
      chapter: 1,
      eventNumber: 1,
      eventTitle: 'Evento 1 — Um encontro inesperado',
      bg: 'studio_day',
      mood: 'rain',
      speaker: 'narrator',
      cg: 'cg_arrival',
      text: 'Setembro começou com cheiro de asfalto molhado e caixas ainda fechadas no seu apartamento novo. Mudar de cidade para trabalhar na Atelier Vesper parecia corajoso no papel — até a primeira manhã chuvosa lembrar que você praticamente não conhece ninguém aqui.',
      next: 'c1_e1_2'
    },
    c1_e1_2: {
      chapter: 1,
      eventNumber: 1,
      eventTitle: 'Evento 1 — Um encontro inesperado',
      bg: 'cafe',
      mood: 'rain',
      speaker: 'lucas',
      char: { id: 'lucas', expr: 'default', position: 'center' },
      text: 'Você aperta a pasta do portfólio contra o casaco ao cruzar a calçada em frente ao estúdio. O vento vira seu guarda-chuva quase do avesso no exato segundo em que alguém sai às pressas da cafeteria da esquina.',
      next: 'c1_e1_3'
    },
    c1_e1_3: {
      chapter: 1,
      eventNumber: 1,
      eventTitle: 'Evento 1 — Um encontro inesperado',
      bg: 'cafe',
      mood: 'rain',
      speaker: 'caio',
      char: { id: 'caio', expr: 'default', position: 'center' },
      text: '"Whoa— cuidado aí!" O impacto não é forte, mas dois rolos de filme fotográfico escapam do bolso de um moletom azul-marinho e rolam pela poça d’água rasa. O rapaz de cabelos escuros cacheados e óculos levemente respingados dá um sorriso torto sem perder o humor. "Eu juro que normalmente tenho mais coordenação antes do segundo café."',
      next: 'c1_e1_4'
    },
    c1_e1_4: {
      chapter: 1,
      eventNumber: 1,
      eventTitle: 'Evento 1 — Um encontro inesperado',
      bg: 'cafe',
      mood: 'rain',
      speaker: 'henrique',
      char: { id: 'henrique', expr: 'default', position: 'right' },
      text: 'Antes que você se abaixe, outra mão já recolheu suas folhas soltas do portfólio — evitando que tocassem o chão molhado. Um homem de terno impecável, gravata de poás e crachá funcional no pescoço examina a capa seca com calma precisa. "Papel algodão 300g. Teria sido um prejuízo considerável se molhasse."',
      next: 'c1_e1_5'
    },
    c1_e1_5: {
      chapter: 1,
      eventNumber: 1,
      eventTitle: 'Evento 1 — Um encontro inesperado',
      bg: 'cafe',
      mood: 'rain',
      speaker: 'rafael',
      char: { id: 'rafael', expr: 'default', position: 'left' },
      text: 'Da marquise ao lado, uma risada baixa e polida corta o som da chuva. Um homem alto de cabelos pretos perfeitamente alinhados e olhar cinza-azulado observa a cena inteira com um meio-sorriso arrogante, segurando um cigarro apagado entre os dedos. "Que entrada teatral. É sempre assim dramático para começar num emprego novo, novato?"',
      next: 'c1_e1_6'
    },
    c1_e1_6: {
      chapter: 1,
      eventNumber: 1,
      eventTitle: 'Evento 1 — Um encontro inesperado',
      bg: 'cafe',
      mood: 'rain',
      speaker: 'narrator',
      text: 'Os três trabalham ou colaboram na Atelier Vesper — e cada par de olhos aguarda, à sua maneira, para ver quem você é sob pressão.',
      choices: [
        {
          text: 'Sorrir para Caio, ajudar a secar os filmes dele no guardanapo e brincar sobre o desastre matinal.',
          effects: { caio: { affinity: 8, trust: 5, intimacy: 4, romance: 6 }, henrique: { affinity: 2 }, rafael: { affinity: 0 } },
          flags: { e1_focus: 'caio' },
          note: 'No primeiro encontro na chuva, você escolheu acolher o caos bem-humorado de Caio.',
          next: 'c1_e1_caio'
        },
        {
          text: 'Agradecer Henrique com sinceridade, notando como ele protegeu seu portfólio antes mesmo de se apresentar.',
          effects: { henrique: { affinity: 8, trust: 7, intimacy: 4, romance: 6 }, caio: { affinity: 2 }, rafael: { affinity: 1 } },
          flags: { e1_focus: 'henrique' },
          note: 'No primeiro encontro, você valorizou a atenção silenciosa de Henrique.',
          next: 'c1_e1_henrique'
        },
        {
          text: 'Sustentar o olhar de Rafael sem recuar: "Se isso já te impressionou, espera até ver meu trabalho lá dentro."',
          effects: { rafael: { affinity: 9, trust: 4, intimacy: 5, romance: 7 }, caio: { affinity: 2 }, henrique: { affinity: 2 } },
          flags: { e1_focus: 'rafael' },
          note: 'No primeiro encontro, você respondeu à provocação de Rafael no mesmo nível.',
          next: 'c1_e1_rafael'
        }
      ]
    },
    c1_e1_caio: {
      chapter: 1,
      eventNumber: 1,
      eventTitle: 'Evento 1 — Um encontro inesperado',
      bg: 'cafe',
      mood: 'warm',
      speaker: 'caio',
      char: { id: 'caio', expr: 'soft', position: 'center' },
      text: 'Caio pisca atrás dos óculos quando você estende um lenço seco para o rolo de filme. O sorriso dele muda — fica menos ensaiado e mais genuíno. "Olha só... você nem me conhece e já salvou minhas fotos da semana. Prazer, {MC}. Sou o Caio. Acho que te devo no mínimo um café decente depois."',
      next: 'c1_e2_intro'
    },
    c1_e1_henrique: {
      chapter: 1,
      eventNumber: 1,
      eventTitle: 'Evento 1 — Um encontro inesperado',
      bg: 'cafe',
      mood: 'warm',
      speaker: 'henrique',
      char: { id: 'henrique', expr: 'default', position: 'center' },
      text: 'Henrique inclina a cabeça por um breve segundo, como quem registra um dado inesperado. "Foi apenas reflexo prático, {MC}. Sou Henrique Seidel, da área de pesquisa e arquivo. Mas... fico satisfeito que tenha reparado." A voz dele é calma, mas o olhar permanece em você um segundo além do estritamente necessário.',
      next: 'c1_e2_intro'
    },
    c1_e1_rafael: {
      chapter: 1,
      eventNumber: 1,
      eventTitle: 'Evento 1 — Um encontro inesperado',
      bg: 'cafe',
      mood: 'twilight',
      speaker: 'rafael',
      char: { id: 'rafael', expr: 'default', position: 'center' },
      text: 'Por um instante, o sorriso ensaiado de Rafael vacila em surpresa divertida. Ele guarda o cigarro no bolso do colete e se aproxima o bastante para você sentir o perfume amadeirado discreto. "Audacioso logo às nove da manhã. Sou Rafael Montenegro. Vamos ver se o talento acompanha a língua afiada, {MC}."',
      next: 'c1_e2_intro'
    },

    // =========================================================
    // EVENTO 2 — O CONVITE
    // =========================================================
    c1_e2_intro: {
      chapter: 1,
      eventNumber: 2,
      eventTitle: 'Evento 2 — O convite',
      bg: 'studio_day',
      mood: 'warm',
      speaker: 'marina',
      text: 'Na sexta-feira seguinte, o sol finalmente atravessa os vidros altos da Atelier Vesper. Marina Vasconcelos apoia duas canecas perto da sua mesa com um sorriso cúmplice. "Primeira semana quase vencida, {MC}! Mas já notei que você virou assunto aqui dentro."',
      next: 'c1_e2_2'
    },
    c1_e2_2: {
      chapter: 1,
      eventNumber: 2,
      eventTitle: 'Evento 2 — O convite',
      bg: 'studio_day',
      mood: 'warm',
      speaker: 'rafael',
      char: { id: 'rafael', expr: 'default', position: 'left' },
      text: 'Antes que você responda a Marina, Rafael passa pela sua estação apoiando uma prancheta na divisória. "Estou subindo para revisar a iluminação da galeria superior. Preciso de olhos novos que ainda não estejam contaminados pelo tédio da equipe. Vem comigo agora, ou prefere ficar preenchendo planilhas?"',
      next: 'c1_e2_3'
    },
    c1_e2_3: {
      chapter: 1,
      eventNumber: 2,
      eventTitle: 'Evento 2 — O convite',
      bg: 'studio_day',
      mood: 'warm',
      speaker: 'caio',
      char: { id: 'caio', expr: 'default', position: 'right' },
      text: 'Quase no mesmo instante, Caio surge balançando os fones no pescoço e um copo extra de café gelado. "Ei, ignora o tom de chefe dramático dele! Eu tô indo testar a acústica na cafeteria da galeria — e comprei um iced latte com caramelo a mais totalmente sem querer. Bora fugir vinte minutos?"',
      next: 'c1_e2_4'
    },
    c1_e2_4: {
      chapter: 1,
      eventNumber: 2,
      eventTitle: 'Evento 2 — O convite',
      bg: 'studio_day',
      mood: 'warm',
      speaker: 'henrique',
      char: { id: 'henrique', expr: 'default', position: 'center' },
      text: 'De uma mesa próxima, Henrique ergue os olhos do catálogo impresso e coloca um marcador azul entre as páginas. "Não quero interromper a disputa de vocês, mas a documentação da exposição fecha às dezoito horas, {MC}. Se quiser revisar os textos comigo em silêncio no arquivo, preparei chá quente."',
      next: 'c1_e2_choice'
    },
    c1_e2_choice: {
      chapter: 1,
      eventNumber: 2,
      eventTitle: 'Evento 2 — O convite',
      bg: 'studio_day',
      speaker: 'narrator',
      text: 'Três convites completamente diferentes estão sobre a mesa — e o silêncio expectante mostra que sua escolha diz muito sobre o ritmo que você quer dar a esse recomeço.',
      choices: [
        {
          text: 'Aceitar o convite de Rafael e subir com ele para avaliar a iluminação da galeria.',
          effects: { rafael: { affinity: 10, trust: 6, intimacy: 7, romance: 8 }, caio: { affinity: -1 }, henrique: { affinity: 0 } },
          flags: { e2_choice: 'rafael' },
          note: 'Você aceitou o convite desafiador de Rafael na galeria superior.',
          next: 'c1_e2_rafael'
        },
        {
          text: 'Aceitar o café gelado de Caio e escapar com ele para testar os fones na cafeteria.',
          effects: { caio: { affinity: 10, trust: 7, intimacy: 7, romance: 8 }, rafael: { affinity: -2 }, henrique: { affinity: 0 } },
          flags: { e2_choice: 'caio' },
          note: 'Você fugiu com Caio para tomar café gelado e conversar sem pressa.',
          next: 'c1_e2_caio'
        },
        {
          text: 'Ir até a mesa de Henrique e aceitar revisar os catálogos com chá quente.',
          effects: { henrique: { affinity: 10, trust: 9, intimacy: 6, romance: 8 }, rafael: { affinity: -1 }, caio: { affinity: 0 } },
          flags: { e2_choice: 'henrique' },
          note: 'Você escolheu o silêncio produtivo e o chá preparado por Henrique.',
          next: 'c1_e2_henrique'
        },
        {
          text: 'Recusar os três com educação: ainda precisa terminar suas próprias anotações primeiro.',
          effects: { rafael: { affinity: -3, trust: 2 }, caio: { affinity: -2, trust: 1 }, henrique: { affinity: 4, trust: 5, romance: 2 } },
          flags: { e2_choice: 'none' },
          note: 'Você recusou os convites para manter seu espaço nesta primeira semana.',
          next: 'c1_e2_none'
        }
      ]
    },
    c1_e2_rafael: {
      chapter: 1,
      eventNumber: 2,
      eventTitle: 'Evento 2 — O convite',
      bg: 'gallery_evening',
      mood: 'twilight',
      speaker: 'rafael',
      char: { id: 'rafael', expr: 'default', position: 'center' },
      phoneMsg: { contact: 'rafael', time: '19:05', text: 'Para alguém que acabou de chegar, seu senso de enquadramento não é nada mal. Só não deixe isso subir à cabeça.' },
      text: 'Na galeria vazia, a luz dourada do fim de tarde recorta os ombros de Rafael. Quando você sugere inclinar dois graus o foco principal para evitar sombras duras nas telas, ele o observa de soslaio por um longo segundo. "Interessante... A maioria apenas concorda comigo. Você tem um olhar incômodo, {MC}. Acho que vou gostar de tê-lo por perto."',
      next: 'c1_e3_intro'
    },
    c1_e2_caio: {
      chapter: 1,
      eventNumber: 2,
      eventTitle: 'Evento 2 — O convite',
      bg: 'cafe',
      mood: 'warm',
      speaker: 'caio',
      char: { id: 'caio', expr: 'soft', position: 'center' },
      phoneMsg: { contact: 'caio', time: '18:42', text: 'obrigado por me salvar do tédio hoje!! prometo que da próxima vez pago um bolo junto com o café' },
      text: 'Na mesa do canto da cafeteria, Caio coloca um lado do fone no seu ouvido — aproximando o rosto o suficiente para você notar a leve curva dos cílios atrás das lentes. "Escuta essa bateria entrando agora..." Ele ri baixinho quando você fecha os olhos para ouvir. "Sabia que ia curtir. Sério, essa cidade tava precisando de alguém como você."',
      next: 'c1_e3_intro'
    },
    c1_e2_henrique: {
      chapter: 1,
      eventNumber: 2,
      eventTitle: 'Evento 2 — O convite',
      bg: 'studio_day',
      mood: 'warm',
      speaker: 'henrique',
      char: { id: 'henrique', expr: 'default', position: 'center' },
      phoneMsg: { contact: 'henrique', time: '19:18', text: 'Suas observações sobre a paginação foram incorporadas ao arquivo final. Obrigado pela colaboração silenciosa, Lucas.' },
      text: 'Entre pilhas organizadas de catálogos, Henrique serve o chá oolong sem perguntar se você quer açúcar — como se já tivesse observado seu hábito durante a semana. "Você pensa antes de falar. Isso é raro em ambientes criativos." Quando seus dedos se esbarram ao virar a mesma página, ele não recua imediatamente — apenas pisca devagar e ajeita a gravata.',
      next: 'c1_e3_intro'
    },
    c1_e2_none: {
      chapter: 1,
      eventNumber: 2,
      eventTitle: 'Evento 2 — O convite',
      bg: 'studio_day',
      speaker: 'narrator',
      phoneMsg: { contact: 'marina', time: '18:30', text: 'Ficou trabalhando até tarde? Não exagera na primeira semana! Amanhã tem a abertura da galeria — todo mundo vai estar lá.' },
      text: 'Rafael ergue uma sobrancelha orgulhosa e sai sem olhar para trás; Caio faz um bico dramático antes de acenar; apenas Henrique acena com respeito silencioso. Trabalhar sozinho traz foco — mas deixa no ar a sensação de ter adiado algo inevitável.',
      next: 'c1_e3_intro'
    },

    // =========================================================
    // EVENTO 3 — UMA ESCOLHA IMPORTANTE
    // =========================================================
    c1_e3_intro: {
      chapter: 1,
      eventNumber: 3,
      eventTitle: 'Evento 3 — Uma escolha importante',
      bg: 'gallery_evening',
      mood: 'sparkle',
      speaker: 'narrator',
      text: 'Sábado à noite. A Vernissage de Outono reúne artistas, curadores e convidados sob luzes quentes na galeria principal. Você segura uma taça de água com gás, tentando absorver tudo — até perceber o ambiente ao redor ganhar uma tensão inesperada.',
      next: 'c1_e3_2'
    },
    c1_e3_2: {
      chapter: 1,
      eventNumber: 3,
      eventTitle: 'Evento 3 — Uma escolha importante',
      bg: 'gallery_evening',
      mood: 'sparkle',
      speaker: 'thiago',
      text: '"Então é você o novo talento que a Marina não para de elogiar?" Thiago Moreira, curador convidado, se aproxima com um sorriso fácil e mão leve no seu ombro. "Aposto que estão te soterrando em tarefas técnicas. Quando quiser fugir da rigidez desse lugar, posso te mostrar os bastidores de verdade."',
      next: 'c1_e3_3'
    },
    c1_e3_3: {
      chapter: 1,
      eventNumber: 3,
      eventTitle: 'Evento 3 — Uma escolha importante',
      bg: 'gallery_evening',
      mood: 'twilight',
      speaker: 'rafael',
      char: { id: 'rafael', expr: 'default', position: 'left' },
      text: 'Antes que você responda, Rafael surge ao seu lado com uma taça de tinto e um sorriso gélido para Thiago. "Apreciamos seu entusiasmo, Thiago, mas {MC} está comigo esta noite analisando a ala sul." Logo atrás, Caio também se aproxima rápido com a câmera na mão — e Henrique já está a dois passos com duas folhas da programação nas mãos, claramente atento à cena.',
      next: 'c1_e3_4'
    },
    c1_e3_4: {
      chapter: 1,
      eventNumber: 3,
      eventTitle: 'Evento 3 — Uma escolha importante',
      bg: 'gallery_evening',
      mood: 'twilight',
      speaker: 'caio',
      char: { id: 'caio', expr: 'default', position: 'right' },
      text: '"Na verdade," Caio entra no meio sem cerimônia, ajustando os óculos, "eu combinei com {MC} de irmos lá fora pegar um ar antes que o discurso chato comece. Né?" Enquanto isso, Henrique limpa a garganta discretamente: "{MC}, o painel do segundo andar está vazio agora — se quiser conversar sem barulho."',
      next: 'c1_e3_choice'
    },
    c1_e3_choice: {
      chapter: 1,
      eventNumber: 3,
      eventTitle: 'Evento 3 — Uma escolha importante',
      bg: 'gallery_evening',
      speaker: 'narrator',
      text: 'Os olhares se cruzam em silêncio tenso. Com quem você decide passar o restante desta noite decisiva?',
      choices: [
        {
          text: 'Ficar ao lado de Rafael e entrar na brincadeira elegante dele para dispensar Thiago.',
          effects: { rafael: { affinity: 11, trust: 7, intimacy: 8, romance: 10 }, caio: { affinity: -2 }, henrique: { affinity: -1 } },
          flags: { ch1_memory: 'rafael', defended_rafael: true },
          note: 'Na vernissage, você escolheu a companhia e a aliança silenciosa de Rafael.',
          next: 'c1_e3_rafael'
        },
        {
          text: 'Rir da audácia de Caio, aceitar a fuga estratégica e sair com ele para a varanda fresca.',
          effects: { caio: { affinity: 11, trust: 8, intimacy: 8, romance: 10 }, rafael: { affinity: -3 }, henrique: { affinity: -1 } },
          flags: { ch1_memory: 'caio' },
          note: 'Na vernissage, você escapou do salão lotado ao lado de Caio.',
          next: 'c1_e3_caio'
        },
        {
          text: 'Agradecer aos outros e subir com Henrique para o painel silencioso do segundo andar.',
          effects: { henrique: { affinity: 11, trust: 10, intimacy: 7, romance: 10 }, rafael: { affinity: -2 }, caio: { affinity: -2 } },
          flags: { ch1_memory: 'henrique' },
          note: 'Na vernissage, você preferiu a calma profunda do segundo andar com Henrique.',
          next: 'c1_e3_henrique'
        }
      ]
    },
    c1_e3_rafael: {
      chapter: 1,
      eventNumber: 3,
      eventTitle: 'Evento 3 — Uma escolha importante',
      bg: 'gallery_evening',
      mood: 'twilight',
      speaker: 'rafael',
      char: { id: 'rafael', expr: 'blush', position: 'center' },
      text: 'Assim que Thiago se afasta, a postura impecável de Rafael relaxa por uma fração de segundo. Ele baixa o olhar para a sua taça, surpreendentemente sem a ironia habitual. "Não precisava me dar razão na frente de todo mundo." Ele faz uma pausa, a voz mais baixa. "Mas... obrigado. Não costumo gostar que disputem espaço comigo — e menos ainda quando diz respeito a você."',
      next: 'c1_end'
    },
    c1_e3_caio: {
      chapter: 1,
      eventNumber: 3,
      eventTitle: 'Evento 3 — Uma escolha importante',
      bg: 'rooftop_night',
      mood: 'night',
      speaker: 'caio',
      char: { id: 'caio', expr: 'soft', position: 'center' },
      text: 'Na varanda aberta para o céu noturno, Caio apoia os cotovelos no parapeito e solta o ar rindo. "Ufa! Se você ficasse lá dentro mais cinco minutos, eu ia acabar inventando um incêndio falso." Ele vira o rosto para você, os olhos brilhando sob as luzes da cidade. "Ei... valeu por ter vindo comigo. De verdade."',
      next: 'c1_end'
    },
    c1_e3_henrique: {
      chapter: 1,
      eventNumber: 3,
      eventTitle: 'Evento 3 — Uma escolha importante',
      bg: 'gallery_evening',
      mood: 'warm',
      speaker: 'henrique',
      char: { id: 'henrique', expr: 'default', position: 'center' },
      text: 'No mezanino quase deserto, o burburinho do evento vira um murmúrio distante. Henrique observa você analisar uma fotografia monocromática e comenta baixinho: "Aquele convidado estava invadindo seu conforto. Notei pelo modo como você segurou a taça." Ele ajusta o crachá, levemente sem jeito ao perceber que confessou observar tão de perto. "Fico feliz que tenha subido."',
      next: 'c1_end'
    },
    c1_end: {
      chapter: 1,
      eventNumber: 3,
      eventTitle: 'Fim do Capítulo 1',
      bg: 'apartment_night',
      mood: 'night',
      speaker: 'narrator',
      text: 'Quando você volta para casa naquela noite, a cidade já não parece tão estrangeira. Os primeiros laços foram lançados — e cada escolha deixará marcas mais fundas do que parece à primeira vista.',
      nextChapter: 2
    }
  }
};
