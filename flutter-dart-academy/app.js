/**
 * app.js — DartPulse Interactive Learning Engine
 *
 * Powers:
 * - Persistent XP, Level, Streak & Daily Quest state (localStorage)
 * - Deep Conceptual Quizzes with Spaced-Repetition Smart Review
 * - 5 Interactive Fill-in-the-Blank Architecture Diagrams
 * - 4 Daily Games (Daily 5 Sprint, Widget Tree Builder, Type Match, Constraint Crisis)
 * - Concept Atlas
 */

(function () {
  "use strict";

  const DATA = window.ACADEMY_DATA;
  const STORAGE_KEY = "dartpulse_academy_v1";

  // ---------------------------------------------------------------------------
  // Date & Seeded PRNG (gives a consistent Daily Challenge per calendar day)
  // ---------------------------------------------------------------------------
  function getTodayKey() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function hashString(str) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function randomShuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function seededShuffle(arr, seedStr) {
    const copy = arr.slice();
    let seed = hashString(seedStr);
    for (let i = copy.length - 1; i > 0; i--) {
      seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
      const j = seed % (i + 1);
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatInlineCode(str) {
    return escapeHtml(str)
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/`([^`]+)`/g, "<code>$1</code>");
  }

  // ---------------------------------------------------------------------------
  // Persistent State
  // ---------------------------------------------------------------------------
  function defaultState() {
    return {
      xp: 0,
      streak: 1,
      lastActiveDate: getTodayKey(),
      answeredQuizzes: {}, // { [quizId]: { correct: bool, attempts: number } }
      missedQueue: [], // [quizId]
      completedDiagrams: {}, // { [diagId]: true }
      daily: {
        date: getTodayKey(),
        quizzesDone: 0,
        diagramsDone: 0,
        gamesDone: 0,
        sprintResult: null, // { score, total, grid }
      },
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      const today = getTodayKey();

      // Update streak & reset daily counters if a new day started
      if (parsed.lastActiveDate !== today) {
        const last = new Date(parsed.lastActiveDate + "T00:00:00");
        const now = new Date(today + "T00:00:00");
        const diffDays = Math.round((now - last) / 86400000);
        parsed.streak = diffDays === 1 ? (parsed.streak || 0) + 1 : 1;
        parsed.lastActiveDate = today;
      }

      if (!parsed.daily || parsed.daily.date !== today) {
        parsed.daily = {
          date: today,
          quizzesDone: 0,
          diagramsDone: 0,
          gamesDone: 0,
          sprintResult: null,
        };
      }

      return { ...defaultState(), ...parsed };
    } catch {
      return defaultState();
    }
  }

  let state = loadState();

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    renderHud();
  }

  function awardXp(amount) {
    state.xp += amount;
    saveState();
  }

  function getLevelName(xp) {
    let current = DATA.levels[0].name;
    for (const lvl of DATA.levels) {
      if (xp >= lvl.minXp) current = lvl.name;
    }
    return current;
  }

  // ---------------------------------------------------------------------------
  // Navigation
  // ---------------------------------------------------------------------------
  let currentView = "dashboard";

  function switchView(viewName) {
    currentView = viewName;
    document.querySelectorAll(".view").forEach((el) => {
      el.classList.toggle("active", el.id === `view-${viewName}`);
    });
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.nav === viewName);
    });

    if (viewName === "dashboard") renderDashboard();
    if (viewName === "quizzes") renderQuizView();
    if (viewName === "diagrams") renderDiagramView();
    if (viewName === "codelab") renderCodeLab();
    if (viewName === "games") renderGameView();
    if (viewName === "interview") renderInterviewView();
    if (viewName === "rhymes") renderRhymesCentre();
    if (viewName === "book") renderCartoonBook();
    if (viewName === "atlas") renderAtlas();
  }

  function renderHud() {
    document.getElementById("hud-streak").textContent = state.streak;
    document.getElementById("hud-xp").textContent = state.xp;
    document.getElementById("hud-level").textContent = getLevelName(state.xp);
  }

  // ---------------------------------------------------------------------------
  // Dashboard
  // ---------------------------------------------------------------------------
  function getSmartReviewList() {
    const missedSet = new Set(state.missedQueue);
    const unseen = DATA.quizzes.filter((q) => !state.answeredQuizzes[q.id]);
    const missed = DATA.quizzes.filter((q) => missedSet.has(q.id));
    return [...missed, ...unseen];
  }

  function renderDashboard() {
    document.getElementById("today-date-label").textContent = getTodayKey();
    const dueList = getSmartReviewList();
    document.getElementById("smart-review-count").textContent = dueList.length;

    // Daily quests
    const quests = [
      {
        label: "Answer 3 Deep Quiz questions",
        done: state.daily.quizzesDone >= 3,
        progress: `${Math.min(state.daily.quizzesDone, 3)}/3`,
        nav: "quizzes",
      },
      {
        label: "Complete 1 Fill-in Diagram",
        done: state.daily.diagramsDone >= 1,
        progress: `${Math.min(state.daily.diagramsDone, 1)}/1`,
        nav: "diagrams",
      },
      {
        label: "Play 1 Daily Game",
        done: state.daily.gamesDone >= 1,
        progress: `${Math.min(state.daily.gamesDone, 1)}/1`,
        nav: "games",
      },
    ];

    const completedCount = quests.filter((q) => q.done).length;
    document.getElementById("quest-progress-text").textContent =
      `${completedCount} / ${quests.length} completed`;
    document.getElementById("quest-progress-fill").style.width =
      `${(completedCount / quests.length) * 100}%`;

    const questEl = document.getElementById("daily-quest-list");
    questEl.innerHTML = quests
      .map(
        (q) => `
      <li class="quest-item ${q.done ? "done" : ""}" data-nav="${q.nav}">
        <span class="quest-check">${q.done ? "✓" : "○"}</span>
        <span class="quest-label">${q.label}</span>
        <span class="quest-count">${q.progress}</span>
      </li>`
      )
      .join("");

    // Tracks grid
    const tracksEl = document.getElementById("tracks-grid");
    tracksEl.innerHTML = DATA.tracks
      .map((t) => {
        const trackQuizzes = DATA.quizzes.filter((q) => q.track === t.id);
        const mastered = trackQuizzes.filter(
          (q) => state.answeredQuizzes[q.id]?.correct
        ).length;
        const pct = trackQuizzes.length
          ? Math.round((mastered / trackQuizzes.length) * 100)
          : 0;

        return `
        <div class="track-card" data-track-jump="${t.id}">
          <div class="track-top">
            <span class="track-icon">${t.icon}</span>
            <span class="track-pct" style="color:${t.color}">${pct}%</span>
          </div>
          <h3>${t.name}</h3>
          <p>${t.tagline}</p>
          <div class="progress-bar">
            <div class="progress-fill" style="width:${pct}%; background:${t.color}"></div>
          </div>
          <div class="track-meta">${mastered} / ${trackQuizzes.length} concepts mastered</div>
        </div>`;
      })
      .join("");
  }

  // ---------------------------------------------------------------------------
  // Deep Quizzes Engine
  // ---------------------------------------------------------------------------
  let quizState = {
    track: "all",
    difficulty: "all",
    smartMode: false,
    queue: [],
    index: 0,
    selectedOption: null,
    submitted: false,
    shuffledMap: {}, // { [quizId]: [{ text, origIdx }] }
  };

  function buildQuizQueue() {
    let pool = DATA.quizzes.slice();
    if (quizState.smartMode) {
      const missedSet = new Set(state.missedQueue);
      const missed = randomShuffle(pool.filter((q) => missedSet.has(q.id)));
      const unseen = randomShuffle(pool.filter((q) => !state.answeredQuizzes[q.id]));
      const rest = randomShuffle(
        pool.filter((q) => !missedSet.has(q.id) && state.answeredQuizzes[q.id])
      );
      pool = [...missed, ...unseen, ...rest];
    } else {
      if (quizState.track !== "all") {
        pool = pool.filter((q) => q.track === quizState.track);
      }
      if (quizState.difficulty !== "all") {
        pool = pool.filter((q) => q.difficulty === quizState.difficulty);
      }
      pool = randomShuffle(pool);
    }
    quizState.queue = pool;
    quizState.index = 0;
    quizState.selectedOption = null;
    quizState.submitted = false;
    quizState.shuffledMap = {};
  }

  function getShuffledOptions(q) {
    if (!quizState.shuffledMap[q.id]) {
      const mapped = q.options.map((text, origIdx) => ({ text, origIdx }));
      quizState.shuffledMap[q.id] = randomShuffle(mapped);
    }
    return quizState.shuffledMap[q.id];
  }

  function populateQuizTrackFilter() {
    const sel = document.getElementById("quiz-track-filter");
    if (sel.options.length > 1) return;
    DATA.tracks.forEach((t) => {
      const opt = document.createElement("option");
      opt.value = t.id;
      opt.textContent = `${t.icon} ${t.name}`;
      sel.appendChild(opt);
    });
  }

  function renderQuizView() {
    populateQuizTrackFilter();
    document.getElementById("quiz-track-filter").value = quizState.track;
    document.getElementById("quiz-diff-filter").value = quizState.difficulty;
    document
      .getElementById("btn-quiz-smart-mode")
      .classList.toggle("active-pill", quizState.smartMode);

    if (!quizState.queue.length) buildQuizQueue();

    const stage = document.getElementById("quiz-stage");
    if (!quizState.queue.length) {
      stage.innerHTML = `
        <div class="empty-card">
          <h3>No questions match that filter</h3>
          <p class="muted">Try switching to "All Levels" or another track.</p>
        </div>`;
      return;
    }

    const q = quizState.queue[quizState.index];
    const track = DATA.tracks.find((t) => t.id === q.track);
    const docInfo = window.ACADEMY_EXTRA?.docsByTrack[q.track];
    const options = getShuffledOptions(q);
    const prevRecord = state.answeredQuizzes[q.id];

    stage.innerHTML = `
      <div class="quiz-card">
        <div class="quiz-meta-row">
          <div class="quiz-badges">
            <span class="badge" style="border-color:${track.color}; color:${track.color}">
              ${track.icon} ${track.name}
            </span>
            <span class="badge badge-neutral">${q.difficulty}</span>
            <span class="badge badge-type">${q.type}</span>
            ${prevRecord?.correct ? '<span class="badge badge-ok">✓ Mastered</span>' : ""}
            ${docInfo ? `<a class="doc-link" style="margin:0; font-size:0.78rem;" href="${docInfo.url}" target="_blank" rel="noopener">📘 ${escapeHtml(docInfo.label)} ↗</a>` : ""}
          </div>
          <span class="quiz-counter">Question ${quizState.index + 1} of ${quizState.queue.length}</span>
        </div>

        <h3 class="quiz-prompt">${formatInlineCode(q.prompt)}</h3>

        ${q.code ? `<pre class="code-block"><code>${escapeHtml(q.code)}</code></pre>` : ""}

        <div class="options-list">
          ${options
            .map((opt, idx) => {
              let cls = "option-btn";
              if (quizState.submitted) {
                if (opt.origIdx === q.answer) cls += " correct";
                else if (idx === quizState.selectedOption) cls += " wrong";
              } else if (idx === quizState.selectedOption) {
                cls += " selected";
              }
              return `
                <button class="${cls}" data-opt-idx="${idx}" ${quizState.submitted ? "disabled" : ""}>
                  <span class="opt-key">${idx + 1}</span>
                  <span class="opt-text">${formatInlineCode(opt.text)}</span>
                </button>`;
            })
            .join("")}
        </div>

        ${
          quizState.submitted
            ? `
          <div class="meaning-box ${options[quizState.selectedOption]?.origIdx === q.answer ? "is-correct" : "is-wrong"}">
            <div class="meaning-title">
              ${
                options[quizState.selectedOption]?.origIdx === q.answer
                  ? "✅ Spot on! (+20 XP)"
                  : "❌ Not quite — here is the mental model:"
              }
            </div>
            <p>${formatInlineCode(q.meaning)}</p>
            <div class="pro-tip">
              <strong>💡 Pro Tip:</strong> ${formatInlineCode(q.proTip)}
            </div>
            ${
              docInfo?.rhyme
                ? `<div class="rhyme-box"><strong>🎵 Memory Rhyme:</strong> ${escapeHtml(docInfo.rhyme)}</div>`
                : ""
            }
          </div>
          <div class="quiz-actions">
            <button class="btn btn-primary" id="btn-next-quiz">
              ${quizState.index + 1 < quizState.queue.length ? "Next Question →" : "Restart Set ↻"}
            </button>
          </div>
        `
            : `<p class="keyboard-hint muted">Tip: Press 1–4 to answer instantly</p>`
        }
      </div>
    `;

    stage.querySelectorAll(".option-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        submitQuizAnswer(Number(btn.dataset.optIdx));
      });
    });

    const nextBtn = document.getElementById("btn-next-quiz");
    if (nextBtn) {
      nextBtn.addEventListener("click", nextQuizQuestion);
    }
  }

  function submitQuizAnswer(idx) {
    if (quizState.submitted) return;
    const q = quizState.queue[quizState.index];
    const options = getShuffledOptions(q);
    const chosen = options[idx];
    if (!chosen) return;

    quizState.selectedOption = idx;
    quizState.submitted = true;

    const isCorrect = chosen.origIdx === q.answer;
    const prev = state.answeredQuizzes[q.id] || { correct: false, attempts: 0 };
    state.answeredQuizzes[q.id] = {
      correct: isCorrect || prev.correct,
      attempts: prev.attempts + 1,
    };

    if (isCorrect) {
      state.missedQueue = state.missedQueue.filter((id) => id !== q.id);
      awardXp(20);
    } else if (!state.missedQueue.includes(q.id)) {
      state.missedQueue.push(q.id);
    }

    state.daily.quizzesDone += 1;
    saveState();
    renderQuizView();
  }

  function nextQuizQuestion() {
    if (quizState.index + 1 < quizState.queue.length) {
      quizState.index += 1;
    } else {
      quizState.index = 0;
    }
    quizState.selectedOption = null;
    quizState.submitted = false;
    renderQuizView();
  }

  // ---------------------------------------------------------------------------
  // Interactive Fill-in Diagrams Engine
  // ---------------------------------------------------------------------------
  let diagState = {
    activeId: DATA.diagrams[0].id,
    filled: {}, // { [slotId]: string }
    activeSlotId: null,
    checked: false,
    showHint: null,
  };

  function getActiveDiagram() {
    return DATA.diagrams.find((d) => d.id === diagState.activeId) || DATA.diagrams[0];
  }

  function renderSlotBox(slot) {
    const val = diagState.filled[slot.id];
    const isActive = diagState.activeSlotId === slot.id;
    let statusCls = "";
    let statusIcon = "";
    if (diagState.checked && val) {
      const ok = val === slot.answer;
      statusCls = ok ? "slot-correct" : "slot-wrong";
      statusIcon = ok ? "✓ " : "✕ ";
    } else if (diagState.checked && !val) {
      statusCls = "slot-wrong";
      statusIcon = "✕ ";
    }

    return `
      <button class="diag-slot ${val ? "filled" : ""} ${isActive ? "active-slot" : ""} ${statusCls}"
              data-slot-id="${slot.id}"
              title="${escapeHtml(slot.label)}">
        <span class="slot-label">${escapeHtml(slot.label)}</span>
        <span class="slot-value">${statusIcon}${val ? escapeHtml(val) : "Click to fill…"}</span>
      </button>`;
  }

  function buildDiagramCanvas(diag) {
    const s = Object.fromEntries(diag.slots.map((sl) => [sl.id, sl]));
    if (diag.layout === "three-trees") {
      return `
        <div class="diag-canvas three-trees-grid">
          <div class="tree-col">
            ${renderSlotBox(s["slot-1"])}
            <div class="diag-arrow">↓</div>
            ${renderSlotBox(s["slot-2"])}
            <div class="diag-note">Rebuilt on every <code>setState()</code></div>
          </div>
          <div class="diag-connector">⇄<br/><span>diffs</span></div>
          <div class="tree-col">
            ${renderSlotBox(s["slot-3"])}
            <div class="diag-arrow">↓</div>
            ${renderSlotBox(s["slot-4"])}
            <div class="diag-note">Long-lived tree glue</div>
          </div>
          <div class="diag-connector">⇄<br/><span>updates</span></div>
          <div class="tree-col">
            ${renderSlotBox(s["slot-5"])}
            <div class="diag-arrow">↓</div>
            ${renderSlotBox(s["slot-6"])}
            <div class="diag-note">Heavy GPU/geometry work</div>
          </div>
        </div>`;
    }

    if (diag.layout === "layout-protocol") {
      return `
        <div class="diag-canvas protocol-flow">
          <div class="protocol-node">Parent RenderBox</div>
          <div class="protocol-arrows">
            <div class="protocol-step">
              <span class="step-dir">1. Parent → Child</span>
              ${renderSlotBox(s["lp-1"])}
            </div>
            <div class="protocol-step">
              <span class="step-dir">2. Child → Parent</span>
              ${renderSlotBox(s["lp-2"])}
            </div>
            <div class="protocol-step">
              <span class="step-dir">3. Final Placement</span>
              ${renderSlotBox(s["lp-3"])}
            </div>
          </div>
          <div class="protocol-node">Child RenderBox</div>
          <div class="protocol-subrow">
            ${renderSlotBox(s["lp-4"])}
            ${renderSlotBox(s["lp-5"])}
          </div>
        </div>`;
    }

    if (diag.layout === "lifecycle") {
      return `
        <div class="diag-canvas lifecycle-flow">
          ${diag.slots
            .map((sl, i) => {
              const arrow =
                i < diag.slots.length - 1
                  ? `<span class="flow-arrow">${diag.id === "diag-lifecycle" && i === 3 ? "↻" : "→"}</span>`
                  : "";
              return renderSlotBox(sl) + arrow;
            })
            .join("")}
        </div>`;
    }

    if (diag.layout === "event-loop") {
      return `
        <div class="diag-canvas event-loop-flow">
          <div class="el-box">
            <div class="el-title">Isolate Memory</div>
            ${renderSlotBox(s["el-1"])}
          </div>
          <div class="el-box">
            <div class="el-title">Execution Priority Order</div>
            <div class="el-priority">
              ${renderSlotBox(s["el-2"])}
              <span class="flow-arrow">→</span>
              ${renderSlotBox(s["el-3"])}
              <span class="flow-arrow">→</span>
              ${renderSlotBox(s["el-4"])}
            </div>
          </div>
          <div class="el-box">
            <div class="el-title">Heavy CPU (>16ms)</div>
            ${renderSlotBox(s["el-5"])}
          </div>
        </div>`;
    }

    // inherited
    return `
      <div class="diag-canvas inherited-flow">
        <div class="iw-top">${renderSlotBox(s["iw-1"])}</div>
        <div class="diag-arrow">↑ O(1) lookup via BuildContext</div>
        <div class="iw-mid">
          ${renderSlotBox(s["iw-2"])}
          ${renderSlotBox(s["iw-4"])}
        </div>
        <div class="diag-arrow">Triggers dependent rebuilds when:</div>
        <div class="iw-bot">${renderSlotBox(s["iw-3"])}</div>
      </div>`;
  }

  function renderDiagramView() {
    const selector = document.getElementById("diagram-selector");
    selector.innerHTML = DATA.diagrams
      .map((d) => {
        const done = state.completedDiagrams[d.id];
        return `
          <button class="diag-tab ${d.id === diagState.activeId ? "active" : ""}" data-diag-id="${d.id}">
            ${done ? "✓ " : ""}${d.title}
          </button>`;
      })
      .join("");

    selector.querySelectorAll(".diag-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        diagState.activeId = btn.dataset.diagId;
        diagState.filled = {};
        diagState.activeSlotId = null;
        diagState.checked = false;
        diagState.showHint = null;
        renderDiagramView();
      });
    });

    const diag = getActiveDiagram();
    if (!diagState.activeSlotId) {
      const firstEmpty = diag.slots.find((sl) => !diagState.filled[sl.id]);
      diagState.activeSlotId = firstEmpty ? firstEmpty.id : diag.slots[0].id;
    }

    const usedValues = new Set(Object.values(diagState.filled));
    const allChips = seededShuffle(
      [...diag.slots.map((s) => s.answer), ...diag.distractors],
      diag.id
    );

    const correctCount = diag.slots.filter(
      (sl) => diagState.filled[sl.id] === sl.answer
    ).length;
    const allCorrect = diagState.checked && correctCount === diag.slots.length;

    const ws = document.getElementById("diagram-workspace");
    ws.innerHTML = `
      <div class="diag-card">
        <div class="diag-header">
          <div>
            <h3>${diag.title}</h3>
            <p class="muted">${formatInlineCode(diag.subtitle)}</p>
          </div>
          <div class="diag-controls">
            ${
              window.ACADEMY_EXTRA?.docsByTrack[diag.track]
                ? `<a class="btn btn-secondary btn-sm" href="${window.ACADEMY_EXTRA.docsByTrack[diag.track].url}" target="_blank" rel="noopener">📘 Docs ↗</a>`
                : ""
            }
            <button class="btn btn-secondary btn-sm" id="btn-diag-hint">💡 Hint</button>
            <button class="btn btn-secondary btn-sm" id="btn-diag-reset">↺ Reset</button>
            <button class="btn btn-primary btn-sm" id="btn-diag-check">Check Diagram</button>
          </div>
        </div>

        ${
          diagState.showHint
            ? `<div class="hint-banner"><strong>Hint for ${escapeHtml(diagState.showHint.label)}:</strong> ${formatInlineCode(diagState.showHint.hint)}</div>`
            : ""
        }

        ${buildDiagramCanvas(diag)}

        <div class="chip-bank-wrap">
          <div class="chip-bank-label">Concept Chips (click a chip to place it in the highlighted slot):</div>
          <div class="chip-bank">
            ${allChips
              .map((chip) => {
                const used = usedValues.has(chip);
                return `
                  <button class="concept-chip ${used ? "used" : ""}" data-chip="${escapeHtml(chip)}" ${used ? "disabled" : ""}>
                    ${escapeHtml(chip)}
                  </button>`;
              })
              .join("")}
          </div>
        </div>

        ${
          diagState.checked
            ? `
          <div class="meaning-box ${allCorrect ? "is-correct" : "is-wrong"}">
            <div class="meaning-title">
              ${
                allCorrect
                  ? `🎉 ${correctCount} / ${diag.slots.length} — Diagram Mastered! (+40 XP)`
                  : `🔍 ${correctCount} / ${diag.slots.length} Slots Correct — click any ✕ slot to clear & swap.`
              }
            </div>
            <p>${formatInlineCode(diag.explanation)}</p>
          </div>`
            : ""
        }
      </div>
    `;

    ws.querySelectorAll(".diag-slot").forEach((btn) => {
      btn.addEventListener("click", () => {
        const sid = btn.dataset.slotId;
        if (diagState.filled[sid] && diagState.activeSlotId === sid) {
          delete diagState.filled[sid];
          diagState.checked = false;
        } else {
          diagState.activeSlotId = sid;
        }
        renderDiagramView();
      });
    });

    ws.querySelectorAll(".concept-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetSlot =
          diagState.activeSlotId ||
          diag.slots.find((sl) => !diagState.filled[sl.id])?.id;
        if (!targetSlot) return;
        diagState.filled[targetSlot] = btn.dataset.chip;
        diagState.checked = false;
        const nextEmpty = diag.slots.find((sl) => !diagState.filled[sl.id]);
        diagState.activeSlotId = nextEmpty ? nextEmpty.id : targetSlot;
        renderDiagramView();
      });
    });

    document.getElementById("btn-diag-reset").addEventListener("click", () => {
      diagState.filled = {};
      diagState.checked = false;
      diagState.showHint = null;
      diagState.activeSlotId = diag.slots[0].id;
      renderDiagramView();
    });

    document.getElementById("btn-diag-hint").addEventListener("click", () => {
      const target =
        diag.slots.find((sl) => sl.id === diagState.activeSlotId) || diag.slots[0];
      diagState.showHint = target;
      renderDiagramView();
    });

    document.getElementById("btn-diag-check").addEventListener("click", () => {
      diagState.checked = true;
      const ok = diag.slots.every((sl) => diagState.filled[sl.id] === sl.answer);
      if (ok && !state.completedDiagrams[diag.id]) {
        state.completedDiagrams[diag.id] = true;
        state.daily.diagramsDone += 1;
        awardXp(40);
      }
      renderDiagramView();
    });
  }

  // ---------------------------------------------------------------------------
  // Daily Games Hub
  // ---------------------------------------------------------------------------
  let activeGame = "sprint";

  // Game 1: Daily 5 Sprint state
  let sprintState = {
    started: false,
    finished: false,
    items: [],
    idx: 0,
    combo: 1,
    score: 0,
    results: [], // '🟩' | '🟥'
    lastWhy: null,
  };

  // Game 2: Widget Tree Builder state
  let treeGameState = {
    puzzleIdx: 0,
    slots: {},
    checked: false,
  };

  // Game 3: Type Match state
  let matchState = {
    setIdx: 0,
    selectedTerm: null,
    matched: [], // [term]
    wrongPair: false,
    mistakes: 0,
  };

  // Game 4: Constraint Crisis state
  let crisisState = {
    idx: 0,
    chosenIdx: null,
  };

  function renderGameView() {
    document.querySelectorAll(".game-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.game === activeGame);
    });

    const stage = document.getElementById("game-stage");
    if (activeGame === "sprint") renderSprintGame(stage);
    if (activeGame === "tree") renderTreeGame(stage);
    if (activeGame === "match") renderMatchGame(stage);
    if (activeGame === "crisis") renderCrisisGame(stage);
  }

  // --- Game 1: Daily 5 Speed Sprint ---
  function startSprint(endless = false) {
    const seed = endless ? String(Date.now()) : getTodayKey();
    sprintState = {
      started: true,
      finished: false,
      items: seededShuffle(DATA.games.sprintBank, seed).slice(0, 5),
      idx: 0,
      combo: 1,
      score: 0,
      results: [],
      lastWhy: null,
    };
    renderGameView();
  }

  function renderSprintGame(stage) {
    if (!sprintState.started && !sprintState.finished) {
      const doneToday = state.daily.sprintResult;
      stage.innerHTML = `
        <div class="game-card center-card">
          <div class="game-badge">DAILY 5 SPEED SPRINT</div>
          <h3>5 Rapid-Fire Flutter &amp; Dart Truths</h3>
          <p class="muted">Build combos (x1 → x5) by spotting true vs myth statements. New daily set every midnight!</p>
          ${
            doneToday
              ? `<div class="daily-done-box">
                   <div>Today's Result: <strong>${doneToday.score} pts</strong></div>
                   <div class="emoji-grid">${doneToday.grid}</div>
                 </div>`
              : ""
          }
          <div class="hero-actions" style="justify-content:center; margin-top:16px;">
            <button class="btn btn-primary" id="btn-start-daily-sprint">
              ${doneToday ? "Replay Today's 5" : "Play Today's Daily 5"}
            </button>
            <button class="btn btn-secondary" id="btn-start-endless-sprint">
              🎲 Practice Random 5
            </button>
          </div>
        </div>`;
      document
        .getElementById("btn-start-daily-sprint")
        .addEventListener("click", () => startSprint(false));
      document
        .getElementById("btn-start-endless-sprint")
        .addEventListener("click", () => startSprint(true));
      return;
    }

    if (sprintState.finished) {
      const grid = sprintState.results.join("");
      const correctCount = sprintState.results.filter((r) => r === "🟩").length;
      stage.innerHTML = `
        <div class="game-card center-card">
          <div class="game-badge">SPRINT COMPLETE</div>
          <h3>${correctCount} / 5 Correct • ${sprintState.score} pts</h3>
          <div class="emoji-grid">${grid}</div>
          <p class="muted">Shareable Daily Grid copied-ready: <code>DartPulse ${getTodayKey()} ${grid}</code></p>
          <div class="hero-actions" style="justify-content:center; margin-top:16px;">
            <button class="btn btn-primary" id="btn-replay-sprint">Play Another Random 5</button>
          </div>
        </div>`;
      document
        .getElementById("btn-replay-sprint")
        .addEventListener("click", () => startSprint(true));
      return;
    }

    const item = sprintState.items[sprintState.idx];
    stage.innerHTML = `
      <div class="game-card">
        <div class="quiz-meta-row">
          <span class="badge badge-type">Statement ${sprintState.idx + 1} / 5</span>
          <span class="badge badge-ok">Combo x${sprintState.combo} • ${sprintState.score} pts</span>
        </div>
        <h3 class="sprint-statement">${formatInlineCode(item.statement)}</h3>

        ${
          sprintState.lastWhy
            ? `
          <div class="meaning-box ${sprintState.lastWhy.ok ? "is-correct" : "is-wrong"}">
            <div class="meaning-title">${sprintState.lastWhy.ok ? "✅ Correct!" : "❌ Myth / Trap!"}</div>
            <p>${formatInlineCode(sprintState.lastWhy.text)}</p>
          </div>
          <div class="quiz-actions">
            <button class="btn btn-primary" id="btn-sprint-next">
              ${sprintState.idx + 1 < 5 ? "Next →" : "See Final Score"}
            </button>
          </div>
        `
            : `
          <div class="tf-buttons">
            <button class="btn btn-tf btn-true" id="btn-sprint-true">✓ TRUE</button>
            <button class="btn btn-tf btn-false" id="btn-sprint-false">✕ FALSE</button>
          </div>`
        }
      </div>`;

    if (!sprintState.lastWhy) {
      const answerSprint = (guess) => {
        const ok = guess === item.isTrue;
        if (ok) {
          sprintState.score += 10 * sprintState.combo;
          sprintState.combo += 1;
          sprintState.results.push("🟩");
        } else {
          sprintState.combo = 1;
          sprintState.results.push("🟥");
        }
        sprintState.lastWhy = { ok, text: item.why };
        renderGameView();
      };
      document
        .getElementById("btn-sprint-true")
        .addEventListener("click", () => answerSprint(true));
      document
        .getElementById("btn-sprint-false")
        .addEventListener("click", () => answerSprint(false));
    } else {
      document
        .getElementById("btn-sprint-next")
        .addEventListener("click", () => {
          if (sprintState.idx + 1 < 5) {
            sprintState.idx += 1;
            sprintState.lastWhy = null;
          } else {
            sprintState.finished = true;
            state.daily.gamesDone += 1;
            state.daily.sprintResult = {
              score: sprintState.score,
              grid: sprintState.results.join(""),
            };
            awardXp(30);
          }
          renderGameView();
        });
    }
  }

  // --- Game 2: Widget Tree Builder ---
  function renderTreeGame(stage) {
    const puzzle = DATA.games.treePuzzles[treeGameState.puzzleIdx];
    const used = new Set(Object.values(treeGameState.slots));
    const allOk =
      treeGameState.checked &&
      puzzle.slots.every((s) => treeGameState.slots[s.id] === s.answer);

    stage.innerHTML = `
      <div class="game-card">
        <div class="quiz-meta-row">
          <span class="badge badge-type">Puzzle ${treeGameState.puzzleIdx + 1} / ${DATA.games.treePuzzles.length}</span>
          <button class="btn btn-secondary btn-sm" id="btn-next-tree-puzzle">Switch Puzzle →</button>
        </div>
        <h3>🌳 ${puzzle.title}</h3>
        <p class="muted">${formatInlineCode(puzzle.goal)}</p>

        <div class="tree-builder-slots">
          ${puzzle.slots
            .map((sl) => {
              const val = treeGameState.slots[sl.id];
              let cls = "tree-slot";
              if (treeGameState.checked) {
                cls += val === sl.answer ? " slot-correct" : " slot-wrong";
              }
              return `
                <div class="tree-row" style="margin-left:${sl.indent * 28}px">
                  <span class="tree-branch">${sl.indent > 0 ? "└─" : ""}</span>
                  <button class="${cls}" data-tslot="${sl.id}">
                    <span class="slot-label">${sl.label}</span>
                    <strong>${val || "Select widget…"}</strong>
                  </button>
                </div>`;
            })
            .join("")}
        </div>

        <div class="chip-bank">
          ${puzzle.choices
            .map(
              (c) => `
            <button class="concept-chip ${used.has(c) ? "used" : ""}" data-tchoice="${c}" ${used.has(c) ? "disabled" : ""}>
              ${c}
            </button>`
            )
            .join("")}
        </div>

        <div class="quiz-actions" style="margin-top:16px; gap:10px;">
          <button class="btn btn-secondary btn-sm" id="btn-tree-reset">↺ Reset</button>
          <button class="btn btn-primary btn-sm" id="btn-tree-check">Build Tree</button>
        </div>

        ${
          treeGameState.checked
            ? `
          <div class="meaning-box ${allOk ? "is-correct" : "is-wrong"}">
            <div class="meaning-title">${allOk ? "✅ Clean Widget Tree! (+30 XP)" : "❌ Check your hierarchy"}</div>
            <p>${formatInlineCode(puzzle.explanation)}</p>
          </div>`
            : ""
        }
      </div>`;

    stage.querySelectorAll("[data-tslot]").forEach((btn) => {
      btn.addEventListener("click", () => {
        delete treeGameState.slots[btn.dataset.tslot];
        treeGameState.checked = false;
        renderGameView();
      });
    });

    stage.querySelectorAll("[data-tchoice]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const empty = puzzle.slots.find((s) => !treeGameState.slots[s.id]);
        if (!empty) return;
        treeGameState.slots[empty.id] = btn.dataset.tchoice;
        treeGameState.checked = false;
        renderGameView();
      });
    });

    document.getElementById("btn-tree-reset").addEventListener("click", () => {
      treeGameState.slots = {};
      treeGameState.checked = false;
      renderGameView();
    });

    document.getElementById("btn-tree-check").addEventListener("click", () => {
      treeGameState.checked = true;
      if (puzzle.slots.every((s) => treeGameState.slots[s.id] === s.answer)) {
        state.daily.gamesDone += 1;
        awardXp(30);
      }
      renderGameView();
    });

    document
      .getElementById("btn-next-tree-puzzle")
      .addEventListener("click", () => {
        treeGameState.puzzleIdx =
          (treeGameState.puzzleIdx + 1) % DATA.games.treePuzzles.length;
        treeGameState.slots = {};
        treeGameState.checked = false;
        renderGameView();
      });
  }

  // --- Game 3: Type & Null-Safety Match ---
  function renderMatchGame(stage) {
    const set = DATA.games.matchSets[matchState.setIdx];
    const meanings = seededShuffle(set.pairs, set.id + "-meanings");
    const allDone = matchState.matched.length === set.pairs.length;

    stage.innerHTML = `
      <div class="game-card">
        <div class="quiz-meta-row">
          <span class="badge badge-type">${set.title}</span>
          <div style="display:flex; gap:8px; align-items:center;">
            <span class="muted">Mistakes: ${matchState.mistakes}</span>
            <button class="btn btn-secondary btn-sm" id="btn-switch-match">Switch Set →</button>
          </div>
        </div>
        <h3>🔗 Click a Dart/Flutter term, then its exact meaning</h3>

        <div class="match-columns">
          <div class="match-col">
            ${set.pairs
              .map((p) => {
                const isMatched = matchState.matched.includes(p.term);
                const isSelected = matchState.selectedTerm === p.term;
                return `
                  <button class="match-btn ${isMatched ? "matched" : ""} ${isSelected ? "selected" : ""}"
                          data-mterm="${escapeHtml(p.term)}" ${isMatched ? "disabled" : ""}>
                    <code>${escapeHtml(p.term)}</code>
                  </button>`;
              })
              .join("")}
          </div>
          <div class="match-col">
            ${meanings
              .map((p) => {
                const isMatched = matchState.matched.includes(p.term);
                return `
                  <button class="match-btn ${isMatched ? "matched" : ""}"
                          data-mmeaning="${escapeHtml(p.term)}" ${isMatched ? "disabled" : ""}>
                    ${escapeHtml(p.meaning)}
                  </button>`;
              })
              .join("")}
          </div>
        </div>

        ${
          allDone
            ? `<div class="meaning-box is-correct" style="margin-top:16px;">
                 <div class="meaning-title">🎉 All Pairs Matched! (+25 XP)</div>
                 <p>Zero-hesitation recognition of Dart &amp; Flutter primitives speeds up reading any codebase.</p>
               </div>`
            : ""
        }
      </div>`;

    stage.querySelectorAll("[data-mterm]").forEach((btn) => {
      btn.addEventListener("click", () => {
        matchState.selectedTerm = btn.dataset.mterm;
        renderGameView();
      });
    });

    stage.querySelectorAll("[data-mmeaning]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!matchState.selectedTerm) return;
        if (matchState.selectedTerm === btn.dataset.mmeaning) {
          matchState.matched.push(matchState.selectedTerm);
          matchState.selectedTerm = null;
          if (matchState.matched.length === set.pairs.length) {
            state.daily.gamesDone += 1;
            awardXp(25);
          }
        } else {
          matchState.mistakes += 1;
          matchState.selectedTerm = null;
        }
        renderGameView();
      });
    });

    document.getElementById("btn-switch-match").addEventListener("click", () => {
      matchState.setIdx = (matchState.setIdx + 1) % DATA.games.matchSets.length;
      matchState.selectedTerm = null;
      matchState.matched = [];
      matchState.mistakes = 0;
      renderGameView();
    });
  }

  // --- Game 4: Constraint Crisis (Layout Debugger) ---
  function renderCrisisGame(stage) {
    const sc = DATA.games.crisisScenarios[crisisState.idx];
    const chosen =
      crisisState.chosenIdx !== null ? sc.options[crisisState.chosenIdx] : null;
    const isFixed = chosen?.correct === true;

    stage.innerHTML = `
      <div class="game-card">
        <div class="quiz-meta-row">
          <span class="badge badge-type">Crisis ${crisisState.idx + 1} / ${DATA.games.crisisScenarios.length}</span>
          <button class="btn btn-secondary btn-sm" id="btn-next-crisis">Next Crisis →</button>
        </div>
        <h3>🚨 ${sc.title}</h3>

        <div class="crisis-grid">
          <div>
            <pre class="code-block"><code>${escapeHtml(sc.brokenCode)}</code></pre>
            <div class="options-list" style="margin-top:14px;">
              ${sc.options
                .map((opt, i) => {
                  let cls = "option-btn";
                  if (crisisState.chosenIdx === i) {
                    cls += opt.correct ? " correct" : " wrong";
                  }
                  return `
                    <button class="${cls}" data-copt="${i}">
                      <span class="opt-key">${i + 1}</span>
                      <span class="opt-text">${formatInlineCode(opt.label)}</span>
                    </button>`;
                })
                .join("")}
            </div>
          </div>

          <div class="phone-preview ${isFixed ? "phone-fixed" : "phone-broken"}">
            <div class="phone-notch"></div>
            <div class="phone-screen">
              ${
                isFixed
                  ? `<div class="sim-ok">
                       <div class="sim-badge">✓ 60 FPS CLEAN LAYOUT</div>
                       <div class="sim-card">Constraints bounded!<br/>Zero overflow.</div>
                     </div>`
                  : `<div class="sim-error">
                       <div class="hazard-stripe">OVERFLOW / UNBOUNDED</div>
                       <p>${escapeHtml(sc.symptom)}</p>
                     </div>`
              }
            </div>
          </div>
        </div>

        ${
          chosen
            ? `<div class="meaning-box ${chosen.correct ? "is-correct" : "is-wrong"}" style="margin-top:16px;">
                 <div class="meaning-title">${chosen.correct ? "✅ Layout Fixed! (+25 XP)" : "❌ Still Broken"}</div>
                 <p>${formatInlineCode(chosen.feedback)}</p>
               </div>`
            : ""
        }
      </div>`;

    stage.querySelectorAll("[data-copt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const i = Number(btn.dataset.copt);
        crisisState.chosenIdx = i;
        if (sc.options[i].correct) {
          state.daily.gamesDone += 1;
          awardXp(25);
        }
        renderGameView();
      });
    });

    document.getElementById("btn-next-crisis").addEventListener("click", () => {
      crisisState.idx =
        (crisisState.idx + 1) % DATA.games.crisisScenarios.length;
      crisisState.chosenIdx = null;
      renderGameView();
    });
  }

  // ---------------------------------------------------------------------------
  // Concept Atlas
  // ---------------------------------------------------------------------------
  function renderAtlas() {
    const el = document.getElementById("atlas-grid");
    el.innerHTML = DATA.atlas
      .map((card) => {
        const track = DATA.tracks.find((t) => t.id === card.track);
        return `
          <div class="atlas-card">
            <span class="badge" style="border-color:${track.color}; color:${track.color}">
              ${track.icon} ${track.name}
            </span>
            <h3>${card.title}</h3>
            <p>${formatInlineCode(card.summary)}</p>
            ${
              window.ACADEMY_EXTRA?.docsByTrack[card.track]
                ? `<div class="story-box">
                     <strong>📖 Story:</strong> ${formatInlineCode(window.ACADEMY_EXTRA.docsByTrack[card.track].story)}
                   </div>
                   <div class="legend-box">
                     <strong>🌟 ${escapeHtml(window.ACADEMY_EXTRA.docsByTrack[card.track].legend)}</strong>
                   </div>
                   ${
                     window.ACADEMY_EXTRA.docsByTrack[card.track].rhyme
                       ? `<div class="rhyme-box"><strong>🎵 Rhyme:</strong> ${escapeHtml(window.ACADEMY_EXTRA.docsByTrack[card.track].rhyme)}</div>`
                       : ""
                   }`
                : ""
            }
            <pre class="code-block"><code>${escapeHtml(card.snippet)}</code></pre>
            ${
              window.ACADEMY_EXTRA?.docsByTrack[card.track]
                ? `<a class="doc-link" href="${window.ACADEMY_EXTRA.docsByTrack[card.track].url}" target="_blank" rel="noopener">
                     📘 Official Docs: ${escapeHtml(window.ACADEMY_EXTRA.docsByTrack[card.track].label)} ↗
                   </a>`
                : ""
            }
          </div>`;
      })
      .join("");
  }

  // ---------------------------------------------------------------------------
  // Code Lab: Match Comments to Code & Add Comments to Code
  // ---------------------------------------------------------------------------
  let codeLabState = {
    challengeIdx: 0,
    mode: "match", // 'match' | 'write'
    selectedLineIdx: null,
    matchedLines: {}, // { [lineIdx]: commentText }
    checked: false,
    userComments: {}, // { [lineIdx]: string }
    revealedWrite: false,
  };

  function renderCodeLab() {
    const extra = window.ACADEMY_EXTRA;
    if (!extra) return;
    const challenges = extra.codeChallenges;
    const ch = challenges[codeLabState.challengeIdx];

    const sel = document.getElementById("codelab-stage-selector");
    sel.innerHTML = challenges
      .map(
        (c, i) => `
      <button class="diag-tab ${i === codeLabState.challengeIdx ? "active" : ""}" data-cl-idx="${i}">
        ${escapeHtml(c.stage)}
      </button>`
      )
      .join("");

    sel.querySelectorAll("[data-cl-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        codeLabState.challengeIdx = Number(btn.dataset.clIdx);
        codeLabState.selectedLineIdx = null;
        codeLabState.matchedLines = {};
        codeLabState.checked = false;
        codeLabState.userComments = {};
        codeLabState.revealedWrite = false;
        renderCodeLab();
      });
    });

    const stage = document.getElementById("codelab-stage");
    const shuffledComments = seededShuffle(
      ch.lines.map((l) => l.comment),
      ch.id + "-comments"
    );
    const usedComments = new Set(Object.values(codeLabState.matchedLines));
    const allMatchedOk =
      codeLabState.checked &&
      ch.lines.every((l, i) => codeLabState.matchedLines[i] === l.comment);

    stage.innerHTML = `
      <div class="quiz-card">
        <div class="quiz-meta-row">
          <div>
            <span class="badge badge-type">${escapeHtml(ch.stage)}</span>
            <h3 style="margin:8px 0 4px;">${escapeHtml(ch.title)}</h3>
          </div>
          <div class="diag-controls">
            <button class="btn btn-sm ${codeLabState.mode === "match" ? "btn-primary" : "btn-secondary"}" id="btn-cl-match">
              🔗 Match Comments
            </button>
            <button class="btn btn-sm ${codeLabState.mode === "write" ? "btn-primary" : "btn-secondary"}" id="btn-cl-write">
              ✍️ Add Your Comments
            </button>
            <a class="btn btn-secondary btn-sm" href="${ch.docUrl}" target="_blank" rel="noopener">📘 Docs ↗</a>
          </div>
        </div>

        ${
          codeLabState.mode === "match"
            ? `
          <p class="muted">1. Click a code line below. 2. Click the matching <code>// comment</code> from the bank.</p>
          <div class="codelab-lines">
            ${ch.lines
              .map((l, i) => {
                const assigned = codeLabState.matchedLines[i];
                const isSel = codeLabState.selectedLineIdx === i;
                let cls = "codelab-line";
                if (isSel) cls += " active-slot";
                if (codeLabState.checked) {
                  cls += assigned === l.comment ? " slot-correct" : " slot-wrong";
                }
                return `
                  <button class="${cls}" data-cl-line="${i}">
                    <pre><code>${escapeHtml(l.code)}</code></pre>
                    <span class="cl-comment-slot">${assigned ? "// " + escapeHtml(assigned) : "// Click to assign comment…"}</span>
                  </button>`;
              })
              .join("")}
          </div>

          <div class="chip-bank" style="margin-top:14px;">
            ${shuffledComments
              .map((c) => {
                const used = usedComments.has(c);
                return `
                  <button class="concept-chip ${used ? "used" : ""}" data-cl-chip="${escapeHtml(c)}" ${used ? "disabled" : ""}>
                    // ${escapeHtml(c)}
                  </button>`;
              })
              .join("")}
          </div>

          <div class="quiz-actions" style="gap:10px;">
            <button class="btn btn-secondary btn-sm" id="btn-cl-reset">↺ Reset</button>
            <button class="btn btn-primary btn-sm" id="btn-cl-check">Check Comments</button>
          </div>

          ${
            codeLabState.checked
              ? `<div class="meaning-box ${allMatchedOk ? "is-correct" : "is-wrong"}">
                   <div class="meaning-title">${allMatchedOk ? "✅ Every line explained! (+25 XP)" : "❌ Some comments don't match yet — click a line to reassign."}</div>
                 </div>`
              : ""
          }
        `
            : `
          <p class="muted">Explain what each line does in your own words (like you're walking an interviewer through it), then reveal the model comments.</p>
          <div class="codelab-lines">
            ${ch.lines
              .map(
                (l, i) => `
              <div class="codelab-write-row">
                <pre class="code-block" style="margin:0;"><code>${escapeHtml(l.code)}</code></pre>
                <input type="text" class="comment-input" data-cl-input="${i}"
                       placeholder="// Explain what this line does..."
                       value="${escapeHtml(codeLabState.userComments[i] || "")}" />
                ${
                  codeLabState.revealedWrite
                    ? `<div class="model-comment">✅ Model: <code>// ${escapeHtml(l.comment)}</code></div>`
                    : ""
                }
              </div>`
              )
              .join("")}
          </div>
          <div class="quiz-actions">
            <button class="btn btn-primary btn-sm" id="btn-cl-reveal">Reveal Model Comments (+15 XP)</button>
          </div>
        `
        }
      </div>`;

    document.getElementById("btn-cl-match").addEventListener("click", () => {
      codeLabState.mode = "match";
      renderCodeLab();
    });
    document.getElementById("btn-cl-write").addEventListener("click", () => {
      codeLabState.mode = "write";
      renderCodeLab();
    });

    if (codeLabState.mode === "match") {
      stage.querySelectorAll("[data-cl-line]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.dataset.clLine);
          if (codeLabState.matchedLines[idx] && codeLabState.selectedLineIdx === idx) {
            delete codeLabState.matchedLines[idx];
            codeLabState.checked = false;
          } else {
            codeLabState.selectedLineIdx = idx;
          }
          renderCodeLab();
        });
      });

      stage.querySelectorAll("[data-cl-chip]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const target =
            codeLabState.selectedLineIdx !== null
              ? codeLabState.selectedLineIdx
              : ch.lines.findIndex((_, i) => !codeLabState.matchedLines[i]);
          if (target < 0) return;
          codeLabState.matchedLines[target] = btn.dataset.clChip;
          codeLabState.checked = false;
          const next = ch.lines.findIndex((_, i) => !codeLabState.matchedLines[i]);
          codeLabState.selectedLineIdx = next >= 0 ? next : target;
          renderCodeLab();
        });
      });

      document.getElementById("btn-cl-reset").addEventListener("click", () => {
        codeLabState.matchedLines = {};
        codeLabState.checked = false;
        codeLabState.selectedLineIdx = 0;
        renderCodeLab();
      });

      document.getElementById("btn-cl-check").addEventListener("click", () => {
        codeLabState.checked = true;
        if (ch.lines.every((l, i) => codeLabState.matchedLines[i] === l.comment)) {
          awardXp(25);
        }
        renderCodeLab();
      });
    } else {
      stage.querySelectorAll("[data-cl-input]").forEach((inp) => {
        inp.addEventListener("input", (e) => {
          codeLabState.userComments[Number(e.target.dataset.clInput)] = e.target.value;
        });
      });
      document.getElementById("btn-cl-reveal").addEventListener("click", () => {
        if (!codeLabState.revealedWrite) awardXp(15);
        codeLabState.revealedWrite = true;
        renderCodeLab();
      });
    }
  }

  // ---------------------------------------------------------------------------
  // Interview & Portfolio Projects View
  // ---------------------------------------------------------------------------
  let interviewState = {
    idx: 0,
    selected: null,
    submitted: false,
  };

  function renderInterviewView() {
    const extra = window.ACADEMY_EXTRA;
    if (!extra) return;
    const pq = extra.portfolioQuizzes[interviewState.idx];
    const stage = document.getElementById("interview-stage");

    stage.innerHTML = `
      <div class="quiz-card" style="margin-bottom:22px;">
        <div class="quiz-meta-row">
          <span class="badge badge-type">Portfolio Project ${interviewState.idx + 1} / ${extra.portfolioQuizzes.length}</span>
          <a class="doc-link" href="${pq.url}" target="_blank" rel="noopener">🌐 starchild13.github.io/portfolio ↗</a>
        </div>
        <div class="eyebrow" style="margin-bottom:6px;">${escapeHtml(pq.project)}</div>
        <h3 class="quiz-prompt">${formatInlineCode(pq.prompt)}</h3>
        <div class="options-list">
          ${pq.options
            .map((opt, i) => {
              let cls = "option-btn";
              if (interviewState.submitted) {
                if (i === pq.answer) cls += " correct";
                else if (i === interviewState.selected) cls += " wrong";
              }
              return `
                <button class="${cls}" data-pq-opt="${i}" ${interviewState.submitted ? "disabled" : ""}>
                  <span class="opt-key">${i + 1}</span>
                  <span class="opt-text">${formatInlineCode(opt)}</span>
                </button>`;
            })
            .join("")}
        </div>
        ${
          interviewState.submitted
            ? `
          <div class="meaning-box ${interviewState.selected === pq.answer ? "is-correct" : "is-wrong"}">
            <div class="meaning-title">${interviewState.selected === pq.answer ? "✅ Interview-Ready Answer! (+25 XP)" : "❌ Review this talking point:"}</div>
            <p>${formatInlineCode(pq.meaning)}</p>
          </div>
          <div class="quiz-actions">
            <button class="btn btn-primary btn-sm" id="btn-next-pq">Next Project Question →</button>
          </div>`
            : ""
        }
      </div>

      <div class="section-header">
        <h2>Post-Interview: First 90 Days Production Exercises</h2>
        <span class="muted">Keep sharpening these after you land the offer</span>
      </div>
      <div class="atlas-grid">
        ${extra.postInterview
          .map(
            (ex) => `
          <div class="atlas-card">
            <span class="badge badge-ok">${escapeHtml(ex.tag)}</span>
            <h3>${escapeHtml(ex.title)}</h3>
            <p>${formatInlineCode(ex.summary)}</p>
            <a class="doc-link" href="${ex.docUrl}" target="_blank" rel="noopener">📘 Official Flutter Guide ↗</a>
          </div>`
          )
          .join("")}
      </div>
    `;

    stage.querySelectorAll("[data-pq-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        interviewState.selected = Number(btn.dataset.pqOpt);
        interviewState.submitted = true;
        if (interviewState.selected === pq.answer) awardXp(25);
        renderInterviewView();
      });
    });

    const nextPq = document.getElementById("btn-next-pq");
    if (nextPq) {
      nextPq.addEventListener("click", () => {
        interviewState.idx =
          (interviewState.idx + 1) % extra.portfolioQuizzes.length;
        interviewState.selected = null;
        interviewState.submitted = false;
        renderInterviewView();
      });
    }
  }

  // ---------------------------------------------------------------------------
  // Rhyme Learning Centre
  // ---------------------------------------------------------------------------
  let rhymeState = {
    stage: "all",
    recallMode: false,
    revealed: {},
  };

  function renderRhymesCentre() {
    const extra = window.ACADEMY_EXTRA;
    if (!extra) return;

    const sel = document.getElementById("rhyme-stage-filter");
    if (sel.options.length === 1) {
      DATA.tracks.forEach((t) => {
        const opt = document.createElement("option");
        opt.value = t.id;
        opt.textContent = `${t.icon} ${t.name}`;
        sel.appendChild(opt);
      });
      sel.addEventListener("change", (e) => {
        rhymeState.stage = e.target.value;
        renderRhymesCentre();
      });
      document
        .getElementById("btn-rhyme-recall")
        .addEventListener("click", () => {
          rhymeState.recallMode = !rhymeState.recallMode;
          rhymeState.revealed = {};
          renderRhymesCentre();
        });
    }

    document
      .getElementById("btn-rhyme-recall")
      .classList.toggle("active-pill", rhymeState.recallMode);

    const tracks =
      rhymeState.stage === "all"
        ? DATA.tracks
        : DATA.tracks.filter((t) => t.id === rhymeState.stage);

    const inDepth = (extra.inDepthRhymes || []).filter(
      (r) => rhymeState.stage === "all" || r.stage === rhymeState.stage
    );

    const inDepthHtml = inDepth
      .map((item) => {
        const track = DATA.tracks.find((t) => t.id === item.stage);
        const parts = item.rhyme.split(/[;—]/);
        const isHidden =
          rhymeState.recallMode && !rhymeState.revealed[item.id] && parts.length > 1;
        const displayRhyme = isHidden
          ? `${parts[0].trim()}… (click Reveal)`
          : item.rhyme;

        return `
          <div class="atlas-card">
            <span class="badge" style="border-color:${track.color}; color:${track.color}">
              ${track.icon} ${escapeHtml(item.concept)}
            </span>
            <div class="rhyme-box" style="font-size:0.95rem; line-height:1.5; margin-top:12px;">
              <strong>🎵</strong> ${escapeHtml(displayRhyme)}
            </div>
            ${
              isHidden
                ? `<button class="btn btn-secondary btn-sm" data-rhyme-reveal="${item.id}">👁️ Reveal Second Half</button>`
                : ""
            }
            <p style="margin-top:8px;">${formatInlineCode(item.meaning)}</p>
            <pre class="code-block" style="margin-bottom:0;"><code>${escapeHtml(item.code)}</code></pre>
          </div>`;
      })
      .join("");

    const grid = document.getElementById("rhymes-grid");
    grid.innerHTML = inDepthHtml + tracks
      .map((t) => {
        const info = extra.docsByTrack[t.id];
        if (!info || !info.rhyme) return "";
        const parts = info.rhyme.split(/[;—]/);
        const isHidden =
          rhymeState.recallMode && !rhymeState.revealed[t.id] && parts.length > 1;
        const displayRhyme = isHidden
          ? `${parts[0].trim()}… (click Reveal)`
          : info.rhyme;

        return `
          <div class="atlas-card">
            <span class="badge" style="border-color:${t.color}; color:${t.color}">
              ${t.icon} ${t.name}
            </span>
            <p style="margin-top:10px;">${escapeHtml(t.tagline)}</p>
            <div class="rhyme-box" style="font-size:0.95rem; line-height:1.5;">
              <strong>🎵</strong> ${escapeHtml(displayRhyme)}
            </div>
            ${
              isHidden
                ? `<button class="btn btn-secondary btn-sm" data-rhyme-reveal="${t.id}">👁️ Reveal Second Half</button>`
                : ""
            }
            <div class="story-box" style="margin-top:10px;">
              <strong>📖 Story:</strong> ${formatInlineCode(info.story)}
            </div>
            <a class="doc-link" href="${info.url}" target="_blank" rel="noopener">
              📘 ${escapeHtml(info.label)} ↗
            </a>
          </div>`;
      })
      .join("");

    grid.querySelectorAll("[data-rhyme-reveal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        rhymeState.revealed[btn.dataset.rhymeReveal] = true;
        renderRhymesCentre();
      });
    });
  }

  // ---------------------------------------------------------------------------
  // Visual Cartoon Book
  // ---------------------------------------------------------------------------
  let bookState = {
    chapterIdx: 0,
    selectedOpt: null,
    submitted: false,
  };

  function renderCartoonBook() {
    const chapters = window.CARTOON_BOOK || [];
    if (!chapters.length) return;
    const ch = chapters[bookState.chapterIdx];

    const sel = document.getElementById("book-chapter-selector");
    sel.innerHTML = chapters
      .map(
        (c, i) => `
      <button class="diag-tab ${i === bookState.chapterIdx ? "active" : ""}" data-book-ch="${i}">
        Ch ${c.chapter}: ${escapeHtml(c.title)}
      </button>`
      )
      .join("");

    sel.querySelectorAll("[data-book-ch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        bookState.chapterIdx = Number(btn.dataset.bookCh);
        bookState.selectedOpt = null;
        bookState.submitted = false;
        renderCartoonBook();
      });
    });

    const stage = document.getElementById("book-stage");
    stage.innerHTML = `
      <div class="comic-book-page" style="border-color:${ch.color};">
        <div class="quiz-meta-row">
          <span class="badge" style="border-color:${ch.color}; color:${ch.color}">
            CHAPTER ${ch.chapter} OF ${chapters.length}
          </span>
          <span class="muted">${escapeHtml(ch.subtitle)}</span>
        </div>
        <h2 style="margin:4px 0 14px;">${escapeHtml(ch.title)}</h2>

        <div class="comic-panel">
          ${ch.svg}
          <div class="speech-bubble">${escapeHtml(ch.bubble)}</div>
        </div>

        <p class="comic-story">${formatInlineCode(ch.story)}</p>

        <div class="chapter-quiz-box">
          <div class="eyebrow" style="margin-bottom:6px;">CHAPTER ${ch.chapter} MINI-QUIZ</div>
          <h4 style="margin:0 0 12px;">${formatInlineCode(ch.quiz.prompt)}</h4>
          <div class="options-list">
            ${ch.quiz.options
              .map((opt, i) => {
                let cls = "option-btn";
                if (bookState.submitted) {
                  if (i === ch.quiz.answer) cls += " correct";
                  else if (i === bookState.selectedOpt) cls += " wrong";
                }
                return `
                  <button class="${cls}" data-bq-opt="${i}" ${bookState.submitted ? "disabled" : ""}>
                    <span class="opt-key">${i + 1}</span>
                    <span class="opt-text">${formatInlineCode(opt)}</span>
                  </button>`;
              })
              .join("")}
          </div>
          ${
            bookState.submitted
              ? `<div class="meaning-box ${bookState.selectedOpt === ch.quiz.answer ? "is-correct" : "is-wrong"}">
                   <div class="meaning-title">${bookState.selectedOpt === ch.quiz.answer ? "✅ Chapter Cleared! (+20 XP)" : "❌ Almost!"}</div>
                   <p>${formatInlineCode(ch.quiz.why)}</p>
                 </div>`
              : ""
          }
        </div>

        <div class="quiz-actions" style="justify-content:space-between; margin-top:18px;">
          <button class="btn btn-secondary btn-sm" id="btn-book-prev" ${bookState.chapterIdx === 0 ? "disabled" : ""}>
            ← Prev Chapter
          </button>
          <button class="btn btn-primary btn-sm" id="btn-book-next" ${bookState.chapterIdx === chapters.length - 1 ? "disabled" : ""}>
            Next Chapter →
          </button>
        </div>
      </div>`;

    stage.querySelectorAll("[data-bq-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        bookState.selectedOpt = Number(btn.dataset.bqOpt);
        bookState.submitted = true;
        if (bookState.selectedOpt === ch.quiz.answer) awardXp(20);
        renderCartoonBook();
      });
    });

    document.getElementById("btn-book-prev").addEventListener("click", () => {
      if (bookState.chapterIdx > 0) {
        bookState.chapterIdx -= 1;
        bookState.selectedOpt = null;
        bookState.submitted = false;
        renderCartoonBook();
      }
    });

    document.getElementById("btn-book-next").addEventListener("click", () => {
      if (bookState.chapterIdx < chapters.length - 1) {
        bookState.chapterIdx += 1;
        bookState.selectedOpt = null;
        bookState.submitted = false;
        renderCartoonBook();
      }
    });
  }

  // ---------------------------------------------------------------------------
  // Global Event Wiring
  // ---------------------------------------------------------------------------
  function init() {
    renderHud();
    renderDashboard();

    // Navigation buttons & cards
    document.addEventListener("click", (e) => {
      const navTarget = e.target.closest("[data-nav]");
      if (navTarget) {
        switchView(navTarget.dataset.nav);
        return;
      }

      const trackJump = e.target.closest("[data-track-jump]");
      if (trackJump) {
        quizState.track = trackJump.dataset.trackJump;
        quizState.difficulty = "all";
        quizState.smartMode = false;
        buildQuizQueue();
        switchView("quizzes");
      }
    });

    document.getElementById("btn-smart-review").addEventListener("click", () => {
      quizState.smartMode = true;
      buildQuizQueue();
      switchView("quizzes");
    });

    document
      .getElementById("quiz-track-filter")
      .addEventListener("change", (e) => {
        quizState.track = e.target.value;
        quizState.smartMode = false;
        buildQuizQueue();
        renderQuizView();
      });

    document
      .getElementById("quiz-diff-filter")
      .addEventListener("change", (e) => {
        quizState.difficulty = e.target.value;
        quizState.smartMode = false;
        buildQuizQueue();
        renderQuizView();
      });

    document
      .getElementById("btn-quiz-smart-mode")
      .addEventListener("click", () => {
        quizState.smartMode = !quizState.smartMode;
        buildQuizQueue();
        renderQuizView();
      });

    document.querySelectorAll(".game-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeGame = btn.dataset.game;
        renderGameView();
      });
    });

    // Keyboard shortcuts for quizzes (1-4 & Enter)
    document.addEventListener("keydown", (e) => {
      if (currentView !== "quizzes") return;
      if (["1", "2", "3", "4"].includes(e.key) && !quizState.submitted) {
        submitQuizAnswer(Number(e.key) - 1);
      } else if (e.key === "Enter" && quizState.submitted) {
        nextQuizQuestion();
      }
    });
  }

  init();
})();
