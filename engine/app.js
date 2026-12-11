/**
 * Controlador Principal da Visual Novel — HEARTS IN BETWEEN
 */
(function () {
  let state = null;
  let typingTimer = null;
  let isTyping = false;
  let fullTextBuffer = '';
  let autoPlay = false;
  let autoTimer = null;
  let activePhoneContact = null;
  let activePhoneTab = 'chats';
  let pendingGiftReaction = null;

  const $ = (id) => document.getElementById(id);

  function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach((s) => s.classList.remove('active'));
    $(screenId).classList.add('active');
  }

  function showToast(msg) {
    const el = $('toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.add('hidden'), 3200);
  }

  function formatText(txt) {
    const name = state ? state.mcName : 'Lucas';
    return (txt || '').replace(/\{MC\}/g, name);
  }

  function getNode(chapterNum, nodeId) {
    const ch = window.GAME_DATA.chapters[chapterNum];
    return ch && ch.nodes ? ch.nodes[nodeId] : null;
  }

  function resolveProp(val) {
    return typeof val === 'function' ? val(state) : val;
  }

  function updatePhoneBadge() {
    if (!state) return;
    const total = Object.values(state.unreadCounts || {}).reduce((a, b) => a + b, 0);
    const badge = $('phone-badge');
    if (total > 0) {
      badge.textContent = total;
      badge.classList.remove('hidden');
    } else {
      badge.classList.add('hidden');
    }
  }

  function startTypewriter(text) {
    clearInterval(typingTimer);
    clearTimeout(autoTimer);
    fullTextBuffer = text;
    const el = $('dialogue-text');
    el.textContent = '';
    isTyping = true;
    let idx = 0;

    typingTimer = setInterval(() => {
      idx += 2;
      if (idx >= fullTextBuffer.length) {
        el.textContent = fullTextBuffer;
        finishTyping();
      } else {
        el.textContent = fullTextBuffer.slice(0, idx);
      }
    }, 18);
  }

  function finishTyping() {
    clearInterval(typingTimer);
    isTyping = false;
    $('dialogue-text').textContent = fullTextBuffer;
    const node = getCurrentNode();
    if (node && node.choices && node.choices.length > 0 && !node.giftOpportunity) {
      $('choices-container').classList.remove('hidden');
      $('advance-hint').classList.add('hidden');
    }
    if (autoPlay && node && !node.choices && !node.ending && !pendingGiftReaction && $('modal-backdrop').classList.contains('hidden')) {
      clearTimeout(autoTimer);
      autoTimer = setTimeout(advanceStory, 2200);
    }
  }

  function getCurrentNode() {
    if (!state) return null;
    if (pendingGiftReaction) return pendingGiftReaction;
    return getNode(state.chapter, state.nodeId);
  }

  function getSpeakerDisplay(node) {
    const sp = node.speaker;
    if (sp === 'narrator') return { label: 'Narrativa', color: '#cfc8c0' };
    if (sp === 'lucas') return { label: state.mcName, color: '#e9c993' };
    const char = window.GAME_DATA.characters[sp];
    if (char) return { label: char.fullName, color: char.accentColor };
    const sec = window.GAME_DATA.secondary[sp];
    if (sec) return { label: sec.fullName, color: sec.accentColor };
    return { label: sp, color: '#e9c993' };
  }

  function renderNode() {
    const node = getCurrentNode();
    if (!node) return;

    // HUD
    $('hud-chapter-pill').textContent = 'Capítulo ' + node.chapter;
    $('hud-event-title').textContent = node.eventTitle || '';

    // Fundo & Mood
    const bgId = resolveProp(node.bg) || 'studio_day';
    const bgStage = $('scene-bg');
    if (bgStage.dataset.bg !== bgId) {
      bgStage.innerHTML = window.GameArt.getBackgroundSVG(bgId);
      bgStage.dataset.bg = bgId;
    }
    const moodLayer = $('mood-layer');
    moodLayer.className = 'mood-layer' + (node.mood ? ' ' + node.mood : '');

    // CG especial em tela cheia
    const cgId = resolveProp(node.cg);
    const cgStage = $('cg-stage');
    if (cgId) {
      const cgObj = window.GAME_DATA.gallery.find((g) => g.id === cgId);
      if (cgObj) {
        const wasUnlocked = state.unlockedCgs.includes(cgId);
        window.GameEngine.unlockCG(state, cgId);
        if (!wasUnlocked) {
          showToast('🖼️ Ilustração desbloqueada na Galeria: ' + cgObj.title);
        }
        cgStage.innerHTML = window.GameArt.renderCGMarkup(cgObj);
        cgStage.classList.remove('hidden');
      }
    } else {
      cgStage.classList.add('hidden');
      cgStage.innerHTML = '';
    }

    // Retrato de Personagem
    const charStage = $('character-stage');
    charStage.innerHTML = '';
    if (node.char && !cgId) {
      const cInfo =
        node.char.id === 'lucas'
          ? { portrait: window.GAME_DATA.protagonist.portrait, name: state.mcName }
          : {
              portrait:
                window.GAME_DATA.characters[node.char.id].portraits[node.char.expr || 'default'] ||
                window.GAME_DATA.characters[node.char.id].portraits.default,
              name: window.GAME_DATA.characters[node.char.id].fullName
            };
      const posClass = node.char.position ? 'pos-' + node.char.position : '';
      const exprClass = 'expr-' + (node.char.expr || 'default');
      const card = document.createElement('div');
      card.className = `portrait-card ${posClass} ${exprClass}`;
      card.innerHTML = `<img src="${cInfo.portrait}" alt="${cInfo.name}" />`;
      charStage.appendChild(card);
    }

    // Mini avatar do protagonista quando ele fala (e não é o retrato central)
    const mcMini = $('mc-mini-avatar');
    if (node.speaker === 'lucas' && (!node.char || node.char.id !== 'lucas')) {
      mcMini.classList.remove('hidden');
    } else {
      mcMini.classList.add('hidden');
    }

    // Mensagem automática para o Celular Interativo
    if (node.phoneMsg) {
      const added = window.GameEngine.addPhoneMessage(
        state,
        node.phoneMsg.contact,
        node.phoneMsg.contact,
        node.phoneMsg.text,
        node.phoneMsg.time
      );
      if (added) {
        window.GameAudio.playChime('phone');
        const cName =
          (window.GAME_DATA.characters[node.phoneMsg.contact] || window.GAME_DATA.secondary[node.phoneMsg.contact]).name;
        showToast('📱 Nova mensagem de ' + cName);
      }
      updatePhoneBadge();
    }

    // Caixa de Diálogo
    const spDisplay = getSpeakerDisplay(node);
    const spEl = $('speaker-name');
    spEl.textContent = spDisplay.label;
    spEl.style.color = spDisplay.color;

    // Escolhas (preparadas e exibidas ao concluir o texto)
    const choicesEl = $('choices-container');
    choicesEl.innerHTML = '';
    choicesEl.classList.add('hidden');
    if (node.choices && node.choices.length > 0 && !node.giftOpportunity) {
      node.choices.forEach((ch) => {
        const btn = document.createElement('button');
        btn.className = 'choice-btn';
        btn.textContent = formatText(ch.text);
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          selectChoice(ch);
        });
        choicesEl.appendChild(btn);
      });
    }
    $('advance-hint').classList.remove('hidden');

    const formatted = formatText(node.text);
    startTypewriter(formatted);

    // Histórico (evita duplicação no mesmo nó)
    if (!node._logged) {
      state.history.push({ speaker: spDisplay.label, text: formatted });
      if (state.history.length > 80) state.history.shift();
      node._logged = true;
    }

    window.GameEngine.autoSave(state);
  }

  function selectChoice(choice) {
    window.GameAudio.playChime('choice');
    if (choice.effects) {
      window.GameEngine.applyEffects(state, choice.effects);
    }
    if (choice.flags) {
      Object.assign(state.flags, choice.flags);
    }
    if (choice.note) {
      state.notes.push(formatText(choice.note));
    }
    if (choice.phoneReply) {
      window.GameEngine.addPhoneMessage(
        state,
        choice.phoneReply.contact,
        'lucas',
        choice.phoneReply.text
      );
    }
    state.history.push({ speaker: 'Escolha de ' + state.mcName, text: '✦ ' + formatText(choice.text) });
    goToNode(choice.next);
  }

  function goToNode(nextRef) {
    const nextId = resolveProp(nextRef);
    if (!nextId) return;
    state.nodeId = nextId;
    const node = getNode(state.chapter, state.nodeId);
    if (node) {
      node._logged = false;
    }
    renderNode();
  }

  function advanceStory() {
    if (!state) return;
    if (isTyping) {
      finishTyping();
      return;
    }

    if (pendingGiftReaction) {
      const nextAfterGift = pendingGiftReaction._next;
      pendingGiftReaction = null;
      goToNode(nextAfterGift);
      return;
    }

    const node = getNode(state.chapter, state.nodeId);
    if (!node) return;

    // Se houver oportunidade de presente antes de avançar
    if (node.giftOpportunity && !state.flags['gift_done_' + state.nodeId]) {
      openGiftModal(node.giftOpportunity);
      return;
    }

    if (node.choices && node.choices.length > 0) return;

    if (node.ending) {
      showEndingOverlay(node.ending);
      return;
    }

    if (node.nextChapter) {
      transitionToChapter(node.nextChapter);
      return;
    }

    if (node.next) {
      goToNode(node.next);
    }
  }

  function transitionToChapter(nextChapterNum) {
    const chObj = window.GAME_DATA.chapters[nextChapterNum];
    if (!chObj) return;
    state.chapter = nextChapterNum;
    state.nodeId = 'c' + nextChapterNum + '_start';
    const startNode = getNode(state.chapter, state.nodeId);
    if (startNode) startNode._logged = false;

    const banner = $('chapter-banner');
    $('banner-kicker').textContent = 'CAPÍTULO ' + chObj.id + ' DE 3';
    $('banner-title').textContent = chObj.title.replace(/^Capítulo \d+ — /, '');
    $('banner-sub').textContent = chObj.subtitle;
    banner.classList.remove('hidden');

    setTimeout(() => {
      banner.classList.add('hidden');
      renderNode();
    }, 2400);
  }

  function showEndingOverlay(ending) {
    window.GameEngine.unlockEnding(ending.route, ending.type, ending.title);
    const char = window.GAME_DATA.characters[ending.route];
    const badgeLabel =
      ending.type === 'true'
        ? 'FINAL VERDADEIRO'
        : ending.type === 'neutral'
        ? 'FINAL NEUTRO'
        : 'FINAL TRISTE';
    $('ending-type-badge').textContent = badgeLabel + ' • ROTA ' + char.name.toUpperCase();
    $('ending-title').textContent = ending.title;
    $('ending-summary').textContent = formatText(getCurrentNode().text);

    const grid = $('ending-stats-grid');
    grid.innerHTML = ['rafael', 'caio', 'henrique']
      .map((id) => {
        const c = window.GAME_DATA.characters[id];
        const s = state.stats[id];
        return `
          <div class="ending-stat-card">
            <strong style="color:${c.accentColor}">${c.fullName}</strong>
            <div>Afinidade: ${s.affinity}</div>
            <div>Confiança: ${s.trust}</div>
            <div>Intimidade: ${s.intimacy}</div>
            <div>Interesse Romântico: ${s.romance}</div>
          </div>
        `;
      })
      .join('');

    $('ending-overlay').classList.remove('hidden');
  }

  // =========================================================
  // MODAIS: ABERTURA / FECHAMENTO
  // =========================================================
  function openModal(modalId) {
    clearTimeout(autoTimer);
    $('modal-backdrop').classList.remove('hidden');
    document.querySelectorAll('.modal-panel').forEach((m) => m.classList.add('hidden'));
    $(modalId).classList.remove('hidden');
  }

  function closeModals() {
    $('modal-backdrop').classList.add('hidden');
    document.querySelectorAll('.modal-panel').forEach((m) => m.classList.add('hidden'));
  }

  // =========================================================
  // CELULAR INTERATIVO
  // =========================================================
  function openPhoneModal() {
    if (!state) return;
    $('phone-owner-name').textContent = state.mcName;
    activePhoneContact = null;
    renderPhoneBody();
    openModal('modal-phone');
  }

  function getAvailableQuickReply(contactId) {
    if (!state) return null;
    const qr = window.GAME_DATA.phone.quickReplies;
    if (contactId === 'marina' && state.flags.e2_choice && !state.answeredQuickReplies['cap1_marina']) {
      return { key: 'cap1_marina', data: qr.cap1_after_e2.marina };
    }
    if (
      state.flags.unlock_after_e5_phone &&
      qr.cap2_after_e5[contactId] &&
      !state.answeredQuickReplies['cap2_' + contactId]
    ) {
      return { key: 'cap2_' + contactId, data: qr.cap2_after_e5[contactId] };
    }
    return null;
  }

  function renderPhoneBody() {
    const body = $('phone-body');
    document.querySelectorAll('.phone-tab').forEach((t) => {
      t.classList.toggle('active', t.dataset.tab === activePhoneTab);
    });

    if (activePhoneTab === 'notes') {
      if (state.notes.length === 0) {
        body.innerHTML = '<p style="color:var(--text-muted);font-size:0.86rem;">Nenhuma anotação importante ainda. Suas decisões aparecerão aqui ao longo da história.</p>';
        return;
      }
      body.innerHTML = state.notes
        .map((n, i) => `<div class="history-entry"><strong>#${i + 1}</strong> ${n}</div>`)
        .join('');
      return;
    }

    if (activePhoneTab === 'contacts') {
      body.innerHTML = window.GAME_DATA.phone.contacts
        .map((c) => {
          const avatarHtml = c.fallbackInitials
            ? `<div class="phone-avatar">${c.fallbackInitials}</div>`
            : `<img class="phone-avatar" src="${c.avatar}" alt="${c.name}" />`;
          return `
            <div class="thread-list-item" data-open-chat="${c.id}">
              ${avatarHtml}
              <div>
                <div style="font-weight:700;font-size:0.9rem;">${c.name}</div>
                <div style="font-size:0.75rem;color:var(--accent-rose);">${c.handle}</div>
                <div style="font-size:0.76rem;color:var(--text-muted);">${c.status}</div>
              </div>
            </div>
          `;
        })
        .join('');
      body.querySelectorAll('[data-open-chat]').forEach((el) => {
        el.addEventListener('click', () => {
          activePhoneTab = 'chats';
          activePhoneContact = el.dataset.openChat;
          renderPhoneBody();
        });
      });
      return;
    }

    // Aba Mensagens
    if (!activePhoneContact) {
      body.innerHTML = window.GAME_DATA.phone.contacts
        .map((c) => {
          const thread = state.phoneThreads[c.id] || [];
          const qr = getAvailableQuickReply(c.id);
          const unread = (state.unreadCounts[c.id] || 0) + (qr ? 1 : 0);
          const preview =
            thread.length > 0
              ? thread[thread.length - 1].text
              : qr
              ? qr.data.prompt.replace(/\{MC\}/g, state.mcName)
              : 'Nenhuma mensagem ainda.';
          const avatarHtml = c.fallbackInitials
            ? `<div class="phone-avatar">${c.fallbackInitials}</div>`
            : `<img class="phone-avatar" src="${c.avatar}" alt="${c.name}" />`;

          return `
            <div class="thread-list-item" data-chat-id="${c.id}">
              ${avatarHtml}
              <div style="flex:1;min-width:0;">
                <div style="display:flex;justify-content:space-between;align-items:center;">
                  <strong style="font-size:0.9rem;">${c.name}</strong>
                  ${unread > 0 ? `<span class="badge">${unread}</span>` : ''}
                </div>
                <div style="font-size:0.78rem;color:var(--text-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${preview}</div>
              </div>
            </div>
          `;
        })
        .join('');

      body.querySelectorAll('[data-chat-id]').forEach((el) => {
        el.addEventListener('click', () => {
          activePhoneContact = el.dataset.chatId;
          state.unreadCounts[activePhoneContact] = 0;
          updatePhoneBadge();
          renderPhoneBody();
        });
      });
      return;
    }

    // Conversa aberta
    const contact = window.GAME_DATA.phone.contacts.find((c) => c.id === activePhoneContact);
    const thread = state.phoneThreads[activePhoneContact] || [];
    const qr = getAvailableQuickReply(activePhoneContact);

    let html = `
      <div style="display:flex;align-items:center;gap:0.6rem;margin-bottom:0.85rem;">
        <button id="phone-back-btn" class="btn-ghost small-btn">← Voltar</button>
        <strong>${contact.name}</strong>
      </div>
      <div class="chat-view">
    `;

    if (thread.length === 0 && !qr) {
      html += `<p style="color:var(--text-muted);font-size:0.84rem;">Vocês ainda não trocaram mensagens por aqui.</p>`;
    }

    thread.forEach((m) => {
      const cls = m.from === 'lucas' ? 'outgoing' : 'incoming';
      html += `<div class="chat-bubble ${cls}">${m.text}<span class="chat-time">${m.time}</span></div>`;
    });

    if (qr) {
      html += `<div class="chat-bubble incoming">${qr.data.prompt.replace(/\{MC\}/g, state.mcName)}<span class="chat-time">Agora</span></div>`;
      html += `<div class="quick-reply-box"><span style="font-size:0.75rem;color:var(--accent-gold);">Responder agora:</span>`;
      qr.data.options.forEach((opt, idx) => {
        html += `<button class="quick-reply-btn" data-qr-idx="${idx}">${opt.text}</button>`;
      });
      html += `</div>`;
    }

    html += `</div>`;
    body.innerHTML = html;

    $('phone-back-btn').addEventListener('click', () => {
      activePhoneContact = null;
      renderPhoneBody();
    });

    if (qr) {
      body.querySelectorAll('[data-qr-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const opt = qr.data.options[Number(btn.dataset.qrIdx)];
          window.GameAudio.playChime('choice');
          window.GameEngine.addPhoneMessage(state, activePhoneContact, activePhoneContact, qr.data.prompt, 'Agora');
          window.GameEngine.addPhoneMessage(state, activePhoneContact, 'lucas', opt.text, 'Agora');
          window.GameEngine.addPhoneMessage(state, activePhoneContact, activePhoneContact, opt.reply, 'Agora');
          state.answeredQuickReplies[qr.key] = true;
          if (opt.effects) window.GameEngine.applyEffects(state, opt.effects);
          window.GameEngine.autoSave(state);
          renderPhoneBody();
        });
      });
    }
  }

  // =========================================================
  // LAÇOS & PERFIS (DOSSIER)
  // =========================================================
  function openDossierModal() {
    const body = $('dossier-body');
    const chars = Object.values(window.GAME_DATA.characters);
    const currentStats = state ? state.stats : null;

    body.innerHTML = chars
      .map((c) => {
        const s = currentStats ? currentStats[c.id] : null;
        const metricsHtml = s
          ? `
            <div class="dossier-metrics">
              ${renderBar('Afinidade', s.affinity, c.accentColor)}
              ${renderBar('Confiança', s.trust, '#98b4d4')}
              ${renderBar('Intimidade', s.intimacy, '#e3a79c')}
              ${renderBar('Interesse Romântico', s.romance, '#e9c993')}
            </div>
          `
          : `<div class="dossier-metrics"><p style="font-size:0.8rem;color:var(--accent-gold);">Inicie a história para acompanhar seus indicadores em tempo real.</p></div>`;

        return `
          <div class="dossier-card">
            <div class="dossier-top">
              <img src="${c.portraits.default}" alt="${c.fullName}" />
              <div>
                <h3>${c.fullName}</h3>
                <div class="dossier-arch">${c.archetype} • ${c.age} anos</div>
                <div style="font-size:0.75rem;color:var(--text-muted);margin-top:0.2rem;">${c.occupation}</div>
              </div>
            </div>
            ${metricsHtml}
            <div class="dossier-bio">
              <p style="margin-bottom:0.45rem;"><strong>Personalidade:</strong> ${c.personality}</p>
              <p style="margin-bottom:0.45rem;"><strong>História:</strong> ${c.history}</p>
              <p style="margin-bottom:0.45rem;"><strong>Gostos:</strong> ${c.likes.join(', ')}.</p>
              <p style="margin-bottom:0.45rem;"><strong>Desgostos:</strong> ${c.dislikes.join(', ')}.</p>
              <p><strong>Qualidades &amp; Defeitos:</strong> ${c.qualities.join(', ')} / ${c.flaws.join(', ')}.</p>
            </div>
          </div>
        `;
      })
      .join('');

    openModal('modal-dossier');
  }

  function renderBar(label, val, color) {
    const pct = Math.min(100, Math.max(0, val));
    return `
      <div class="metric-row">
        <div class="metric-label"><span>${label}</span><span>${val}/100</span></div>
        <div class="metric-bar"><div class="metric-fill" style="width:${pct}%;background:${color};"></div></div>
      </div>
    `;
  }

  // =========================================================
  // GALERIA DE ILUSTRAÇÕES
  // =========================================================
  function openGalleryModal() {
    const meta = window.GameEngine.getMeta();
    const unlockedSet = new Set(meta.unlockedCgs || []);
    if (state) {
      state.unlockedCgs.forEach((id) => unlockedSet.add(id));
    }

    const all = window.GAME_DATA.gallery;
    $('gallery-count-sub').textContent = `${unlockedSet.size} de ${all.length} ilustrações especiais desbloqueadas`;
    $('gallery-grid').classList.remove('hidden');
    $('gallery-viewer').classList.add('hidden');

    $('gallery-grid').innerHTML = all
      .map((cg) => {
        const unlocked = unlockedSet.has(cg.id);
        const previewImg = cg.src || (cg.portraits && cg.portraits[0]);
        return `
          <div class="gallery-thumb ${unlocked ? '' : 'locked'}" data-cg-id="${cg.id}">
            <div class="thumb-preview">
              ${
                unlocked
                  ? `<img src="${previewImg}" alt="${cg.title}" />`
                  : `<div style="font-size:1.8rem;opacity:0.45;">🔒</div>`
              }
            </div>
            <div class="thumb-meta">
              <h4>${unlocked ? cg.title : 'Cena Bloqueada'}</h4>
              <span>${unlocked ? cg.subtitle : 'Desbloqueie jogando as rotas'}</span>
            </div>
          </div>
        `;
      })
      .join('');

    $('gallery-grid').querySelectorAll('.gallery-thumb:not(.locked)').forEach((el) => {
      el.addEventListener('click', () => {
        const cg = all.find((x) => x.id === el.dataset.cgId);
        if (!cg) return;
        $('gallery-grid').classList.add('hidden');
        $('gallery-viewer').classList.remove('hidden');
        $('gallery-viewer-stage').innerHTML = window.GameArt.renderCGMarkup(cg);
        $('viewer-cg-title').textContent = cg.title;
        $('viewer-cg-sub').textContent = cg.subtitle;
        $('viewer-cg-caption').textContent = cg.caption;
      });
    });

    openModal('modal-gallery');
  }

  // =========================================================
  // SISTEMA DE PRESENTES (EVENTO 8)
  // =========================================================
  function openGiftModal(giftOpp) {
    const targetChar = window.GAME_DATA.characters[giftOpp.target];
    $('gift-modal-title').textContent = 'Entregar um Presente para ' + targetChar.name;

    $('gift-grid').innerHTML = window.GAME_DATA.gifts
      .map(
        (g) => `
        <div class="gift-card">
          <div>
            <div class="gift-icon">${g.icon}</div>
            <h4>${g.name}</h4>
            <div style="font-size:0.73rem;color:var(--accent-gold);margin-bottom:0.35rem;">${g.subtitle}</div>
            <p>${g.description}</p>
          </div>
          <button class="btn-secondary small-btn" data-gift-id="${g.id}">Entregar a ${targetChar.name}</button>
        </div>
      `
      )
      .join('');

    $('gift-grid').querySelectorAll('[data-gift-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const gift = window.GAME_DATA.gifts.find((x) => x.id === btn.dataset.giftId);
        state.flags['gift_done_' + state.nodeId] = true;
        state.giftGiven = { target: giftOpp.target, giftId: gift.id };
        const eff = {};
        eff[giftOpp.target] = gift.effects[giftOpp.target];
        window.GameEngine.applyEffects(state, eff);
        state.notes.push(`Você presenteou ${targetChar.name} com "${gift.name}".`);
        window.GameAudio.playChime('choice');
        closeModals();

        pendingGiftReaction = {
          chapter: 3,
          eventNumber: 8,
          eventTitle: 'Evento 8 — A oportunidade',
          bg: getCurrentNode().bg,
          mood: 'warm',
          speaker: giftOpp.target,
          char: { id: giftOpp.target, expr: gift.preferredBy.includes(giftOpp.target) ? 'blush' : 'default', position: 'center' },
          text: gift.reactions[giftOpp.target],
          _next: giftOpp.next
        };
        renderNode();
      });
    });

    $('btn-skip-gift').onclick = () => {
      state.flags['gift_done_' + state.nodeId] = true;
      closeModals();
      goToNode(giftOpp.next);
    };

    openModal('modal-gifts');
  }

  // =========================================================
  // SALVAMENTO E CARREGAMENTO
  // =========================================================
  function openSavesModal(allowSave) {
    const slots = window.GameEngine.listSlots();
    const list = $('saves-list');
    list.innerHTML = slots
      .map((s) => {
        const info = s.data
          ? `
            <div>
              <strong>Slot ${s.slot} — ${s.data.mcName}</strong>
              <div style="font-size:0.8rem;color:var(--accent-gold);margin-top:0.2rem;">Capítulo ${s.data.chapter} • ${
              (getNode(s.data.chapter, s.data.nodeId) || {}).eventTitle || 'Progresso salvo'
            }</div>
              <div style="font-size:0.74rem;color:var(--text-muted);margin-top:0.2rem;">Salvo em ${new Date(
                s.data.updatedAt
              ).toLocaleString('pt-BR')}</div>
            </div>
          `
          : `<div><strong>Slot ${s.slot} — Vazio</strong><p style="font-size:0.8rem;color:var(--text-muted);">Nenhum progresso salvo aqui.</p></div>`;

        return `
          <div class="save-slot-card">
            ${info}
            <div class="save-actions">
              ${allowSave && state ? `<button class="btn-primary small-btn" data-save-slot="${s.slot}">Salvar Aqui</button>` : ''}
              ${s.data ? `<button class="btn-secondary small-btn" data-load-slot="${s.slot}">Carregar</button>` : ''}
              ${s.data ? `<button class="btn-ghost small-btn" data-del-slot="${s.slot}">Apagar</button>` : ''}
            </div>
          </div>
        `;
      })
      .join('');

    list.querySelectorAll('[data-save-slot]').forEach((b) => {
      b.addEventListener('click', () => {
        window.GameEngine.saveToSlot(Number(b.dataset.saveSlot), state);
        showToast('💾 Progresso salvo no Slot ' + b.dataset.saveSlot);
        openSavesModal(allowSave);
      });
    });

    list.querySelectorAll('[data-load-slot]').forEach((b) => {
      b.addEventListener('click', () => {
        const loaded = window.GameEngine.loadFromSlot(Number(b.dataset.loadSlot));
        if (loaded) {
          state = loaded;
          pendingGiftReaction = null;
          closeModals();
          $('ending-overlay').classList.add('hidden');
          showScreen('game-screen');
          updatePhoneBadge();
          renderNode();
          showToast('📂 Progresso carregado!');
        }
      });
    });

    list.querySelectorAll('[data-del-slot]').forEach((b) => {
      b.addEventListener('click', () => {
        window.GameEngine.deleteSlot(Number(b.dataset.delSlot));
        openSavesModal(allowSave);
      });
    });

    openModal('modal-saves');
  }

  // =========================================================
  // HISTÓRICO DA CENA
  // =========================================================
  function openHistoryModal() {
    if (!state) return;
    $('history-list').innerHTML = state.history
      .slice()
      .reverse()
      .map((h) => `<div class="history-entry"><strong>${h.speaker}:</strong> ${h.text}</div>`)
      .join('');
    openModal('modal-history');
  }

  // =========================================================
  // INICIALIZAÇÃO & EVENTOS DE UI
  // =========================================================
  function startNewGame() {
    const mcInput = $('mc-name-input').value;
    state = window.GameEngine.createNewState(mcInput);
    pendingGiftReaction = null;
    $('ending-overlay').classList.add('hidden');
    showScreen('game-screen');
    updatePhoneBadge();

    const ch1 = window.GAME_DATA.chapters[1];
    $('banner-kicker').textContent = 'CAPÍTULO 1 DE 3';
    $('banner-title').textContent = 'Primeiros Encontros';
    $('banner-sub').textContent = ch1.subtitle;
    $('chapter-banner').classList.remove('hidden');

    setTimeout(() => {
      $('chapter-banner').classList.add('hidden');
      renderNode();
    }, 2000);
  }

  function init() {
    const autoSaved = window.GameEngine.loadAutoSave();
    if (autoSaved) {
      $('btn-continue').classList.remove('hidden');
    }

    $('btn-new-game').addEventListener('click', startNewGame);
    $('btn-continue').addEventListener('click', () => {
      const saved = window.GameEngine.loadAutoSave();
      if (saved) {
        state = saved;
        pendingGiftReaction = null;
        $('ending-overlay').classList.add('hidden');
        showScreen('game-screen');
        updatePhoneBadge();
        renderNode();
      }
    });

    $('btn-open-load-title').addEventListener('click', () => openSavesModal(false));
    $('btn-open-gallery-title').addEventListener('click', openGalleryModal);
    $('btn-open-profiles-title').addEventListener('click', openDossierModal);

    // Controles do HUD
    $('btn-phone').addEventListener('click', openPhoneModal);
    $('btn-dossier').addEventListener('click', openDossierModal);
    $('btn-gallery').addEventListener('click', openGalleryModal);
    $('btn-save-load').addEventListener('click', () => openSavesModal(true));
    $('btn-history').addEventListener('click', (e) => {
      e.stopPropagation();
      openHistoryModal();
    });
    $('btn-auto').addEventListener('click', (e) => {
      e.stopPropagation();
      autoPlay = !autoPlay;
      $('btn-auto').classList.toggle('active', autoPlay);
      if (autoPlay && !isTyping) {
        const node = getCurrentNode();
        if (node && !node.choices && !node.ending) {
          clearTimeout(autoTimer);
          autoTimer = setTimeout(advanceStory, 1600);
        }
      } else {
        clearTimeout(autoTimer);
      }
    });

    $('btn-audio').addEventListener('click', () => {
      const on = window.GameAudio.toggle();
      $('btn-audio').textContent = on ? '🔊' : '🔇';
    });

    $('btn-home').addEventListener('click', () => {
      clearTimeout(autoTimer);
      autoPlay = false;
      $('btn-auto').classList.remove('active');
      if (window.GameEngine.loadAutoSave()) {
        $('btn-continue').classList.remove('hidden');
      }
      showScreen('title-screen');
    });

    // Avançar diálogo
    $('dialogue-box').addEventListener('click', advanceStory);
    document.addEventListener('keydown', (e) => {
      if (!$('game-screen').classList.contains('active')) return;
      if (!$('modal-backdrop').classList.contains('hidden')) return;
      if (!$('ending-overlay').classList.contains('hidden')) return;
      if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault();
        advanceStory();
      }
    });

    // Abas do Celular
    document.querySelectorAll('.phone-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        activePhoneTab = tab.dataset.tab;
        activePhoneContact = null;
        renderPhoneBody();
      });
    });

    // Fechar modais
    document.querySelectorAll('.modal-close').forEach((btn) => {
      btn.addEventListener('click', closeModals);
    });
    $('modal-backdrop').addEventListener('click', (e) => {
      if (e.target.id === 'modal-backdrop' && $('modal-gifts').classList.contains('hidden')) {
        closeModals();
      }
    });

    $('btn-close-cg-view').addEventListener('click', () => {
      $('gallery-viewer').classList.add('hidden');
      $('gallery-grid').classList.remove('hidden');
    });

    $('btn-ending-gallery').addEventListener('click', openGalleryModal);
    $('btn-ending-restart').addEventListener('click', () => {
      $('ending-overlay').classList.add('hidden');
      showScreen('title-screen');
    });
  }

  document.addEventListener('DOMContentLoaded', init);
})();
