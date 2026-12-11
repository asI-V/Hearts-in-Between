/**
 * Celular Interativo (Mensagens iniciais e conversas desbloqueáveis) — HEARTS IN BETWEEN
 */
window.GAME_DATA = window.GAME_DATA || {};

window.GAME_DATA.phone = {
  contacts: [
    {
      id: 'rafael',
      name: 'Rafael Montenegro',
      handle: '@rafael.mont',
      status: 'Disponível — Atelier Vesper',
      avatar: 'assets/characters/rafael_default.jpg'
    },
    {
      id: 'caio',
      name: 'Caio Takahashi',
      handle: '@caio.wav',
      status: 'Ouvindo vinil e procurando meu carregador',
      avatar: 'assets/characters/caio_default.jpg'
    },
    {
      id: 'henrique',
      name: 'Henrique Seidel',
      handle: '@h.seidel',
      status: 'Em revisão de acervo.',
      avatar: 'assets/characters/henrique_default.jpg'
    },
    {
      id: 'marina',
      name: 'Marina Vasconcelos',
      handle: '@marina.vesper',
      status: 'Sobrevivendo à produção cultural ☕',
      avatar: 'assets/characters/marina_default.png',
      fallbackInitials: 'MV'
    }
  ],

  initialThreads: {
    marina: [
      {
        from: 'marina',
        time: '08:15',
        text: 'Bom dia, {MC}! Bem-vindo oficial à cidade. Se precisar de ajuda para achar o prédio da Atelier Vesper ou fugir da chuva, me chama aqui!'
      }
    ],
    rafael: [],
    caio: [],
    henrique: []
  },

  /**
   * Conversas extras disponíveis para responder pelo celular fora dos diálogos principais
   * (desbloqueadas conforme o capítulo/evento progride).
   */
  quickReplies: {
    cap1_after_e2: {
      marina: {
        prompt: 'E aí, sobrevivendo aos primeiros dias com o pessoal? Ouvi dizer que Rafael já testou sua paciência, Caio tentou te roubar pro café e Henrique analisou seu currículo em silêncio.',
        options: [
          {
            text: 'Cada um deles parece de um planeta diferente, mas estou gostando.',
            reply: 'Haha, bem-vindo à Atelier Vesper! Só toma cuidado: aqui ninguém é tão simples quanto parece à primeira vista.'
          },
          {
            text: 'Sinceramente? Ainda estou tentando entender quem é quem.',
            reply: 'Normal! Dá tempo ao tempo — e presta atenção nos pequenos detalhes de como eles te olham.'
          }
        ]
      }
    },
    cap2_after_e5: {
      caio: {
        prompt: 'ei {MC}, esqueci de perguntar: você tá livre no fim de semana ou já tem agenda de gente importante?',
        options: [
          {
            text: 'Depende do que você está planejando dessa vez, Caio.',
            reply: 'opa, resposta perigosa! vou considerar um "talvez sim" e preparar meu melhor argumento (envolve café gelado).',
            effects: { caio: { affinity: 4, trust: 2, intimacy: 3, romance: 4 } }
          },
          {
            text: 'Preciso descansar um pouco essa semana, mas podemos combinar depois.',
            reply: 'justo, justo! descansa bastante então. (mas se mudar de ideia de última hora, meu celular tá sempre ligado).',
            effects: { caio: { affinity: 2, trust: 3, intimacy: 0, romance: 1 } }
          }
        ]
      },
      rafael: {
        prompt: 'Lucas. Espero que não tenha levado a sério as bobagens que o Thiago comentou mais cedo. Alguns convidados confundem simpatia com intimidade.',
        options: [
          {
            text: 'Não se preocupe, sei bem com quem estou conversando. E você parecia bem atento.',
            reply: 'Eu presto atenção ao que acontece sob minha responsabilidade. Não tire conclusões apressadas — apenas durma bem.',
            effects: { rafael: { affinity: 5, trust: 2, intimacy: 4, romance: 5 } }
          },
          {
            text: 'Ele só estava sendo simpático, Rafael. Não havia motivo para tensão.',
            reply: '...Claro. Como queira. Só não diga que não avisei quando ele começar a tomar seu tempo à toa.',
            effects: { rafael: { affinity: -2, trust: 0, intimacy: 0, romance: -2 } }
          }
        ]
      },
      henrique: {
        prompt: 'Lucas, verifiquei a previsão de chuva para os próximos três dias. Recomendo que não esqueça o guarda-chuva no estúdio novamente.',
        options: [
          {
            text: 'Você reparou que eu deixei meu guarda-chuva na sala ontem? Obrigado, Henrique.',
            reply: 'Estava no suporte à esquerda da porta. Guardei junto à minha mesa para que ninguém levasse por engano. Boa noite.',
            effects: { henrique: { affinity: 5, trust: 5, intimacy: 4, romance: 5 } }
          },
          {
            text: 'Anotado, senhor meteorologista. Vou ficar atento.',
            reply: 'Não sou meteorologista, apenas leio os boletins antes de sair. Mas fico satisfeito que tenha anotado.',
            effects: { henrique: { affinity: 2, trust: 3, intimacy: 1, romance: 2 } }
          }
        ]
      }
    }
  }
};
