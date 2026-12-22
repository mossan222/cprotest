/**
 * メイン制御スクリプト（app.js）
 * - スクロール連動ステージの切り替え（IntersectionObserver）
 * - 追従ナビ・チートシートバー・縦進捗レールの更新
 * - テスト範囲チェックリストの描画と保存
 * - 「＋」補足解説モーダルの開閉制御
 */
(function () {
  "use strict";

  const CHECKLIST_STORAGE_KEY = "c_exam_checklist_v1";

  /**
   * テスト範囲チェックリストを描画し、チェック状態を localStorage に保存する
   */
  function initChecklist() {
    const grid = document.getElementById("checklist-grid");
    const countEl = document.getElementById("checklist-count");
    const fillEl = document.getElementById("checklist-fill");
    const items = (window.STUDY_DATA && window.STUDY_DATA.checklist) || [];
    if (!grid || items.length === 0) return;

    let checkedMap = {};
    try {
      const saved = localStorage.getItem(CHECKLIST_STORAGE_KEY);
      if (saved) checkedMap = JSON.parse(saved);
    } catch (e) {
      checkedMap = {};
    }

    function updateProgress() {
      const done = items.filter((it) => !!checkedMap[it.id]).length;
      const pct = Math.round((done / items.length) * 100);
      if (countEl) countEl.textContent = `${done} / ${items.length} 完了`;
      if (fillEl) fillEl.style.width = `${pct}%`;
    }

    grid.innerHTML = items.map((it) => {
      const isChecked = !!checkedMap[it.id];
      return `
        <label class="check-item ${isChecked ? "is-done" : ""}" data-chk-wrap="${it.id}">
          <input type="checkbox" data-chk-id="${it.id}" ${isChecked ? "checked" : ""}>
          <span>${it.label}</span>
          <a class="check-jump" href="${it.chapter}">復習→</a>
        </label>
      `;
    }).join("");

    grid.querySelectorAll("[data-chk-id]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const id = cb.getAttribute("data-chk-id");
        checkedMap[id] = cb.checked;
        const wrap = grid.querySelector(`[data-chk-wrap="${id}"]`);
        if (wrap) wrap.classList.toggle("is-done", cb.checked);
        try {
          localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(checkedMap));
        } catch (e) {
          // ストレージ制限時は無視
        }
        updateProgress();
      });
    });

    updateProgress();
  }

  /**
   * 追従チートシートバーとナビゲーションのアクティブ状態を更新する
   */
  function initNavigationAndCheatBar() {
    const cheatTag = document.getElementById("cheat-tag");
    const cheatFormula = document.getElementById("cheat-formula");
    const cheatDrawer = document.getElementById("cheat-drawer");
    const cheatToggle = document.getElementById("cheat-toggle");
    const railFill = document.getElementById("rail-fill");
    const mobileFill = document.getElementById("mobile-progress-fill");
    const navLinksEl = document.querySelector(".nav-links");
    const backBtn = document.getElementById("back-to-top");
    const topNavEl = document.querySelector(".top-nav");
    const cheatBarEl = document.getElementById("cheat-bar");
    const sheets = (window.STUDY_DATA && window.STUDY_DATA.cheatSheets) || {};

    /** 固定ヘッダー（ナビ＋チートバー）の実測高さをCSS変数へ反映し重なりを防ぐ */
    function syncHeaderOffset() {
      const navH = topNavEl ? topNavEl.offsetHeight : 56;
      const cheatH = cheatBarEl ? cheatBarEl.offsetHeight : 44;
      document.documentElement.style.setProperty("--header-offset", `${navH + cheatH}px`);
    }

    if (cheatToggle && cheatDrawer) {
      cheatToggle.addEventListener("click", () => {
        const isOpen = cheatDrawer.classList.toggle("is-open");
        cheatToggle.setAttribute("aria-expanded", String(isOpen));
        cheatToggle.textContent = isOpen ? "閉じる ▴" : "メモを見る ▾";
        syncHeaderOffset();
      });
    }

    window.addEventListener("resize", syncHeaderOffset);
    syncHeaderOffset();

    if (backBtn) {
      backBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    let currentChapter = "";
    function setActiveChapter(chId) {
      if (!chId || chId === currentChapter) return;
      currentChapter = chId;

      const sheet = sheets[chId] || sheets.top;
      if (sheet) {
        document.documentElement.style.setProperty("--active-color", sheet.color);
        document.documentElement.style.setProperty("--active-soft", sheet.soft);
        if (cheatTag) cheatTag.textContent = sheet.tag;
        if (cheatFormula) cheatFormula.textContent = sheet.formula;
        if (cheatDrawer) cheatDrawer.textContent = sheet.detail;
      }

      document.querySelectorAll("[data-nav]").forEach((el) => {
        const active = el.getAttribute("data-nav") === chId;
        el.classList.toggle("is-active", active);
        if (active && navLinksEl && window.innerWidth <= 900) {
          const targetLeft = el.offsetLeft - (navLinksEl.clientWidth / 2) + (el.offsetWidth / 2);
          if (typeof navLinksEl.scrollTo === "function") {
            navLinksEl.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
          } else {
            navLinksEl.scrollLeft = Math.max(0, targetLeft);
          }
        }
      });
      document.querySelectorAll("[data-rail]").forEach((el) => {
        el.classList.toggle("is-active", el.getAttribute("data-rail") === chId);
      });
    }

    const sections = Array.from(document.querySelectorAll("[data-observe-chapter]"));
    function updateOnScroll() {
      const scrollY = window.scrollY || window.pageYOffset;
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docH > 0 ? Math.min(100, Math.max(0, (scrollY / docH) * 100)) : 0;
      if (railFill) railFill.style.height = `${pct}%`;
      if (mobileFill) mobileFill.style.width = `${pct}%`;
      if (backBtn) backBtn.classList.toggle("is-visible", scrollY > 420);

      // 画面上部から約1/3の位置にかかっている章を現在章とする
      const probe = scrollY + window.innerHeight * 0.32;
      let activeId = "top";
      sections.forEach((sec) => {
        if (sec.offsetTop <= probe) {
          activeId = sec.getAttribute("data-observe-chapter");
        }
      });
      setActiveChapter(activeId);
    }

    window.addEventListener("scroll", updateOnScroll, { passive: true });
    updateOnScroll();
  }

  /**
   * 第1〜5章のスクロール連動ステージ（Scrollytelling）を初期化する
   */
  function initScrollytelling() {
    if (!window.STUDY_SCENES) return;

    // 初期描画（全章の Step 0 を表示）
    ["ch1", "ch2", "ch3", "ch4", "ch5"].forEach((ch) => {
      window.STUDY_SCENES.render(ch, 0);
    });

    function activateStep(ch, idx) {
      window.STUDY_SCENES.render(ch, idx);
      document.querySelectorAll(`[data-step^="${ch}:"]`).forEach((card) => {
        const cardIdx = Number(card.getAttribute("data-step").split(":")[1]);
        card.classList.toggle("is-active", cardIdx === idx);
      });
    }

    // ステージ上のドットをクリックしても該当ステップにジャンプ可能にする
    document.querySelectorAll("[data-jump-step]").forEach((dot) => {
      dot.addEventListener("click", () => {
        const [ch, idxStr] = dot.getAttribute("data-jump-step").split(":");
        const idx = Number(idxStr);
        activateStep(ch, idx);
        const card = document.querySelector(`[data-step="${ch}:${idx}"]`);
        if (card) {
          card.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      });
    });

    // ステージ再生・一時停止・折りたたみ・フェーズジャンプのイベント委譲
    document.addEventListener("click", (ev) => {
      const replayBtn = ev.target.closest("[data-replay]");
      if (replayBtn) {
        window.STUDY_SCENES.replay(replayBtn.getAttribute("data-replay"));
        return;
      }
      const pauseBtn = ev.target.closest("[data-pause]");
      if (pauseBtn) {
        window.STUDY_SCENES.togglePause(pauseBtn.getAttribute("data-pause"));
        return;
      }
      const collapseBtn = ev.target.closest("[data-collapse-stage]");
      if (collapseBtn) {
        const ch = collapseBtn.getAttribute("data-collapse-stage");
        const stageEl = document.getElementById(`stage-${ch}`);
        if (stageEl) {
          const collapsed = stageEl.classList.toggle("is-collapsed");
          collapseBtn.textContent = collapsed ? "▼ 図解" : "▲ 隠す";
          collapseBtn.setAttribute("aria-expanded", String(!collapsed));
        }
        return;
      }
      const phaseBtn = ev.target.closest("[data-phase-jump]");
      if (phaseBtn) {
        const [ch, pIdx] = phaseBtn.getAttribute("data-phase-jump").split(":");
        window.STUDY_SCENES.goToPhase(ch, Number(pIdx));
      }
    });

    // IntersectionObserver で画面内の注目カードをアクティブにする（デスクトップ/モバイル切替対応）
    const cards = document.querySelectorAll("[data-step]");
    if ("IntersectionObserver" in window) {
      const mq = window.matchMedia("(max-width: 900px)");
      let observer = null;

      function rebuildObserver() {
        if (observer) observer.disconnect();
        const rootMargin = mq.matches ? "-48% 0px -22% 0px" : "-35% 0px -45% 0px";
        observer = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const [ch, idxStr] = entry.target.getAttribute("data-step").split(":");
              activateStep(ch, Number(idxStr));
            }
          });
        }, {
          root: null,
          rootMargin,
          threshold: 0.05
        });
        cards.forEach((c) => observer.observe(c));
      }

      rebuildObserver();
      if (typeof mq.addEventListener === "function") {
        mq.addEventListener("change", rebuildObserver);
      } else if (typeof mq.addListener === "function") {
        mq.addListener(rebuildObserver);
      }
    }
  }

  /**
   * 「＋」ピルボタンで開く補足解説モーダルを初期化する
   */
  function initModals() {
    const overlay = document.getElementById("modal-overlay");
    const kickerEl = document.getElementById("modal-kicker");
    const titleEl = document.getElementById("modal-title");
    const bodyEl = document.getElementById("modal-body");
    const codeEl = document.getElementById("modal-code");
    const closeBtn = document.getElementById("modal-close");
    const modals = (window.STUDY_DATA && window.STUDY_DATA.modals) || {};

    if (!overlay || !closeBtn) return;

    function openModal(key) {
      const m = modals[key];
      if (!m) return;
      kickerEl.textContent = m.kicker;
      kickerEl.style.background = m.soft;
      kickerEl.style.color = m.color;
      titleEl.textContent = m.title;
      bodyEl.innerHTML = m.body;
      if (m.code) {
        codeEl.style.display = "block";
        codeEl.textContent = m.code;
      } else {
        codeEl.style.display = "none";
      }
      closeBtn.style.background = m.color;
      overlay.classList.add("is-open");
    }

    function closeModal() {
      overlay.classList.remove("is-open");
    }

    document.addEventListener("click", (ev) => {
      const trigger = ev.target.closest("[data-modal]");
      if (trigger) {
        openModal(trigger.getAttribute("data-modal"));
      }
    });

    closeBtn.addEventListener("click", closeModal);
    overlay.addEventListener("click", (ev) => {
      if (ev.target === overlay) closeModal();
    });
    document.addEventListener("keydown", (ev) => {
      if (ev.key === "Escape" && overlay.classList.contains("is-open")) {
        closeModal();
      }
    });
  }

  /** DOM構築完了後にすべてのモジュールを起動 */
  document.addEventListener("DOMContentLoaded", () => {
    initChecklist();
    initNavigationAndCheatBar();
    initScrollytelling();
    initModals();
    if (window.STUDY_SIMULATORS) window.STUDY_SIMULATORS.initAll();
    if (window.STUDY_DRILLS) window.STUDY_DRILLS.init();
    if (window.STUDY_MOCK_EXAM) window.STUDY_MOCK_EXAM.init();
  });
})();
