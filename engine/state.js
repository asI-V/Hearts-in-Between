/**
 * Motor de Estado, Consequências, Salvamento e Resolução de Finais
 * HEARTS IN BETWEEN
 */
window.GameEngine = (function () {
  const SAVE_PREFIX = 'hib_save_slot_';
  const META_KEY = 'hib_meta_collection';
  const AUTOSAVE_KEY = 'hib_autosave';

  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  function createInitialStats() {
    return {
      rafael: { affinity: 10, trust: 8, intimacy: 5, romance: 6 },
      caio: { affinity: 12, trust: 10, intimacy: 7, romance: 7 },
      henrique: { affinity: 10, trust: 10, intimacy: 5, romance: 6 }
    };
  }

  function cloneInitialThreads(mcName) {
    const src = window.GAME_DATA.phone.initialThreads;
    const out = {};
    Object.keys(src).forEach((k) => {
      out[k] = src[k].map((m) => ({
        from: m.from,
        time: m.time,
        text: m.text.replace(/\{MC\}/g, mcName)
      }));
    });
    return out;
  }

  function createNewState(mcName) {
    const cleanName = (mcName || '').trim() || window.GAME_DATA.protagonist.defaultName;
    return {
      mcName: cleanName,
      chapter: 1,
      nodeId: 'c1_start',
      stats: createInitialStats(),
      flags: {},
      notes: [],
      history: [],
      phoneThreads: cloneInitialThreads(cleanName),
      unreadCounts: { marina: 1, rafael: 0, caio: 0, henrique: 0 },
      answeredQuickReplies: {},
      giftGiven: null,
      unlockedCgs: ['cg_arrival'],
      startedAt: Date.now(),
      updatedAt: Date.now()
    };
  }

  function getMeta() {
    try {
      const raw = localStorage.getItem(META_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return { unlockedCgs: ['cg_arrival'], unlockedEndings: [] };
  }

  function saveMeta(meta) {
    try {
      localStorage.setItem(META_KEY, JSON.stringify(meta));
    } catch (e) {}
  }

  function unlockCG(state, cgId) {
    if (!cgId) return;
    if (!state.unlockedCgs.includes(cgId)) {
      state.unlockedCgs.push(cgId);
    }
    const meta = getMeta();
    if (!meta.unlockedCgs.includes(cgId)) {
      meta.unlockedCgs.push(cgId);
      saveMeta(meta);
    }
  }

  function unlockEnding(route, type, title) {
    const meta = getMeta();
    const key = route + ':' + type;
    if (!meta.unlockedEndings.some((e) => e.key === key)) {
      meta.unlockedEndings.push({ key, route, type, title, date: Date.now() });
      saveMeta(meta);
    }
  }

  function applyEffects(state, effects) {
    if (!effects) return;
    Object.keys(effects).forEach((charId) => {
      if (!state.stats[charId]) return;
      const delta = effects[charId];
      ['affinity', 'trust', 'intimacy', 'romance'].forEach((metric) => {
        if (typeof delta[metric] === 'number') {
          state.stats[charId][metric] = clamp(state.stats[charId][metric] + delta[metric], 0, 100);
        }
      });
    });
  }

  function getCharacterScore(state, charId) {
    const s = state.stats[charId];
    if (!s) return 0;
    let total = s.affinity + s.trust + s.intimacy * 1.1 + s.romance * 1.3;
    if (state.flags.ch1_memory === charId) total += 8;
    if (state.flags.e2_choice === charId) total += 4;
    if (state.flags.e1_focus === charId) total += 2;
    return total;
  }

  function getLeadingCharacter(state) {
    const ids = ['rafael', 'caio', 'henrique'];
    let best = ids[0];
    let bestScore = -1;
    ids.forEach((id) => {
      const sc = getCharacterScore(state, id);
      if (sc > bestScore) {
        bestScore = sc;
        best = id;
      }
    });
    return best;
  }

  /**
   * Determina qual dos 3 finais (true, neutral, sad) será alcançado
   * considerando o conjunto acumulado das decisões dos 3 capítulos.
   */
  function resolveEnding(state, charId) {
    const s = state.stats[charId];
    const f = state.flags;

    const coreSum = s.affinity + s.trust + s.intimacy + s.romance;
    const hasPositiveBond =
      s.romance >= 36 &&
      s.trust >= 32 &&
      s.affinity >= 36 &&
      s.intimacy >= 28;

    const positiveActs =
      (f.e6_vulnerable === 'tender' || f.e6_vulnerable === 'respectful' ? 1 : 0) +
      (f.e7_action === 'confronted' || f.e7_action === 'honest_note' ? 1 : 0) +
      (f.e8_moment === 'deep_love' || f.e8_moment === 'gentle' ? 1 : 0);

    const hasMisunderstanding =
      Boolean(f[charId + '_misunderstanding']) && f.e7_action === 'pulled_back';

    if (hasPositiveBond && coreSum >= 145 && positiveActs >= 2 && !hasMisunderstanding) {
      return 'true';
    }
    if (coreSum >= 95 && s.trust >= 20 && f.e7_action !== 'pulled_back') {
      return 'neutral';
    }
    if (coreSum >= 115 && positiveActs >= 1 && !hasMisunderstanding) {
      return 'neutral';
    }
    return 'sad';
  }

  function addPhoneMessage(state, contactId, from, text, time) {
    if (!state.phoneThreads[contactId]) state.phoneThreads[contactId] = [];
    const formatted = text.replace(/\{MC\}/g, state.mcName);
    const last = state.phoneThreads[contactId][state.phoneThreads[contactId].length - 1];
    if (last && last.text === formatted && last.from === from) return false;

    state.phoneThreads[contactId].push({
      from,
      time: time || new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      text: formatted
    });
    if (from !== 'lucas') {
      state.unreadCounts[contactId] = (state.unreadCounts[contactId] || 0) + 1;
    }
    return true;
  }

  function autoSave(state) {
    try {
      state.updatedAt = Date.now();
      localStorage.setItem(AUTOSAVE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  function loadAutoSave() {
    try {
      const raw = localStorage.getItem(AUTOSAVE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function saveToSlot(slotNum, state) {
    try {
      const snapshot = JSON.parse(JSON.stringify(state));
      snapshot.updatedAt = Date.now();
      localStorage.setItem(SAVE_PREFIX + slotNum, JSON.stringify(snapshot));
      return true;
    } catch (e) {
      return false;
    }
  }

  function loadFromSlot(slotNum) {
    try {
      const raw = localStorage.getItem(SAVE_PREFIX + slotNum);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function deleteSlot(slotNum) {
    try {
      localStorage.removeItem(SAVE_PREFIX + slotNum);
    } catch (e) {}
  }

  function listSlots() {
    const slots = [];
    for (let i = 1; i <= 4; i++) {
      const data = loadFromSlot(i);
      slots.push({ slot: i, data });
    }
    return slots;
  }

  return {
    createNewState,
    getMeta,
    unlockCG,
    unlockEnding,
    applyEffects,
    getLeadingCharacter,
    resolveEnding,
    addPhoneMessage,
    autoSave,
    loadAutoSave,
    saveToSlot,
    loadFromSlot,
    deleteSlot,
    listSlots
  };
})();
