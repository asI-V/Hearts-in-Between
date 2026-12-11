/**
 * CAPÍTULO 3 — ENTRE ESCOLHAS E CONFISSÕES
 * Contém exatamente 3 eventos decisórios:
 *   Evento 7 — Afastamento
 *   Evento 8 — A oportunidade
 *   Evento 9 — A confissão (com Finais Verdadeiro, Neutro e Triste para cada rota)
 */
window.GAME_DATA = window.GAME_DATA || {};
window.GAME_DATA.chapters = window.GAME_DATA.chapters || {};

window.GAME_DATA.chapters[3] = {
  id: 3,
  title: 'Capítulo 3 — Entre Escolhas e Confissões',
  subtitle: 'Quando o medo de sentir demais ameaça erguer muros — e uma última chance decide tudo.',
  nodes: {
    // =========================================================
    // EVENTO 7 — AFASTAMENTO
    // =========================================================
    c3_start: {
      chapter: 3,
      eventNumber: 7,
      eventTitle: 'Evento 7 — Afastamento',
      bg: 'studio_day',
      mood: 'rain',
      speaker: 'marina',
      text: 'Na segunda-feira seguinte, algo muda no ar da Atelier Vesper. Marina se inclina perto da sua mesa falando baixo: "{MC}, aconteceu alguma coisa entre vocês? Desde sexta ele parece estar evitando até cruzar o mesmo corredor."',
      next: function (state) {
        const lead = window.GameEngine.getLeadingCharacter(state);
        return 'c3_e7_' + lead + '_1';
      }
    },

    // --- RAFAEL AFASTAMENTO ---
    c3_e7_rafael_1: {
      chapter: 3,
      eventNumber: 7,
      eventTitle: 'Evento 7 — Afastamento',
      bg: 'studio_day',
      mood: 'rain',
      speaker: 'rafael',
      char: { id: 'rafael', expr: 'default', position: 'center' },
      phoneMsg: { contact: 'rafael', time: '14:12', text: 'Estou sobrecarregado com a diretoria esta semana. Cancelarei nosso café de quinta — trate os ajustes direto com a Marina.' },
      text: 'Quando você finalmente cruza com Rafael no corredor, ele sequer para. A postura está rígida, a camisa fechada até quase o último botão, o olhar cinzento evitando o seu com frieza profissional. "Estou com a agenda fechada até sábado, {MC}. Envie suas dúvidas por e-mail."',
      choices: [
        {
          text: 'Segurar a porta antes que ele entre na sala: "Para de fugir atrás de trabalho, Rafael. O que houve com você?"',
          effects: { rafael: { affinity: 9, trust: 9, intimacy: 8, romance: 10 } },
          flags: { e7_action: 'confronted' },
          note: 'Você confrontou o afastamento de Rafael com firmeza, recusando o muro frio.',
          next: 'c3_e7_rafael_confront'
        },
        {
          text: 'Mandar uma mensagem sincera depois: "Se estiver assustado com a gente se aproximando, tudo bem. Mas não suma sem dizer nada."',
          effects: { rafael: { affinity: 8, trust: 10, intimacy: 7, romance: 8 } },
          flags: { e7_action: 'honest_note' },
          phoneReply: { contact: 'rafael', text: 'Se estiver assustado com a gente se aproximando, tudo bem. Mas não suma sem dizer nada.' },
          note: 'Você deu espaço sem fingir indiferença, tocando a raiz da insegurança de Rafael.',
          next: 'c3_e7_rafael_note'
        },
        {
          text: 'Aceitar o afastamento com orgulho igual: "Entendido, diretor. Não vou tomar seu tempo."',
          effects: { rafael: { affinity: -6, trust: -6, intimacy: -5, romance: -7 } },
          flags: { e7_action: 'pulled_back' },
          note: 'Seu orgulho respondeu ao orgulho dele — aumentando o abismo entre vocês.',
          next: 'c3_e7_rafael_cold'
        }
      ]
    },
    c3_e7_rafael_confront: {
      chapter: 3,
      eventNumber: 7,
      eventTitle: 'Evento 7 — Afastamento',
      bg: 'studio_day',
      mood: 'twilight',
      speaker: 'rafael',
      char: { id: 'rafael', expr: 'blush', position: 'center' },
      text: 'Rafael trava a mão na maçaneta. Ele olha ao redor para ter certeza de que o corredor está vazio antes de murmurar, quase irritado consigo mesmo: "Eu não sei fazer isso, {MC}. Não sei gostar de alguém sem querer controlar tudo — e perder o controle perto de você me apavora."',
      next: 'c3_e8_intro'
    },
    c3_e7_rafael_note: {
      chapter: 3,
      eventNumber: 7,
      eventTitle: 'Evento 7 — Afastamento',
      bg: 'apartment_night',
      mood: 'night',
      speaker: 'rafael',
      phoneMsg: { contact: 'rafael', time: '22:40', text: 'Você é irritantemente perceptivo. Não estou fugindo — só tentando colocar a cabeça no lugar. Me encontre no terraço no sábado.' },
      text: 'Horas depois, a resposta de Rafael chega no seu celular — breve, orgulhosa, mas claramente cedendo ao seu chamado.',
      next: 'c3_e8_intro'
    },
    c3_e7_rafael_cold: {
      chapter: 3,
      eventNumber: 7,
      eventTitle: 'Evento 7 — Afastamento',
      bg: 'studio_day',
      mood: 'rain',
      speaker: 'narrator',
      text: 'Rafael apenas inclina o queixo em silêncio e fecha a porta. Pelo resto da semana, vocês trocam apenas cumprimentos distantes como se a noite no terraço nunca tivesse existido.',
      next: 'c3_e8_intro'
    },

    // --- CAIO AFASTAMENTO ---
    c3_e7_caio_1: {
      chapter: 3,
      eventNumber: 7,
      eventTitle: 'Evento 7 — Afastamento',
      bg: 'studio_day',
      mood: 'rain',
      speaker: 'caio',
      char: { id: 'caio', expr: 'default', position: 'center' },
      phoneMsg: { contact: 'caio', time: '13:05', text: 'ei, vou almoçar fora essa semana pra adiantar umas mixagens, blz? depois a gente se fala' },
      text: 'Pela primeira vez, Caio não aparece na sua mesa com piadas nem cafés extras. Quando você o encontra na saída colocando os fones às pressas, ele dá um sorriso rápido que não chega aos olhos. "Opa, {MC}! Tô meio corrido com uns freelas novos... a gente marca semana que vem, tá?"',
      choices: [
        {
          text: 'Tirar delicadamente um lado do fone dele: "Caio, olha pra mim. Por que você tá fugindo agora?"',
          effects: { caio: { affinity: 10, trust: 10, intimacy: 9, romance: 10 } },
          flags: { e7_action: 'confronted' },
          note: 'Você impediu que Caio escondesse o medo atrás dos fones e da pressa.',
          next: 'c3_e7_caio_confront'
        },
        {
          text: 'Dizer com calma acolhedora: "Tudo bem se precisar pensar. Só lembra que eu não sou daqueles que vão embora fácil."',
          effects: { caio: { affinity: 9, trust: 10, intimacy: 8, romance: 9 } },
          flags: { e7_action: 'honest_note' },
          note: 'Você tocou diretamente no trauma de despedidas que assustava Caio.',
          next: 'c3_e7_caio_note'
        },
        {
          text: 'Apenas acenar sem insistir: "Tranquilo, bom trabalho nos freelas então."',
          effects: { caio: { affinity: -5, trust: -6, intimacy: -4, romance: -7 } },
          flags: { e7_action: 'pulled_back' },
          note: 'Ao não insistir, Caio interpretou que você também preferia manter tudo leve e distante.',
          next: 'c3_e7_caio_cold'
        }
      ]
    },
    c3_e7_caio_confront: {
      chapter: 3,
      eventNumber: 7,
      eventTitle: 'Evento 7 — Afastamento',
      bg: 'studio_day',
      mood: 'twilight',
      speaker: 'caio',
      char: { id: 'caio', expr: 'soft', position: 'center' },
      text: 'Caio congela com o fone na sua mão. Os ombros dele caem devagar, e ele solta um riso nervoso sem graça. "Droga... eu sou péssimo em disfarçar com você, né? Eu só fiquei com medo, {MC}. Medo de levar isso a sério demais e acabar estragando o que a gente tem."',
      next: 'c3_e8_intro'
    },
    c3_e7_caio_note: {
      chapter: 3,
      eventNumber: 7,
      eventTitle: 'Evento 7 — Afastamento',
      bg: 'apartment_night',
      mood: 'night',
      speaker: 'caio',
      phoneMsg: { contact: 'caio', time: '21:55', text: 'não vale jogar tão limpo assim comigo... 😔 sábado no mirante do parque às 17h? preciso parar de fugir.' },
      text: 'Naquela noite, seu celular vibra com uma honestidade rara vinda de Caio — sem emojis exagerados, apenas vontade real de conversar.',
      next: 'c3_e8_intro'
    },
    c3_e7_caio_cold: {
      chapter: 3,
      eventNumber: 7,
      eventTitle: 'Evento 7 — Afastamento',
      bg: 'studio_day',
      mood: 'rain',
      speaker: 'narrator',
      text: '"Valeu!" Caio coloca os fones de volta depressa demais e desaparece na escada. Os dias seguintes passam estranhamente silenciosos sem o som das brincadeiras dele.',
      next: 'c3_e8_intro'
    },

    // --- HENRIQUE AFASTAMENTO ---
    c3_e7_henrique_1: {
      chapter: 3,
      eventNumber: 7,
      eventTitle: 'Evento 7 — Afastamento',
      bg: 'studio_day',
      mood: 'rain',
      speaker: 'henrique',
      char: { id: 'henrique', expr: 'default', position: 'center' },
      phoneMsg: { contact: 'henrique', time: '11:20', text: 'Lucas, solicitei remanejamento das revisões em dupla para otimizar prazos. Qualquer demanda, utilize o sistema interno.' },
      text: 'Henrique voltou a usar o crachá perfeitamente alinhado e a falar com precisão impessoal. Ao encontrá-lo perto do arquivo, ele ajeita uma pilha de pastas sem erguer o rosto. "Concluí que nossa proximidade recente estava comprometendo minha objetividade profissional, {MC}. É mais sensato recuar."',
      choices: [
        {
          text: 'Falar direto nos olhos dele: "Você não pode arquivar o que sente numa pasta, Henrique. Olha para mim e diz que não sente nada."',
          effects: { henrique: { affinity: 10, trust: 10, intimacy: 10, romance: 11 } },
          flags: { e7_action: 'confronted' },
          note: 'Sua honestidade direta derrubou o argumento racional atrás do qual Henrique se escondia.',
          next: 'c3_e7_henrique_confront'
        },
        {
          text: 'Responder com ternura serena: "Não quero te pressionar. Mas sinto sua falta — e não só como colega de trabalho."',
          effects: { henrique: { affinity: 9, trust: 11, intimacy: 8, romance: 10 } },
          flags: { e7_action: 'honest_note' },
          note: 'Sem indiretas, você declarou sua falta com clareza para Henrique.',
          next: 'c3_e7_henrique_note'
        },
        {
          text: 'Concordar com frieza parecida: "Se acha melhor para o trabalho, respeito sua decisão."',
          effects: { henrique: { affinity: -5, trust: -5, intimacy: -5, romance: -8 } },
          flags: { e7_action: 'pulled_back' },
          note: 'Henrique tomou sua concordância literal como confirmação de que deveria se afastar de vez.',
          next: 'c3_e7_henrique_cold'
        }
      ]
    },
    c3_e7_henrique_confront: {
      chapter: 3,
      eventNumber: 7,
      eventTitle: 'Evento 7 — Afastamento',
      bg: 'studio_day',
      mood: 'twilight',
      speaker: 'henrique',
      char: { id: 'henrique', expr: 'blush', position: 'center' },
      text: 'Henrique abre a boca e fecha duas vezes seguidas — algo praticamente inédito nele. O rosto cora de leve enquanto segura a pasta contra o peito. "...Não consigo mentir para você quando formula a pergunta desse modo, {MC}. Eu nunca fui bom em lidar com variáveis que não posso controlar."',
      next: 'c3_e8_intro'
    },
    c3_e7_henrique_note: {
      chapter: 3,
      eventNumber: 7,
      eventTitle: 'Evento 7 — Afastamento',
      bg: 'apartment_night',
      mood: 'night',
      speaker: 'henrique',
      phoneMsg: { contact: 'henrique', time: '22:15', text: 'Li sua mensagem quatro vezes. Obrigado por ser direto onde eu fui covarde. Podemos conversar com calma no sábado?' },
      text: 'A honestidade de Henrique no celular à noite revela o quanto suas palavras o atravessaram.',
      next: 'c3_e8_intro'
    },
    c3_e7_henrique_cold: {
      chapter: 3,
      eventNumber: 7,
      eventTitle: 'Evento 7 — Afastamento',
      bg: 'studio_day',
      mood: 'rain',
      speaker: 'narrator',
      text: '"Obrigado pela compreensão." Henrique faz um aceno formal e se afasta pelo corredor. A distância entre vocês parece solidificar a cada hora.',
      next: 'c3_e8_intro'
    },

    // =========================================================
    // EVENTO 8 — A OPORTUNIDADE (+ SISTEMA DE PRESENTES)
    // =========================================================
    c3_e8_intro: {
      chapter: 3,
      eventNumber: 8,
      eventTitle: 'Evento 8 — A oportunidade',
      bg: function (state) {
        const lead = window.GameEngine.getLeadingCharacter(state);
        if (lead === 'rafael') return 'rooftop_night';
        if (lead === 'caio') return 'park_sunset';
        return 'cafe';
      },
      mood: 'warm',
      speaker: 'narrator',
      text: 'Sábado chega trazendo a oportunidade de passar um tempo inteiro a sós — longe das planilhas, de terceiros e dos ruídos do estúdio. Você passou antes em uma loja especial da cidade, carregando na bolsa uma pequena escolha que pode mostrar o quanto o conhece.',
      next: function (state) {
        const lead = window.GameEngine.getLeadingCharacter(state);
        return 'c3_e8_' + lead + '_gift';
      }
    },

    c3_e8_rafael_gift: {
      chapter: 3,
      eventNumber: 8,
      eventTitle: 'Evento 8 — A oportunidade',
      bg: 'rooftop_night',
      mood: 'twilight',
      speaker: 'rafael',
      char: { id: 'rafael', expr: 'default', position: 'center' },
      giftOpportunity: { target: 'rafael', next: 'c3_e8_rafael_talk' },
      text: 'No terraço ao entardecer, o céu tinge-se de violeta e ouro sobre os prédios. Rafael já está lá com duas taças vazias e o vento bagunçando de leve uma mecha preta na testa. "Você veio mesmo depois da minha semana desastrosa." Antes de sentarem, você lembra do pequeno pacote na sua bolsa.',
      next: 'c3_e8_rafael_talk'
    },
    c3_e8_rafael_talk: {
      chapter: 3,
      eventNumber: 8,
      eventTitle: 'Evento 8 — A oportunidade',
      bg: 'rooftop_night',
      mood: 'sparkle',
      speaker: 'rafael',
      char: { id: 'rafael', expr: 'blush', position: 'center' },
      text: 'Vocês passam horas ali em cima vendo a cidade acender aos poucos — rindo de apostas antigas, provocando e finalmente quebrando o silêncio da semana. Rafael vira o corpo inteiro para você, tão perto que o calor dele vence a brisa fria. "Diz a verdade, {MC}. Por que você insiste tanto em mim quando eu complico tudo?"',
      choices: [
        {
          text: 'Chegar ainda mais perto: "Porque quando você abaixa a guarda, Rafael, ninguém mais nessa cidade se compara a você."',
          effects: { rafael: { affinity: 11, trust: 10, intimacy: 12, romance: 12 } },
          flags: { e8_moment: 'deep_love' },
          note: 'No dia especial de vocês, você expressou admiração e afeto sem reservas.',
          next: 'c3_e9_eval'
        },
        {
          text: 'Responder com sinceridade calma: "Não estou insistindo por jogo. Só gosto de estar ao seu lado."',
          effects: { rafael: { affinity: 8, trust: 9, intimacy: 7, romance: 8 } },
          flags: { e8_moment: 'gentle' },
          note: 'Você deu segurança tranquila ao coração orgulhoso de Rafael.',
          next: 'c3_e9_eval'
        },
        {
          text: 'Dar um sorriso evasivo: "Acho que ainda estou tentando descobrir qual lado seu é o verdadeiro."',
          effects: { rafael: { affinity: 1, trust: -3, intimacy: 1, romance: -2 } },
          flags: { e8_moment: 'ambiguous' },
          note: 'Sua resposta ambígua deixou Rafael em dúvida sobre seus sentimentos reais.',
          next: 'c3_e9_eval'
        }
      ]
    },

    c3_e8_caio_gift: {
      chapter: 3,
      eventNumber: 8,
      eventTitle: 'Evento 8 — A oportunidade',
      bg: 'park_sunset',
      mood: 'warm',
      speaker: 'caio',
      char: { id: 'caio', expr: 'soft', position: 'center' },
      giftOpportunity: { target: 'caio', next: 'c3_e8_caio_talk' },
      text: 'O parque à beira do rio parece banhado em ouro líquido no fim da tarde. Caio espera perto do mirante de madeira com a câmera pendurada no peito e as mãos nos bolsos do moletom azul. "Oi, {MC}... valeu por aceitar vir mesmo comigo tendo sumido feito idiota." Você aproveita o início calmo para entregar algo que trouxe.',
      next: 'c3_e8_caio_talk'
    },
    c3_e8_caio_talk: {
      chapter: 3,
      eventNumber: 8,
      eventTitle: 'Evento 8 — A oportunidade',
      bg: 'park_sunset',
      mood: 'sparkle',
      speaker: 'caio',
      char: { id: 'caio', expr: 'soft', position: 'center' },
      text: 'Vocês caminham pela trilha coberta de folhas, tirando fotos bobas e conversando sobre tudo que ficou entalado na garganta. Quando param no mirante vazio diante do pôr do sol, Caio para de andar e olha firme para você atrás das lentes. "Eu sempre achei que pertencer a algum lugar dava azar, {MC}. Mas com você... eu tô com vontade de ficar."',
      choices: [
        {
          text: 'Puxar a manga do moletom dele para perto: "Então fica, Caio. Eu também quero construir isso com você."',
          effects: { caio: { affinity: 11, trust: 11, intimacy: 12, romance: 12 } },
          flags: { e8_moment: 'deep_love' },
          note: 'Diante do pôr do sol, você acolheu a escolha de Caio de finalmente criar raízes.',
          next: 'c3_e9_eval'
        },
        {
          text: 'Sorrir com carinho: "Não precisa ter medo do futuro comigo. A gente descobre um passo de cada vez."',
          effects: { caio: { affinity: 9, trust: 10, intimacy: 8, romance: 9 } },
          flags: { e8_moment: 'gentle' },
          note: 'Você tirou o peso dos ombros de Caio com paciência e ternura.',
          next: 'c3_e9_eval'
        },
        {
          text: 'Brincar nervoso: "Calma, Caio, já tá fazendo discurso de filme! Vamos só aproveitar o passeio."',
          effects: { caio: { affinity: 1, trust: -4, intimacy: 0, romance: -3 } },
          flags: { e8_moment: 'ambiguous' },
          note: 'Você tratou o desabafo de Caio como brincadeira mais uma vez, deixando-o inseguro.',
          next: 'c3_e9_eval'
        }
      ]
    },

    c3_e8_henrique_gift: {
      chapter: 3,
      eventNumber: 8,
      eventTitle: 'Evento 8 — A oportunidade',
      bg: 'cafe',
      mood: 'warm',
      speaker: 'henrique',
      char: { id: 'henrique', expr: 'default', position: 'center' },
      giftOpportunity: { target: 'henrique', next: 'c3_e8_henrique_talk' },
      text: 'Henrique reservou a mesa mais tranquila da livraria-café onde costumava ir sozinho aos sábados. Sem o crachá do escritório e com a gravata ligeiramente mais frouxa, ele parece mais humano e próximo do que nunca. "Quis trazê-lo a um lugar fora da rotina do estúdio, {MC}." Antes que peçam os chás, você abre sua bolsa.',
      next: 'c3_e8_henrique_talk'
    },
    c3_e8_henrique_talk: {
      chapter: 3,
      eventNumber: 8,
      eventTitle: 'Evento 8 — A oportunidade',
      bg: 'cafe',
      mood: 'sparkle',
      speaker: 'henrique',
      char: { id: 'henrique', expr: 'blush', position: 'center' },
      text: 'A tarde inteira passa entre debates apaixonados sobre arquitetura, risadas secas inesperadas e um silêncio confortável que não pesa. No fim do dia, caminhando lado a lado sob os postes recém-acesos, Henrique para diante de você e respira fundo. "Passei a semana inteira tentando encontrar uma explicação objetiva para o quanto sua ausência me desorganizou. Não encontrei nenhuma."',
      choices: [
        {
          text: 'Tocar a mão dele com delicadeza: "Talvez porque amor não seja algo pra explicar, Henrique. É só pra sentir."',
          effects: { henrique: { affinity: 11, trust: 11, intimacy: 12, romance: 12 } },
          flags: { e8_moment: 'deep_love' },
          note: 'Você respondeu às dúvidas de Henrique com afeto direto e toque gentil.',
          next: 'c3_e9_eval'
        },
        {
          text: 'Olhar nos olhos dele com firmeza: "Você também fez muita falta pra mim. Quero continuar muito perto de você."',
          effects: { henrique: { affinity: 9, trust: 10, intimacy: 9, romance: 10 } },
          flags: { e8_moment: 'gentle' },
          note: 'Sua clareza absoluta deu a Henrique a certeza que ele procurava.',
          next: 'c3_e9_eval'
        },
        {
          text: 'Responder vago: "Acho que nós dois trabalhamos demais e acabamos confundindo as coisas."',
          effects: { henrique: { affinity: -2, trust: -4, intimacy: -2, romance: -5 } },
          flags: { e8_moment: 'ambiguous' },
          note: 'Você sugeriu que os sentimentos dele eram apenas confusão de rotina.',
          next: 'c3_e9_eval'
        }
      ]
    },

    // =========================================================
    // EVENTO 9 — A CONFISSÃO & FINAIS
    // =========================================================
    c3_e9_eval: {
      chapter: 3,
      eventNumber: 9,
      eventTitle: 'Evento 9 — A confissão',
      bg: 'apartment_night',
      mood: 'twilight',
      speaker: 'narrator',
      text: 'A noite cai trazendo a conversa que ambos adiaram desde o primeiro dia. Tudo o que foi dito, guardado ou arriscado nos últimos meses converge agora para um único instante de verdade.',
      next: function (state) {
        const lead = window.GameEngine.getLeadingCharacter(state);
        const ending = window.GameEngine.resolveEnding(state, lead);
        return 'c3_e9_' + lead + '_' + ending;
      }
    },

    // ---------------- RAFAEL FINAIS ----------------
    c3_e9_rafael_true: {
      chapter: 3,
      eventNumber: 9,
      eventTitle: 'Evento 9 — A confissão (Final Verdadeiro)',
      bg: 'rooftop_night',
      mood: 'sparkle',
      speaker: 'rafael',
      char: { id: 'rafael', expr: 'blush', position: 'center' },
      text: 'No topo do prédio iluminado pelo horizonte noturno, Rafael segura o seu rosto com uma ternura que faria qualquer pessoa do estúdio duvidar dos próprios olhos. O orgulho dele desapareceu por completo. "{MC}, eu passei a vida inteira tentando ser admirado por todos. Agora não me importa mais ninguém — só quero ser o único para quem você olha assim."',
      next: 'c3_e9_rafael_true_2'
    },
    c3_e9_rafael_true_2: {
      chapter: 3,
      eventNumber: 9,
      eventTitle: 'Evento 9 — A confissão (Final Verdadeiro)',
      bg: 'rooftop_night',
      mood: 'sparkle',
      speaker: 'rafael',
      cg: 'cg_rafael_kiss',
      text: '"Eu me apaixonei por você, {MC}. Sem jogo, sem ironia, sem armadura." Antes que você responda com palavras, o polegar dele acaricia sua bochecha e Rafael se inclina devagar, selando os lábios nos seus em um beijo demorado, quente e impossivelmente gentil sob as luzes da cidade.',
      choices: [
        {
          text: 'Corresponder ao beijo segurando a lapela dele: "Eu também te amo, Rafael. E você nunca mais vai precisar se esconder."',
          next: 'c3_end_rafael_true'
        }
      ]
    },
    c3_end_rafael_true: {
      chapter: 3,
      eventNumber: 9,
      eventTitle: 'Final Verdadeiro — Atenção Exclusiva',
      bg: 'rooftop_night',
      mood: 'sparkle',
      speaker: 'narrator',
      ending: { route: 'rafael', type: 'true', title: 'Final Verdadeiro: Atenção Exclusiva' },
      text: 'FINAL VERDADEIRO — RAFAEL MONTENEGRO: Meses depois, Rafael continua provocando você nas reuniões da Atelier Vesper — mas agora todos notam a aliança discreta de prata no dedo dele e o olhar que se suaviza na hora em que você entra na sala. Entre risadas provocadoras e manhãs tranquilas de café forte sem açúcar, o egocêntrico encantador descobriu que amar não é perder o controle — é encontrar casa.'
    },

    c3_e9_rafael_neutral: {
      chapter: 3,
      eventNumber: 9,
      eventTitle: 'Evento 9 — A confissão (Final Neutro)',
      bg: 'rooftop_night',
      mood: 'twilight',
      speaker: 'rafael',
      char: { id: 'rafael', expr: 'default', position: 'center' },
      text: 'Rafael olha para a cidade lá embaixo com um meio-sorriso contido. "Nós dois sabemos que existe algo entre a gente, {MC} — só que nenhum de nós deu o último passo sem medo." Ele toca de leve seus dedos por um segundo antes de recuar. "Não vou apressar você. Mas também não pretendo desistir fácil."',
      ending: { route: 'rafael', type: 'neutral', title: 'Final Neutro: Entre Linhas Não Ditas' }
    },
    c3_e9_rafael_sad: {
      chapter: 3,
      eventNumber: 9,
      eventTitle: 'Evento 9 — A confissão (Final Triste)',
      bg: 'rooftop_night',
      mood: 'rain',
      speaker: 'rafael',
      char: { id: 'rafael', expr: 'default', position: 'center' },
      text: 'A distância acumulada pelos mal-entendidos pesa entre vocês como vidro frio. Rafael ergue o queixo, recompondo a máscara elegante que o protege do mundo. "Talvez tenhamos confundido curiosidade com algo maior, {MC}. É melhor permanecermos apenas profissionais." Ele vira as costas sob a garoa fina — e dessa vez, você sabe que o orgulho venceu.',
      ending: { route: 'rafael', type: 'sad', title: 'Final Triste: Armadura Intacta' }
    },

    // ---------------- CAIO FINAIS ----------------
    c3_e9_caio_true: {
      chapter: 3,
      eventNumber: 9,
      eventTitle: 'Evento 9 — A confissão (Final Verdadeiro)',
      bg: 'park_sunset',
      mood: 'sparkle',
      speaker: 'caio',
      char: { id: 'caio', expr: 'soft', position: 'center' },
      text: 'Com o sol tingindo o horizonte de dourado quente, Caio segura as suas duas mãos — e pela primeira vez não treme nem tenta fazer graça. "Eu passei a vida correndo antes que alguém me deixasse primeiro. Mas você transformou uma cidade estranha no meu lugar favorito, {MC}. Eu te amo. De verdade, sem piada nenhuma dessa vez."',
      next: 'c3_e9_caio_true_2'
    },
    c3_e9_caio_true_2: {
      chapter: 3,
      eventNumber: 9,
      eventTitle: 'Evento 9 — A confissão (Final Verdadeiro)',
      bg: 'park_sunset',
      mood: 'sparkle',
      speaker: 'caio',
      cg: 'cg_caio_kiss',
      text: 'Quando você sorri puxando-o pela gola do moletom azul, os óculos de Caio quase encostam nos seus cílios. Ele fecha os olhos corando forte e beija você com toda a doçura e urgência de quem finalmente encontrou onde ficar.',
      choices: [
        {
          text: 'Abraçá-lo firme contra o vento dourado: "Eu também te amo, Caio. Prometo ficar."',
          next: 'c3_end_caio_true'
        }
      ]
    },
    c3_end_caio_true: {
      chapter: 3,
      eventNumber: 9,
      eventTitle: 'Final Verdadeiro — O Agora em Dourado',
      bg: 'park_sunset',
      mood: 'sparkle',
      speaker: 'narrator',
      ending: { route: 'caio', type: 'true', title: 'Final Verdadeiro: O Agora em Dourado' },
      text: 'FINAL VERDADEIRO — CAIO TAKAHASHI: O apartamento de vocês logo ganha discos de vinil espalhados, filmes 35mm na geladeira e dois cafés gelados esperando toda manhã. Caio continua esquecendo o carregador pela sua sala — mas agora os dois sabem que ele nunca mais precisa inventar desculpas para ficar.'
    },

    c3_e9_caio_neutral: {
      chapter: 3,
      eventNumber: 9,
      eventTitle: 'Evento 9 — A confissão (Final Neutro)',
      bg: 'park_sunset',
      mood: 'warm',
      speaker: 'caio',
      char: { id: 'caio', expr: 'soft', position: 'center' },
      text: 'Caio coça a nuca atrás dos óculos com um sorriso meio doce, meio hesitante. "Acho que a gente ainda tá tentando entender onde termina a amizade e começa todo o resto, né? Tudo bem. Eu não tenho pressa... só não some da minha vida, tá?"',
      ending: { route: 'caio', type: 'neutral', title: 'Final Neutro: Mais Que Amigos, Quase Amor' }
    },
    c3_e9_caio_sad: {
      chapter: 3,
      eventNumber: 9,
      eventTitle: 'Evento 9 — A confissão (Final Triste)',
      bg: 'park_sunset',
      mood: 'rain',
      speaker: 'caio',
      char: { id: 'caio', expr: 'default', position: 'center' },
      text: 'O riso de Caio volta como escudo triste enquanto ele ajeita a alça da câmera. "Relaxa, {MC}... acho que interpretei errado os nossos momentos. Fui emocionado demais." Ele acena andando de costas sob a garoa, voltando a ser apenas o amigo que faz piadas para não doer.',
      ending: { route: 'caio', type: 'sad', title: 'Final Triste: Sorriso de Despedida' }
    },

    // ---------------- HENRIQUE FINAIS ----------------
    c3_e9_henrique_true: {
      chapter: 3,
      eventNumber: 9,
      eventTitle: 'Evento 9 — A confissão (Final Verdadeiro)',
      bg: 'apartment_night',
      mood: 'sparkle',
      speaker: 'henrique',
      char: { id: 'henrique', expr: 'blush', position: 'center' },
      text: 'Sob a luz quente da luminária na sua sala, Henrique solta o nó da gravata com um gesto raro e segura suas mãos com firmeza inesperada. "Eu tentei classificar o que sinto por você como admiração profissional, hábito ou curiosidade intelectual. Falhei em todas as hipóteses, {MC}. A única conclusão verdadeira é simples: eu amo você."',
      next: 'c3_e9_henrique_true_2'
    },
    c3_e9_henrique_true_2: {
      chapter: 3,
      eventNumber: 9,
      eventTitle: 'Evento 9 — A confissão (Final Verdadeiro)',
      bg: 'apartment_night',
      mood: 'sparkle',
      speaker: 'henrique',
      cg: 'cg_henrique_kiss',
      text: 'Os olhos cor de avelã brilham intensamente perto dos seus. Henrique pede permissão silenciosa com o toque gentil dos dedos no seu queixo — e quando você assente, o beijo dele é surpreendentemente profundo, calmo e arrebatador, dissolvendo qualquer distância que um dia existiu.',
      choices: [
        {
          text: 'Sussurrar contra os lábios dele: "Finalmente uma conclusão que eu concordo cem por cento, Henrique."',
          next: 'c3_end_henrique_true'
        }
      ]
    },
    c3_end_henrique_true: {
      chapter: 3,
      eventNumber: 9,
      eventTitle: 'Final Verdadeiro — Prova Definitiva',
      bg: 'apartment_night',
      mood: 'sparkle',
      speaker: 'narrator',
      ending: { route: 'henrique', type: 'true', title: 'Final Verdadeiro: Prova Definitiva' },
      text: 'FINAL VERDADEIRO — HENRIQUE SEIDEL: Nos meses seguintes, Henrique continua lembrando exatamente de qual chá você gosta nos dias chuvosos — mas agora não precisa mais de desculpas de expediente para ficar até tarde ao seu lado. O intelectual desconcertante descobriu que algumas verdades não cabem em relatórios: só existem quando compartilhadas.'
    },

    c3_e9_henrique_neutral: {
      chapter: 3,
      eventNumber: 9,
      eventTitle: 'Evento 9 — A confissão (Final Neutro)',
      bg: 'cafe',
      mood: 'warm',
      speaker: 'henrique',
      char: { id: 'henrique', expr: 'default', position: 'center' },
      text: 'Henrique fecha o caderno de linho devagar e ajusta os punhos do terno. "Reconheço que desenvolvi um afeto singular por você, {MC}, mas ambos ainda deixamos premissas em aberto. Se estiver disposto, gostaria de continuar observando até onde podemos chegar."',
      ending: { route: 'henrique', type: 'neutral', title: 'Final Neutro: Hipótese em Aberto' }
    },
    c3_e9_henrique_sad: {
      chapter: 3,
      eventNumber: 9,
      eventTitle: 'Evento 9 — A confissão (Final Triste)',
      bg: 'studio_day',
      mood: 'rain',
      speaker: 'henrique',
      char: { id: 'henrique', expr: 'default', position: 'center' },
      text: 'Henrique mantém o crachá perfeitamente alinhado e a voz serena, embora os olhos revelem cansaço. "Cheguei à conclusão de que nossos ritmos não convergiram como eu esperava, {MC}. Manteremos o respeito profissional — é o mais prudente para ambos." Ele recolhe suas anotações e se afasta em silêncio definitivo.',
      ending: { route: 'henrique', type: 'sad', title: 'Final Triste: Variáveis Incompatíveis' }
    }
  }
};
