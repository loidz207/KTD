// Trang Ôn Lý thuyết & Tổng hợp Công thức Kỹ thuật Điện (9 Chương Slide BKHN + 139 câu)
(() => {
  "use strict";

  const QUIZ_STORAGE_KEY = "ktd_quiz_state_v1";
  const MASTERED_KEY = "ktd_theory_mastered_v1";

  const chapters = window.KTD_THEORY_CHAPTERS || [];
  const topics = window.KTD_THEORY_TOPICS || [];
  const chapterById = new Map(chapters.map((c) => [c.id, c]));

  let mastered = loadMastered();
  let activeScope = "all";       // all | slideOnly | part1 | part2 | unmastered | mastered
  let activeChapter = 0;         // 0 = all chapters
  let searchQuery = "";

  const el = (id) => document.getElementById(id);

  function loadMastered() {
    try {
      const raw = localStorage.getItem(MASTERED_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(arr) ? arr : []);
    } catch (_) {
      return new Set();
    }
  }

  function saveMastered() {
    try {
      localStorage.setItem(MASTERED_KEY, JSON.stringify([...mastered]));
    } catch (_) {
      // ignore
    }
  }

  function getStoredTheme() {
    try {
      const raw = localStorage.getItem(QUIZ_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.settings && parsed.settings.theme) return parsed.settings.theme;
      }
    } catch (_) {
      // ignore
    }
    return "light";
  }

  function setStoredTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      const raw = localStorage.getItem(QUIZ_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : { history: {}, exam40History: [], settings: {} };
      parsed.settings = { ...(parsed.settings || {}), theme };
      localStorage.setItem(QUIZ_STORAGE_KEY, JSON.stringify(parsed));
    } catch (_) {
      // ignore
    }
  }

  function stripVN(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/Đ/g, "D")
      .toLowerCase();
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

  function updateStats() {
    const slideOnlyCount = topics.filter((t) => t.slideOnly).length;
    el("th-total").textContent = String(topics.length);
    el("th-slide-only").textContent = String(slideOnlyCount);
    el("th-mastered").textContent = `${mastered.size}/${topics.length}`;
  }

  function renderChapterChips() {
    const box = el("th-chapter-filters");
    box.innerHTML =
      `<button type="button" class="f-chip ${activeChapter === 0 ? "active" : ""}" data-ch="0">Mọi chương</button>` +
      chapters
        .map((c) => {
          const cnt = topics.filter((t) => t.chapter === c.id).length;
          return `<button type="button" class="f-chip ${activeChapter === c.id ? "active" : ""}" data-ch="${c.id}">${c.short} (${cnt})</button>`;
        })
        .join("");
  }

  function getFilteredTopics() {
    const q = stripVN(searchQuery.trim());
    return topics.filter((t) => {
      const ch = chapterById.get(t.chapter);
      if (activeChapter !== 0 && t.chapter !== activeChapter) return false;
      if (activeScope === "slideOnly" && !t.slideOnly) return false;
      if (activeScope === "part1" && (!ch || ch.part !== 1)) return false;
      if (activeScope === "part2" && (!ch || ch.part !== 2)) return false;
      if (activeScope === "mastered" && !mastered.has(t.id)) return false;
      if (activeScope === "unmastered" && mastered.has(t.id)) return false;

      if (q) {
        const hay = stripVN(
          [
            t.title,
            t.sourceTag,
            t.essence,
            t.pitfalls,
            ...(t.applySteps || []),
            ...(t.formulas || []).map((f) => `${f.name} ${f.latex} ${f.note}`),
            ch ? `${ch.code} ${ch.title}` : ""
          ].join(" ")
        );
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderList() {
    const filtered = getFilteredTopics();
    const listEl = el("th-list");
    el("th-result-info").textContent = `Đang hiển thị ${filtered.length} / ${topics.length} mục lý thuyết & công thức`;

    if (!filtered.length) {
      listEl.innerHTML = `
        <div class="topic-card" style="text-align:center;color:var(--text-muted);padding:34px 20px">
          Không tìm thấy mục lý thuyết nào phù hợp với bộ lọc hiện tại. Thử xóa từ khóa tìm kiếm hoặc chọn "Tất cả 9 chương".
        </div>`;
      return;
    }

    let lastCh = -1;
    const htmlParts = [];

    filtered.forEach((t) => {
      const ch = chapterById.get(t.chapter);
      if (t.chapter !== lastCh) {
        lastCh = t.chapter;
        htmlParts.push(`
          <div class="chapter-divider">
            <span class="part-tag">${ch && ch.part === 1 ? "Phần I • Mạch điện" : "Phần II • Máy điện"}</span>
            <h2>${ch ? `${ch.code}: ${ch.title}` : `Chương ${t.chapter}`}</h2>
          </div>`);
      }

      const isMastered = mastered.has(t.id);
      const formulasHtml = (t.formulas || [])
        .map(
          (f) => `
          <div class="formula-item">
            <div class="formula-name">${f.name}</div>
            <div class="formula-math">$$${f.latex}$$</div>
            ${f.note ? `<div class="formula-note">${f.note}</div>` : ""}
          </div>`
        )
        .join("");

      const applyHtml = (t.applySteps || []).length
        ? `
          <div class="apply-box">
            <div class="apply-box-title">🎯 Cách áp dụng nhanh khi giải bài tập</div>
            <ul>${t.applySteps.map((s) => `<li>${s}</li>`).join("")}</ul>
          </div>`
        : "";

      const relatedHtml = (t.relatedQs || []).length
        ? `<span>Luyện ngay câu trắc nghiệm liên quan:</span>` +
          t.relatedQs
            .map((qid) => `<a class="q-link-pill" href="index.html?q=${qid}" title="Mở Câu #${qid} trong bộ 139 câu">Câu #${qid}</a>`)
            .join("")
        : `<span style="color:var(--accent-text);font-weight:700">✨ Kiến thức bổ sung trực tiếp từ Slide bài giảng BKHN (chưa xuất hiện trong 139 câu)</span>`;

      htmlParts.push(`
        <article class="topic-card ${t.slideOnly ? "is-slide-only" : ""} ${isMastered ? "is-mastered" : ""}" id="topic-${t.id}">
          <div class="topic-head">
            <div>
              <div class="topic-badges">
                <span class="q-num-pill">${ch ? ch.code : `Ch.${t.chapter}`}</span>
                ${t.slideOnly ? `<span class="slide-only-pill">✨ Bổ sung từ Slide</span>` : ""}
                <span class="source-pill">${t.sourceTag}</span>
              </div>
              <h3 class="topic-title">${t.title}</h3>
            </div>
            <button type="button" class="master-btn ${isMastered ? "active" : ""}" data-toggle-master="${t.id}">
              ${isMastered ? "✓ Đã nắm vững" : "○ Đánh dấu đã nắm"}
            </button>
          </div>

          <div class="essence-box"><strong>Bản chất:</strong> ${t.essence}</div>

          ${t.svg ? `<div class="theory-svg-wrap">${t.svg}</div>` : ""}

          <div class="formula-grid">${formulasHtml}</div>

          ${applyHtml}

          ${t.pitfalls ? `<div class="pitfall-box"><strong>⚠ Bẫy trắc nghiệm cần tránh:</strong> ${t.pitfalls}</div>` : ""}

          <div class="related-row">${relatedHtml}</div>
        </article>`);
    });

    listEl.innerHTML = htmlParts.join("");
    renderMath(listEl);
  }

  // ===== Event Listeners =====
  el("btn-theme").addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    setStoredTheme(next);
  });

  el("opt-compact-formula").addEventListener("change", (e) => {
    document.body.classList.toggle("formula-compact", e.target.checked);
  });

  el("th-search").addEventListener("input", (e) => {
    searchQuery = e.target.value;
    el("th-search-clear").classList.toggle("hidden", !searchQuery);
    renderList();
  });

  el("th-search-clear").addEventListener("click", () => {
    searchQuery = "";
    el("th-search").value = "";
    el("th-search-clear").classList.add("hidden");
    renderList();
  });

  el("th-scope-filters").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-scope]");
    if (!btn) return;
    activeScope = btn.getAttribute("data-scope");
    el("th-scope-filters").querySelectorAll("[data-scope]").forEach((b) => {
      b.classList.toggle("active", b === btn);
    });
    renderList();
  });

  el("btn-jump-slide-only").addEventListener("click", () => {
    activeScope = "slideOnly";
    activeChapter = 0;
    el("th-scope-filters").querySelectorAll("[data-scope]").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-scope") === "slideOnly");
    });
    renderChapterChips();
    renderList();
    el("th-result-info").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  el("th-chapter-filters").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-ch]");
    if (!btn) return;
    activeChapter = Number(btn.getAttribute("data-ch"));
    renderChapterChips();
    renderList();
  });

  el("th-list").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-toggle-master]");
    if (!btn) return;
    const id = btn.getAttribute("data-toggle-master");
    if (mastered.has(id)) mastered.delete(id);
    else mastered.add(id);
    saveMastered();
    updateStats();
    renderList();
  });

  const backTopBtn = el("btn-back-top");
  window.addEventListener("scroll", () => {
    backTopBtn.classList.toggle("visible", window.scrollY > 360);
  }, { passive: true });
  backTopBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // ===== Init =====
  setStoredTheme(getStoredTheme());
  updateStats();
  renderChapterChips();
  renderList();

  window.addEventListener("load", () => {
    renderMath(document.body);
  });
})();
