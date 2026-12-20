/* 30-Day AI Engineer Coding Prep — Pyodide + SQLite3 Test Runner, Timer & 3-Day Misses Log */
(() => {
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const KEY = 'orbit.prep30.v1';

  const loadStore = () => {
    try {
      return Object.assign({ solved: {}, code: {}, misses: {}, narr: {} }, JSON.parse(localStorage.getItem(KEY) || '{}'));
    } catch {
      return { solved: {}, code: {}, misses: {}, narr: {} };
    }
  };
  const store = loadStore();
  const save = () => {
    try { localStorage.setItem(KEY, JSON.stringify(store)); } catch {}
  };

  const SCHEDULE = window.PREP30_SCHEDULE || { weeks: [], days: [], rules: [] };
  const PROBLEMS = (window.PREP30_PROBLEMS || []).slice().sort((a, b) => a.day - b.day);
  const GUIDES = window.PREP30_GUIDES || {};
  let cur = null;

  /* ---------------- Python + SQLite3 Harness (Web Worker) ---------------- */
  const PRELUDE_PY = `
from typing import List, Optional, Dict, Tuple, Set, Any
from collections import Counter, defaultdict, deque, OrderedDict
import heapq, math, bisect, random, json, asyncio, re, sqlite3

class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def build_list(arr):
    dummy = ListNode(0)
    cur = dummy
    for x in arr:
        cur.next = ListNode(x)
        cur = cur.next
    return dummy.next

def list_to_arr(head, limit=10000):
    out = []
    while head and len(out) < limit:
        out.append(head.val)
        head = head.next
    return out

class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def build_tree(arr):
    if not arr or arr[0] is None:
        return None
    root = TreeNode(arr[0])
    q = deque([root])
    i = 1
    while q and i < len(arr):
        node = q.popleft()
        if i < len(arr) and arr[i] is not None:
            node.left = TreeNode(arr[i])
            q.append(node.left)
        i += 1
        if i < len(arr) and arr[i] is not None:
            node.right = TreeNode(arr[i])
            q.append(node.right)
        i += 1
    return root

def tree_to_arr(root):
    if not root:
        return []
    out = []
    q = deque([root])
    while q:
        n = q.popleft()
        if n is None:
            out.append(None)
        else:
            out.append(n.val)
            q.append(n.left)
            q.append(n.right)
    while out and out[-1] is None:
        out.pop()
    return out

class Node:
    def __init__(self, val=0, neighbors=None):
        self.val = val
        self.neighbors = neighbors if neighbors is not None else []

def build_graph(adj):
    if not adj:
        return None
    nodes = [Node(i + 1) for i in range(len(adj))]
    for i, nbrs in enumerate(adj):
        nodes[i].neighbors = [nodes[v - 1] for v in nbrs]
    return nodes[0]

def graph_to_adj(node):
    if not node:
        return []
    seen = {}
    q = deque([node])
    while q:
        u = q.popleft()
        if u.val in seen:
            continue
        seen[u.val] = [v.val for v in u.neighbors]
        for v in u.neighbors:
            if v.val not in seen:
                q.append(v)
    return [seen.get(i, []) for i in range(1, max(seen) + 1)]
`;

  const HARNESS_PY = `
import traceback, inspect, textwrap

def _canon(x, cmp):
    if cmp == 'sorted2':
        return sorted([sorted(i) if isinstance(i, list) else i for i in x], key=lambda v: json.dumps(v))
    if cmp == 'sorted':
        return sorted(x, key=lambda v: json.dumps(v))
    if cmp == 'unordered_rows':
        return sorted(x, key=lambda v: json.dumps(v))
    return x

def _approx(a, b, tol=1e-4):
    if isinstance(a, dict) and isinstance(b, dict):
        return a.keys() == b.keys() and all(_approx(a[k], b[k], tol) for k in a)
    if isinstance(a, (list, tuple)) and isinstance(b, (list, tuple)):
        return len(a) == len(b) and all(_approx(x, y, tol) for x, y in zip(a, b))
    if isinstance(a, (int, float)) and isinstance(b, (int, float)) and not isinstance(a, bool) and not isinstance(b, bool):
        return abs(a - b) <= tol
    return a == b

def _eq(a, b, cmp):
    if cmp == 'approx':
        return _approx(a, b)
    try:
        return _canon(a, cmp) == _canon(b, cmp)
    except Exception:
        return False

async def _run_one(t_json, fn, kind, cmp, adapter, user_sql=""):
    t = json.loads(t_json)
    g = globals()
    try:
        if kind == 'sql':
            conn = sqlite3.connect(':memory:')
            try:
                conn.executescript(t['setup'])
                cur = conn.execute(user_sql)
                actual = [list(row) for row in cur.fetchall()]
            finally:
                conn.close()
        elif kind == 'class':
            obj = g[fn](*t['init'])
            out = []
            for op in t['ops']:
                res = getattr(obj, op[0])(*op[1:])
                if inspect.isawaitable(res):
                    res = await res
                out.append(res)
            actual = out
        elif kind == 'custom':
            indented = textwrap.indent(t['code'], '    ')
            wrapper = 'async def _custom_test():\\n' + indented
            exec(wrapper, g)
            actual = await g['_custom_test']()
        else:
            args = list(t['args'])
            if adapter == 'tree':
                args[0] = build_tree(args[0])
            elif adapter == 'list':
                args[0] = build_list(args[0])
            elif adapter == 'list_out':
                args[0] = build_list(args[0])
            elif adapter == 'lists_out':
                args[0] = [build_list(a) for a in args[0]]
            elif adapter == 'tree_out':
                args[0] = build_tree(args[0])
            actual = g[fn](*args)
            if inspect.isawaitable(actual):
                actual = await actual
            if adapter in ('list_out', 'lists_out'):
                actual = list_to_arr(actual)
            elif adapter == 'tree_out':
                actual = tree_to_arr(actual)
        try:
            actual_json = json.loads(json.dumps(actual))
        except TypeError:
            return json.dumps(dict(ok=False, actual=repr(actual), note='Return value is not JSON-serialisable'))
        return json.dumps(dict(ok=_eq(actual_json, t['expected'], cmp), actual=actual_json))
    except Exception:
        return json.dumps(dict(ok=False, error=traceback.format_exc(limit=6)))
`;

  const WORKER_SRC = `
importScripts('https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js');
const PRELUDE = ${JSON.stringify(PRELUDE_PY)};
const HARNESS = ${JSON.stringify(HARNESS_PY)};
let py, buf = [];
const ready = (async () => {
  py = await loadPyodide();
  await py.loadPackage(['sqlite3']);
  py.setStdout({ batched: s => buf.push(s) });
  py.setStderr({ batched: s => buf.push(s) });
  postMessage({ type: 'ready' });
})();
const clean = e => {
  const m = String(e.message || e).trim().split('\\n');
  const i = m.findIndex(l => l.startsWith('  File "<exec>"'));
  return (i > 0 ? m.slice(i) : m).join('\\n');
};
onmessage = async ev => {
  const m = ev.data;
  await ready;
  postMessage({ type: 'started', id: m.id });
  buf = [];
  try {
    const ns = py.globals.get('dict')();
    py.runPython(PRELUDE + HARNESS, { globals: ns });
    const p = m.problem;
    if (p.kind !== 'sql') {
      try {
        await py.runPythonAsync(m.code, { globals: ns });
      } catch (e) {
        postMessage({ type: 'done', id: m.id, out: buf.join('\\n'), error: clean(e) });
        return;
      }
      if (m.type === 'run') {
        postMessage({ type: 'done', id: m.id, out: buf.join('\\n') });
        return;
      }
      if (p.fn && !ns.get(p.fn)) {
        postMessage({ type: 'done', id: m.id, out: '', error: 'Could not find "' + p.fn + '" — keep the function/class name from the starter code.' });
        return;
      }
    }
    ns.set('_fn', p.fn || '');
    ns.set('_kind', p.kind || 'func');
    ns.set('_cmp', p.cmp || 'exact');
    ns.set('_adapter', p.adapter || '');
    ns.set('_user_sql', p.kind === 'sql' ? m.code : '');
    for (let i = 0; i < p.tests.length; i++) {
      buf = [];
      ns.set('_test_json', JSON.stringify(p.tests[i]));
      const r = JSON.parse(await py.runPythonAsync('await _run_one(_test_json, _fn, _kind, _cmp, _adapter, _user_sql)', { globals: ns }));
      postMessage({ type: 'progress', id: m.id, i, res: r, out: buf.join('\\n') });
    }
    postMessage({ type: 'done', id: m.id });
  } catch (e) {
    postMessage({ type: 'done', id: m.id, error: clean(e) });
  }
};`;

  let worker = null, nextId = 1, job = null, killTimer = null;
  const setStatus = (txt, cls) => {
    const el = $('#py-status');
    el.textContent = txt;
    el.className = 'pill ' + (cls || '');
  };
  function spawnWorker() {
    setStatus('Runtime: loading Pyodide + SQLite…', 'busy');
    worker = new Worker(URL.createObjectURL(new Blob([WORKER_SRC], { type: 'text/javascript' })));
    worker.onerror = () => {
      setStatus('Runtime: failed to load', '');
      if (job) job.onFail('Could not load Python/SQLite runtime (internet connection needed on first load).');
      job = null;
    };
    worker.onmessage = ev => {
      const m = ev.data;
      if (m.type === 'ready') { setStatus('Python & SQL: ready ✓', 'ready'); return; }
      if (!job || m.id !== job.id) return;
      if (m.type === 'started') { armKill(); return; }
      armKill();
      if (m.type === 'progress') job.onProgress(m);
      if (m.type === 'done') { clearTimeout(killTimer); const j = job; job = null; j.onDone(m); }
    };
  }
  function armKill() {
    clearTimeout(killTimer);
    killTimer = setTimeout(() => {
      if (worker) { worker.terminate(); worker = null; }
      const j = job; job = null;
      setStatus('Runtime: stopped stuck run', 'busy');
      if (j) j.onFail('⏱ Time limit exceeded (10s). Likely an infinite loop or exponential-time solution.');
    }, 10000);
  }
  function submitJob(msg, handlers) {
    if (job) { handlers.onFail('Another run is still in progress…'); return; }
    if (!worker) spawnWorker();
    job = Object.assign({ id: nextId++ }, handlers);
    worker.postMessage(Object.assign({ id: job.id }, msg));
  }

  /* ---------------- Countdown Timer ---------------- */
  let timerSec = 25 * 60, timerRunning = false, timerIv = null;
  function renderTimer() {
    const abs = Math.abs(timerSec);
    const mm = String(Math.floor(abs / 60)).padStart(2, '0');
    const ss = String(abs % 60).padStart(2, '0');
    const el = $('#timer-display');
    el.textContent = (timerSec < 0 ? '-' : '') + `${mm}:${ss}`;
    el.className = 'timer-display' + (timerSec <= 0 ? ' over' : timerSec <= 300 ? ' warn' : '');
    $('#timer-toggle').textContent = timerRunning ? '⏸' : '▶';
  }
  function startTimer(minutes) {
    if (minutes) {
      timerSec = minutes * 60;
      $('#timer-preset').value = String(minutes);
    }
    if (timerRunning) return;
    timerRunning = true;
    renderTimer();
    timerIv = setInterval(() => {
      timerSec -= 1;
      renderTimer();
    }, 1000);
  }
  function pauseTimer() {
    timerRunning = false;
    clearInterval(timerIv);
    renderTimer();
  }
  function resetTimer() {
    pauseTimer();
    timerSec = Number($('#timer-preset').value || 25) * 60;
    renderTimer();
  }
  $('#timer-toggle').addEventListener('click', () => (timerRunning ? pauseTimer() : startTimer()));
  $('#timer-reset').addEventListener('click', resetTimer);
  $('#timer-preset').addEventListener('change', resetTimer);
  renderTimer();

  /* ---------------- Formatting helpers ---------------- */
  const fmt = (v, n = 260) => {
    let s;
    try { s = JSON.stringify(v); } catch { s = String(v); }
    if (s === undefined) s = 'None';
    return s.length > n ? s.slice(0, n) + '…' : s;
  };
  const testInputStr = (p, t) => {
    if (p.kind === 'sql') return t.setup;
    if (p.kind === 'class') return `init=${fmt(t.init, 140)} · ops=${fmt(t.ops, 280)}`;
    if (p.kind === 'custom') return t.inputDisplay || '(custom harness check)';
    return fmt(t.args, 280);
  };
  const renderMd = s => (window.marked && (marked.parse ? marked.parse(s) : marked(s))) || esc(s);

  /* ---------------- Filters & Day Sidebar ---------------- */
  function filteredProblems() {
    const q = $('#q').value.trim().toLowerCase();
    const week = Number($('#f-week').value) || 0;
    const diff = $('#f-diff').value;
    const cat = $('#f-cat').value;
    const status = $('#f-status').value;
    return PROBLEMS.filter(p => {
      if (q && ![p.title, p.topic, p.category, p.lc ? '#' + p.lc : '', 'day ' + p.day].join(' ').toLowerCase().includes(q)) return false;
      if (week && p.week !== week) return false;
      if (diff && p.diff !== diff) return false;
      if (cat && p.category !== cat) return false;
      if (status === 'solved' && !store.solved[p.id]) return false;
      if (status === 'unsolved' && store.solved[p.id]) return false;
      if (status === 'missed' && !store.misses[p.id]) return false;
      return true;
    });
  }

  function renderSidebar() {
    const list = filteredProblems();
    const byDay = new Map();
    list.forEach(p => {
      if (!byDay.has(p.day)) byDay.set(p.day, []);
      byDay.get(p.day).push(p);
    });

    const totalSolved = PROBLEMS.filter(p => store.solved[p.id]).length;
    const lcTotal = PROBLEMS.filter(p => p.lc !== null).length;
    const lcSolved = PROBLEMS.filter(p => p.lc !== null && store.solved[p.id]).length;
    $('#solved-count').textContent = `${totalSolved} / ${PROBLEMS.length} solved`;
    $('#lc-count').textContent = `${lcSolved} / ${lcTotal} LC`;
    $('#solved-fill').style.width = PROBLEMS.length ? (100 * totalSolved / PROBLEMS.length) + '%' : '0%';
    $('#match-count').textContent = `${list.length} of ${PROBLEMS.length} shown`;

    const missesCount = Object.keys(store.misses).length;
    const mb = $('#misses-badge');
    mb.textContent = String(missesCount);
    mb.hidden = missesCount === 0;

    const html = [];
    for (const w of SCHEDULE.weeks) {
      const weekDays = w.days.filter(d => byDay.has(d));
      if (!weekDays.length) continue;
      html.push(`<div class="week-group"><div class="week-title">${esc(w.title)}</div>`);
      for (const d of weekDays) {
        const dayInfo = SCHEDULE.days.find(x => x.day === d) || { day: d, label: '' };
        const probs = byDay.get(d);
        const allDone = probs.every(p => store.solved[p.id]);
        const isOpen = (cur && cur.day === d) || $('#q').value.trim() !== '' || d <= 2;
        html.push(`<details class="day-card ${allDone ? 'day-done' : ''}" ${isOpen ? 'open' : ''}>
          <summary><span>Day ${d} · ${esc(dayInfo.label)}</span><span>${probs.filter(p => store.solved[p.id]).length}/${probs.length}</span></summary>
          <div class="day-items">`);
        for (const p of probs) {
          const catClass = p.category === 'SQL' ? 'sql' : p.category === 'LeetCode' ? 'lc' : '';
          html.push(`<button class="prob-btn ${cur && cur.id === p.id ? 'active' : ''}" data-id="${esc(p.id)}">
            <span class="t"><span>${store.solved[p.id] ? '✅ ' : ''}${store.misses[p.id] ? '🔁 ' : ''}${esc(p.title)}</span><span class="d-${p.diff}">${p.diff[0]}</span></span>
            <span class="m"><span>${esc(p.topic)} · ${p.tests.length} tests</span><span class="cat-tag ${catClass}">${esc(p.category)}</span></span>
          </button>`);
        }
        html.push(`</div></details>`);
      }
      html.push(`</div>`);
    }
    $('#day-list').innerHTML = html.join('') || '<p class="quiet" style="padding:8px">No problems match your filters.</p>';
  }

  /* ---------------- Open Problem ---------------- */
  function openProblem(id, { pushHash = true, blankStarter = false } = {}) {
    cur = PROBLEMS.find(p => p.id === id) || PROBLEMS[0];
    if (!cur) return;

    $('#p-meta').innerHTML = `Day ${cur.day} · Week ${cur.week} · ${esc(cur.category)} · ${esc(cur.topic)} · <span class="d-${cur.diff}">${cur.diff}</span> · ${cur.tests.length} test cases`;
    $('#p-title').textContent = cur.title;
    $('#p-solved').hidden = !store.solved[cur.id];

    const lcLink = $('#p-lc-link');
    if (cur.lcSlug) {
      lcLink.href = `https://leetcode.com/problems/${cur.lcSlug}/`;
      lcLink.hidden = false;
    } else {
      lcLink.hidden = true;
    }

    updateMissButton();

    // Narration checklist state
    const nState = store.narr[cur.id] || {};
    document.querySelectorAll('#narration-box input[type="checkbox"]').forEach(cb => {
      cb.checked = !!nState[cb.dataset.narr];
    });
    $('#narration-box').open = false;

    $('#p-statement').innerHTML = renderMd(cur.statement);
    renderGuide(cur);
    $('#guide-box').open = false;
    $('#hints-count').textContent = String((cur.hints || []).length);
    $('#p-hints').innerHTML = (cur.hints || []).map(h => `<li>${renderMd(h)}</li>`).join('');
    $('#hints-box').open = false;

    $('#tests-count').textContent = String(cur.tests.length);
    $('#p-tests-preview').innerHTML = cur.tests.map((t, i) => `
      <div class="case">
        <div class="h">Case ${i + 1}: ${esc(t.name || 'Test ' + (i + 1))}</div>
        <div><b>Input:</b> ${esc(testInputStr(cur, t))}</div>
        <div><b>Expected:</b> ${esc(fmt(t.expected, 260))}</div>
      </div>`).join('');
    $('#tests-preview-box').open = false;

    $('#editor-filename').textContent = cur.kind === 'sql' ? 'query.sql (SQLite3)' : 'solution.py (Python 3.12)';
    $('#run-code').hidden = cur.kind === 'sql';
    $('#code').value = blankStarter ? cur.starter : (store.code[cur.id] ?? cur.starter);

    $('#sol-complexity').textContent = cur.complexity || '';
    $('#sol-explanation').innerHTML = renderMd(cur.explanation || '');
    $('#sol-code').textContent = cur.solution || '';
    $('#sol').hidden = true;
    $('#show-sol').setAttribute('aria-expanded', 'false');
    $('#show-sol').textContent = '📖 Reference Solution';
    $('#results').innerHTML = '';

    $('#side').classList.remove('open');
    if (pushHash && location.hash !== '#' + cur.id) history.pushState(null, '', '#' + cur.id);
    renderSidebar();
  }

  function renderGuide(p) {
    const g = GUIDES[p.id];
    const el = $('#p-guide');
    if (!g) {
      el.innerHTML = `<p class="quiet">Use the progressive hints below, or click <b>📖 Reference Solution</b> to view the full pattern breakdown.</p>`;
      return;
    }
    const stepsHtml = (g.steps || []).map(s => `<li>${renderMd(s)}</li>`).join('');
    const ytHtml = (g.youtube || []).map(v => `<a class="res-link yt" href="${esc(v.url)}" target="_blank" rel="noopener noreferrer">▶ ${esc(v.title)} ↗</a>`).join('');
    const artHtml = (g.articles || []).map(a => `<a class="res-link art" href="${esc(a.url)}" target="_blank" rel="noopener noreferrer">📄 ${esc(a.title)} ↗</a>`).join('');
    el.innerHTML = `
      <div class="guide-section">
        <h4>🧠 Mental Model &amp; Intuition</h4>
        <div>${renderMd(g.intuition || '')}</div>
      </div>
      <div class="guide-section">
        <h4>🪜 Step-by-Step Blueprint (No Code Spoilers)</h4>
        <ol class="guide-steps">${stepsHtml}</ol>
      </div>
      ${g.trace ? `<div class="guide-section">
        <h4>🔍 Worked Dry-Run Trace</h4>
        <pre class="guide-trace">${esc(g.trace)}</pre>
      </div>` : ''}
      ${ytHtml ? `<div class="guide-section">
        <h4>🎥 YouTube Walkthroughs</h4>
        <div class="res-grid">${ytHtml}</div>
      </div>` : ''}
      ${artHtml ? `<div class="guide-section">
        <h4>📖 Free Visual Guides &amp; Articles</h4>
        <div class="res-grid">${artHtml}</div>
      </div>` : ''}`;
  }

  function updateMissButton() {
    if (!cur) return;
    const btn = $('#btn-miss');
    const flagged = !!store.misses[cur.id];
    btn.classList.toggle('flagged', flagged);
    btn.textContent = flagged ? '🔁 In Misses Log ✓' : '🔁 Log Miss';
  }

  /* ---------------- Run Tests / Code ---------------- */
  function runAllTests() {
    if (!cur) return;
    const code = $('#code').value;
    store.code[cur.id] = code;
    save();

    const resultsEl = $('#results');
    const runBtn = $('#run-tests');
    runBtn.disabled = true;
    resultsEl.innerHTML = `<div class="sum">Running ${cur.tests.length} test cases…</div>`;

    const total = cur.tests.length;
    let passed = 0;
    const cards = new Array(total);

    submitJob({ type: 'test', code, problem: cur }, {
      onProgress(m) {
        const t = cur.tests[m.i];
        const r = m.res;
        if (r.ok) passed++;
        cards[m.i] = `<div class="case ${r.ok ? 'ok' : 'no'}">
          <div class="h">${r.ok ? '✅' : '❌'} Case ${m.i + 1}: ${esc(t.name || 'Test ' + (m.i + 1))}</div>
          <div><b>Input:</b> ${esc(testInputStr(cur, t))}</div>
          <div><b>Expected:</b> ${esc(fmt(t.expected, 320))}</div>
          ${r.error ? `<div class="err">${esc(r.error)}</div>` : `<div><b>Actual:</b> ${esc(fmt(r.actual, 320))}${r.note ? ' · ' + esc(r.note) : ''}</div>`}
          ${m.out ? `<div class="out"><b>Stdout:</b>\n${esc(m.out)}</div>` : ''}
        </div>`;
        resultsEl.innerHTML = `<div class="sum">Running… ${m.i + 1} / ${total} (${passed} passed)</div>` + cards.filter(Boolean).join('');
      },
      onDone(m) {
        runBtn.disabled = false;
        if (m.error) {
          resultsEl.innerHTML = `<div class="sum fail">❌ Execution Error</div><div class="err">${esc(m.error)}</div>` + (m.out ? `<div class="out">${esc(m.out)}</div>` : '');
          return;
        }
        const allOk = passed === total;
        if (allOk) {
          store.solved[cur.id] = Date.now();
          if (store.misses[cur.id]) {
            store.misses[cur.id].lastPassedAt = Date.now();
          }
          save();
          $('#p-solved').hidden = false;
          renderSidebar();
          renderMisses();
        }
        resultsEl.innerHTML = `<div class="sum ${allOk ? 'pass' : 'fail'}">
          <span>${allOk ? `🎉 All ${total} / ${total} test cases passed!` : `❌ ${passed} / ${total} test cases passed`}</span>
          ${!allOk ? `<button class="subtle small-btn" id="quick-miss">🔁 Add to 3-Day Misses</button>` : ''}
        </div>` + cards.join('');
        const qm = $('#quick-miss');
        if (qm) qm.addEventListener('click', () => { toggleMiss(true); qm.textContent = 'Logged ✓'; });
      },
      onFail(msg) {
        runBtn.disabled = false;
        resultsEl.innerHTML = `<div class="sum fail">${esc(msg)}</div>`;
      }
    });
  }

  function runPrintOnly() {
    if (!cur || cur.kind === 'sql') return;
    const code = $('#code').value;
    store.code[cur.id] = code;
    save();
    const resultsEl = $('#results');
    resultsEl.innerHTML = `<div class="sum">Running code…</div>`;
    submitJob({ type: 'run', code, problem: cur }, {
      onProgress() {},
      onDone(m) {
        if (m.error) {
          resultsEl.innerHTML = `<div class="sum fail">Error</div><div class="err">${esc(m.error)}</div>` + (m.out ? `<div class="out">${esc(m.out)}</div>` : '');
        } else {
          resultsEl.innerHTML = `<div class="sum pass">Finished</div><div class="out">${esc(m.out || '(no print output)')}</div>`;
        }
      },
      onFail(msg) { resultsEl.innerHTML = `<div class="sum fail">${esc(msg)}</div>`; }
    });
  }

  /* ---------------- 3-Day Misses Log ---------------- */
  function toggleMiss(forceAdd = false) {
    if (!cur) return;
    if (store.misses[cur.id] && !forceAdd) {
      delete store.misses[cur.id];
    } else {
      const now = Date.now();
      store.misses[cur.id] = {
        loggedAt: now,
        dueAt: now + 3 * 24 * 60 * 60 * 1000
      };
    }
    save();
    updateMissButton();
    renderSidebar();
    renderMisses();
  }

  function renderMisses() {
    const entries = Object.entries(store.misses)
      .map(([id, info]) => ({ p: PROBLEMS.find(x => x.id === id), info }))
      .filter(x => x.p)
      .sort((a, b) => a.info.dueAt - b.info.dueAt);

    if (!entries.length) {
      $('#misses-list').innerHTML = `<div class="card"><h3>No missed problems yet 🎉</h3><p class="quiet">Whenever a problem takes longer than 25 minutes or needs a peek at the solution, click <b>🔁 Log Miss</b> to schedule a blind re-code 3 days later.</p></div>`;
      return;
    }
    const now = Date.now();
    $('#misses-list').innerHTML = entries.map(({ p, info }) => {
      const daysLeft = Math.ceil((info.dueAt - now) / (24 * 60 * 60 * 1000));
      const due = daysLeft <= 0;
      const statusText = due ? `🔥 Due for blind re-code (${Math.abs(daysLeft)}d)` : `⏳ Due in ${daysLeft} day${daysLeft === 1 ? '' : 's'}`;
      return `<article class="card ${due ? 'due' : ''}">
        <div>
          <p class="eyebrow">Day ${p.day} · ${esc(p.topic)} · <span class="d-${p.diff}">${p.diff}</span></p>
          <h3>${esc(p.title)}</h3>
          <p class="quiet">${statusText}</p>
        </div>
        <div class="card-actions">
          <button class="primary small-btn" data-recode="${esc(p.id)}">Re-code from Memory (25m)</button>
          <button class="subtle small-btn" data-clear-miss="${esc(p.id)}">Mark Cleared</button>
        </div>
      </article>`;
    }).join('');
  }

  /* ---------------- Mock Studio ---------------- */
  function renderMocks() {
    const mockDays = SCHEDULE.days.filter(d => d.isReview || d.isMock);
    $('#mocks-grid').innerHTML = mockDays.map(d => {
      const mins = d.mockMinutes || 45;
      return `<article class="card">
        <div>
          <p class="eyebrow">Day ${d.day} · Week ${d.week}</p>
          <h3>${esc(d.label)}</h3>
          <p class="quiet">${esc(d.note)}</p>
          ${d.drill ? `<p class="quiet"><b>Drill:</b> ${esc(d.drill)}</p>` : ''}
        </div>
        <div class="card-actions">
          <button class="primary small-btn" data-launch-mock="${d.day}" data-mins="${mins}">▶ Start ${mins}m Session</button>
        </div>
      </article>`;
    }).join('');
  }

  function launchMockDay(dayNum, mins) {
    const d = SCHEDULE.days.find(x => x.day === dayNum);
    if (!d) return;
    let pickId = null;
    if (d.mockPools && d.mockPools.length) {
      const pool = d.mockPools[0].filter(id => PROBLEMS.some(p => p.id === id));
      pickId = pool[Math.floor(Math.random() * pool.length)];
    } else if (d.reviewWeeks) {
      const missedInWeek = PROBLEMS.filter(p => d.reviewWeeks.includes(p.week) && store.misses[p.id]);
      const pool = missedInWeek.length ? missedInWeek : PROBLEMS.filter(p => d.reviewWeeks.includes(p.week));
      pickId = pool[0] && pool[0].id;
    }
    switchTab('tab-plan');
    if (pickId) openProblem(pickId, { blankStarter: true });
    resetTimer();
    startTimer(mins);
  }

  /* ---------------- Tabs & Events ---------------- */
  const TABS = [
    { btn: '#tab-plan', panel: '#plan-view' },
    { btn: '#tab-misses', panel: '#misses-view' },
    { btn: '#tab-mocks', panel: '#mocks-view' }
  ];
  function switchTab(activeBtnId) {
    TABS.forEach(t => {
      const active = t.btn === '#' + activeBtnId;
      $(t.btn).setAttribute('aria-selected', active ? 'true' : 'false');
      $(t.panel).hidden = !active;
    });
    if (activeBtnId === 'tab-misses') renderMisses();
    if (activeBtnId === 'tab-mocks') renderMocks();
  }
  TABS.forEach(t => $(t.btn).addEventListener('click', () => switchTab(t.btn.slice(1))));

  $('#day-list').addEventListener('click', e => {
    const btn = e.target.closest('.prob-btn');
    if (btn) openProblem(btn.dataset.id);
  });
  ['#q', '#f-week', '#f-diff', '#f-cat', '#f-status'].forEach(sel => {
    $(sel).addEventListener('input', renderSidebar);
    $(sel).addEventListener('change', renderSidebar);
  });
  $('#clear-filters').addEventListener('click', () => {
    $('#q').value = '';
    $('#f-week').value = '';
    $('#f-diff').value = '';
    $('#f-cat').value = '';
    $('#f-status').value = '';
    renderSidebar();
  });
  $('#toggle-side').addEventListener('click', () => $('#side').classList.toggle('open'));

  $('#narration-box').addEventListener('change', e => {
    if (!cur || !e.target.dataset.narr) return;
    store.narr[cur.id] = store.narr[cur.id] || {};
    store.narr[cur.id][e.target.dataset.narr] = e.target.checked;
    save();
  });

  $('#btn-miss').addEventListener('click', () => toggleMiss(false));
  $('#run-tests').addEventListener('click', runAllTests);
  $('#run-code').addEventListener('click', runPrintOnly);
  $('#reset-code').addEventListener('click', () => {
    if (!cur) return;
    $('#code').value = cur.starter;
    delete store.code[cur.id];
    save();
    $('#results').innerHTML = '';
  });
  $('#show-sol').addEventListener('click', () => {
    const sol = $('#sol');
    sol.hidden = !sol.hidden;
    $('#show-sol').setAttribute('aria-expanded', String(!sol.hidden));
    $('#show-sol').textContent = sol.hidden ? '📖 Reference Solution' : '🙈 Hide Reference Solution';
  });
  $('#copy-sol').addEventListener('click', () => {
    if (!cur) return;
    $('#code').value = cur.solution;
    store.code[cur.id] = cur.solution;
    save();
  });
  $('#next-prob').addEventListener('click', () => {
    if (!cur) return;
    const idx = PROBLEMS.findIndex(p => p.id === cur.id);
    const next = PROBLEMS[(idx + 1) % PROBLEMS.length];
    if (next) openProblem(next.id);
  });

  // Editor keyboard ergonomics
  const codeEl = $('#code');
  codeEl.addEventListener('input', () => {
    if (!cur) return;
    store.code[cur.id] = codeEl.value;
    save();
  });
  codeEl.addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault();
      runAllTests();
      return;
    }
    if (e.key === 'Tab') {
      e.preventDefault();
      const s = codeEl.selectionStart, end = codeEl.selectionEnd;
      if (e.shiftKey) {
        const lineStart = codeEl.value.lastIndexOf('\n', s - 1) + 1;
        if (codeEl.value.slice(lineStart, lineStart + 4) === '    ') {
          codeEl.value = codeEl.value.slice(0, lineStart) + codeEl.value.slice(lineStart + 4);
          codeEl.selectionStart = Math.max(lineStart, s - 4);
          codeEl.selectionEnd = Math.max(lineStart, end - 4);
        }
      } else {
        codeEl.value = codeEl.value.slice(0, s) + '    ' + codeEl.value.slice(end);
        codeEl.selectionStart = codeEl.selectionEnd = s + 4;
      }
      if (cur) { store.code[cur.id] = codeEl.value; save(); }
    }
  });

  $('#misses-list').addEventListener('click', e => {
    const recode = e.target.closest('[data-recode]');
    if (recode) {
      switchTab('tab-plan');
      openProblem(recode.dataset.recode, { blankStarter: true });
      resetTimer();
      startTimer(25);
      return;
    }
    const clear = e.target.closest('[data-clear-miss]');
    if (clear) {
      delete store.misses[clear.dataset.clearMiss];
      save();
      renderSidebar();
      renderMisses();
      updateMissButton();
    }
  });

  $('#mocks-grid').addEventListener('click', e => {
    const btn = e.target.closest('[data-launch-mock]');
    if (btn) launchMockDay(Number(btn.dataset.launchMock), Number(btn.dataset.mins));
  });

  $('#export-progress').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(store, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'orbit-30day-coding-progress.json';
    a.click();
  });

  window.addEventListener('popstate', () => {
    const id = location.hash.slice(1);
    if (id) openProblem(id, { pushHash: false });
  });

  // Boot
  const initialId = location.hash.slice(1) || (PROBLEMS[0] && PROBLEMS[0].id);
  renderSidebar();
  if (initialId) openProblem(initialId, { pushHash: false });
})();
