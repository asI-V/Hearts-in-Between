/**
 * CAPÍTULO 2 — SENTIMENTOS CONFUSOS
 * Contém exatamente 3 eventos decisórios:
 *   Evento 4 — Uma mensagem inesperada
 *   Evento 5 — Ciúmes
 *   Evento 6 — Um momento a sós
 */
window.GAME_DATA = window.GAME_DATA || {};
window.GAME_DATA.chapters = window.GAME_DATA.chapters || {};

window.GAME_DATA.chapters[2] = {
  id: 2,
  title: 'Capítulo 2 — Sentimentos Confusos',
  subtitle: 'Madrugadas insones, olhares atravessados e a primeira rachadura nas defesas.',
  nodes: {
    // =========================================================
    // EVENTO 4 — UMA MENSAGEM INESPERADA
    // =========================================================
    c2_start: {
      chapter: 2,
      eventNumber: 4,
      eventTitle: 'Evento 4 — Uma mensagem inesperada',
      bg: 'apartment_night',
      mood: 'night',
      speaker: 'narrator',
      text: '01:48 da manhã. A chuva fina volta a riscar a janela do seu apartamento enquanto você revisa anotações no sofá. O silêncio da madrugada é quebrado pela vibração insistente do celular sobre a mesa de centro.',
      next: function (state) {
        const lead = window.GameEngine.getLeadingCharacter(state);
        return 'c2_e4_' + lead + '_1';
      }
    },

    // --- RAFAEL E4 ---
    c2_e4_rafael_1: {
      chapter: 2,
      eventNumber: 4,
      eventTitle: 'Evento 4 — Uma mensagem inesperada',
      bg: 'apartment_night',
      mood: 'night',
      speaker: 'narrator',
      phoneMsg: { contact: 'rafael', time: '01:48', text: 'Ainda acordado, ou pessoas sensatas já desligaram o cérebro a essa hora?' },
      text: 'Na tela iluminada, o nome de Rafael brilha — incomum para alguém que preza tanto por controle de horários. Segundos depois, outra bolha aparece: "Não consigo dormir revisando o layout de amanhã. E antes que pergunte: não, não estou pedindo conselho. Só fiquei curioso para saber se você também está acordado."',
      choices: [
        {
          text: 'Responder: "Estou acordado. Se o grande diretor admitir que quer companhia, prometo não contar a ninguém."',
          effects: { rafael: { affinity: 10, trust: 7, intimacy: 9, romance: 10 } },
          flags: { e4_midnight: 'warm_tease' },
          phoneReply: { contact: 'rafael', text: 'Estou acordado. Se o grande diretor admitir que quer companhia, prometo não contar a ninguém.' },
          note: 'De madrugada, você provocou Rafael com carinho e ele abaixou parte da guarda.',
          next: 'c2_e4_rafael_warm'
        },
        {
          text: 'Responder: "Tente descansar, Rafael. Amanhã você precisa estar inteiro para a reunião."',
          effects: { rafael: { affinity: 4, trust: 6, intimacy: 3, romance: 4 } },
          flags: { e4_midnight: 'caring' },
          phoneReply: { contact: 'rafael', text: 'Tente descansar, Rafael. Amanhã você precisa estar inteiro para a reunião.' },
          note: 'Você respondeu com cuidado prático à insônia de Rafael.',
          next: 'c2_e4_rafael_calm'
        },
        {
          text: 'Responder seco: "Já ia dormir. Boa noite, Rafael."',
          effects: { rafael: { affinity: -4, trust: 0, intimacy: -2, romance: -4 } },
          flags: { e4_midnight: 'distant' },
          phoneReply: { contact: 'rafael', text: 'Já ia dormir. Boa noite, Rafael.' },
          note: 'Você manteve distância na madrugada — deixando Rafael novamente em silêncio.',
          next: 'c2_e4_rafael_cold'
        }
      ]
    },
    c2_e4_rafael_warm: {
      chapter: 2,
      eventNumber: 4,
      eventTitle: 'Evento 4 — Uma mensagem inesperada',
      bg: 'apartment_night',
      mood: 'night',
      speaker: 'rafael',
      phoneMsg: { contact: 'rafael', time: '01:51', text: 'Atrevido até às duas da manhã. Talvez eu queira, sim. Só não espere que eu diga em voz alta.' },
      text: 'Você sente o coração acelerar olhando para a tela fria do celular. Logo depois chega mais uma mensagem: "Durma bem, {MC}. Amanhã o dia vai ser longo — e eu prefiro que você esteja de bom humor quando me vir."',
      next: 'c2_e5_intro'
    },
    c2_e4_rafael_calm: {
      chapter: 2,
      eventNumber: 4,
      eventTitle: 'Evento 4 — Uma mensagem inesperada',
      bg: 'apartment_night',
      mood: 'night',
      speaker: 'rafael',
      phoneMsg: { contact: 'rafael', time: '01:52', text: 'Você fala como se eu não fosse indestrutível. Mas... obrigado pela preocupação, Lucas.' },
      text: 'Mesmo mantendo a pose, há uma suavidade incomum na resposta dele. Você dorme sentindo que deu um pequeno passo além da armadura.',
      next: 'c2_e5_intro'
    },
    c2_e4_rafael_cold: {
      chapter: 2,
      eventNumber: 4,
      eventTitle: 'Evento 4 — Uma mensagem inesperada',
      bg: 'apartment_night',
      mood: 'night',
      speaker: 'rafael',
      phoneMsg: { contact: 'rafael', time: '01:53', text: 'Certo. Desculpe o incômodo.' },
      text: 'A resposta curta chega segundos depois. Rafael não manda mais nada — e o silêncio da sala parece mais pesado do que antes.',
      next: 'c2_e5_intro'
    },

    // --- CAIO E4 ---
    c2_e4_caio_1: {
      chapter: 2,
      eventNumber: 4,
      eventTitle: 'Evento 4 — Uma mensagem inesperada',
      bg: 'apartment_night',
      mood: 'night',
      speaker: 'narrator',
      phoneMsg: { contact: 'caio', time: '01:49', text: 'ei {MC}!! jura q não tá dormindo ainda... tava editando uns arquivos aqui e achei uma foto daquele dia da chuva 😭' },
      text: 'O celular pisca com duas mensagens seguidas de Caio — e até pelo texto dá para ouvir o tom agitado e meio envergonhado dele: "eu juro q não sou um stalker esquisito tá, só cliquei por reflexo quando vc olhou pra trás rindo. enfim... tá tudo bem por aí na casa nova?"',
      choices: [
        {
          text: 'Responder: "Só acredito vendo essa foto, Caio! Mas adorei saber que pensou em mim às duas da manhã."',
          effects: { caio: { affinity: 10, trust: 7, intimacy: 9, romance: 10 } },
          flags: { e4_midnight: 'warm_tease' },
          phoneReply: { contact: 'caio', text: 'Só acredito vendo essa foto, Caio! Mas adorei saber que pensou em mim às duas da manhã.' },
          note: 'Você acolheu a confissão espontânea de Caio na madrugada com flerte leve.',
          next: 'c2_e4_caio_warm'
        },
        {
          text: 'Responder: "Estou bem, só um pouco cansado. E você, vai dormir logo antes de virar zumbi amanhã."',
          effects: { caio: { affinity: 6, trust: 7, intimacy: 4, romance: 5 } },
          flags: { e4_midnight: 'caring' },
          phoneReply: { contact: 'caio', text: 'Estou bem, só um pouco cansado. E você, vai dormir logo antes de virar zumbi amanhã.' },
          note: 'Você cuidou de Caio na madrugada sem avançar depressa demais.',
          next: 'c2_e4_caio_calm'
        },
        {
          text: 'Responder curto: "Caio, apaga essa foto se saiu horrível. Preciso dormir agora."',
          effects: { caio: { affinity: -3, trust: -2, intimacy: -2, romance: -4 } },
          flags: { e4_midnight: 'distant' },
          phoneReply: { contact: 'caio', text: 'Caio, apaga essa foto se saiu horrível. Preciso dormir agora.' },
          note: 'Sua resposta fria fez Caio recuar constrangido.',
          next: 'c2_e4_caio_cold'
        }
      ]
    },
    c2_e4_caio_warm: {
      chapter: 2,
      eventNumber: 4,
      eventTitle: 'Evento 4 — Uma mensagem inesperada',
      bg: 'apartment_night',
      mood: 'night',
      speaker: 'caio',
      phoneMsg: { contact: 'caio', time: '01:51', text: 'EI NÃO FALA ASSIM DO NADA Q MEU CORAÇÃO QUASE SAI PELA BOCA 😳 amanhã te mostro pessoalmente se vc pagar metade do café!' },
      text: 'Você sorri sozinho no escuro da sala. Mesmo atrás dos óculos e das piadas, Caio nunca soube disfarçar quando alguém realmente o atinge.',
      next: 'c2_e5_intro'
    },
    c2_e4_caio_calm: {
      chapter: 2,
      eventNumber: 4,
      eventTitle: 'Evento 4 — Uma mensagem inesperada',
      bg: 'apartment_night',
      mood: 'night',
      speaker: 'caio',
      phoneMsg: { contact: 'caio', time: '01:52', text: 'yes sir!! fechando o notebook agora mesmo. boa noite {MC}, sonha comigo (brincadeira... ou não 👀)' },
      text: 'A mistura de humor e sinceridade dele deixa o apartamento bem mais acolhedor antes de você dormir.',
      next: 'c2_e5_intro'
    },
    c2_e4_caio_cold: {
      chapter: 2,
      eventNumber: 4,
      eventTitle: 'Evento 4 — Uma mensagem inesperada',
      bg: 'apartment_night',
      mood: 'night',
      speaker: 'caio',
      phoneMsg: { contact: 'caio', time: '01:54', text: 'ah... claro, foi mal acordar! já apaguei, relaxa. boa noite' },
      text: 'Mesmo tentando soar leve, dá para notar que o entusiasmo dele murchou na hora.',
      next: 'c2_e5_intro'
    },

    // --- HENRIQUE E4 ---
    c2_e4_henrique_1: {
      chapter: 2,
      eventNumber: 4,
      eventTitle: 'Evento 4 — Uma mensagem inesperada',
      bg: 'apartment_night',
      mood: 'night',
      speaker: 'narrator',
      phoneMsg: { contact: 'henrique', time: '01:47', text: 'Lucas. Perdoe o horário. Estive revisando a agenda da semana e percebi que você pulou o almoço na terça e na quinta.' },
      text: 'Você pisca duas vezes olhando para a notificação de Henrique. Logo chega uma segunda mensagem, formal demais para a hora: "Não pretendo invadir sua privacidade, mas morar sozinho em uma cidade nova tende a desorganizar rotinas básicas. Você tem se alimentado direito?"',
      choices: [
        {
          text: 'Responder com franqueza e afeto: "Você reparou nisso tudo? Obrigado por cuidar de mim assim, Henrique. Faz diferença."',
          effects: { henrique: { affinity: 10, trust: 9, intimacy: 8, romance: 10 } },
          flags: { e4_midnight: 'warm_tease' },
          phoneReply: { contact: 'henrique', text: 'Você reparou nisso tudo? Obrigado por cuidar de mim assim, Henrique. Faz diferença.' },
          note: 'Sua clareza afetuosa desconcertou Henrique positivamente na madrugada.',
          next: 'c2_e4_henrique_warm'
        },
        {
          text: 'Responder: "Estou tentando equilibrar tudo ainda. Prometo almoçar direito amanhã — podemos ir juntos?"',
          effects: { henrique: { affinity: 8, trust: 8, intimacy: 6, romance: 8 } },
          flags: { e4_midnight: 'caring' },
          phoneReply: { contact: 'henrique', text: 'Estou tentando equilibrar tudo ainda. Prometo almoçar direito amanhã — podemos ir juntos?' },
          note: 'Você convidou Henrique diretamente, sem indiretas ambíguas.',
          next: 'c2_e4_henrique_calm'
        },
        {
          text: 'Responder evasivo: "Ah, é só fase de adaptação! Não precisa se preocupar comigo."',
          effects: { henrique: { affinity: 0, trust: -1, intimacy: -1, romance: -2 } },
          flags: { e4_midnight: 'distant' },
          phoneReply: { contact: 'henrique', text: 'Ah, é só fase de adaptação! Não precisa se preocupar comigo.' },
          note: 'Você afastou a preocupação silenciosa de Henrique com uma resposta genérica.',
          next: 'c2_e4_henrique_cold'
        }
      ]
    },
    c2_e4_henrique_warm: {
      chapter: 2,
      eventNumber: 4,
      eventTitle: 'Evento 4 — Uma mensagem inesperada',
      bg: 'apartment_night',
      mood: 'night',
      speaker: 'henrique',
      phoneMsg: { contact: 'henrique', time: '01:51', text: 'Não é "cuidar" no sentido dramático... apenas observação objetiva. Mas... fico aliviado que não considere invasivo. Durma bem, Lucas.' },
      text: 'Demora três minutos inteiros de "digitando..." até aquela resposta chegar. Você quase consegue imaginar as orelhas dele corando no silêncio do próprio apartamento.',
      next: 'c2_e5_intro'
    },
    c2_e4_henrique_calm: {
      chapter: 2,
      eventNumber: 4,
      eventTitle: 'Evento 4 — Uma mensagem inesperada',
      bg: 'apartment_night',
      mood: 'night',
      speaker: 'henrique',
      phoneMsg: { contact: 'henrique', time: '01:50', text: 'Sim. Às 12:30 estou livre. Conheço um restaurante silencioso a duas quadras. Até amanhã, Lucas.' },
      text: 'Direto, estável e estranhamente reconfortante — exatamente como a presença dele no estúdio.',
      next: 'c2_e5_intro'
    },
    c2_e4_henrique_cold: {
      chapter: 2,
      eventNumber: 4,
      eventTitle: 'Evento 4 — Uma mensagem inesperada',
      bg: 'apartment_night',
      mood: 'night',
      speaker: 'henrique',
      phoneMsg: { contact: 'henrique', time: '01:53', text: 'Compreendo. Desejo uma boa noite de descanso.' },
      text: 'Ele aceita o limite na hora — educado, distante e impossível de decifrar por trás da tela.',
      next: 'c2_e5_intro'
    },

    // =========================================================
    // EVENTO 5 — CIÚMES
    // =========================================================
    c2_e5_intro: {
      chapter: 2,
      eventNumber: 5,
      eventTitle: 'Evento 5 — Ciúmes',
      bg: 'cafe',
      mood: 'warm',
      speaker: 'narrator',
      text: 'Alguns dias depois, durante uma pausa à tarde na cafeteria ao lado do estúdio, você abre o caderno de esboços esperando o pedido — quando uma sombra familiar desliza para a cadeira à sua frente.',
      next: 'c2_e5_2'
    },
    c2_e5_2: {
      chapter: 2,
      eventNumber: 5,
      eventTitle: 'Evento 5 — Ciúmes',
      bg: 'cafe',
      mood: 'warm',
      speaker: 'thiago',
      text: '"Que coincidência ótima te encontrar sozinho, {MC}." Thiago inclina o corpo sobre a mesa pequena, aproximando a mão perigosamente da sua enquanto aponta para uma anotação sua. "Adoro ver gente dedicada... Mas você trabalha com pessoas rígidas demais. Que tal jantar comigo sexta? Posso te apresentar um lado bem mais divertido da cidade."',
      next: function (state) {
        const lead = window.GameEngine.getLeadingCharacter(state);
        return 'c2_e5_' + lead + '_jealous';
      }
    },

    // --- RAFAEL CIÚMES ---
    c2_e5_rafael_jealous: {
      chapter: 2,
      eventNumber: 5,
      eventTitle: 'Evento 5 — Ciúmes',
      bg: 'cafe',
      mood: 'twilight',
      speaker: 'rafael',
      char: { id: 'rafael', expr: 'default', position: 'center' },
      text: 'Antes que você responda, um som seco de xícara pousada na mesa paralela faz Thiago parar. Rafael está ali com o casaco dobrado no braço e os olhos cinzentos estreitados em pura frieza cortês. "Interessante que tenha tanto tempo livre no meio do expediente, Thiago. Mas sexta-feira {MC} estará ocupado revisando o projeto comigo. Não é, {MC}?"',
      choices: [
        {
          text: 'Confirmar olhando direto para Rafael e dispensar Thiago com firmeza elegante.',
          effects: { rafael: { affinity: 10, trust: 7, intimacy: 8, romance: 10 } },
          flags: { e5_jealousy: 'reassured', unlock_after_e5_phone: true },
          note: 'Na frente de Thiago, você apoiou Rafael — e o olhar dele acalmou na mesma hora.',
          next: 'c2_e5_rafael_good'
        },
        {
          text: 'Provocar Rafael de leve depois que Thiago sai: "Isso foi ciúme, diretor?"',
          effects: { rafael: { affinity: 7, trust: 4, intimacy: 9, romance: 8 } },
          flags: { e5_jealousy: 'teased', unlock_after_e5_phone: true },
          note: 'Você provocou o orgulho de Rafael sobre o ciúme evidente dele.',
          next: 'c2_e5_rafael_tease'
        },
        {
          text: 'Corrigir Rafael na frente de Thiago: "Eu ainda não decidi minha sexta-feira, Rafael."',
          effects: { rafael: { affinity: -6, trust: -5, intimacy: -2, romance: -5 } },
          flags: { e5_jealousy: 'hurt', rafael_misunderstanding: true, unlock_after_e5_phone: true },
          note: 'Você contrariou Rafael em público, ferindo o orgulho dele e criando tensão.',
          next: 'c2_e5_rafael_bad'
        }
      ]
    },
    c2_e5_rafael_good: {
      chapter: 2,
      eventNumber: 5,
      eventTitle: 'Evento 5 — Ciúmes',
      bg: 'cafe',
      mood: 'twilight',
      speaker: 'rafael',
      char: { id: 'rafael', expr: 'blush', position: 'center' },
      text: 'Thiago se retira com um sorriso amarelo. Rafael permanece de pé ao lado da sua mesa por um instante, visivelmente tentando recuperar a compostura. "Não gosto de ver estranhos achando que podem tomar o seu tempo tão facilmente." Ele desvia os olhos um centímetro, a orelha quase ruborizada. "E sexta... não era mentira. Quero mesmo você lá."',
      next: 'c2_e6_intro'
    },
    c2_e5_rafael_tease: {
      chapter: 2,
      eventNumber: 5,
      eventTitle: 'Evento 5 — Ciúmes',
      bg: 'cafe',
      mood: 'twilight',
      speaker: 'rafael',
      char: { id: 'rafael', expr: 'blush', position: 'center' },
      text: 'Rafael trava a mandíbula, quase ofendido por ser descoberto tão rápido. "Ciúme? Por favor, {MC}, não se superestime." Mas ele senta exatamente no lugar onde Thiago estava e inclina o rosto para perto do seu, baixando a voz: "Só não tolero concorrência medíocre perto de algo que considero meu."',
      next: 'c2_e6_intro'
    },
    c2_e5_rafael_bad: {
      chapter: 2,
      eventNumber: 5,
      eventTitle: 'Evento 5 — Ciúmes',
      bg: 'cafe',
      mood: 'rain',
      speaker: 'rafael',
      char: { id: 'rafael', expr: 'default', position: 'center' },
      text: 'O rosto de Rafael fecha completamente, tornando-se uma máscara perfeita de indiferença. "Tem toda razão. Foi precipitado da minha parte presumir qualquer prioridade." Ele pega o casaco e sai da cafeteria sem esperar resposta.',
      next: 'c2_e6_intro'
    },

    // --- CAIO CIÚMES ---
    c2_e5_caio_jealous: {
      chapter: 2,
      eventNumber: 5,
      eventTitle: 'Evento 5 — Ciúmes',
      bg: 'cafe',
      mood: 'warm',
      speaker: 'caio',
      char: { id: 'caio', expr: 'default', position: 'center' },
      text: 'Pela primeira vez desde que você o conheceu, o sorriso de Caio desaparece por um segundo inteiro ao entrar pela porta. Ele atravessa o salão rápido e apoia o braço nas costas da sua cadeira, invadindo o espaço entre vocês com naturalidade forçada. "Opa, atrapalhei? {MC}, achei que sexta a gente ia maratonar aquela trilha sonora no estúdio... ou já mudou de ideia?"',
      choices: [
        {
          text: 'Sorrir para Caio e agradecer por lembrar: "Não mudei de ideia. Sexta já é nossa, Caio."',
          effects: { caio: { affinity: 11, trust: 8, intimacy: 8, romance: 10 } },
          flags: { e5_jealousy: 'reassured', unlock_after_e5_phone: true },
          note: 'Você confirmou sua escolha diante de Caio, dissipando a insegurança dele.',
          next: 'c2_e5_caio_good'
        },
        {
          text: 'Depois que Thiago sai, perguntar gentilmente: "Ei... você ficou incomodado agora há pouco?"',
          effects: { caio: { affinity: 8, trust: 9, intimacy: 7, romance: 8 } },
          flags: { e5_jealousy: 'honest', unlock_after_e5_phone: true },
          note: 'Você olhou além da brincadeira de Caio e perguntou o que ele sentiu de verdade.',
          next: 'c2_e5_caio_honest'
        },
        {
          text: 'Rir e dizer a Thiago: "Relaxa, Caio vive inventando compromissos pra matar serviço!"',
          effects: { caio: { affinity: -6, trust: -6, intimacy: -2, romance: -6 } },
          flags: { e5_jealousy: 'hurt', caio_misunderstanding: true, unlock_after_e5_phone: true },
          note: 'Você tratou o gesto de Caio como brincadeira vazia na frente de outra pessoa, magoando-o.',
          next: 'c2_e5_caio_bad'
        }
      ]
    },
    c2_e5_caio_good: {
      chapter: 2,
      eventNumber: 5,
      eventTitle: 'Evento 5 — Ciúmes',
      bg: 'cafe',
      mood: 'warm',
      speaker: 'caio',
      char: { id: 'caio', expr: 'soft', position: 'center' },
      text: 'Quando Thiago sai, Caio solta um suspiro aliviado e desliza para a cadeira ao lado, ainda meio corado atrás dos óculos. "Sério... esse cara tem cara de quem coleciona corações por esporte. Que bom que você cortou logo. E sexta vai ser épica, prometo!"',
      next: 'c2_e6_intro'
    },
    c2_e5_caio_honest: {
      chapter: 2,
      eventNumber: 5,
      eventTitle: 'Evento 5 — Ciúmes',
      bg: 'cafe',
      mood: 'warm',
      speaker: 'caio',
      char: { id: 'caio', expr: 'soft', position: 'center' },
      text: 'Caio abre a boca para fazer uma piada, trava e acaba passando a mão pelos cachos bagunçados. "...Talvez um pouco. Não gosto quando gente folgada se aproxima de você achando que tem passe livre. Sou meio bobo com quase tudo, {MC}, mas não sou cego."',
      next: 'c2_e6_intro'
    },
    c2_e5_caio_bad: {
      chapter: 2,
      eventNumber: 5,
      eventTitle: 'Evento 5 — Ciúmes',
      bg: 'cafe',
      mood: 'rain',
      speaker: 'caio',
      char: { id: 'caio', expr: 'default', position: 'center' },
      text: 'O riso de Caio volta depressa demais — brilhante nos lábios, mas vazio nos olhos atrás das lentes. "Haha, verdade! Foi mal atrapalhar o papo de vocês, então. A gente se vê lá em cima." Ele sai acenando rápido antes que você perceba o quanto pesou.',
      next: 'c2_e6_intro'
    },

    // --- HENRIQUE CIÚMES ---
    c2_e5_henrique_jealous: {
      chapter: 2,
      eventNumber: 5,
      eventTitle: 'Evento 5 — Ciúmes',
      bg: 'cafe',
      mood: 'warm',
      speaker: 'henrique',
      char: { id: 'henrique', expr: 'default', position: 'center' },
      text: 'Henrique surge ao lado da mesa segurando duas pastas com precisão cirúrgica. Ele olha diretamente para a mão de Thiago sobre seu caderno até que o outro a recolha por reflexo. "Com licença, Thiago. O espaço pessoal alheio não costuma fazer parte do escopo de curadoria convidada. E {MC} já possui compromisso de revisão editorial na sexta."',
      choices: [
        {
          text: 'Olhar para Henrique com calor e confirmar: "É verdade. Prefiro trabalhar com você na sexta, Henrique."',
          effects: { henrique: { affinity: 10, trust: 9, intimacy: 8, romance: 10 } },
          flags: { e5_jealousy: 'reassured', unlock_after_e5_phone: true },
          note: 'Você validou a intervenção protetora de Henrique com clareza.',
          next: 'c2_e5_henrique_good'
        },
        {
          text: 'Quando Thiago sai, notar o desconforto dele: "Você parecia bem irritado com ele perto de mim."',
          effects: { henrique: { affinity: 8, trust: 8, intimacy: 8, romance: 9 } },
          flags: { e5_jealousy: 'honest', unlock_after_e5_phone: true },
          note: 'Você confrontou com ternura o ciúme que Henrique não sabia nomear.',
          next: 'c2_e5_henrique_honest'
        },
        {
          text: 'Dizer constrangido: "Henrique, não precisava falar tão duro com ele... foi só conversa."',
          effects: { henrique: { affinity: -4, trust: -5, intimacy: -2, romance: -5 } },
          flags: { e5_jealousy: 'hurt', henrique_misunderstanding: true, unlock_after_e5_phone: true },
          note: 'Henrique concluiu que exagerou em algo que não lhe cabia.',
          next: 'c2_e5_henrique_bad'
        }
      ]
    },
    c2_e5_henrique_good: {
      chapter: 2,
      eventNumber: 5,
      eventTitle: 'Evento 5 — Ciúmes',
      bg: 'cafe',
      mood: 'warm',
      speaker: 'henrique',
      char: { id: 'henrique', expr: 'blush', position: 'center' },
      text: 'Henrique pisca devagar ao ouvir sua resposta direta. As maçãs do rosto dele ganham um tom discreto de rubor enquanto ele ajeita o crachá. "Compreendido. Fico... satisfeito que compartilhe da mesma preferência, {MC}."',
      next: 'c2_e6_intro'
    },
    c2_e5_henrique_honest: {
      chapter: 2,
      eventNumber: 5,
      eventTitle: 'Evento 5 — Ciúmes',
      bg: 'cafe',
      mood: 'warm',
      speaker: 'henrique',
      char: { id: 'henrique', expr: 'blush', position: 'center' },
      text: 'Henrique franze levemente o cenho, analisando os próprios sentimentos em voz baixa como se fossem um erro de cálculo. "Irritado? Não sou propenso a impulsos irracionais. Mas... reconheço que vê-lo invadir seu espaço gerou um desconforto imediato que ainda estou tentando classificar."',
      next: 'c2_e6_intro'
    },
    c2_e5_henrique_bad: {
      chapter: 2,
      eventNumber: 5,
      eventTitle: 'Evento 5 — Ciúmes',
      bg: 'cafe',
      mood: 'rain',
      speaker: 'henrique',
      char: { id: 'henrique', expr: 'default', position: 'center' },
      text: 'Henrique fica imóvel por um segundo e assente com polidez glacial. "Tem razão. Interpretei mal o contexto e ultrapassei uma fronteira que não me pertence. Peço desculpas, {MC}." Ele dá meia-volta e desaparece antes que você consiga explicar.',
      next: 'c2_e6_intro'
    },

    // =========================================================
    // EVENTO 6 — UM MOMENTO A SÓS
    // =========================================================
    c2_e6_intro: {
      chapter: 2,
      eventNumber: 6,
      eventTitle: 'Evento 6 — Um momento a sós',
      bg: 'studio_day',
      mood: 'twilight',
      speaker: 'narrator',
      text: 'No fim daquela semana carregada de não-ditos, o prédio vai esvaziando aos poucos até restar apenas o som distante do trânsito — e um encontro inevitável a sós.',
      next: function (state) {
        const lead = window.GameEngine.getLeadingCharacter(state);
        return 'c2_e6_' + lead + '_1';
      }
    },

    // --- RAFAEL VULNERÁVEL ---
    c2_e6_rafael_1: {
      chapter: 2,
      eventNumber: 6,
      eventTitle: 'Evento 6 — Um momento a sós',
      bg: 'rooftop_night',
      mood: 'night',
      speaker: 'rafael',
      char: { id: 'rafael', expr: 'default', position: 'center' },
      text: 'Você encontra Rafael no terraço vazio após o expediente. Sem o público do estúdio, os ombros dele parecem carregados. Ele apoia os braços no parapeito olhando para as luzes da cidade. "Minha família ligou hoje perguntando se a exposição já tem cobertura da imprensa suficiente. Ninguém nunca pergunta se eu dormi bem — só se o nome Montenegro continua impecável."',
      next: 'c2_e6_rafael_2'
    },
    c2_e6_rafael_2: {
      chapter: 2,
      eventNumber: 6,
      eventTitle: 'Evento 6 — Um momento a sós',
      bg: 'rooftop_night',
      mood: 'sparkle',
      speaker: 'rafael',
      char: { id: 'rafael', expr: 'blush', position: 'center' },
      cg: function (state) {
        const s = state.stats.rafael;
        return (s.affinity + s.trust >= 26) ? 'cg_rafael_rooftop' : null;
      },
      text: 'Ele ri sem humor e passa os dedos pelos cabelos pretos, bagunçando a perfeição habitual. "Eu construí essa imagem arrogante para ninguém chegar perto o bastante de ver quando estou exausto. Então por que você apareceu e faz parecer tão fácil atravessar tudo isso, {MC}?"',
      choices: [
        {
          text: 'Dar um passo à frente, tocar o braço dele devagar e dizer: "Comigo você não precisa ser impecável, Rafael."',
          effects: { rafael: { affinity: 11, trust: 11, intimacy: 12, romance: 11 } },
          flags: { e6_vulnerable: 'tender', unlocked_special_c2: true },
          note: 'No terraço à noite, você acolheu o lado vulnerável de Rafael sem julgamento.',
          next: 'c2_e6_rafael_warm'
        },
        {
          text: 'Ficar ao lado dele no parapeito em silêncio respeitoso: "Você é muito mais do que o sobrenome que carrega."',
          effects: { rafael: { affinity: 8, trust: 9, intimacy: 7, romance: 8 } },
          flags: { e6_vulnerable: 'respectful', unlocked_special_c2: true },
          note: 'Você ofereceu apoio sereno a Rafael sob as luzes do terraço.',
          next: 'c2_e6_rafael_warm'
        },
        {
          text: 'Manter um passo de distância: "Todo cargo alto tem pressão, Rafael. Você sabe lidar com isso melhor que ninguém."',
          effects: { rafael: { affinity: -3, trust: -4, intimacy: -2, romance: -4 } },
          flags: { e6_vulnerable: 'guarded' },
          note: 'Sua resposta prática lembrou Rafael das cobranças que ele tentava esquecer.',
          next: 'c2_e6_rafael_guarded'
        }
      ]
    },
    c2_e6_rafael_warm: {
      chapter: 2,
      eventNumber: 6,
      eventTitle: 'Evento 6 — Um momento a sós',
      bg: 'rooftop_night',
      mood: 'sparkle',
      speaker: 'rafael',
      char: { id: 'rafael', expr: 'blush', position: 'center' },
      text: 'Rafael olha para a sua mão sobre o braço dele — e pela primeira vez não se afasta nem faz piada. Os olhos cinza-azulados suavizam até quase doer. "Você não faz ideia do efeito perigoso que tem sobre mim quando fala assim, {MC}." A respiração dele sai mais lenta, e o espaço entre vocês diminui um palmo antes do fim da noite.',
      next: 'c2_end'
    },
    c2_e6_rafael_guarded: {
      chapter: 2,
      eventNumber: 6,
      eventTitle: 'Evento 6 — Um momento a sós',
      bg: 'rooftop_night',
      mood: 'night',
      speaker: 'rafael',
      char: { id: 'rafael', expr: 'default', position: 'center' },
      text: 'Rafael assente devagar, fechando o casaco e recolocando o sorriso frio no lugar. "É claro. Sempre sei lidar." Você percebe tarde demais que a porta que ele entreabriu por um segundo voltou a se trancar.',
      next: 'c2_end'
    },

    // --- CAIO VULNERÁVEL ---
    c2_e6_caio_1: {
      chapter: 2,
      eventNumber: 6,
      eventTitle: 'Evento 6 — Um momento a sós',
      bg: 'cafe',
      mood: 'rain',
      speaker: 'caio',
      char: { id: 'caio', expr: 'soft', position: 'center' },
      text: 'A chuva fina volta a cair no fim da tarde quando vocês ficam sozinhos na cabine da cafeteria quase vazia. Caio gira a xícara já fria entre as mãos, sem olhar para você por um momento. "Sabe por que eu nunca faço planos pros próximos seis meses, {MC}?"',
      next: 'c2_e6_caio_2'
    },
    c2_e6_caio_2: {
      chapter: 2,
      eventNumber: 6,
      eventTitle: 'Evento 6 — Um momento a sós',
      bg: 'cafe',
      mood: 'sparkle',
      speaker: 'caio',
      char: { id: 'caio', expr: 'soft', position: 'center' },
      cg: function (state) {
        const s = state.stats.caio;
        return (s.affinity + s.trust >= 26) ? 'cg_caio_cafe' : null;
      },
      text: 'Ele ergue o rosto devagar — sem nenhuma piada pronta nos lábios. "Mudei de escola e de cidade seis vezes até os dezoito anos. Aprendi que se você ri bastante e não se apega demais, ninguém percebe quando dói dizer tchau. Só que... com você eu tô inventando desculpa toda hora só pra não ir embora."',
      choices: [
        {
          text: 'Estender a mão sobre a mesa e entrelaçar os dedos nos dele: "Eu não pretendo ir a lugar nenhum, Caio."',
          effects: { caio: { affinity: 11, trust: 11, intimacy: 12, romance: 11 } },
          flags: { e6_vulnerable: 'tender', unlocked_special_c2: true },
          note: 'Você segurou a mão de Caio na cafeteria e deu segurança ao que ele temia.',
          next: 'c2_e6_caio_warm'
        },
        {
          text: 'Sorrir com doçura e honestidade: "Gosto muito mais de você assim, sem precisar fazer piada o tempo todo."',
          effects: { caio: { affinity: 9, trust: 10, intimacy: 8, romance: 9 } },
          flags: { e6_vulnerable: 'respectful', unlocked_special_c2: true },
          note: 'Você acolheu o lado sério e sensível de Caio.',
          next: 'c2_e6_caio_warm'
        },
        {
          text: 'Dar uma risada leve tentando aliviar o clima: "Credo, que drama! Somos só nós tomando café, relaxa."',
          effects: { caio: { affinity: -4, trust: -6, intimacy: -3, romance: -5 } },
          flags: { e6_vulnerable: 'guarded' },
          note: 'Você desviou com humor no momento em que Caio tentou ser sério pela primeira vez.',
          next: 'c2_e6_caio_guarded'
        }
      ]
    },
    c2_e6_caio_warm: {
      chapter: 2,
      eventNumber: 6,
      eventTitle: 'Evento 6 — Um momento a sós',
      bg: 'cafe',
      mood: 'sparkle',
      speaker: 'caio',
      char: { id: 'caio', expr: 'soft', position: 'center' },
      text: 'As bochechas de Caio coram forte sob a luz âmbar da vitrine. Ele aperta seus dedos de volta com força surpreendente e apoia o queixo na outra mão só para olhar você de perto. "Caramba, {MC}... se continuar falando coisas assim olhando nos meus olhos, eu não vou conseguir continuar fingindo que isso é só amizade."',
      next: 'c2_end'
    },
    c2_e6_caio_guarded: {
      chapter: 2,
      eventNumber: 6,
      eventTitle: 'Evento 6 — Um momento a sós',
      bg: 'cafe',
      mood: 'rain',
      speaker: 'caio',
      char: { id: 'caio', expr: 'default', position: 'center' },
      text: 'Caio pisca rápido e força o sorriso largo de volta em menos de um segundo. "Haha, tem razão! Foi mal pelo clima pesado do nada. Vamos dividir a conta e correr antes que chova mais?" Mas o olhar dele atrás dos óculos fica quieto pelo resto do caminho.',
      next: 'c2_end'
    },

    // --- HENRIQUE VULNERÁVEL ---
    c2_e6_henrique_1: {
      chapter: 2,
      eventNumber: 6,
      eventTitle: 'Evento 6 — Um momento a sós',
      bg: 'studio_day',
      mood: 'night',
      speaker: 'henrique',
      char: { id: 'henrique', expr: 'default', position: 'center' },
      text: 'Às oito da noite, resta apenas a luminária da mesa de Henrique acesa no salão silencioso. Ao perceber que você treme de leve com o ar-condicionado noturno, ele se levanta sem dizer nada e coloca o próprio paletó sobre os seus ombros.',
      next: 'c2_e6_henrique_2'
    },
    c2_e6_henrique_2: {
      chapter: 2,
      eventNumber: 6,
      eventTitle: 'Evento 6 — Um momento a sós',
      bg: 'studio_day',
      mood: 'sparkle',
      speaker: 'henrique',
      char: { id: 'henrique', expr: 'blush', position: 'center' },
      cg: function (state) {
        const s = state.stats.henrique;
        return (s.affinity + s.trust >= 26) ? 'cg_henrique_evening' : null;
      },
      text: 'Ele permanece perto demais, as mãos ainda na gola do paletó sobre você. A voz calma falha por uma sílaba. "Sempre me disseram que sou frio porque analiso tudo antes de agir. A verdade, {MC}, é que tenho pavor de oferecer o cuidado errado e machucar alguém por incompetência emocional. Com você... minhas métricas não funcionam mais."',
      choices: [
        {
          text: 'Segurar suavemente o pulso dele junto ao seu ombro: "Você nunca errou comigo, Henrique. Só seja você mesmo."',
          effects: { henrique: { affinity: 11, trust: 11, intimacy: 12, romance: 11 } },
          flags: { e6_vulnerable: 'tender', unlocked_special_c2: true },
          note: 'Você tocou a mão de Henrique e acalmou o medo dele de não saber demonstrar afeto.',
          next: 'c2_e6_henrique_warm'
        },
        {
          text: 'Sorrir com franqueza: "Você lembra do meu chá, da minha comida e do meu frio. Isso vale mais que mil discursos."',
          effects: { henrique: { affinity: 10, trust: 10, intimacy: 9, romance: 10 } },
          flags: { e6_vulnerable: 'respectful', unlocked_special_c2: true },
          note: 'Você mostrou a Henrique que os gestos silenciosos dele são profundamente sentidos.',
          next: 'c2_e6_henrique_warm'
        },
        {
          text: 'Devolver o paletó rápido demais: "Não precisa pensar tanto nisso, Henrique. Somos colegas, está tudo bem."',
          effects: { henrique: { affinity: -3, trust: -5, intimacy: -4, romance: -6 } },
          flags: { e6_vulnerable: 'guarded' },
          note: 'Ao chamá-lo de apenas colega nesse instante, Henrique fechou seus sentimentos em uma gaveta.',
          next: 'c2_e6_henrique_guarded'
        }
      ]
    },
    c2_e6_henrique_warm: {
      chapter: 2,
      eventNumber: 6,
      eventTitle: 'Evento 6 — Um momento a sós',
      bg: 'studio_day',
      mood: 'sparkle',
      speaker: 'henrique',
      char: { id: 'henrique', expr: 'blush', position: 'center' },
      text: 'Henrique respira fundo, como quem finalmente solta um peso antigo, e vira a palma da mão para tocar a sua por um breve instante eletrizante. "Se é assim... então gostaria de continuar errando e aprendendo com você, {MC}."',
      next: 'c2_end'
    },
    c2_e6_henrique_guarded: {
      chapter: 2,
      eventNumber: 6,
      eventTitle: 'Evento 6 — Um momento a sós',
      bg: 'studio_day',
      mood: 'night',
      speaker: 'henrique',
      char: { id: 'henrique', expr: 'default', position: 'center' },
      text: '"Sim. Colegas. Tem razão." Henrique recolhe o paletó com movimentos metódicos, fechando o caderno ao lado. "Foi um equívoco meu prolongar essa conversa. Tenha uma boa volta para casa."',
      next: 'c2_end'
    },

    c2_end: {
      chapter: 2,
      eventNumber: 6,
      eventTitle: 'Fim do Capítulo 2',
      bg: 'apartment_night',
      mood: 'night',
      speaker: 'narrator',
      text: 'Os sentimentos deixaram de ser sutis — mas justamente quando o coração parece mais próximo de falar alto, o silêncio da semana seguinte traz a prova mais difícil até aqui.',
      nextChapter: 3
    }
  }
};
