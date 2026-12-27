// Ứng dụng Ôn thi Kỹ thuật Điện — 139 câu (hỗ trợ nhiều đáp án đúng) & Bộ đề trộn 40 câu ngẫu nhiên
(() => {
  "use strict";

  const LETTERS = ["A", "B", "C", "D"];
  const STORAGE_KEY = "ktd_quiz_state_v1";

  const chapters = window.KTD_CHAPTERS || [];
  const diagrams = window.KTD_DIAGRAMS || {};
  const allQuestions = [
    ...(window.KTD_QUESTIONS_P1 || []),
    ...(window.KTD_QUESTIONS_P2 || [])
  ]
    .map((q) => ({
      ...q,
      answers: Array.isArray(q.answers) ? [...q.answers].sort((a, b) => a - b) : [Number(q.answer || 0)],
      diagram: diagrams[q.id] || ""
    }))
    .sort((a, b) => a.id - b.id);

  const chapterById = new Map(chapters.map((c) => [c.id, c]));

  // ===== Persistent State =====
  const defaultState = {
    history: {},       // { [qId]: { correct: boolean, selectedOriginal: number[] } }
    exam40History: [], // [{ date, score, correct, total, durationSec, mode }]
    settings: {
      shuffleQuestions: false,
      shuffleOptions: true,
      stealthMulti: false,
      autoNext: false,
      theme: "light"
    }
  };

  let state = loadState();
  let autoNextTimer = null;
  let examTimerInterval = null;

  // ===== Active Session State =====
  let session = null;
  /*
    session = {
      kind: "practice" | "exam40",
      title: string,
      items: [{ question, optionOrder: number[] }],
      currentIndex: 0,
      selections: {},   // { [qId]: number[] } (original option indices currently toggled)
      submitted: {},    // { [qId]: boolean } (practice: per-question submitted; exam40: all true on finish)
      flagged: {},      // { [qId]: boolean }
      stealthMulti: boolean,
      examConfig: { drawMode, minutes, multiMode } | null,
      startedAt: number,
      remainingSec: number | null,
      reviewFilter: "all"
    }
  */

  const el = (id) => document.getElementById(id);

  const views = {
    home: el("view-home"),
    workspace: el("view-workspace"),
    summary: el("view-summary")
  };

  // ===== Storage =====
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return JSON.parse(JSON.stringify(defaultState));
      const parsed = JSON.parse(raw);
      return {
        history: parsed.history || {},
        exam40History: Array.isArray(parsed.exam40History) ? parsed.exam40History : [],
        settings: { ...defaultState.settings, ...(parsed.settings || {}) }
      };
    } catch (_) {
      return JSON.parse(JSON.stringify(defaultState));
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      // ignore storage errors
    }
  }

  // ===== Helpers =====
  function shuffleArray(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function renderMath(container) {
    if (!container || typeof window.renderMathInElement !== "function") return;
    try {
      window.renderMathInElement(container, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false }
        ],
        throwOnError: false
      });
    } catch (_) {
      // ignore
    }
  }

  function clearTimers() {
    if (autoNextTimer) {
      clearTimeout(autoNextTimer);
      autoNextTimer = null;
    }
    if (examTimerInterval) {
      clearInterval(examTimerInterval);
      examTimerInterval = null;
    }
  }

  function isExactMatch(selectedOrig, correctOrig) {
    const a = [...new Set(selectedOrig || [])].sort((x, y) => x - y);
    const b = [...new Set(correctOrig || [])].sort((x, y) => x - y);
    return a.length === b.length && a.every((v, i) => v === b[i]);
  }

  function formatTime(totalSec) {
    const s = Math.max(0, Math.floor(totalSec));
    const mm = String(Math.floor(s / 60)).padStart(2, "0");
    const ss = String(s % 60).padStart(2, "0");
    return `${mm}:${ss}`;
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.settings.theme);
  }

  function switchView(name) {
    if (autoNextTimer) {
      clearTimeout(autoNextTimer);
      autoNextTimer = null;
    }
    Object.entries(views).forEach(([k, node]) => {
      node.classList.toggle("hidden", k !== name);
    });

    const inWorkspace = name === "workspace";
    const isPractice = inWorkspace && session && session.kind === "practice";
    const isExam = inWorkspace && session && session.kind === "exam40";

    el("quiz-header-stats").classList.toggle("hidden", !isPractice);
    el("exam-timer").classList.toggle("hidden", !isExam || session.remainingSec === null);
    el("quiz-progress-bar").classList.toggle("hidden", !inWorkspace);
    el("btn-top-exam40").classList.toggle("hidden", inWorkspace);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ===== Draw 40 Random Questions from 139 =====
  function draw40Questions(drawMode) {
    if (drawMode === "balanced") {
      // Exact proportional quotas summing to 40 across chapters 1..6 (48, 16, 25, 18, 17, 15 = 139)
      const quotas = { 1: 14, 2: 5, 3: 7, 4: 5, 5: 5, 6: 4 };
      const picked = [];
      chapters.forEach((ch) => {
        const pool = shuffleArray(allQuestions.filter((q) => q.chapter === ch.id));
        picked.push(...pool.slice(0, quotas[ch.id] || 0));
      });
      return shuffleArray(picked);
    }
    return shuffleArray(allQuestions).slice(0, 40);
  }

  function buildSessionItems(questions, shuffleOpts) {
    return questions.map((q) => {
      const indices = q.options.map((_, i) => i);
      const optionOrder = shuffleOpts && !q.noShuffleOptions ? shuffleArray(indices) : indices;
      return { question: q, optionOrder };
    });
  }

  // ===== Home View =====
  function renderHome() {
    clearTimers();
    session = null;
    switchView("home");

    // Sync practice toggles
    el("opt-shuffle-questions").checked = state.settings.shuffleQuestions;
    el("opt-shuffle-options").checked = state.settings.shuffleOptions;
    el("opt-stealth-multi").checked = state.settings.stealthMulti;
    el("opt-auto-next").checked = state.settings.autoNext;

    // Overall stats
    let done = 0, correct = 0, wrong = 0;
    allQuestions.forEach((q) => {
      const h = state.history[q.id];
      if (!h) return;
      done++;
      if (h.correct) correct++;
      else wrong++;
    });

    el("home-done").textContent = `${done}/${allQuestions.length}`;
    el("home-correct").textContent = String(correct);
    el("home-wrong").textContent = String(wrong);
    el("home-accuracy").textContent = done > 0 ? `${Math.round((correct / done) * 100)}%` : "—";

    const multiTotal = allQuestions.filter((q) => q.answers.length > 1).length;
    el("multi-count").textContent = String(multiTotal);
    el("wrong-count").textContent = String(wrong);
    el("btn-practice-wrong").classList.toggle("hidden", wrong === 0);

    // Recent 40-question exam history
    const histBox = el("exam40-history");
    if (state.exam40History.length > 0) {
      histBox.classList.remove("hidden");
      histBox.innerHTML =
        `<span>Lịch sử đề 40 câu gần đây:</span>` +
        state.exam40History
          .slice(0, 5)
          .map(
            (r) =>
              `<span class="history-pill"><strong>${r.score.toFixed(2)} đ</strong> (${r.correct}/${r.total} • ${r.date})</span>`
          )
          .join("");
    } else {
      histBox.classList.add("hidden");
    }

    // Chapter cards
    const grid = el("chapter-grid");
    grid.innerHTML = chapters
      .map((ch) => {
        const qs = allQuestions.filter((q) => q.chapter === ch.id);
        let cDone = 0, cCorrect = 0, cWrong = 0;
        const cMulti = qs.filter((q) => q.answers.length > 1).length;
        qs.forEach((q) => {
          const h = state.history[q.id];
          if (!h) return;
          cDone++;
          if (h.correct) cCorrect++;
          else cWrong++;
        });
        const pct = qs.length ? Math.round((cCorrect / qs.length) * 100) : 0;

        return `
          <article class="chapter-card">
            <div class="chapter-head">
              <span class="chapter-badge">${ch.code}</span>
              <span class="chapter-count">${qs.length} câu${cMulti > 0 ? ` • ${cMulti} câu nhiều ĐA` : ""}</span>
            </div>
            <h3>${ch.title}</h3>
            <p>${ch.desc}</p>
            <div class="chapter-bar"><div class="chapter-bar-fill" style="width:${pct}%"></div></div>
            <div class="chapter-foot">
              <span class="chapter-meta">Đã làm ${cDone}/${qs.length} • Đúng ${cCorrect}${cWrong ? ` • Sai ${cWrong}` : ""}</span>
              <button type="button" class="btn btn-outline btn-sm" data-start-chapter="${ch.id}">Ôn ngay →</button>
            </div>
          </article>`;
      })
      .join("");
  }

  // ===== Start Practice Session =====
  function startPractice(questions, title) {
    if (!questions.length) return;
    clearTimers();
    const list = state.settings.shuffleQuestions ? shuffleArray(questions) : questions.slice();
    session = {
      kind: "practice",
      title,
      items: buildSessionItems(list, state.settings.shuffleOptions),
      currentIndex: 0,
      selections: {},
      submitted: {},
      flagged: {},
      stealthMulti: state.settings.stealthMulti,
      examConfig: null,
      startedAt: Date.now(),
      remainingSec: null,
      reviewFilter: "all"
    };
    switchView("workspace");
    renderWorkspace();
  }

  // ===== Start 40-Question Random Exam =====
  function startExam40(customConfig) {
    clearTimers();
    const drawMode = customConfig ? customConfig.drawMode : el("exam40-draw-mode").value;
    const minutes = customConfig ? customConfig.minutes : Number(el("exam40-time").value);
    const multiMode = customConfig ? customConfig.multiMode : el("exam40-multi-mode").value;

    const picked = draw40Questions(drawMode);
    session = {
      kind: "exam40",
      title: `Đề thi thử 40 câu trộn ngẫu nhiên (${drawMode === "balanced" ? "Đều 6 chuyên đề" : "Ngẫu nhiên 40/139"})`,
      items: buildSessionItems(picked, true),
      currentIndex: 0,
      selections: {},
      submitted: {},
      flagged: {},
      stealthMulti: multiMode === "stealth",
      examConfig: { drawMode, minutes, multiMode },
      startedAt: Date.now(),
      remainingSec: minutes > 0 ? minutes * 60 : null,
      reviewFilter: "all"
    };

    switchView("workspace");
    if (session.remainingSec !== null) {
      updateTimerDisplay();
      examTimerInterval = setInterval(() => {
        if (!session || session.kind !== "exam40") return;
        session.remainingSec--;
        updateTimerDisplay();
        if (session.remainingSec <= 0) {
          finishSession(true);
        }
      }, 1000);
    }
    renderWorkspace();
  }

  function updateTimerDisplay() {
    const pill = el("exam-timer");
    if (!session || session.remainingSec === null) {
      pill.classList.add("hidden");
      return;
    }
    pill.classList.remove("hidden");
    pill.textContent = `⏱ ${formatTime(session.remainingSec)}`;
    pill.classList.toggle("urgent", session.remainingSec <= 300);
  }

  // ===== Workspace Rendering =====
  function usesMultiInput(q) {
    return session.stealthMulti || q.answers.length > 1;
  }

  function updatePracticeHeaderStats() {
    if (!session) return;
    let c = 0, w = 0, answeredCount = 0;
    session.items.forEach(({ question }) => {
      if (session.kind === "practice") {
        if (!session.submitted[question.id]) return;
        answeredCount++;
        if (isExactMatch(session.selections[question.id], question.answers)) c++;
        else w++;
      } else {
        if ((session.selections[question.id] || []).length > 0) answeredCount++;
      }
    });

    el("hdr-correct").textContent = String(c);
    el("hdr-wrong").textContent = String(w);

    const pct = session.items.length ? Math.round((answeredCount / session.items.length) * 100) : 0;
    el("quiz-progress-fill").style.width = `${pct}%`;
    el("side-progress").textContent = `${answeredCount}/${session.items.length}`;
  }

  function renderWorkspace() {
    if (!session) return;
    const item = session.items[session.currentIndex];
    const q = item.question;
    const ch = chapterById.get(q.chapter);
    const isMultiUI = usesMultiInput(q);
    const isGraded = session.kind === "practice" && !!session.submitted[q.id];
    const selected = session.selections[q.id] || [];
    const isFlagged = !!session.flagged[q.id];

    el("session-title").textContent = session.title;
    el("session-counter").textContent = `Câu ${session.currentIndex + 1} / ${session.items.length}`;

    // Badges
    let multiBadge = "";
    if (!session.stealthMulti && q.answers.length > 1) {
      multiBadge = `<span class="q-multi-pill">☑ Nhiều đáp án đúng (chọn ${q.answers.length} ý)</span>`;
    } else if (session.stealthMulti) {
      multiBadge = `<span class="q-multi-pill">☑ Chọn 1 hoặc nhiều đáp án</span>`;
    }

    // Options HTML
    const optionsHtml = item.optionOrder
      .map((origIdx, dispIdx) => {
        const isSel = selected.includes(origIdx);
        const isCorr = q.answers.includes(origIdx);
        let cls = `option-btn${isMultiUI ? " is-multi" : ""}`;
        let tag = "";

        if (isGraded) {
          if (isCorr && isSel) {
            cls += " is-correct";
            tag = `<span class="opt-tag">✓ Đúng</span>`;
          } else if (!isCorr && isSel) {
            cls += " is-wrong";
            tag = `<span class="opt-tag">✕ Sai</span>`;
          } else if (isCorr && !isSel) {
            cls += isMultiUI ? " is-missed" : " is-correct";
            tag = `<span class="opt-tag">${isMultiUI ? "⚠ Bỏ sót" : "✓ Đáp án đúng"}</span>`;
          }
        } else if (isSel) {
          cls += " is-selected";
        }

        const keyContent = isMultiUI
          ? (isSel ? "✓" : LETTERS[dispIdx])
          : LETTERS[dispIdx];

        return `
          <button type="button" class="${cls}" data-opt-orig="${origIdx}" ${isGraded ? "disabled" : ""}>
            <span class="opt-key">${keyContent}</span>
            <span class="opt-text">${q.options[origIdx]}</span>
            ${tag}
          </button>`;
      })
      .join("");

    // Multi-submit bar (Practice mode only when multi-input and not yet graded)
    let multiBarHtml = "";
    if (session.kind === "practice" && isMultiUI && !isGraded) {
      multiBarHtml = `
        <div class="multi-submit-bar">
          <span class="multi-hint-text">Đã chọn ${selected.length} phương án — tích đủ rồi bấm Kiểm tra</span>
          <button type="button" id="btn-check-multi" class="btn btn-amber btn-sm" ${selected.length === 0 ? "disabled" : ""}>
            ✓ Kiểm tra đáp án (Enter)
          </button>
        </div>`;
    }

    // Feedback box (Practice mode after graded)
    let feedbackHtml = "";
    if (isGraded) {
      const ok = isExactMatch(selected, q.answers);
      const corrLetters = item.optionOrder
        .map((origIdx, dispIdx) => (q.answers.includes(origIdx) ? LETTERS[dispIdx] : null))
        .filter(Boolean)
        .join(", ");
      feedbackHtml = `
        <div class="feedback-box ${ok ? "fb-correct" : "fb-wrong"}">
          <div class="feedback-title">
            ${ok ? "✓ Chính xác!" : `✕ Chưa đúng! Đáp án đúng: ${corrLetters}`}
          </div>
          <div>${q.explanation}</div>
        </div>`;
    }

    const isLast = session.currentIndex === session.items.length - 1;
    const footerRightBtn =
      session.kind === "exam40"
        ? (isLast
            ? `<button type="button" id="btn-finish-bottom" class="btn btn-amber btn-sm">Nộp bài &amp; Chấm điểm ✓</button>`
            : `<button type="button" id="btn-next" class="btn btn-primary btn-sm">Câu tiếp →</button>`)
        : (isLast
            ? `<button type="button" id="btn-finish-bottom" class="btn btn-primary btn-sm">Xem tổng kết →</button>`
            : `<button type="button" id="btn-next" class="btn btn-primary btn-sm">Câu tiếp →</button>`);

    const card = el("question-card");
    card.innerHTML = `
      <div class="q-meta-row">
        <div class="q-badges">
          <span class="q-num-pill">Câu ${session.currentIndex + 1}</span>
          <span class="q-orig-pill">Câu gốc #${q.id} • ${ch ? ch.code : ""}</span>
          ${multiBadge}
        </div>
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
          <button type="button" id="btn-toggle-stealth" class="flag-btn ${session.stealthMulti ? "active" : ""}" title="Bật để dùng ô chọn nhiều (checkbox) trên MỌI câu hỏi">
            ${session.stealthMulti ? "☑ Chọn nhiều mọi câu: BẬT" : "☐ Chọn nhiều mọi câu"}
          </button>
          <button type="button" id="btn-flag" class="flag-btn ${isFlagged ? "active" : ""}">
            ${isFlagged ? "⚑ Đã đánh dấu" : "⚐ Phân vân"}
          </button>
        </div>
      </div>

      <div class="q-prompt">${q.question}</div>

      ${q.diagram ? `<div class="q-diagram">${q.diagram}</div>` : ""}

      <div class="options-list">${optionsHtml}</div>

      ${multiBarHtml}
      ${feedbackHtml}

      <div class="q-nav-footer">
        <button type="button" id="btn-prev" class="btn btn-outline btn-sm" ${session.currentIndex === 0 ? "disabled" : ""}>← Câu trước</button>
        ${footerRightBtn}
      </div>
    `;

    renderMath(card);
    updatePracticeHeaderStats();
    renderSideNav();
  }

  function renderSideNav() {
    const grid = el("nav-grid");
    grid.innerHTML = session.items
      .map(({ question }, idx) => {
        const qId = question.id;
        const isCurr = idx === session.currentIndex;
        const sel = session.selections[qId] || [];
        const isFlag = !!session.flagged[qId];
        const cls = ["nav-cell"];

        if (session.kind === "practice" && session.submitted[qId]) {
          cls.push(isExactMatch(sel, question.answers) ? "is-correct" : "is-wrong");
        } else if (sel.length > 0) {
          cls.push("is-answered");
        }
        if (isCurr) cls.push("is-current");
        if (isFlag) cls.push("is-flagged");

        return `<button type="button" class="${cls.join(" ")}" data-jump="${idx}" title="Câu ${idx + 1} (Gốc #${qId})">${idx + 1}</button>`;
      })
      .join("");

    el("side-legend").innerHTML =
      session.kind === "practice"
        ? `<span>🟩 Đúng</span><span>🟥 Sai</span><span>🟠 Phân vân</span>`
        : `<span>🟦 Đã chọn</span><span>⬜ Chưa làm</span><span>🟠 Phân vân</span>`;

    const actions = el("side-actions");
    if (session.kind === "exam40") {
      const answeredCount = session.items.filter(({ question }) => (session.selections[question.id] || []).length > 0).length;
      actions.innerHTML = `
        <button type="button" id="btn-submit-exam" class="btn btn-amber btn-sm">
          Nộp bài &amp; Chấm điểm (${answeredCount}/${session.items.length})
        </button>
        <button type="button" id="btn-redraw-exam" class="btn btn-outline btn-sm">
          🎲 Trộn đề 40 câu khác
        </button>`;
    } else {
      actions.innerHTML = `
        <button type="button" id="btn-finish-practice" class="btn btn-primary btn-sm">
          Kết thúc &amp; Xem tổng kết
        </button>`;
    }
  }

  // ===== Interaction Handlers in Workspace =====
  function handleOptionClick(origIdx) {
    if (!session) return;
    const item = session.items[session.currentIndex];
    const q = item.question;
    if (session.kind === "practice" && session.submitted[q.id]) return;

    const multiUI = usesMultiInput(q);
    if (session.kind === "practice") {
      if (!multiUI) {
        session.selections[q.id] = [origIdx];
        gradePracticeQuestion(q);
      } else {
        const cur = new Set(session.selections[q.id] || []);
        if (cur.has(origIdx)) cur.delete(origIdx);
        else cur.add(origIdx);
        session.selections[q.id] = [...cur].sort((a, b) => a - b);
        renderWorkspace();
      }
    } else {
      // Exam 40 mode (never reveals answer until submit)
      if (!multiUI) {
        session.selections[q.id] = [origIdx];
      } else {
        const cur = new Set(session.selections[q.id] || []);
        if (cur.has(origIdx)) cur.delete(origIdx);
        else cur.add(origIdx);
        session.selections[q.id] = [...cur].sort((a, b) => a - b);
      }
      renderWorkspace();
    }
  }

  function gradePracticeQuestion(q) {
    session.submitted[q.id] = true;
    const sel = session.selections[q.id] || [];
    const ok = isExactMatch(sel, q.answers);

    state.history[q.id] = { correct: ok, selectedOriginal: sel };
    saveState();
    renderWorkspace();

    if (ok && state.settings.autoNext && session.currentIndex < session.items.length - 1) {
      autoNextTimer = setTimeout(() => {
        if (session && session.kind === "practice" && session.currentIndex < session.items.length - 1) {
          session.currentIndex++;
          renderWorkspace();
        }
      }, 850);
    }
  }

  function finishSession(forcedByTimer = false) {
    if (!session) return;

    if (session.kind === "exam40" && !forcedByTimer) {
      const unanswered = session.items.filter(({ question }) => (session.selections[question.id] || []).length === 0).length;
      if (unanswered > 0) {
        const ok = window.confirm(`Bạn còn ${unanswered} câu chưa chọn đáp án. Bạn chắc chắn muốn nộp bài ngay bây giờ?`);
        if (!ok) return;
      }
    }

    clearTimers();

    const durationSec = Math.max(1, Math.round((Date.now() - session.startedAt) / 1000));
    let correctCount = 0;

    session.items.forEach(({ question }) => {
      const sel = session.selections[question.id] || [];
      const ok = isExactMatch(sel, question.answers);
      if (ok) correctCount++;

      // Record into global history if answered (or always for exam40)
      if (session.kind === "exam40" || session.submitted[question.id]) {
        state.history[question.id] = { correct: ok, selectedOriginal: sel };
      }
    });

    if (session.kind === "exam40") {
      const total = session.items.length;
      const score = (correctCount / total) * 10;
      const now = new Date();
      const dateStr = `${String(now.getDate()).padStart(2, "0")}/${String(now.getMonth() + 1).padStart(2, "0")} ${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
      state.exam40History.unshift({
        date: dateStr,
        score,
        correct: correctCount,
        total,
        durationSec,
        mode: session.examConfig ? session.examConfig.drawMode : "random"
      });
      state.exam40History = state.exam40History.slice(0, 12);
    }

    saveState();
    session.durationSec = durationSec;
    session.reviewFilter = "all";
    switchView("summary");
    renderSummary();
  }

  // ===== Summary & Review View =====
  function renderSummary() {
    if (!session) return;
    const total = session.items.length;
    let correctCount = 0, wrongCount = 0;
    const byChap = {};

    session.items.forEach(({ question }) => {
      const sel = session.selections[question.id] || [];
      const ok = isExactMatch(sel, question.answers);
      if (ok) correctCount++;
      else wrongCount++;

      if (!byChap[question.chapter]) byChap[question.chapter] = { total: 0, correct: 0 };
      byChap[question.chapter].total++;
      if (ok) byChap[question.chapter].correct++;
    });

    const score10 = ((correctCount / total) * 10).toFixed(2);
    const pct = Math.round((correctCount / total) * 100);
    const multiCount = session.items.filter(({ question }) => question.answers.length > 1).length;

    const breakdownHtml = Object.entries(byChap)
      .sort((a, b) => Number(a[0]) - Number(b[0]))
      .map(([chId, st]) => {
        const ch = chapterById.get(Number(chId));
        return `
          <div class="breakdown-card">
            <strong>${ch ? `${ch.code} — ${ch.title}` : `Chương ${chId}`}</strong>
            <span>Đúng ${st.correct}/${st.total} (${Math.round((st.correct / st.total) * 100)}%)</span>
          </div>`;
      })
      .join("");

    const filteredItems = session.items
      .map((item, idx) => ({ ...item, idx }))
      .filter(({ question }) => {
        const ok = isExactMatch(session.selections[question.id] || [], question.answers);
        if (session.reviewFilter === "wrong") return !ok;
        if (session.reviewFilter === "correct") return ok;
        if (session.reviewFilter === "multi") return question.answers.length > 1;
        return true;
      });

    const reviewHtml = filteredItems.length
      ? filteredItems
          .map(({ question: q, optionOrder, idx }) => {
            const sel = session.selections[q.id] || [];
            const ok = isExactMatch(sel, q.answers);
            const ch = chapterById.get(q.chapter);
            const optsHtml = optionOrder
              .map((origIdx, dispIdx) => {
                const isSel = sel.includes(origIdx);
                const isCorr = q.answers.includes(origIdx);
                let cls = "option-btn";
                let tag = "";
                if (isCorr && isSel) {
                  cls += " is-correct";
                  tag = `<span class="opt-tag">✓ Đúng</span>`;
                } else if (!isCorr && isSel) {
                  cls += " is-wrong";
                  tag = `<span class="opt-tag">✕ Bạn chọn sai</span>`;
                } else if (isCorr && !isSel) {
                  cls += sel.length > 0 && q.answers.length > 1 ? " is-missed" : " is-correct";
                  tag = `<span class="opt-tag">${sel.length > 0 && q.answers.length > 1 ? "⚠ Bỏ sót" : "✓ Đáp án đúng"}</span>`;
                }
                return `
                  <button type="button" class="${cls}" disabled>
                    <span class="opt-key">${LETTERS[dispIdx]}</span>
                    <span class="opt-text">${q.options[origIdx]}</span>
                    ${tag}
                  </button>`;
              })
              .join("");

            return `
              <article class="review-item ${ok ? "rv-correct" : "rv-wrong"}">
                <div class="q-meta-row">
                  <div class="q-badges">
                    <span class="q-num-pill">Câu ${idx + 1}</span>
                    <span class="q-orig-pill">Câu gốc #${q.id} • ${ch ? ch.code : ""}</span>
                    ${q.answers.length > 1 ? `<span class="q-multi-pill">☑ Nhiều đáp án (${q.answers.length} ý)</span>` : ""}
                  </div>
                  <span class="stat-chip ${ok ? "stat-correct" : "stat-wrong"}">
                    ${ok ? "✓ Đúng" : sel.length === 0 ? "○ Bỏ trống" : "✕ Sai"}
                  </span>
                </div>
                <div class="q-prompt">${q.question}</div>
                ${q.diagram ? `<div class="q-diagram">${q.diagram}</div>` : ""}
                <div class="options-list">${optsHtml}</div>
                <div class="feedback-box ${ok ? "fb-correct" : "fb-wrong"}">
                  <div class="feedback-title">Giải thích chi tiết</div>
                  <div>${q.explanation}</div>
                </div>
              </article>`;
          })
          .join("")
      : `<div class="review-item" style="text-align:center;color:var(--text-muted)">Không có câu hỏi nào trong nhóm lọc này.</div>`;

    const summaryEl = el("view-summary");
    summaryEl.innerHTML = `
      <section class="summary-banner">
        <div>
          <span class="hero-badge">${session.title}</span>
          <div class="score-big">${score10} / 10 điểm</div>
          <div class="summary-meta">
            Đúng <strong>${correctCount}/${total}</strong> câu (${pct}%) • Thời gian làm: <strong>${formatTime(session.durationSec || 0)}</strong>
          </div>
        </div>
        <div class="summary-actions">
          ${
            wrongCount > 0
              ? `<button type="button" id="btn-retry-session-wrong" class="btn btn-amber">Ôn lại ${wrongCount} câu sai</button>`
              : ""
          }
          <button type="button" id="btn-new-exam40" class="btn btn-primary">🎲 Trộn đề 40 câu mới</button>
          <button type="button" id="btn-summary-home" class="btn btn-outline">← Trang chủ</button>
        </div>
      </section>

      <h3 class="section-heading">Kết quả theo từng chuyên đề</h3>
      <section class="breakdown-grid">${breakdownHtml}</section>

      <div class="review-filters">
        <button type="button" class="filter-chip ${session.reviewFilter === "all" ? "active" : ""}" data-rv-filter="all">Tất cả (${total})</button>
        <button type="button" class="filter-chip ${session.reviewFilter === "wrong" ? "active" : ""}" data-rv-filter="wrong">Câu sai (${wrongCount})</button>
        <button type="button" class="filter-chip ${session.reviewFilter === "correct" ? "active" : ""}" data-rv-filter="correct">Câu đúng (${correctCount})</button>
        ${multiCount > 0 ? `<button type="button" class="filter-chip ${session.reviewFilter === "multi" ? "active" : ""}" data-rv-filter="multi">Câu nhiều đáp án (${multiCount})</button>` : ""}
      </div>

      <section class="review-list">${reviewHtml}</section>
    `;

    renderMath(summaryEl);
  }

  // ===== Event Delegation =====
  el("btn-brand").addEventListener("click", () => {
    if (session && session.kind === "exam40" && !views.workspace.classList.contains("hidden")) {
      if (!window.confirm("Bạn đang trong bài thi 40 câu. Quay về trang chủ sẽ hủy bài thi hiện tại?")) return;
    }
    renderHome();
  });

  el("btn-theme").addEventListener("click", () => {
    state.settings.theme = state.settings.theme === "dark" ? "light" : "dark";
    saveState();
    applyTheme();
  });

  el("btn-top-exam40").addEventListener("click", () => startExam40());
  el("btn-start-exam40").addEventListener("click", () => startExam40());

  el("opt-shuffle-questions").addEventListener("change", (e) => {
    state.settings.shuffleQuestions = e.target.checked;
    saveState();
  });
  el("opt-shuffle-options").addEventListener("change", (e) => {
    state.settings.shuffleOptions = e.target.checked;
    saveState();
  });
  el("opt-stealth-multi").addEventListener("change", (e) => {
    state.settings.stealthMulti = e.target.checked;
    saveState();
  });
  el("opt-auto-next").addEventListener("change", (e) => {
    state.settings.autoNext = e.target.checked;
    saveState();
  });

  el("btn-reset-all").addEventListener("click", () => {
    if (!window.confirm("Xóa toàn bộ tiến độ làm bài và lịch sử thi thử 40 câu?")) return;
    state.history = {};
    state.exam40History = [];
    saveState();
    renderHome();
  });

  el("btn-start-all").addEventListener("click", () => {
    startPractice(allQuestions, "Ôn tổng hợp trọn bộ 139 câu Kỹ thuật điện");
  });

  el("btn-practice-multi").addEventListener("click", () => {
    const qs = allQuestions.filter((q) => q.answers.length > 1);
    startPractice(qs, `Ôn riêng các câu nhiều đáp án đúng (${qs.length} câu)`);
  });

  el("btn-practice-wrong").addEventListener("click", () => {
    const qs = allQuestions.filter((q) => state.history[q.id] && !state.history[q.id].correct);
    startPractice(qs, `Ôn lại các câu đã làm sai (${qs.length} câu)`);
  });

  el("chapter-grid").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-start-chapter]");
    if (!btn) return;
    const chId = Number(btn.dataset.startChapter);
    const ch = chapterById.get(chId);
    const qs = allQuestions.filter((q) => q.chapter === chId);
    startPractice(qs, `${ch.code} — ${ch.title}`);
  });

  el("btn-back-home").addEventListener("click", () => {
    if (session && session.kind === "exam40") {
      if (!window.confirm("Thoát bài thi 40 câu hiện tại về trang chủ?")) return;
    }
    renderHome();
  });

  el("question-card").addEventListener("click", (e) => {
    const optBtn = e.target.closest("[data-opt-orig]");
    if (optBtn) {
      handleOptionClick(Number(optBtn.dataset.optOrig));
      return;
    }
    if (e.target.closest("#btn-check-multi")) {
      const q = session.items[session.currentIndex].question;
      gradePracticeQuestion(q);
      return;
    }
    if (e.target.closest("#btn-toggle-stealth")) {
      session.stealthMulti = !session.stealthMulti;
      renderWorkspace();
      return;
    }
    if (e.target.closest("#btn-flag")) {
      const q = session.items[session.currentIndex].question;
      session.flagged[q.id] = !session.flagged[q.id];
      renderWorkspace();
      return;
    }
    if (e.target.closest("#btn-prev") && session.currentIndex > 0) {
      session.currentIndex--;
      renderWorkspace();
      return;
    }
    if (e.target.closest("#btn-next") && session.currentIndex < session.items.length - 1) {
      session.currentIndex++;
      renderWorkspace();
      return;
    }
    if (e.target.closest("#btn-finish-bottom")) {
      finishSession(false);
    }
  });

  el("nav-grid").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-jump]");
    if (!btn || !session) return;
    session.currentIndex = Number(btn.dataset.jump);
    renderWorkspace();
  });

  el("side-actions").addEventListener("click", (e) => {
    if (e.target.closest("#btn-submit-exam") || e.target.closest("#btn-finish-practice")) {
      finishSession(false);
    } else if (e.target.closest("#btn-redraw-exam")) {
      if (window.confirm("Tạo một bộ đề 40 câu trộn ngẫu nhiên mới thay cho đề hiện tại?")) {
        startExam40(session.examConfig);
      }
    }
  });

  el("view-summary").addEventListener("click", (e) => {
    const fBtn = e.target.closest("[data-rv-filter]");
    if (fBtn && session) {
      session.reviewFilter = fBtn.dataset.rvFilter;
      renderSummary();
      return;
    }
    if (e.target.closest("#btn-summary-home")) {
      renderHome();
      return;
    }
    if (e.target.closest("#btn-new-exam40")) {
      startExam40(session && session.examConfig ? session.examConfig : null);
      return;
    }
    if (e.target.closest("#btn-retry-session-wrong") && session) {
      const wrongQs = session.items
        .map(({ question }) => question)
        .filter((q) => !isExactMatch(session.selections[q.id] || [], q.answers));
      startPractice(wrongQs, `Ôn lại ${wrongQs.length} câu sai vừa làm`);
    }
  });

  // Keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    if (!session || views.workspace.classList.contains("hidden")) return;
    if (e.target.tagName === "INPUT" || e.target.tagName === "SELECT" || e.target.tagName === "TEXTAREA") return;

    const item = session.items[session.currentIndex];
    const q = item.question;

    if (e.key === "ArrowLeft" && session.currentIndex > 0) {
      session.currentIndex--;
      renderWorkspace();
      return;
    }
    if (e.key === "ArrowRight" && session.currentIndex < session.items.length - 1) {
      session.currentIndex++;
      renderWorkspace();
      return;
    }

    const keyIdx = { "1": 0, "2": 1, "3": 2, "4": 3, a: 0, b: 1, c: 2, d: 3 }[e.key.toLowerCase()];
    if (keyIdx !== undefined && keyIdx < item.optionOrder.length) {
      handleOptionClick(item.optionOrder[keyIdx]);
      return;
    }

    if (e.key === "Enter") {
      if (session.kind === "practice" && usesMultiInput(q) && !session.submitted[q.id]) {
        if ((session.selections[q.id] || []).length > 0) {
          gradePracticeQuestion(q);
        }
      } else if (session.currentIndex < session.items.length - 1) {
        session.currentIndex++;
        renderWorkspace();
      }
    }
  });

  // ===== Boot =====
  applyTheme();
  const urlQ = Number(new URLSearchParams(window.location.search).get("q"));
  const targetIdx = urlQ ? allQuestions.findIndex((q) => q.id === urlQ) : -1;
  if (targetIdx >= 0) {
    session = {
      kind: "practice",
      title: `Ôn tập 139 câu (đang xem Câu #${urlQ})`,
      items: buildSessionItems(allQuestions.slice(), state.settings.shuffleOptions),
      currentIndex: targetIdx,
      selections: {},
      submitted: {},
      flagged: {},
      stealthMulti: state.settings.stealthMulti,
      examConfig: null,
      startedAt: Date.now(),
      remainingSec: null,
      reviewFilter: "all"
    };
    switchView("workspace");
    renderWorkspace();
  } else {
    renderHome();
  }
  window.addEventListener("load", () => {
    renderMath(document.body);
  });
})();
