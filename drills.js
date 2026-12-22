/**
 * 第6章：テスト直前・実戦ドリル（全17問）
 * 間違い探し6問・出力予測5問・穴埋め＆書き換え6問のインタラクティブ採点モジュール。
 */
window.STUDY_DRILLS = (function () {
  "use strict";

  const STORAGE_KEY = "c_exam_drill_solved_v1";

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function loadSolved() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function saveSolved(map) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
    } catch (e) {
      // file:// 環境等でストレージ制限がある場合はメモリのみで継続
    }
  }

  function init() {
    const root = document.getElementById("drill-root");
    const data = window.STUDY_DATA && window.STUDY_DATA.drills;
    if (!root || !data) return;

    const totalCount = data.bugs.length + data.predict.length + data.fill.length;
    const passLine = Math.ceil(totalCount * 0.8);
    let solved = loadSolved();
    let activeTab = "bugs";
    let activeFilter = "all";

    /** 難易度レベルから表示用ラベルとCSSクラスを返す */
    function getLevelMeta(level) {
      if (level === "oni") return { label: "★★ 鬼難問", cls: "is-oni", cardCls: "is-oni" };
      if (level === "hard") return { label: "★ 上級", cls: "is-hard", cardCls: "is-hard" };
      return { label: "基本", cls: "is-basic", cardCls: "" };
    }

    /** 現在の難易度フィルターに合致するか判定 */
    function matchesFilter(q) {
      const lv = q.level || "basic";
      if (activeFilter === "basic") return lv === "basic";
      if (activeFilter === "hard") return lv === "hard" || lv === "oni";
      return true;
    }

    root.innerHTML = `
      <div class="drill-score-bar">
        <div>
          <strong style="font-size:1.05rem;">総合スコア：<span id="drill-score-num">0</span> / ${totalCount} 問クリア</strong>
          <div id="drill-score-msg" style="font-size:0.84rem; color:var(--ink-muted);">目指せ ${passLine}問以上（80%合格ライン）！</div>
        </div>
        <div class="drill-score-controls">
          <div class="progress-track drill-progress-track">
            <div id="drill-score-fill" class="progress-fill" style="background:linear-gradient(90deg, var(--ch2), var(--ch6));"></div>
          </div>
          <button id="drill-reset-btn" class="sim-btn is-outline" type="button">記録をリセット</button>
        </div>
      </div>

      <div class="tab-row">
        <button class="tab-btn is-active" data-drill-tab="bugs" type="button">① 間違い探し（${data.bugs.length}問）</button>
        <button class="tab-btn" data-drill-tab="predict" type="button">② 出力予測（${data.predict.length}問）</button>
        <button class="tab-btn" data-drill-tab="fill" type="button">③ 穴埋め・書き換え（${data.fill.length}問）</button>
      </div>

      <div class="drill-filter-row" role="group" aria-label="難易度フィルター">
        <span class="drill-filter-label">難易度：</span>
        <button class="filter-btn is-active" data-drill-filter="all" type="button">すべて表示</button>
        <button class="filter-btn" data-drill-filter="basic" type="button">基本のみ</button>
        <button class="filter-btn is-hard-btn" data-drill-filter="hard" type="button">★ 上級・鬼難問のみ</button>
      </div>

      <div id="drill-list"></div>
    `;

    const listEl = document.getElementById("drill-list");

    function updateScoreBar() {
      const count = Object.keys(solved).filter((k) => solved[k]).length;
      const pct = Math.round((count / totalCount) * 100);
      document.getElementById("drill-score-num").textContent = String(count);
      document.getElementById("drill-score-fill").style.width = `${pct}%`;
      const msgEl = document.getElementById("drill-score-msg");
      if (count >= totalCount) {
        msgEl.innerHTML = `<span class="stamp stamp-ok">完全制覇！</span> 全${totalCount}問クリアです！本番も自信を持っていきましょう。`;
      } else if (count >= passLine) {
        msgEl.innerHTML = `<span class="stamp stamp-ok">合格ライン突破</span> 達成率 ${pct}%！鬼難問まで全部制覇しよう。`;
      } else {
        msgEl.textContent = `達成率 ${pct}% — 目指せ ${passLine}問以上（80%合格ライン）！`;
      }
    }

    function markSolved(id) {
      solved[id] = true;
      saveSolved(solved);
      updateScoreBar();
    }

    /** ① 間違い探しタブを描画 */
    function renderBugs() {
      listEl.innerHTML = data.bugs.map((q, idx) => {
        if (!matchesFilter(q)) return "";
        const meta = getLevelMeta(q.level);
        const isDone = !!solved[q.id];
        const linesHtml = q.lines.map((line, lIdx) => {
          const lineNo = lIdx + 1;
          const hitCls = isDone && lineNo === q.bugLine ? "is-bug-hit" : "";
          return `<div class="code-line is-clickable ${hitCls}" data-bug-id="${q.id}" data-line="${lineNo}"><span class="code-line-num">${lineNo}</span><span>${esc(line)}</span></div>`;
        }).join("");

        return `
          <div class="drill-item ${meta.cardCls}" id="card-${q.id}">
            <div class="drill-item-head">
              <div class="drill-q-meta">
                <span class="drill-q-num">Q${idx + 1}・間違い探し</span>
                <span class="level-badge ${meta.cls}">${meta.label}</span>
              </div>
              <span id="badge-${q.id}">${isDone ? '<span class="stamp stamp-ok">クリア済み</span>' : '<span style="font-size:0.8rem; color:var(--ink-light);">怪しい行をクリック</span>'}</span>
            </div>
            <h4 style="margin:0 0 6px;">${esc(q.title)}</h4>
            <p style="margin:0 0 12px; font-size:0.9rem; color:var(--ink-muted);">${esc(q.prompt)}</p>
            <div class="code-box">${linesHtml}</div>
            <div id="fb-${q.id}" class="feedback-box ${isDone ? "is-ok" : ""}" style="${isDone ? "" : "display:none;"}">
              ${isDone ? `<strong>正解（${q.bugLine}行目）！</strong><br>${q.explanation}<pre class="modal-code">${esc(q.fixedLine)}</pre>` : ""}
            </div>
          </div>
        `;
      }).join("");

      listEl.querySelectorAll("[data-bug-id]").forEach((rowEl) => {
        rowEl.addEventListener("click", () => {
          const qId = rowEl.getAttribute("data-bug-id");
          const clickedLine = Number(rowEl.getAttribute("data-line"));
          const q = data.bugs.find((item) => item.id === qId);
          if (!q) return;

          const card = document.getElementById(`card-${qId}`);
          const fb = document.getElementById(`fb-${qId}`);
          const badge = document.getElementById(`badge-${qId}`);
          card.querySelectorAll(".code-line").forEach((el) => el.classList.remove("is-bug-miss"));

          fb.style.display = "block";
          if (clickedLine === q.bugLine) {
            rowEl.classList.add("is-bug-hit");
            fb.className = "feedback-box is-ok";
            fb.innerHTML = `<span class="stamp stamp-ok">見破った！</span> <strong>${clickedLine}行目がバグです！</strong><br>${q.explanation}<pre class="modal-code">修正例:\n${esc(q.fixedLine)}</pre>`;
            badge.innerHTML = '<span class="stamp stamp-ok">クリア済み</span>';
            markSolved(q.id);
          } else {
            rowEl.classList.add("is-bug-miss");
            fb.className = "feedback-box is-ng";
            fb.innerHTML = `<strong>${clickedLine}行目は問題ありません！</strong> 別の行をよく見直してみよう（ヒント：変数の型・配列サイズ・終了条件・条件の並び順に注目）。`;
          }
        });
      });
    }

    /** ② 出力予測タブを描画 */
    function renderPredict() {
      listEl.innerHTML = data.predict.map((q, idx) => {
        if (!matchesFilter(q)) return "";
        const meta = getLevelMeta(q.level);
        const isDone = !!solved[q.id];
        const choicesHtml = q.choices.map((c, cIdx) => {
          const cls = isDone && cIdx === q.answer ? "is-correct" : "";
          return `<button class="choice-btn ${cls}" data-pred-id="${q.id}" data-choice="${cIdx}" type="button">${esc(c)}</button>`;
        }).join("");

        return `
          <div class="drill-item ${meta.cardCls}" id="card-${q.id}">
            <div class="drill-item-head">
              <div class="drill-q-meta">
                <span class="drill-q-num">Q${idx + 1}・出力予測</span>
                <span class="level-badge ${meta.cls}">${meta.label}</span>
              </div>
              <span id="badge-${q.id}">${isDone ? '<span class="stamp stamp-ok">クリア済み</span>' : ""}</span>
            </div>
            <h4 style="margin:0 0 8px;">${esc(q.title)}</h4>
            <div class="code-box" style="padding:12px 16px; white-space:pre;">${esc(q.code)}</div>
            <p style="margin:10px 0 4px; font-weight:800; font-size:0.92rem;">${esc(q.inputNote)}</p>
            <div class="choice-grid">${choicesHtml}</div>
            <div id="fb-${q.id}" class="feedback-box ${isDone ? "is-ok" : ""}" style="${isDone ? "" : "display:none;"}">
              ${isDone ? `<strong>正解！</strong> ${q.explanation}` : ""}
            </div>
          </div>
        `;
      }).join("");

      listEl.querySelectorAll("[data-pred-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const qId = btn.getAttribute("data-pred-id");
          const choice = Number(btn.getAttribute("data-choice"));
          const q = data.predict.find((item) => item.id === qId);
          if (!q) return;

          const card = document.getElementById(`card-${qId}`);
          const fb = document.getElementById(`fb-${qId}`);
          const badge = document.getElementById(`badge-${qId}`);
          card.querySelectorAll(".choice-btn").forEach((b) => b.classList.remove("is-wrong", "is-correct"));

          fb.style.display = "block";
          if (choice === q.answer) {
            btn.classList.add("is-correct");
            fb.className = "feedback-box is-ok";
            fb.innerHTML = `<span class="stamp stamp-ok">正解！</span> ${q.explanation}`;
            badge.innerHTML = '<span class="stamp stamp-ok">クリア済み</span>';
            markSolved(q.id);
          } else {
            btn.classList.add("is-wrong");
            fb.className = "feedback-box is-ng";
            fb.innerHTML = `<strong>おしい！</strong> 上から1行ずつ変数の値をメモしながら追い直してみよう。`;
          }
        });
      });
    }

    /** ③ 穴埋め・書き換えタブを描画 */
    function renderFill() {
      listEl.innerHTML = data.fill.map((q, idx) => {
        if (!matchesFilter(q)) return "";
        const meta = getLevelMeta(q.level);
        const isDone = !!solved[q.id];
        let renderedCode = esc(q.template);
        q.blanks.forEach((b) => {
          const opts = b.options.map((opt) => {
            const sel = isDone && opt === b.answer ? "selected" : "";
            return `<option value="${esc(opt)}" ${sel}>${esc(opt)}</option>`;
          }).join("");
          const selectHtml = `<select class="blank-select ${isDone ? "is-ok" : ""}" data-fill-select="${q.id}" data-blank="${b.key}"><option value="">-- 空欄(${b.key}) --</option>${opts}</select>`;
          renderedCode = renderedCode.replace(`___${b.key}___`, selectHtml);
        });

        return `
          <div class="drill-item ${meta.cardCls}" id="card-${q.id}">
            <div class="drill-item-head">
              <div class="drill-q-meta">
                <span class="drill-q-num">Q${idx + 1}・穴埋め・書き換え</span>
                <span class="level-badge ${meta.cls}">${meta.label}</span>
              </div>
              <span id="badge-${q.id}">${isDone ? '<span class="stamp stamp-ok">クリア済み</span>' : ""}</span>
            </div>
            <h4 style="margin:0 0 6px;">${esc(q.title)}</h4>
            <p style="margin:0 0 10px; font-size:0.9rem; color:var(--ink-muted);">${esc(q.prompt)}</p>
            <div class="code-box" style="padding:14px 16px; white-space:pre; line-height:1.9;">${renderedCode}</div>
            <div style="margin-top:12px;">
              <button class="sim-btn" data-fill-check="${q.id}" type="button">採点する</button>
            </div>
            <div id="fb-${q.id}" class="feedback-box ${isDone ? "is-ok" : ""}" style="${isDone ? "" : "display:none;"}">
              ${isDone ? `<strong>全問正解！</strong> ${q.explanation}` : ""}
            </div>
          </div>
        `;
      }).join("");

      listEl.querySelectorAll("[data-fill-check]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const qId = btn.getAttribute("data-fill-check");
          const q = data.fill.find((item) => item.id === qId);
          if (!q) return;

          const selects = listEl.querySelectorAll(`[data-fill-select="${qId}"]`);
          let allOk = true;
          selects.forEach((sel) => {
            const key = sel.getAttribute("data-blank");
            const blank = q.blanks.find((b) => b.key === key);
            sel.classList.remove("is-ok", "is-ng");
            if (blank && sel.value === blank.answer) {
              sel.classList.add("is-ok");
            } else {
              sel.classList.add("is-ng");
              allOk = false;
            }
          });

          const fb = document.getElementById(`fb-${qId}`);
          const badge = document.getElementById(`badge-${qId}`);
          fb.style.display = "block";
          if (allOk) {
            fb.className = "feedback-box is-ok";
            fb.innerHTML = `<span class="stamp stamp-ok">完璧！</span> ${q.explanation}`;
            badge.innerHTML = '<span class="stamp stamp-ok">クリア済み</span>';
            markSolved(q.id);
          } else {
            fb.className = "feedback-box is-ng";
            fb.innerHTML = "<strong>赤枠の空欄を見直してみよう！</strong> まだ選ばれていない、または別の選択肢が正解です。";
          }
        });
      });
    }

    function renderActiveTab() {
      if (activeTab === "bugs") renderBugs();
      else if (activeTab === "predict") renderPredict();
      else renderFill();
    }

    root.querySelectorAll("[data-drill-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        root.querySelectorAll("[data-drill-tab]").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        activeTab = btn.getAttribute("data-drill-tab");
        renderActiveTab();
      });
    });

    root.querySelectorAll("[data-drill-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        root.querySelectorAll("[data-drill-filter]").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        activeFilter = btn.getAttribute("data-drill-filter");
        renderActiveTab();
      });
    });

    document.getElementById("drill-reset-btn").addEventListener("click", () => {
      solved = {};
      saveSolved(solved);
      updateScoreBar();
      renderActiveTab();
    });

    updateScoreBar();
    renderActiveTab();
  }

  return { init };
})();
