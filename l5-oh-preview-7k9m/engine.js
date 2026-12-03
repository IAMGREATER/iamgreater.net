/* Presentation Deck Engine — Hash Router, Stepper, 13 Transitions, HUD, Counters & Presenter Sync */
(function () {
  // Live MS Forms 60-second evaluation survey (Anyone can respond)
  const FEEDBACK_FORM_URL = 'https://forms.cloud.microsoft/e/maBqMe18Py';

  const TRANSITIONS = [
    'fade', 'push', 'iris', 'rise', 'clip', 'shutter',
    'cube', 'flip', 'carousel', 'zoom', 'depth', 'blinds', 'tilt'
  ];
  const BG_MODES = ['polyhedra', 'grid', 'dots', 'clean'];
  const BG_LABELS = { polyhedra: 'Polyhedra', grid: 'Grid', dots: 'Dots', clean: 'Clean' };

  const SLIDES = [
    ...(window.SLIDES_1_14 || []),
    ...(window.SLIDES_15_28 || [])
  ];

  window.DeckHooks = window.DeckHooks || {};

  const state = {
    idx: 0,
    step: 0,
    transMode: 'auto',
    bgIdx: 0,
    leavingTimer: null
  };

  const els = {
    stage: document.getElementById('stage'),
    viewport: document.getElementById('stage-viewport'),
    slidesLayer: document.getElementById('slides-layer'),
    hudNum: document.getElementById('hud-num'),
    hudTotal: document.getElementById('hud-total'),
    hudLabel: document.getElementById('hud-label'),
    hudProgress: document.getElementById('hud-progress'),
    bgLabel: document.getElementById('bg-mode-label'),
    transLabel: document.getElementById('trans-mode-label'),
    gridModal: document.getElementById('grid-modal'),
    gridCards: document.getElementById('grid-cards'),
    helpModal: document.getElementById('help-modal'),
    surveyModal: document.getElementById('survey-modal')
  };

  // Dual-screen Presenter Sync
  const isMirror = new URLSearchParams(location.search).has('mirror');
  if (isMirror) {
    document.getElementById('hud')?.style.setProperty('display', 'none');
  }
  const syncChannel = typeof BroadcastChannel !== 'undefined'
    ? new BroadcastChannel('l5_neuro_inclusive_sync')
    : null;

  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function scaleStage() {
    const vw = els.viewport.clientWidth;
    const vh = els.viewport.clientHeight;
    const s = Math.min(vw / 1440, vh / 776);
    els.stage.style.transform = `scale(${s})`;
  }

  function broadcastState() {
    if (isMirror) return;
    const def = SLIDES[state.idx];
    const nextDef = SLIDES[state.idx + 1];
    const payload = {
      type: 'state',
      slide: state.idx,
      total: SLIDES.length,
      title: `${pad2(state.idx + 1)} · ${def.hudTitle}`,
      note: def.notes || 'Facilitate this slide interactively via Teams chat and clear plain-English debrief.',
      nextTitle: nextDef ? `${pad2(state.idx + 2)} · ${nextDef.hudTitle}` : 'End of workshop'
    };
    if (syncChannel) syncChannel.postMessage(payload);
    try { localStorage.setItem('l5_neuro_presenter_state', JSON.stringify(payload)); } catch {}
  }

  if (syncChannel) {
    syncChannel.onmessage = (e) => {
      if (isMirror && e.data?.type === 'state' && typeof e.data.slide === 'number') {
        goTo(e.data.slide, 0, false);
        return;
      }
      if (!isMirror) {
        if (e.data?.type === 'request_state') broadcastState();
        if (e.data?.type === 'cmd') {
          if (e.data.cmd === 'next') next();
          if (e.data.cmd === 'prev') prev();
        }
      }
    };
  }

  function openPresenterView() {
    window.open('presenter.html', 'l5NeuroPresenterView', 'width=1180,height=720');
    setTimeout(broadcastState, 250);
  }

  function buildSlidesDOM() {
    els.slidesLayer.innerHTML = '';
    els.hudProgress.innerHTML = '';
    els.gridCards.innerHTML = '';
    els.hudTotal.textContent = String(SLIDES.length);

    SLIDES.forEach((def, i) => {
      const n = i + 1;
      const section = document.createElement('section');
      section.className = `slide slide-${n} ${def.className || ''}`;
      section.dataset.slide = String(n);

      const headerHtml = def.hideHeader ? '' : `
        <div class="slide-hdr">
          <div class="hdr-left">
            <span class="hdr-num">${pad2(n)}</span>
            <span class="hdr-rule"></span>
            <span class="hdr-sec">${def.section || ''}</span>
          </div>
          <div class="hdr-right">${def.rightHeader || (def.hudTitle + ' · ' + pad2(n) + '/' + SLIDES.length)}</div>
        </div>
      `;

      section.innerHTML = headerHtml + def.html();
      els.slidesLayer.appendChild(section);
      def._el = section;

      const seg = document.createElement('div');
      seg.className = 'hud-seg';
      seg.title = `${pad2(n)} · ${def.hudTitle}`;
      seg.addEventListener('click', (e) => {
        e.stopPropagation();
        goTo(i, 0);
      });
      els.hudProgress.appendChild(seg);
      def._seg = seg;

      const tile = document.createElement('button');
      tile.className = 'grid-tile';
      tile.innerHTML = `
        <div class="grid-tile-top">
          <span class="grid-tile-num">${pad2(n)}</span>
          <span>${def.transition || 'fade'}</span>
        </div>
        <div class="grid-tile-title">${def.gridTitle || def.hudTitle}</div>
      `;
      tile.addEventListener('click', () => {
        closeModals();
        goTo(i, 0);
      });
      els.gridCards.appendChild(tile);
      def._tile = tile;
    });

    if (window.PolyBg) {
      window.PolyBg.registerMiniPolyhedra(els.slidesLayer);
    }

    // Bind custom interactive hooks
    Object.values(window.DeckHooks).forEach((fn) => {
      if (typeof fn === 'function') fn(els.slidesLayer, { FEEDBACK_FORM_URL });
    });

    // Prevent clicks inside interactive widgets from bubbling to stage-advance even if innerHTML changes
    els.slidesLayer.querySelectorAll('.interactive-zone, .truth-row, .support-bar.clickable, .support-tile, .ac-step, .pillar-tab, .adj-nav-btn, .adj-dot-btn, .sim-cover').forEach((zone) => {
      zone.addEventListener('click', (e) => e.stopPropagation());
    });
  }

  function animateCounters(slideEl) {
    slideEl.querySelectorAll('[data-count-to]').forEach((el) => {
      const target = parseFloat(el.dataset.countTo);
      const suffix = el.dataset.suffix || '';
      const prefix = el.dataset.prefix || '';
      const decimals = parseInt(el.dataset.decimals || '0', 10);
      const commas = el.dataset.commas === '1';
      const dur = parseInt(el.dataset.dur || '680', 10);
      const start = performance.now();

      function tick(now) {
        const p = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        const val = target * eased;
        let str = decimals > 0 ? val.toFixed(decimals) : String(Math.round(val));
        if (commas) {
          const parts = str.split('.');
          parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
          str = parts.join('.');
        }
        el.textContent = prefix + str + suffix;
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }

  function applyTheme(def) {
    document.body.classList.remove('theme-cream', 'theme-aero', 'theme-memphis', 'theme-mosaic');
    document.body.classList.add(def.theme || 'theme-cream');
  }

  function clearAnimClasses(el) {
    const toRemove = [];
    el.classList.forEach(c => {
      if (c.startsWith('anim-in-') || c.startsWith('anim-out-')) toRemove.push(c);
    });
    toRemove.forEach(c => el.classList.remove(c));
  }

  function applyStep(def, step) {
    if (typeof def.onStep === 'function') {
      def.onStep(def._el, step, (newStep) => {
        state.step = newStep;
      });
    }
  }

  function updateHUD(def) {
    const n = state.idx + 1;
    els.hudNum.textContent = pad2(n);
    els.hudLabel.textContent = def.hudTitle || '';
    const activeTrans = state.transMode === 'auto' ? (def.transition || 'fade') : state.transMode;
    els.transLabel.textContent = state.transMode === 'auto' ? `auto · ${activeTrans}` : activeTrans;

    SLIDES.forEach((s, i) => {
      s._seg.classList.toggle('is-active', i === state.idx);
      s._seg.classList.toggle('is-past', i < state.idx);
      s._tile.classList.toggle('is-current', i === state.idx);
    });
  }

  function goTo(newIdx, newStep = 0, pushHash = true) {
    newIdx = Math.max(0, Math.min(SLIDES.length - 1, newIdx));
    const prevIdx = state.idx;
    const prevDef = SLIDES[prevIdx];
    const nextDef = SLIDES[newIdx];
    const maxSteps = nextDef.steps || 1;
    newStep = Math.max(0, Math.min(maxSteps - 1, newStep));

    if (newIdx === prevIdx && nextDef._el.classList.contains('is-active')) {
      state.step = newStep;
      applyStep(nextDef, state.step);
      return;
    }

    const dirBack = newIdx < prevIdx;
    document.body.classList.toggle('dir-back', dirBack);
    let trans;
    if (state.transMode === 'auto') {
      if (prevDef.transition === 'cube' || nextDef.transition === 'cube') {
        trans = 'cube';
      } else {
        trans = dirBack ? (prevDef.transition || 'fade') : (nextDef.transition || 'fade');
      }
    } else {
      trans = state.transMode;
    }

    const isInitial = !prevDef._el.classList.contains('is-active');

    if (state.leavingTimer) {
      clearTimeout(state.leavingTimer);
      state.leavingTimer = null;
      SLIDES.forEach(s => {
        if (s._el !== nextDef._el && s._el !== prevDef._el) {
          s._el.classList.remove('is-leaving', 'is-active');
          clearAnimClasses(s._el);
        }
      });
    }

    if (!isInitial && prevDef !== nextDef) {
      clearAnimClasses(prevDef._el);
      prevDef._el.classList.remove('is-active');
      prevDef._el.classList.add('is-leaving', `anim-out-${trans}`);
      if (typeof prevDef.onLeave === 'function') prevDef.onLeave(prevDef._el);
      state.leavingTimer = setTimeout(() => {
        state.leavingTimer = null;
        prevDef._el.classList.remove('is-leaving');
        clearAnimClasses(prevDef._el);
      }, 660);
    }

    state.idx = newIdx;
    state.step = newStep;

    applyTheme(nextDef);
    if (window.PolyBg) window.PolyBg.setSlide(newIdx + 1);

    clearAnimClasses(nextDef._el);
    nextDef._el.classList.remove('is-leaving');
    nextDef._el.classList.add('is-active');
    if (!isInitial) nextDef._el.classList.add(`anim-in-${trans}`);

    applyStep(nextDef, state.step);
    animateCounters(nextDef._el);
    if (typeof nextDef.onEnter === 'function') nextDef.onEnter(nextDef._el);
    updateHUD(nextDef);
    broadcastState();

    if (pushHash) {
      const targetHash = `#${newIdx + 1}`;
      if (window.location.hash !== targetHash) history.replaceState(null, '', targetHash);
    }
  }

  function next() {
    const def = SLIDES[state.idx];
    const maxSteps = def.steps || 1;
    if (state.step + 1 < maxSteps) {
      state.step += 1;
      applyStep(def, state.step);
    } else if (state.idx + 1 < SLIDES.length) {
      goTo(state.idx + 1, 0);
    }
  }

  function prev() {
    const def = SLIDES[state.idx];
    if (state.step > 0) {
      state.step -= 1;
      applyStep(def, state.step);
    } else if (state.idx > 0) {
      const prevDef = SLIDES[state.idx - 1];
      goTo(state.idx - 1, (prevDef.steps || 1) - 1);
    }
  }

  function cycleBg() {
    state.bgIdx = (state.bgIdx + 1) % BG_MODES.length;
    const mode = BG_MODES[state.bgIdx];
    if (window.PolyBg) window.PolyBg.setMode(mode);
    els.bgLabel.textContent = BG_LABELS[mode];
  }

  function cycleTransition() {
    if (state.transMode === 'auto') {
      state.transMode = TRANSITIONS[0];
    } else {
      const i = TRANSITIONS.indexOf(state.transMode);
      state.transMode = (i + 1 < TRANSITIONS.length) ? TRANSITIONS[i + 1] : 'auto';
    }
    updateHUD(SLIDES[state.idx]);
  }

  function closeModals() {
    els.gridModal.setAttribute('hidden', '');
    els.helpModal.setAttribute('hidden', '');
    els.surveyModal?.setAttribute('hidden', '');
  }

  function toggleGrid() {
    const h = els.gridModal.hasAttribute('hidden');
    closeModals();
    if (h) els.gridModal.removeAttribute('hidden');
  }

  function toggleHelp() {
    const h = els.helpModal.hasAttribute('hidden');
    closeModals();
    if (h) els.helpModal.removeAttribute('hidden');
  }

  window.openSurveyModal = function () {
    closeModals();
    els.surveyModal?.removeAttribute('hidden');
  };

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  }

  function parseHash() {
    const m = window.location.hash.match(/^#(\d+)(?:\.(\d+))?/);
    if (!m) return { idx: 0, step: 0 };
    const idx = Math.max(0, Math.min(SLIDES.length - 1, parseInt(m[1], 10) - 1));
    const step = m[2] ? Math.max(0, parseInt(m[2], 10) - 1) : 0;
    return { idx, step };
  }

  function bindEvents() {
    window.addEventListener('resize', scaleStage);
    window.addEventListener('hashchange', () => {
      const { idx, step } = parseHash();
      goTo(idx, step, false);
    });

    document.addEventListener('keydown', (e) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
      if (e.key === 'Escape') { closeModals(); return; }
      const modalOpen = !els.gridModal.hasAttribute('hidden') || !els.helpModal.hasAttribute('hidden') || !els.surveyModal?.hasAttribute('hidden');
      if (modalOpen) {
        if (e.key.toLowerCase() === 'g') toggleGrid();
        if (e.key === '?') toggleHelp();
        return;
      }

      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
        if (e.key === ' ' && ['BUTTON', 'A'].includes(document.activeElement?.tagName)) return;
        e.preventDefault();
        next();
      } else if (e.key === 'ArrowLeft' || e.key === 'Backspace' || e.key === 'PageUp') {
        e.preventDefault();
        prev();
      } else if (e.key === 'Home') {
        e.preventDefault();
        goTo(0, 0);
      } else if (e.key === 'End') {
        e.preventDefault();
        goTo(SLIDES.length - 1, 0);
      } else if (e.key.toLowerCase() === 'b') {
        cycleBg();
      } else if (e.key.toLowerCase() === 't') {
        cycleTransition();
      } else if (e.key.toLowerCase() === 'g') {
        toggleGrid();
      } else if (e.key.toLowerCase() === 'p') {
        openPresenterView();
      } else if (e.key.toLowerCase() === 'f') {
        toggleFullscreen();
      } else if (e.key === '?' || (e.shiftKey && e.key === '/')) {
        toggleHelp();
      }
    });

    els.viewport.addEventListener('click', (e) => {
      if (e.target.closest('button, a, input, select, textarea, label, .interactive-zone, .s04-tab, .truth-row, .support-bar.clickable, .support-tile, .ac-step, .pillar-tab, .adj-nav-btn, .adj-dot-btn, .sim-cover, .hud, .modal-backdrop')) return;
      next();
    });

    document.getElementById('btn-prev').addEventListener('click', (e) => { e.stopPropagation(); prev(); });
    document.getElementById('btn-next').addEventListener('click', (e) => { e.stopPropagation(); next(); });
    document.getElementById('btn-bg').addEventListener('click', (e) => { e.stopPropagation(); cycleBg(); });
    document.getElementById('btn-trans').addEventListener('click', (e) => { e.stopPropagation(); cycleTransition(); });
    document.getElementById('btn-grid').addEventListener('click', (e) => { e.stopPropagation(); toggleGrid(); });
    document.getElementById('btn-notes').addEventListener('click', (e) => { e.stopPropagation(); openPresenterView(); });
    document.getElementById('hud-title-btn').addEventListener('click', (e) => { e.stopPropagation(); toggleGrid(); });
    document.getElementById('btn-help').addEventListener('click', (e) => { e.stopPropagation(); toggleHelp(); });
    document.getElementById('grid-close').addEventListener('click', closeModals);
    document.getElementById('help-close').addEventListener('click', closeModals);
    document.getElementById('survey-close')?.addEventListener('click', closeModals);
    els.gridModal.addEventListener('click', (e) => { if (e.target === els.gridModal) closeModals(); });
    els.helpModal.addEventListener('click', (e) => { if (e.target === els.helpModal) closeModals(); });
    els.surveyModal?.addEventListener('click', (e) => { if (e.target === els.surveyModal) closeModals(); });
  }

  window.DeckGoStep = function (stepIndex) {
    const def = SLIDES[state.idx];
    state.step = stepIndex;
    applyStep(def, stepIndex);
  };

  if (window.PolyBg) window.PolyBg.init();
  buildSlidesDOM();
  scaleStage();
  bindEvents();
  const initPos = parseHash();
  goTo(initPos.idx, initPos.step, true);
})();
