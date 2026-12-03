/* Orbit Watch — Interactive Animated Visual Chapters + PWA offline support */
(() => {
  'use strict';

  const $ = s => document.querySelector(s);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // Register PWA Service Worker
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  const EPISODES = (window.WATCH_EPISODES || []).slice().sort((a, b) => Number(a.id) - Number(b.id));
  const STORE_KEY = 'orbit.watch.v1';
  const store = Object.assign({ watched: {}, lastId: '01', voice: true, speed: 1 }, JSON.parse(localStorage.getItem(STORE_KEY) || '{}'));
  const save = () => { try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch {} };

  const SPEEDS = [0.85, 1, 1.25, 1.5];
  let curEpIdx = 0;
  let curSceneIdx = 0;
  let playing = false;
  let filterKey = 'all';
  let rafId = null;
  let sceneStartMs = 0;
  let sceneDurationMs = 15000;
  let speechActive = false;

  const toast = msg => {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove('show'), 2400);
  };

  function epCategory(ep) {
    const n = Number(ep.id);
    if (ep.category === 'interview' || n >= 37) return 'interview';
    if (n >= 31) return 'bonus';
    if (n <= 7) return 'foundations';
    if (n <= 12 || n === 30) return 'transformers';
    if (n <= 20) return 'rag';
    return 'systems';
  }

  /* ---------------- Visual Scene Renderers ---------------- */
  function renderVisual(v) {
    if (!v || !v.type) return '';
    switch (v.type) {
      case 'flow': return renderFlow(v);
      case 'tokens': return renderTokens(v);
      case 'bars': return renderBars(v);
      case 'matrix': return renderMatrix(v);
      case 'attention': return renderAttention(v);
      case 'curve': return renderCurve(v);
      case 'memory': return renderMemory(v);
      case 'compare': return renderCompare(v);
      case 'layers': return renderLayers(v);
      case 'retrieval': return renderRetrieval(v);
      case 'timeline': return renderTimeline(v);
      case 'spotlight': return renderSpotlight(v);
      case 'svg': return `<div class="v-custom-svg">${v.markup || ''}</div>`;
      default: return renderSpotlight({ icon: '✨', headline: v.title || '', metrics: [], chips: [] });
    }
  }

  function renderFlow(v) {
    const nodes = v.nodes || [];
    return `<div class="v-flow">${nodes.map((n, i) => `${i ? `<span class="v-arrow" style="--i:${i}">➜</span>` : ''}
      <div class="v-node" style="--i:${i};--nc:${n.color || 'rgba(56,189,248,0.45)'}">
        <span class="v-ico">${esc(n.icon || '◆')}</span>
        <b>${esc(n.label)}</b>
        ${n.sub ? `<small>${esc(n.sub)}</small>` : ''}
      </div>`).join('')}</div>${v.packet ? `<div class="v-packet">⟶ ${esc(v.packet)}</div>` : ''}`;
  }

  function renderTokens(v) {
    const hi = new Set(v.highlight || []);
    return `${v.input ? `<div class="v-tokens-in">"${esc(v.input)}"</div>` : ''}
      <div class="v-tokens-row">${(v.items || []).map((t, i) => `
        <div class="v-tok ${hi.has(i) ? 'hi' : ''}" style="--i:${i}">
          <span class="t-str">${esc(t.text)}</span>
          ${t.id !== undefined ? `<span class="t-id">#${esc(t.id)}</span>` : ''}
          ${t.vec ? `<div class="t-vec">${t.vec.map(val => `<i style="height:${Math.max(5, Math.min(28, Math.round(Math.abs(val) * 26)))}px;background:${val >= 0 ? '#4ade80' : '#fb7185'}"></i>`).join('')}</div>` : ''}
        </div>`).join('')}</div>`;
  }

  function renderBars(v) {
    const items = v.items || [];
    const max = v.max || Math.max(...items.map(x => Number(x.value) || 0), 1);
    const unit = v.unit || '';
    const inter = v.interactive;
    const rows = items.map((it, i) => {
      const pct = Math.max(3, Math.min(100, (Number(it.value) / max) * 100));
      return `<div class="v-bar-row" data-idx="${i}">
        <span class="v-bar-lbl" title="${esc(it.label)}">${esc(it.label)}</span>
        <div class="v-bar-track"><div class="v-bar-fill" style="width:${pct.toFixed(1)}%;--bc:${it.color || '#38bdf8'}"></div></div>
        <span class="v-bar-val">${esc(it.note || (it.value + unit))}</span>
      </div>`;
    }).join('');
    const slider = inter ? `<div class="v-slider-box">
      <label><span>${esc(inter.label)}</span><span id="v-slider-val">${esc(inter.value)}</span></label>
      <input id="v-slider" type="range" min="${inter.min}" max="${inter.max}" step="${inter.step}" value="${inter.value}">
    </div>` : '';
    return `${v.title ? `<p class="v-bars-title">${esc(v.title)}</p>` : ''}<div class="v-bars" id="v-bars-box">${rows}</div>${slider}`;
  }

  function bindInteractiveBars(v) {
    if (!v || v.type !== 'bars' || !v.interactive) return;
    const slider = $('#v-slider');
    const valEl = $('#v-slider-val');
    if (!slider) return;
    const inter = v.interactive;
    const update = () => {
      const x = Number(slider.value);
      valEl.textContent = x + (inter.suffix || '');
      const rows = document.querySelectorAll('#v-bars-box .v-bar-row');
      if (inter.mode === 'softmax_temp') {
        const logits = v.items.map(it => Number(it.logit ?? it.value));
        const scaled = logits.map(l => l / Math.max(0.1, x));
        const m = Math.max(...scaled);
        const exps = scaled.map(s => Math.exp(s - m));
        const sum = exps.reduce((a, b) => a + b, 0);
        exps.forEach((e, i) => {
          const p = (e / sum) * 100;
          if (rows[i]) {
            rows[i].querySelector('.v-bar-fill').style.width = Math.max(3, p).toFixed(1) + '%';
            rows[i].querySelector('.v-bar-val').textContent = p.toFixed(1) + '%';
          }
        });
      } else if (inter.mode === 'quant_gb') {
        const bits = x;
        const models = v.items.map(it => Number(it.paramsB ?? 1));
        const maxGb = Math.max(...models.map(p => p * 16 / 8), 1);
        models.forEach((p, i) => {
          const gb = (p * bits) / 8;
          const pct = Math.max(4, Math.min(100, (gb / maxGb) * 100));
          if (rows[i]) {
            rows[i].querySelector('.v-bar-fill').style.width = pct.toFixed(1) + '%';
            rows[i].querySelector('.v-bar-val').textContent = (gb < 1 ? (gb * 1024).toFixed(0) + ' MB' : gb.toFixed(1) + ' GB');
          }
        });
      } else if (inter.mode === 'kv_tokens') {
        const tok = x;
        const maxMb = Math.max(...v.items.map(it => Number(it.kbPerTok ?? 112) * Number(inter.max) / 1024), 1);
        v.items.forEach((it, i) => {
          const mb = (Number(it.kbPerTok ?? 112) * tok) / 1024;
          const pct = Math.max(4, Math.min(100, (mb / maxMb) * 100));
          if (rows[i]) {
            rows[i].querySelector('.v-bar-fill').style.width = pct.toFixed(1) + '%';
            rows[i].querySelector('.v-bar-val').textContent = mb >= 1024 ? (mb / 1024).toFixed(2) + ' GB' : Math.round(mb) + ' MB';
          }
        });
      }
    };
    slider.addEventListener('input', update);
    update();
  }

  function renderMatrix(v) {
    const box = (m, i) => !m ? '' : `<div class="v-mat" style="--i:${i}">
      <div class="v-mat-head">${esc(m.label)} ${m.shape ? `<small>${esc(m.shape)}</small>` : ''}</div>
      <div class="v-mat-grid">${(m.rows || []).map(r => `<div class="v-mat-row">${r.map(c => `<span class="v-cell">${esc(c)}</span>`).join('')}</div>`).join('')}</div>
    </div>`;
    return `<div class="v-mat-wrap">
      ${box(v.left, 0)}
      ${v.op ? `<span class="v-op">${esc(v.op)}</span>` : ''}
      ${box(v.right, 1)}
      ${v.result ? `<span class="v-op">=</span>${box(v.result, 2)}` : ''}
    </div>`;
  }

  function renderAttention(v) {
    const toks = v.tokens || ['The', 'cat', 'sat', 'on', 'it'];
    const q = Math.min(toks.length - 1, Math.max(0, v.queryIndex ?? toks.length - 1));
    const weights = v.weights || toks.map((_, i) => (i <= q ? 1 / (q + 1) : 0));
    const W = 680, H = 215, pad = 64;
    const step = toks.length > 1 ? (W - pad * 2) / (toks.length - 1) : 0;
    const xs = toks.map((_, i) => pad + i * step);
    const qx = xs[q];
    const arcs = toks.map((_, i) => {
      const w = Number(weights[i] || 0);
      if (w <= 0.01) return '';
      const x1 = xs[i], mid = (x1 + qx) / 2, h = Math.max(40, Math.abs(qx - x1) * 0.42);
      const sw = (1.5 + w * 7).toFixed(1);
      const op = (0.25 + w * 0.75).toFixed(2);
      return `<path d="M ${qx} 150 Q ${mid} ${150 - h} ${x1} 150" fill="none" stroke="#38bdf8" stroke-width="${sw}" stroke-opacity="${op}" stroke-linecap="round"/>
        <text x="${mid}" y="${144 - h * 0.56}" text-anchor="middle" fill="#fbbf24" font-size="11" font-family="ui-monospace,monospace">${Math.round(w * 100)}%</text>`;
    }).join('');
    const boxes = toks.map((t, i) => {
      const masked = v.causal && i > q;
      const isQ = i === q;
      const fill = isQ ? '#0ea5e9' : (masked ? '#1e293b' : '#182430');
      const stroke = isQ ? '#7dd3fc' : (masked ? '#475569' : '#38bdf8');
      return `<g transform="translate(${xs[i]},162)">
        <rect x="-42" y="-14" width="84" height="32" rx="9" fill="${fill}" stroke="${stroke}" stroke-width="${isQ ? 2 : 1.2}" ${masked ? 'stroke-dasharray="4 3"' : ''}/>
        <text x="0" y="6" text-anchor="middle" fill="${masked ? '#64748b' : '#f8fafc'}" font-size="13" font-weight="${isQ ? 700 : 600}">${esc(t)}</text>
        ${isQ ? '<text x="0" y="34" text-anchor="middle" fill="#38bdf8" font-size="10.5" font-weight="700">QUERY</text>' : ''}
        ${masked ? '<text x="0" y="34" text-anchor="middle" fill="#64748b" font-size="10">masked</text>' : ''}
      </g>`;
    }).join('');
    return `<svg class="v-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Self-attention weight arcs">${arcs}${boxes}</svg>`;
  }

  function renderCurve(v) {
    const W = 640, H = 210;
    let body = '';
    if (v.kind === 'train_val') {
      body = `
        <path d="M 65 40 Q 220 135 585 162" fill="none" stroke="#4ade80" stroke-width="3"/>
        <path d="M 65 45 Q 240 128 360 124 T 585 78" fill="none" stroke="#fb7185" stroke-width="3" stroke-dasharray="6 4"/>
        <line x1="355" y1="25" x2="355" y2="175" stroke="#fbbf24" stroke-width="1.5" stroke-dasharray="4 4"/>
        <text x="364" y="42" fill="#fbbf24" font-size="12" font-weight="700">Best checkpoint</text>
        <text x="480" y="152" fill="#4ade80" font-size="12" font-weight="700">Train loss ↓</text>
        <text x="468" y="70" fill="#fb7185" font-size="12" font-weight="700">Val loss ↑ (overfit)</text>`;
    } else if (v.kind === 'lr_bounce') {
      body = `
        <path d="M 90 35 Q 320 265 550 35" fill="none" stroke="#64748b" stroke-width="2.5"/>
        <polyline points="150,82 470,64 190,112 435,98 250,136" fill="none" stroke="#fb7185" stroke-width="2.5" stroke-dasharray="5 3"/>
        <circle cx="150" cy="82" r="6" fill="#fb7185"/><circle cx="470" cy="64" r="6" fill="#fb7185"/>
        <circle cx="320" cy="149" r="7" fill="#4ade80"/>
        <text x="320" y="172" text-anchor="middle" fill="#4ade80" font-size="11.5" font-weight="700">Minimum (good LR)</text>
        <text x="475" y="55" fill="#fb7185" font-size="11.5" font-weight="700">LR too high → bounce</text>`;
    } else if (v.kind === 'sigmoid') {
      body = `
        <path d="M 75 168 C 230 168 270 38 575 38" fill="none" stroke="#38bdf8" stroke-width="3.5"/>
        <line x1="320" y1="28" x2="320" y2="175" stroke="#fbbf24" stroke-dasharray="4 4"/>
        <circle cx="320" cy="103" r="6" fill="#fbbf24"/>
        <text x="332" y="106" fill="#fbbf24" font-size="12">Threshold / inflection</text>`;
    } else {
      body = `
        <path d="M 85 38 Q 310 250 560 44" fill="none" stroke="#38bdf8" stroke-width="3"/>
        <circle cx="165" cy="102" r="7" fill="#fbbf24" opacity="0.5"/>
        <circle cx="235" cy="134" r="8" fill="#fbbf24" opacity="0.78"/>
        <circle cx="318" cy="148" r="9" fill="#4ade80"/>
        <path d="M 176 108 L 222 128 M 248 138 L 304 146" stroke="#fbbf24" stroke-width="2" stroke-linecap="round"/>
        <text x="318" y="172" text-anchor="middle" fill="#4ade80" font-size="12" font-weight="700">Step downhill: θ ← θ − η∇L</text>`;
    }
    return `<svg class="v-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Mathematical curve">
      <line x1="55" y1="178" x2="600" y2="178" stroke="#475569" stroke-width="1.5"/>
      <line x1="55" y1="22" x2="55" y2="178" stroke="#475569" stroke-width="1.5"/>
      ${body}
      <text x="330" y="200" text-anchor="middle" fill="#94a3b8" font-size="12">${esc(v.xLabel || 'Parameter / Step')}</text>
      <text x="18" y="102" text-anchor="middle" fill="#94a3b8" font-size="12" transform="rotate(-90 18 102)">${esc(v.yLabel || 'Loss')}</text>
      ${v.annotation ? `<text x="585" y="26" text-anchor="end" fill="#cbd5e1" font-size="11.5">${esc(v.annotation)}</text>` : ''}
    </svg>`;
  }

  function renderMemory(v) {
    return `<div class="v-mem-head"><strong>${esc(v.title || 'Memory Layout')}</strong><span>${esc(v.usedLabel || '')}${v.totalLabel ? ' / ' + esc(v.totalLabel) : ''}</span></div>
      <div class="v-mem-grid">${(v.blocks || []).map((b, i) => `
        <div class="v-mem-blk" style="--i:${i};--bc:${b.color || '#38bdf8'}">
          <b>${esc(b.label)}</b>
          <span>${esc(b.size)}</span>
          ${b.tag ? `<small>${esc(b.tag)}</small>` : ''}
        </div>`).join('')}</div>
      ${v.arrows ? `<div class="v-mem-bus">${v.arrows.map(a => `<span class="v-bus-chip">⚡ ${esc(a)}</span>`).join('')}</div>` : ''}`;
  }

  function renderCompare(v) {
    const col = (c, fallback) => !c ? '' : `<div class="v-cmp-col" style="--cc:${c.color || fallback}">
      <span class="v-cbadge">${esc(c.badge || '')}</span>
      <h4>${esc(c.title)}</h4>
      <ul>${(c.points || []).map(p => `<li>${esc(p)}</li>`).join('')}</ul>
    </div>`;
    return `<div class="v-cmp">${col(v.left, '#38bdf8')}${col(v.right, '#4ade80')}</div>`;
  }

  function renderLayers(v) {
    return `<div class="v-layers">
      ${v.outputLabel ? `<div class="v-layer-io">▲ Output: ${esc(v.outputLabel)}</div>` : ''}
      ${(v.stack || []).map((l, i) => `<div class="v-layer" style="--i:${i};--lc:${l.color || 'rgba(56,189,248,0.4)'}">
        <b>${esc(l.label)}</b><small>${esc(l.sub || '')}</small>
      </div>`).join('')}
      ${v.inputLabel ? `<div class="v-layer-io">▲ Input: ${esc(v.inputLabel)}</div>` : ''}
    </div>`;
  }

  function renderRetrieval(v) {
    const W = 620, H = 205;
    const clusters = v.clusters || [];
    const qx = 120, qy = 102;
    const lines = clusters.filter(c => c.match).map(c =>
      `<line x1="${qx}" y1="${qy}" x2="${c.x}" y2="${c.y}" stroke="#4ade80" stroke-width="2" stroke-dasharray="5 3"/>`
    ).join('');
    const dots = clusters.map(c => `
      <g transform="translate(${c.x},${c.y})">
        <circle r="${c.match ? 11 : 7}" fill="${c.match ? '#4ade80' : '#475569'}" fill-opacity="${c.match ? 0.9 : 0.7}"/>
        <text x="15" y="4" fill="${c.match ? '#f8fafc' : '#94a3b8'}" font-size="11.5" font-weight="${c.match ? 700 : 400}">${esc(c.label)}${c.score ? ' (' + esc(c.score) + ')' : ''}</text>
      </g>`).join('');
    return `<svg class="v-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Vector retrieval map">
      ${lines}
      <g transform="translate(${qx},${qy})">
        <circle r="16" fill="#38bdf8" fill-opacity="0.25"/><circle r="9" fill="#38bdf8"/>
        <text x="0" y="-22" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="700">Query</text>
        <text x="0" y="30" text-anchor="middle" fill="#cbd5e1" font-size="11">${esc((v.query || '').slice(0, 26))}</text>
      </g>
      ${dots}
    </svg>`;
  }

  function renderTimeline(v) {
    const colorMap = { ok: '#4ade80', active: '#38bdf8', gate: '#fbbf24', fail: '#fb7185' };
    return `<div class="v-tl">${(v.steps || []).map((s, i) => `
      <div class="v-tl-step" style="--i:${i};--sc:${colorMap[s.status] || '#38bdf8'}">
        <span class="v-tl-time">${esc(s.time)}</span>
        <div><b>${esc(s.label)}</b><small>${esc(s.detail || '')}</small></div>
      </div>`).join('')}</div>`;
  }

  function renderSpotlight(v) {
    return `<div class="v-spot">
      <div class="v-spot-ico">${esc(v.icon || '◈')}</div>
      <h3>${esc(v.headline || '')}</h3>
      ${v.metrics && v.metrics.length ? `<div class="v-metrics">${v.metrics.map(m => `
        <div class="v-metric"><strong style="--mc:${m.color || '#38bdf8'}">${esc(m.value)}</strong><span>${esc(m.label)}</span></div>`).join('')}</div>` : ''}
      ${v.chips && v.chips.length ? `<div class="v-chips">${v.chips.map(c => `<span>${esc(c)}</span>`).join('')}</div>` : ''}
    </div>`;
  }

  /* ---------------- Voiceover Narration ---------------- */
  function stopSpeech() {
    speechActive = false;
    if ('speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch {}
    }
  }

  function speakScene(text, onFinished) {
    stopSpeech();
    if (!store.voice || !('speechSynthesis' in window) || !text) return false;
    try {
      const u = new SpeechSynthesisUtterance(text);
      u.rate = store.speed || 1;
      const voices = window.speechSynthesis.getVoices();
      const preferred = voices.find(v => /en[-_]US/i.test(v.lang) && /Samantha|Alex|Google US|Aria|Natural/i.test(v.name))
        || voices.find(v => /^en/i.test(v.lang));
      if (preferred) u.voice = preferred;
      speechActive = true;
      u.onend = () => {
        if (!speechActive) return;
        speechActive = false;
        if (playing) onFinished();
      };
      u.onerror = () => { speechActive = false; };
      window.speechSynthesis.speak(u);
      return true;
    } catch {
      return false;
    }
  }

  /* ---------------- Playback Engine ---------------- */
  function stopTimer() {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = null;
  }

  function setPlaying(next) {
    playing = next;
    $('#play-btn').textContent = playing ? '⏸ Pause' : '▶ Play';
    if (!playing) {
      stopTimer();
      stopSpeech();
      return;
    }
    startScenePlayback();
  }

  function startScenePlayback() {
    stopTimer();
    const ep = EPISODES[curEpIdx];
    const scene = ep.scenes[curSceneIdx];
    const baseSec = scene.duration || Math.max(10, Math.round((scene.narration || scene.caption || '').split(/\s+/).length / 2.6));
    sceneDurationMs = (baseSec * 1000) / (store.speed || 1);
    sceneStartMs = performance.now();

    const usedSpeech = speakScene(scene.narration || scene.caption, () => advanceScene());

    const tick = now => {
      if (!playing) return;
      const pct = Math.min(100, ((now - sceneStartMs) / sceneDurationMs) * 100);
      const activeFill = document.querySelector(`.seg[data-s="${curSceneIdx}"] .seg-fill`);
      if (activeFill) activeFill.style.width = (usedSpeech ? Math.min(96, pct) : pct).toFixed(1) + '%';
      if (!usedSpeech && pct >= 100) {
        advanceScene();
        return;
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
  }

  function advanceScene() {
    const ep = EPISODES[curEpIdx];
    if (curSceneIdx < ep.scenes.length - 1) {
      loadScene(curSceneIdx + 1, true);
    } else {
      markWatched(ep.id, true);
      if (curEpIdx < EPISODES.length - 1) {
        toast(`Finished Ch ${ep.id} · Starting Ch ${EPISODES[curEpIdx + 1].id}`);
        loadEpisode(curEpIdx + 1, 0, true);
      } else {
        setPlaying(false);
        toast('All 36 visual chapters complete!');
      }
    }
  }

  /* ---------------- Episode & Scene Rendering ---------------- */
  function loadEpisode(epIdx, sceneIdx = 0, autoPlay = false) {
    curEpIdx = Math.max(0, Math.min(EPISODES.length - 1, epIdx));
    const ep = EPISODES[curEpIdx];
    store.lastId = ep.id;
    save();

    document.documentElement.style.setProperty('--ep-accent', ep.accent || '#38bdf8');
    $('#ep-badge').textContent = ep.badge || `Chapter ${ep.id}`;
    $('#ep-part').textContent = ep.part || '';
    $('#ep-duration').textContent = ep.duration || '~3 min';
    $('#ep-title').textContent = ep.title;
    $('#ep-counter').textContent = `Ch ${ep.id} / ${EPISODES.length}`;
    $('#prev-ep').disabled = curEpIdx === 0;
    $('#next-ep').disabled = curEpIdx === EPISODES.length - 1;

    const orbitLink = $('#link-orbit');
    if (ep.orbitLesson) {
      orbitLink.hidden = false;
      orbitLink.textContent = '📖 Read full chapter';
      orbitLink.href = `index.html#learn/${ep.orbitLesson}`;
      $('#link-code').href = `practice.html?day=${Number(ep.orbitLesson)}`;
    } else if (ep.orbitInterview !== undefined && ep.orbitInterview !== null) {
      orbitLink.hidden = false;
      orbitLink.textContent = '🎯 Open resume route';
      orbitLink.href = `index.html#interview/${ep.orbitInterview}`;
      $('#link-code').href = 'practice.html';
    } else if (ep.orbitQuestion) {
      orbitLink.hidden = false;
      orbitLink.textContent = '💬 Open interview Q&A';
      orbitLink.href = `index.html#questions/${ep.orbitQuestion}`;
      $('#link-code').href = 'practice.html';
    } else {
      orbitLink.hidden = false;
      orbitLink.textContent = '📖 Open Orbit notebook';
      orbitLink.href = 'index.html#interview';
      $('#link-code').href = 'practice.html';
    }

    // Build segmented progress bar
    $('#seg-bar').innerHTML = ep.scenes.map((s, i) =>
      `<button class="seg" data-s="${i}" title="Scene ${i + 1}: ${esc(s.title)}" aria-label="Jump to scene ${i + 1}"><span class="seg-fill"></span></button>`
    ).join('');
    $('#seg-bar').querySelectorAll('.seg').forEach(btn => {
      btn.onclick = () => loadScene(Number(btn.dataset.s), playing);
    });

    updateWatchedUI();
    renderEpisodeList();
    history.replaceState(null, '', `#ch-${ep.id}`);
    loadScene(sceneIdx, autoPlay);
  }

  function loadScene(sceneIdx, keepPlaying = false) {
    stopTimer();
    stopSpeech();
    const ep = EPISODES[curEpIdx];
    curSceneIdx = Math.max(0, Math.min(ep.scenes.length - 1, sceneIdx));
    const scene = ep.scenes[curSceneIdx];

    $('#scene-index').textContent = `Scene ${curSceneIdx + 1} / ${ep.scenes.length}`;
    $('#scene-title').textContent = scene.title;
    $('#caption-text').textContent = scene.caption;
    $('#narration-text').textContent = scene.narration || scene.caption;

    // Update segment states
    document.querySelectorAll('#seg-bar .seg').forEach((seg, i) => {
      seg.classList.toggle('done', i < curSceneIdx);
      seg.querySelector('.seg-fill').style.width = i < curSceneIdx ? '100%' : '0%';
    });

    // Render visual
    const stage = $('#visual-stage');
    stage.style.animation = 'none';
    stage.offsetHeight; // reflow to restart transition
    stage.style.animation = '';
    stage.innerHTML = renderVisual(scene.visual);
    bindInteractiveBars(scene.visual);

    // Render formula bar
    const fbar = $('#formula-bar');
    if (scene.formula) {
      fbar.hidden = false;
      try {
        $('#formula-math').innerHTML = window.katex
          ? katex.renderToString(scene.formula, { displayMode: false, throwOnError: false })
          : esc(scene.formula);
      } catch {
        $('#formula-math').textContent = scene.formula;
      }
      $('#formula-note').textContent = scene.formulaNote || '';
    } else {
      fbar.hidden = true;
    }

    if (keepPlaying) {
      setPlaying(true);
    } else {
      playing = false;
      $('#play-btn').textContent = '▶ Play';
    }
  }

  function markWatched(id, silent = false) {
    store.watched[id] = true;
    save();
    updateWatchedUI();
    renderEpisodeList();
    if (!silent) toast(`Marked Chapter ${id} as watched`);
  }

  function updateWatchedUI() {
    const ep = EPISODES[curEpIdx];
    const count = EPISODES.filter(e => store.watched[e.id]).length;
    $('#watched-pill').textContent = `${count} / ${EPISODES.length} watched`;
    const btn = $('#mark-watched');
    const isW = Boolean(store.watched[ep.id]);
    btn.classList.toggle('watched-on', isW);
    btn.textContent = isW ? '✓ Watched' : '○ Mark watched';
  }

  function renderEpisodeList() {
    const q = ($('#ep-search').value || '').trim().toLowerCase();
    const list = EPISODES.filter(ep => {
      if (filterKey !== 'all' && epCategory(ep) !== filterKey) return false;
      if (!q) return true;
      return `${ep.id} ${ep.title} ${ep.part} ${ep.summary || ''}`.toLowerCase().includes(q);
    });
    $('#ep-list').innerHTML = list.map(ep => {
      const active = EPISODES[curEpIdx] && EPISODES[curEpIdx].id === ep.id;
      const watched = Boolean(store.watched[ep.id]);
      return `<button class="ep-item ${active ? 'active' : ''} ${watched ? 'watched' : ''}" data-id="${ep.id}">
        <span class="ep-item-top"><span>${watched ? '✓ ' : ''}${esc(ep.badge || 'Ch ' + ep.id)} · ${esc(ep.part)}</span><span>${esc(ep.duration || '~3m')}</span></span>
        <span class="ep-item-title">${esc(ep.title)}</span>
      </button>`;
    }).join('') || '<p style="color:var(--muted);font-size:13px;padding:8px">No matching chapters.</p>';
  }

  /* ---------------- UI Event Wiring ---------------- */
  $('#ep-list').addEventListener('click', e => {
    const btn = e.target.closest('.ep-item');
    if (!btn) return;
    const idx = EPISODES.findIndex(ep => ep.id === btn.dataset.id);
    if (idx >= 0) {
      loadEpisode(idx, 0, false);
      $('#drawer').classList.remove('open');
    }
  });

  $('#filter-row').addEventListener('click', e => {
    const chip = e.target.closest('.fchip');
    if (!chip) return;
    filterKey = chip.dataset.filter;
    document.querySelectorAll('.fchip').forEach(c => c.classList.toggle('active', c === chip));
    renderEpisodeList();
  });
  $('#ep-search').addEventListener('input', renderEpisodeList);

  $('#play-btn').onclick = () => setPlaying(!playing);
  $('#prev-scene').onclick = () => loadScene(curSceneIdx - 1, playing);
  $('#next-scene').onclick = () => {
    const ep = EPISODES[curEpIdx];
    if (curSceneIdx < ep.scenes.length - 1) loadScene(curSceneIdx + 1, playing);
    else advanceScene();
  };
  $('#prev-ep').onclick = () => loadEpisode(curEpIdx - 1, 0, false);
  $('#next-ep').onclick = () => loadEpisode(curEpIdx + 1, 0, false);

  const syncVoiceBtn = () => {
    $('#voice-btn').classList.toggle('active', store.voice);
    $('#voice-btn').textContent = store.voice ? '🔊 Voice' : '🔇 Muted';
  };
  syncVoiceBtn();
  $('#voice-btn').onclick = () => {
    store.voice = !store.voice;
    save();
    syncVoiceBtn();
    if (!store.voice) stopSpeech();
    else if (playing) startScenePlayback();
  };

  const syncSpeedBtn = () => { $('#speed-btn').textContent = `${store.speed}× Speed`; };
  syncSpeedBtn();
  $('#speed-btn').onclick = () => {
    const i = (SPEEDS.indexOf(store.speed) + 1) % SPEEDS.length;
    store.speed = SPEEDS[i];
    save();
    syncSpeedBtn();
    if (playing) startScenePlayback();
  };

  $('#mark-watched').onclick = () => {
    const id = EPISODES[curEpIdx].id;
    if (store.watched[id]) { delete store.watched[id]; save(); updateWatchedUI(); renderEpisodeList(); }
    else markWatched(id);
  };

  $('#drawer-btn').onclick = () => $('#drawer').classList.toggle('open');
  $('#close-drawer').onclick = () => $('#drawer').classList.remove('open');

  $('#install-btn').onclick = () => $('#install-modal').showModal();
  $('#close-install').onclick = () => $('#install-modal').close();

  // Keyboard shortcuts
  document.addEventListener('keydown', e => {
    if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
    if (e.code === 'Space') { e.preventDefault(); setPlaying(!playing); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); $('#next-scene').click(); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); $('#prev-scene').click(); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); if (curEpIdx < EPISODES.length - 1) loadEpisode(curEpIdx + 1, 0, false); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); if (curEpIdx > 0) loadEpisode(curEpIdx - 1, 0, false); }
  });

  // Touch swipe left/right on the viewport for mobile iPhone feel
  let touchX = 0, touchY = 0;
  $('#viewport').addEventListener('touchstart', e => {
    touchX = e.changedTouches[0].clientX;
    touchY = e.changedTouches[0].clientY;
  }, { passive: true });
  $('#viewport').addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - touchX;
    const dy = e.changedTouches[0].clientY - touchY;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) $('#next-scene').click();
      else $('#prev-scene').click();
    }
  }, { passive: true });

  // Initial load from hash (#ch-05) or query (?ch=05) or last watched
  if (!EPISODES.length) {
    $('#ep-title').textContent = 'No episodes loaded yet.';
    return;
  }
  const qs = new URLSearchParams(location.search);
  const initFilter = qs.get('filter');
  if (initFilter && ['all', 'interview', 'foundations', 'transformers', 'rag', 'systems', 'bonus'].includes(initFilter)) {
    filterKey = initFilter;
    document.querySelectorAll('.fchip').forEach(c => c.classList.toggle('active', c.dataset.filter === filterKey));
  }
  const explicitTarget = qs.get('ch') || location.hash.replace(/^#ch-/, '');
  const fallbackId = filterKey === 'interview' ? '37' : (store.lastId || '01');
  const targetId = (explicitTarget || fallbackId).padStart(2, '0');
  const startIdx = EPISODES.findIndex(e => e.id === targetId);
  loadEpisode(startIdx >= 0 ? startIdx : 0, 0, false);
})();
