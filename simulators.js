/**
 * 各章の触れるミニシミュレーター（全5コーナー / 7機能）
 * window.STUDY_SIMULATORS.initAll() で初期化する。
 */
window.STUDY_SIMULATORS = (function () {
  "use strict";

  /** HTMLエスケープ用ヘルパ */
  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /** 行番号付きコードハイライトHTMLを生成する */
  function buildCodeBox(lines, activeLine) {
    return `<div class="code-box">${lines.map((line, i) => {
      const cls = (i + 1 === activeLine) ? "code-line is-hl" : "code-line";
      return `<div class="${cls}"><span class="code-line-num">${i + 1}</span><span>${esc(line)}</span></div>`;
    }).join("")}</div>`;
  }

  /* ========================================================================
   * 1. 第1章：文字列＆メモリ箱診断シミュレーター
   * ======================================================================== */
  function initCh1StringSim() {
    const root = document.getElementById("sim-ch1");
    if (!root) return;

    root.innerHTML = `
      <div class="sim-controls">
        <label class="sim-field">文字列:
          <input id="sim-str-input" class="sim-input" type="text" value="Hello" maxlength="14" style="width:140px;">
        </label>
        <label class="sim-field">配列サイズ: <strong id="sim-str-size-lbl">6</strong>
          <input id="sim-str-size" type="range" min="1" max="16" value="6" style="max-width:140px;">
        </label>
        <button id="sim-str-bad" class="sim-btn is-outline" type="button">スライド90のBad例(say[5])</button>
        <button id="sim-str-good" class="sim-btn" type="button">安全例(say[10])</button>
      </div>
      <div id="sim-str-code" class="inline-code" style="display:block; padding:8px 12px; margin-bottom:10px; overflow-wrap:anywhere; word-break:break-word; font-size:0.78rem;"></div>
      <div id="sim-str-cells" class="mem-cells"></div>
      <div id="sim-str-msg" class="feedback-box"></div>
    `;

    const inputEl = document.getElementById("sim-str-input");
    const sizeEl = document.getElementById("sim-str-size");
    const sizeLbl = document.getElementById("sim-str-size-lbl");
    const codeEl = document.getElementById("sim-str-code");
    const cellsEl = document.getElementById("sim-str-cells");
    const msgEl = document.getElementById("sim-str-msg");

    function update() {
      const text = inputEl.value;
      const size = Number(sizeEl.value);
      sizeLbl.textContent = String(size);
      const chars = Array.from(text);
      const needed = chars.length + 1;
      const overflow = needed > size;

      codeEl.textContent = `char say[${size}];  strcpy(say, "${text}");  // 文字数 ${chars.length} + '\\0' = 最低 ${needed} マス必要`;

      const totalBoxes = Math.max(size, needed);
      let html = "";
      for (let i = 0; i < totalBoxes; i++) {
        const outOfBounds = i >= size;
        let val = " ";
        let extraCls = "";
        if (i < chars.length) {
          val = `'${chars[i]}'`;
        } else if (i === chars.length) {
          val = "'\\0'";
          extraCls = "is-null";
        } else {
          val = "?";
        }
        if (outOfBounds) extraCls = "is-overflow";
        html += `<div class="mem-cell ${extraCls}"><span class="idx">[${i}]${outOfBounds ? " 領域外" : ""}</span><span class="val">${esc(val)}</span></div>`;
      }
      cellsEl.innerHTML = html;

      if (overflow) {
        msgEl.className = "feedback-box is-ng";
        msgEl.innerHTML = `<span class="stamp stamp-danger">罠！はみ出し</span> <strong>配列サイズ ${size} では足りません！</strong><br>"${esc(text)}" は ${chars.length} 文字＋終端の <code>'\\0'</code> で <strong>最低 ${needed} マス</strong>必要です。`;
      } else {
        msgEl.className = "feedback-box is-ok";
        msgEl.innerHTML = `<span class="stamp stamp-ok">OK!</span> <strong>安全に格納できます。</strong><br>終端 <code>'\\0'</code> がインデックス <code>[${chars.length}]</code> に収まり、<code>printf("%s", say)</code> が正しく止まります。`;
      }
    }

    inputEl.addEventListener("input", update);
    sizeEl.addEventListener("input", update);
    document.getElementById("sim-str-bad").addEventListener("click", () => {
      inputEl.value = "Hello";
      sizeEl.value = "5";
      update();
    });
    document.getElementById("sim-str-good").addEventListener("click", () => {
      inputEl.value = "Hello";
      sizeEl.value = "10";
      update();
    });
    update();
  }

  /* ========================================================================
   * 2. 第2章：二次方程式 / 二分法 / 数値積分（3タブシミュレーター）
   * ======================================================================== */
  function initCh2MathSim() {
    const root = document.getElementById("sim-ch2");
    if (!root) return;

    root.innerHTML = `
      <div class="tab-row">
        <button class="tab-btn is-active" data-ch2-tab="quad" type="button">① 二次方程式（7-1 / 7-3）</button>
        <button class="tab-btn" data-ch2-tab="bisect" type="button">② 二分法 √n（7-2）</button>
        <button class="tab-btn" data-ch2-tab="integ" type="button">③ 数値積分 ∫log x dx（12-1）</button>
      </div>
      <div id="sim-ch2-body"></div>
    `;

    const bodyEl = document.getElementById("sim-ch2-body");
    let bisectTimer = null;

    function stopTimers() {
      if (bisectTimer) {
        clearInterval(bisectTimer);
        bisectTimer = null;
      }
    }

    function renderQuad() {
      stopTimers();
      bodyEl.innerHTML = `
        <div class="sim-controls">
          <label class="sim-field">a = <input id="q-a" class="sim-input" type="number" step="any" value="1" style="width:74px;"></label>
          <label class="sim-field">b = <input id="q-b" class="sim-input" type="number" step="any" value="-3" style="width:74px;"></label>
          <label class="sim-field">c = <input id="q-c" class="sim-input" type="number" step="any" value="2" style="width:74px;"></label>
          <button class="sim-btn is-outline" data-qpreset="1,-3,2" type="button">d &gt; 0 例</button>
          <button class="sim-btn is-outline" data-qpreset="1,-2,1" type="button">d = 0 例</button>
          <button class="sim-btn is-outline" data-qpreset="1,2,5" type="button">d &lt; 0 例</button>
        </div>
        <div id="q-out" class="feedback-box"></div>
      `;
      const aEl = document.getElementById("q-a");
      const bEl = document.getElementById("q-b");
      const cEl = document.getElementById("q-c");
      const outEl = document.getElementById("q-out");

      function calc() {
        const a = Number(aEl.value);
        const b = Number(bEl.value);
        const c = Number(cEl.value);
        if (!a) {
          outEl.className = "feedback-box is-ng";
          outEl.innerHTML = "<code>a = 0</code> だと <code>2 * a</code> がゼロ除算になります！<code>a != 0</code> の数を試してください。";
          return;
        }
        const d = b * b - 4 * a * c;
        let branch = "";
        let res = "";
        let warn = "";
        if (d > 0) {
          const x1 = (-b + Math.sqrt(d)) / (2 * a);
          const x2 = (-b - Math.sqrt(d)) / (2 * a);
          branch = "if (d > 0) のルート";
          res = `x1 = ${x1.toFixed(6)},  x2 = ${x2.toFixed(6)}`;
          outEl.className = "feedback-box is-ok";
        } else if (d === 0) {
          const x1 = -b / (2 * a);
          branch = "else if (d == 0) のルート";
          res = `x = ${x1.toFixed(6)}（重解）`;
          outEl.className = "feedback-box";
        } else {
          const re = -b / (2 * a);
          const im = Math.sqrt(-d) / (2 * a);
          branch = "else (d < 0) のルート";
          res = `x1 = ${re.toFixed(6)} + ${Math.abs(im).toFixed(6)}i<br>x2 = ${re.toFixed(6)} - ${Math.abs(im).toFixed(6)}i`;
          warn = "<br><small>※課題 7-1 のように分岐前に <code>sqrt(d)</code> を計算すると <code>NaN</code> が出るため、<code>d &lt; 0</code> では <code>sqrt(-d)</code> を使う分岐内計算が安全です。</small>";
          outEl.className = "feedback-box is-ng";
        }
        outEl.innerHTML = `<strong>判別式 d = ${d.toFixed(4)}</strong> → <strong>${branch}</strong><br><code>${res}</code>${warn}`;
      }

      [aEl, bEl, cEl].forEach((el) => el.addEventListener("input", calc));
      bodyEl.querySelectorAll("[data-qpreset]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const [pa, pb, pc] = btn.getAttribute("data-qpreset").split(",");
          aEl.value = pa; bEl.value = pb; cEl.value = pc;
          calc();
        });
      });
      calc();
    }

    function renderBisect() {
      stopTimers();
      bodyEl.innerHTML = `
        <div class="sim-controls">
          <label class="sim-field">√n の n =
            <input id="bi-n" class="sim-input" type="number" min="1" max="100" step="any" value="2" style="width:84px;">
          </label>
          <button id="bi-step" class="sim-btn" type="button">1ステップ進める</button>
          <button id="bi-auto" class="sim-btn is-outline" type="button">自動再生</button>
          <button id="bi-reset" class="sim-btn is-outline" type="button">リセット</button>
        </div>
        <div id="bi-bar" style="margin-bottom:12px;"></div>
        <div class="table-scroll" style="max-height:220px; overflow:auto;">
          <table class="data-table">
            <thead><tr><th>回数</th><th>l (下限)</th><th>h (上限)</th><th>m = (l+h)/2</th><th>s = m*m - n</th><th>判定</th></tr></thead>
            <tbody id="bi-tbody"></tbody>
          </table>
        </div>
      `;

      const nEl = document.getElementById("bi-n");
      const tbody = document.getElementById("bi-tbody");
      const barEl = document.getElementById("bi-bar");
      let state = null;

      function reset() {
        stopTimers();
        const n = Math.max(0.01, Number(nEl.value) || 2);
        const l = 0;
        const h = Math.max(1, n);
        const m = (l + h) / 2;
        const s = m * m - n;
        state = { n, l, h, m, s, step: 0, history: [{ step: 0, l, h, m, s, act: "初期状態" }] };
        draw();
      }

      function stepOnce() {
        if (!state) reset();
        if (Math.abs(state.s) <= 1e-6 || state.step >= 26) {
          stopTimers();
          return;
        }
        if (state.s > 0) {
          state.h = state.m;
        } else {
          state.l = state.m;
        }
        state.m = (state.l + state.h) / 2;
        state.s = state.m * state.m - state.n;
        state.step += 1;
        const act = Math.abs(state.s) <= 1e-6 ? "収束終了!" : (state.s > 0 ? "s>0 → h=m" : "s<=0 → l=m");
        state.history.push({ step: state.step, l: state.l, h: state.h, m: state.m, s: state.s, act });
        draw();
      }

      function draw() {
        const maxH = Math.max(1, state.n);
        const leftPct = (state.l / maxH) * 100;
        const widthPct = Math.max(0.6, ((state.h - state.l) / maxH) * 100);
        const mPct = (state.m / maxH) * 100;
        const done = Math.abs(state.s) <= 1e-6;
        barEl.innerHTML = `
          <div style="font-size:0.86rem; font-weight:800; margin-bottom:6px;">
            現在の推定 √${state.n} ≒ <span style="color:var(--ch2); font-size:1.05rem;">${state.m.toFixed(6)}</span>
            ${done ? '<span class="stamp stamp-ok">収束！</span>' : ""}
          </div>
          <div style="position:relative; height:22px; background:#e2e8f0; border-radius:999px; overflow:hidden;">
            <div style="position:absolute; left:${leftPct}%; width:${widthPct}%; top:0; bottom:0; background:rgba(234,88,12,0.42); border:2px solid #ea580c;"></div>
            <div style="position:absolute; left:${mPct}%; top:0; bottom:0; width:3px; background:#0f172a;"></div>
          </div>
        `;
        tbody.innerHTML = state.history.slice().reverse().map((row) => `
          <tr>
            <td>${row.step}</td>
            <td>${row.l.toFixed(6)}</td>
            <td>${row.h.toFixed(6)}</td>
            <td><strong>${row.m.toFixed(6)}</strong></td>
            <td>${row.s.toExponential(2)}</td>
            <td>${row.act}</td>
          </tr>
        `).join("");
      }

      nEl.addEventListener("change", reset);
      document.getElementById("bi-step").addEventListener("click", stepOnce);
      document.getElementById("bi-reset").addEventListener("click", reset);
      document.getElementById("bi-auto").addEventListener("click", () => {
        if (bisectTimer) { stopTimers(); return; }
        bisectTimer = setInterval(stepOnce, 350);
      });
      reset();
    }

    function renderInteg() {
      stopTimers();
      bodyEl.innerHTML = `
        <div class="sim-controls">
          <label class="sim-field">刻み幅 dx (a=1, b=3):
            <select id="int-dx" class="sim-select">
              <option value="1">1</option>
              <option value="0.5">0.5</option>
              <option value="0.2" selected>0.2</option>
              <option value="0.1">0.1</option>
              <option value="0.05">0.05</option>
              <option value="0.01">0.01</option>
              <option value="0.001">0.001</option>
            </select>
          </label>
          <span id="int-stats" style="font-size:0.88rem; font-weight:800; width:100%; overflow-wrap:anywhere;"></span>
        </div>
        <canvas id="int-canvas" width="640" height="240" style="width:100%; max-width:640px; height:auto; display:block; border:1px solid var(--border); border-radius:10px; background:#fff;"></canvas>
      `;
      const dxEl = document.getElementById("int-dx");
      const statsEl = document.getElementById("int-stats");
      const canvas = document.getElementById("int-canvas");
      const ctx = canvas.getContext("2d");
      const exact = 3 * Math.log(3) - 2; // ∫_1^3 log(x) dx = [x log x - x]_1^3

      function draw() {
        const a = 1;
        const b = 3;
        const dx = Number(dxEl.value);
        let S = 0;
        let count = 0;
        const bars = [];
        for (let x = a; x < b - dx / 2; x += dx) {
          const y = Math.log(x);
          S += y * dx;
          count += 1;
          if (bars.length < 400) bars.push({ x, y });
        }
        const err = Math.abs(exact - S);
        statsEl.innerHTML = `短冊 <code>${count}</code>枚 ／ 計算値 <strong>S = ${S.toFixed(6)}</strong> ／ 理論値 ${exact.toFixed(6)}（誤差 ${err.toFixed(6)}）`;

        const W = canvas.width;
        const H = canvas.height;
        ctx.clearRect(0, 0, W, H);
        const padL = 48, padR = 24, padT = 20, padB = 34;
        const plotW = W - padL - padR;
        const plotH = H - padT - padB;
        const mapX = (x) => padL + ((x - 0.5) / 3.0) * plotW;
        const mapY = (y) => H - padB - (y / 1.35) * plotH;

        // 軸
        ctx.strokeStyle = "#334155";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(padL, padT);
        ctx.lineTo(padL, H - padB);
        ctx.lineTo(W - padR, H - padB);
        ctx.stroke();

        // 短冊
        bars.forEach((bar) => {
          const x0 = mapX(bar.x);
          const x1 = mapX(bar.x + dx);
          const yTop = mapY(bar.y);
          const yBase = mapY(0);
          ctx.fillStyle = "rgba(16, 185, 129, 0.35)";
          ctx.fillRect(x0, yTop, Math.max(1, x1 - x0), yBase - yTop);
          if (bars.length <= 60) {
            ctx.strokeStyle = "#059669";
            ctx.lineWidth = 1;
            ctx.strokeRect(x0, yTop, Math.max(1, x1 - x0), yBase - yTop);
          }
        });

        // y = log(x) 曲線
        ctx.strokeStyle = "#dc2626";
        ctx.lineWidth = 3;
        ctx.beginPath();
        for (let px = 0.85; px <= 3.35; px += 0.03) {
          const sx = mapX(px);
          const sy = mapY(Math.max(0, Math.log(px)));
          if (px === 0.85) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.stroke();

        // a=1, b=3 ライン
        ctx.fillStyle = "#0f172a";
        ctx.font = "bold 12px sans-serif";
        ctx.fillText("a=1", mapX(1) - 10, H - 12);
        ctx.fillText("b=3", mapX(3) - 10, H - 12);
      }

      dxEl.addEventListener("change", draw);
      draw();
    }

    root.querySelectorAll("[data-ch2-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        root.querySelectorAll("[data-ch2-tab]").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        const t = btn.getAttribute("data-ch2-tab");
        if (t === "quad") renderQuad();
        if (t === "bisect") renderBisect();
        if (t === "integ") renderInteg();
      });
    });
    renderQuad();
  }

  /* ========================================================================
   * 3. 第3章：再帰 kai(n) & nCr ステップ実行機
   * ======================================================================== */
  function initCh3RecSim() {
    const root = document.getElementById("sim-ch3");
    if (!root) return;

    root.innerHTML = `
      <div class="sim-controls">
        <label class="sim-field">n (0〜7):
          <input id="rec-n" class="sim-input" type="number" min="0" max="7" value="5" style="width:68px;">
        </label>
        <label class="sim-field">r (0〜7):
          <input id="rec-r" class="sim-input" type="number" min="0" max="7" value="3" style="width:68px;">
        </label>
        <button id="rec-step" class="sim-btn" type="button">1ステップ進める</button>
        <button id="rec-auto" class="sim-btn is-outline" type="button">自動再生</button>
        <button id="rec-reset" class="sim-btn is-outline" type="button">リセット</button>
      </div>
      <div id="rec-status" class="feedback-box" style="margin-top:0; margin-bottom:12px;"></div>
      <div id="rec-frames" class="stack-frames"></div>
    `;

    const nEl = document.getElementById("rec-n");
    const rEl = document.getElementById("rec-r");
    const statusEl = document.getElementById("rec-status");
    const framesEl = document.getElementById("rec-frames");
    let timer = null;
    let timeline = [];
    let cursor = 0;

    function fact(x) {
      let a = 1;
      for (let i = 2; i <= x; i++) a *= i;
      return a;
    }

    function buildTimeline() {
      const n = Math.max(0, Math.min(7, parseInt(nEl.value, 10) || 0));
      const r = Math.max(0, Math.min(7, parseInt(rEl.value, 10) || 0));
      timeline = [];
      if (n < r) {
        timeline.push({
          status: `n=${n} &lt; r=${r} の異常入力！課題11-1の <code>if (n &lt; 0 || r &lt; 0 || n &lt; r) return 1;</code> で「error」になります。`,
          frames: [{ label: `main(): n=${n}, r=${r} → error (return 1)`, cls: "is-calling", val: "停止" }]
        });
        return;
      }

      // まず kai(n) の呼び出しと戻り値を1ステップずつ積む
      const stack = [];
      for (let k = n; k >= 1; k--) {
        const isBase = k <= 1;
        stack.push({
          label: isBase ? `kai(${k}): if (n <= 1) return 1;` : `kai(${k}): return ${k} * kai(${k - 1});`,
          cls: isBase ? "is-base" : "is-calling",
          val: isBase ? "戻り値 = 1" : "待機中..."
        });
        timeline.push({
          status: isBase
            ? `終了条件に到達！<code>kai(${k})</code> が <code>1</code> を返して折り返します。`
            : `① <code>kai(${k})</code> を呼び出し！<code>kai(${k - 1})</code> の結果待ちで積まれます。`,
          frames: stack.map((f) => ({ ...f }))
        });
      }
      if (n === 0) {
        stack.push({ label: "kai(0): if (n <= 1) return 1;", cls: "is-base", val: "戻り値 = 1" });
        timeline.push({ status: "0! は終了条件で 1 を返します。", frames: stack.map((f) => ({ ...f })) });
      }

      // 戻りフェーズ
      let acc = 1;
      for (let idx = stack.length - 2; idx >= 0; idx--) {
        const k = n - idx;
        acc *= k;
        stack[idx].cls = "is-returning";
        stack[idx].val = `戻り値 = ${k} * ${acc / k} = ${acc}`;
        timeline.push({
          status: `② 下の階から戻ってきた！<code>kai(${k}) = ${acc}</code> が確定しました。`,
          frames: stack.slice(0, idx + 1).map((f) => ({ ...f }))
        });
      }

      const fn = fact(n);
      const fr = fact(r);
      const fnr = fact(n - r);
      const ans = Math.round(fn / (fr * fnr));
      timeline.push({
        status: `完了！<code>ncr(${n}, ${r}) = kai(${n}) / (kai(${r}) * kai(${n - r})) = ${fn} / (${fr} * ${fnr}) = ${ans}通り</code>`,
        frames: [
          { label: `kai(${n}) = ${fn}`, cls: "is-returning", val: "確定" },
          { label: `kai(${r}) = ${fr}`, cls: "is-returning", val: "確定" },
          { label: `kai(${n - r}) = ${fnr}`, cls: "is-returning", val: "確定" },
          { label: `ncr(${n}, ${r}) = ${ans}`, cls: "is-base", val: `${ans}通り` }
        ]
      });
    }

    function render() {
      const snap = timeline[cursor] || timeline[0];
      statusEl.innerHTML = snap.status;
      framesEl.innerHTML = snap.frames.map((f) => `
        <div class="stack-frame ${f.cls}">
          <span>${esc(f.label)}</span>
          <strong>${esc(f.val)}</strong>
        </div>
      `).join("");
    }

    function reset() {
      if (timer) { clearInterval(timer); timer = null; }
      buildTimeline();
      cursor = 0;
      render();
    }

    function next() {
      if (cursor < timeline.length - 1) {
        cursor += 1;
        render();
      } else if (timer) {
        clearInterval(timer);
        timer = null;
      }
    }

    nEl.addEventListener("change", reset);
    rEl.addEventListener("change", reset);
    document.getElementById("rec-reset").addEventListener("click", reset);
    document.getElementById("rec-step").addEventListener("click", next);
    document.getElementById("rec-auto").addEventListener("click", () => {
      if (timer) { clearInterval(timer); timer = null; return; }
      if (cursor >= timeline.length - 1) cursor = 0;
      timer = setInterval(next, 650);
    });
    reset();
  }

  /* ========================================================================
   * 4. 第4章：ファイル操作 "r" / "w" / "a" シミュレーター
   * ======================================================================== */
  function initCh4FileSim() {
    const root = document.getElementById("sim-ch4");
    if (!root) return;

    root.innerHTML = `
      <div class="sim-controls">
        <button id="f-read" class="sim-btn" type="button">fopen("r") で fscanf</button>
        <button id="f-write" class="sim-btn" type="button">fopen("w") で fprintf (上書き)</button>
        <button id="f-append" class="sim-btn" type="button">fopen("a") で fprintf (追記)</button>
        <button id="f-null" class="sim-btn is-warn" type="button">存在しないファイルを "r" (NULLエラー)</button>
        <button id="f-reset" class="sim-btn is-outline" type="button">ファイル初期化</button>
      </div>
      <div class="sim-split">
        <div>
          <div style="font-weight:800; font-size:0.86rem; margin-bottom:6px;">仮想ファイル：<code>sample.txt</code> の中身</div>
          <pre id="f-disk" class="modal-code" style="margin-top:0; min-height:140px;"></pre>
          <div id="f-console" class="feedback-box" style="margin-top:10px;"></div>
        </div>
        <div>
          <div style="font-weight:800; font-size:0.86rem; margin-bottom:6px;">実行されたCコード</div>
          <div id="f-code"></div>
        </div>
      </div>
    `;

    const defaultFile = ["80 90", "70 75", "85 95", "60 80", "90 85"];
    let fileLines = defaultFile.slice();
    const diskEl = document.getElementById("f-disk");
    const conEl = document.getElementById("f-console");
    const codeEl = document.getElementById("f-code");

    function show(lines, active, consoleMsg, isNg) {
      diskEl.textContent = fileLines.length ? fileLines.join("\n") : "(空のファイル)";
      codeEl.innerHTML = buildCodeBox(lines, active);
      conEl.className = isNg ? "feedback-box is-ng" : "feedback-box is-ok";
      conEl.innerHTML = consoleMsg;
    }

    document.getElementById("f-read").addEventListener("click", () => {
      const first = (fileLines[0] || "0 0").split(/\s+/);
      const avg = ((Number(first[0]) + Number(first[1])) / 2).toFixed(1);
      show([
        "FILE *fp = fopen(\"sample.txt\", \"r\");",
        "if (fp == NULL) return 1;",
        "fscanf(fp, \"%f %f\", &score[0][0], &score[0][1]);",
        "fclose(fp);"
      ], 3, `<strong>"r" 読み込み成功！</strong><br>1行目から <code>${esc(first[0])}</code> と <code>${esc(first[1])}</code> を読み込みました（平均 ${avg}）。ファイルの中身は変わりません。`, false);
    });

    document.getElementById("f-write").addEventListener("click", () => {
      fileLines = ["平均点: 82.5", "判定: 合格"];
      show([
        "FILE *fp = fopen(\"sample.txt\", \"w\");",
        "if (fp == NULL) return 1;",
        "fprintf(fp, \"平均点: 82.5\\n判定: 合格\\n\");",
        "fclose(fp);"
      ], 3, `<strong>"w" 上書き保存！</strong><br>元の5行データはすべて消去され、新しい内容に書き換わりました。`, false);
    });

    document.getElementById("f-append").addEventListener("click", () => {
      fileLines.push("追記: 100 100");
      show([
        "FILE *fp = fopen(\"sample.txt\", \"a\");",
        "if (fp == NULL) return 1;",
        "fprintf(fp, \"追記: 100 100\\n\");",
        "fclose(fp);"
      ], 3, `<strong>"a" 追記成功！</strong><br>元のデータを残したまま、末尾に新しい行が追加されました。`, false);
    });

    document.getElementById("f-null").addEventListener("click", () => {
      show([
        "FILE *fp = fopen(\"nothing.txt\", \"r\");",
        "if (fp == NULL) {",
        "    printf(\"error\");",
        "    return 1;",
        "}"
      ], 2, `<span class="stamp stamp-danger">NULL!</span> <strong>ファイルが見つからず強制終了</strong><br><code>"r"</code> で存在しないファイルを開くと <code>fp</code> が <code>NULL</code> になります。`, true);
    });

    document.getElementById("f-reset").addEventListener("click", () => {
      fileLines = defaultFile.slice();
      show([
        "FILE *fp = fopen(\"sample.txt\", \"r\");",
        "if (fp == NULL) return 1;",
        "fscanf(fp, \"%f %f\", &score[0][0], &score[0][1]);",
        "fclose(fp);"
      ], 1, "<code>sample.txt</code> を初期の5人分データに戻しました。上のボタンを押して動作を比べてみよう！", false);
    });

    document.getElementById("f-reset").click();
  }

  /* ========================================================================
   * 5. 第5章：単純挿入ソート & 掃き出し法 ステップ実行機（2タブ）
   * ======================================================================== */
  function initCh5AlgoSim() {
    const root = document.getElementById("sim-ch5");
    if (!root) return;

    root.innerHTML = `
      <div class="tab-row">
        <button class="tab-btn is-active" data-ch5-tab="sort" type="button">① 単純挿入ソート（課題 10-1）</button>
        <button class="tab-btn" data-ch5-tab="gauss" type="button">② 掃き出し法 3重ループ（スライド 62・77）</button>
      </div>
      <div id="sim-ch5-body"></div>
    `;

    const bodyEl = document.getElementById("sim-ch5-body");
    let timer = null;

    function stop() {
      if (timer) { clearInterval(timer); timer = null; }
    }

    function renderSort() {
      stop();
      bodyEl.innerHTML = `
        <div class="sim-controls">
          <button id="sort-step" class="sim-btn" type="button">1ステップ進める</button>
          <button id="sort-auto" class="sim-btn is-outline" type="button">自動再生</button>
          <button id="sort-reset" class="sim-btn is-outline" type="button">リセット</button>
          <span id="sort-vars" style="font-family:var(--font-mono); font-size:0.86rem; font-weight:800; width:100%; overflow-wrap:anywhere;"></span>
        </div>
        <div class="sim-split">
          <div>
            <div class="table-scroll">
              <table class="data-table">
                <thead><tr><th>添字</th><th>name</th><th>gold</th><th>silver</th><th>bronze</th></tr></thead>
                <tbody id="sort-tbody"></tbody>
              </table>
            </div>
            <div id="sort-msg" class="feedback-box" style="margin-top:10px;"></div>
          </div>
          <div id="sort-code"></div>
        </div>
      `;

      const sortCodeLines = [
        "for (i = 1; i < 5; i++) {",
        "    tmp = table[i];",
        "    j = i - 1;",
        "    while (j >= 0 && better(tmp, table[j])) {",
        "        table[j + 1] = table[j];",
        "        j = j - 1;",
        "    }",
        "    table[j + 1] = tmp;",
        "}"
      ];

      function better(a, b) {
        return a.gold > b.gold ||
          (a.gold === b.gold && a.silver > b.silver) ||
          (a.gold === b.gold && a.silver === b.silver && a.bronze > b.bronze);
      }

      let steps = [];
      let cur = 0;

      function build() {
        const arr = [
          { name: "JPN", gold: 20, silver: 12, bronze: 13 },
          { name: "FRA", gold: 16, silver: 26, bronze: 22 },
          { name: "USA", gold: 40, silver: 44, bronze: 42 },
          { name: "CHN", gold: 40, silver: 27, bronze: 24 },
          { name: "GBR", gold: 14, silver: 22, bronze: 29 }
        ];
        steps = [{
          arr: arr.map((x) => ({ ...x })),
          i: 1, j: "-", tmp: null, line: 1, targetIdx: -1,
          msg: "初期状態：先頭 [0] JPN だけ並び替え済みとしてスタート！"
        }];
        for (let i = 1; i < arr.length; i++) {
          const tmp = { ...arr[i] };
          let j = i - 1;
          steps.push({
            arr: arr.map((x) => ({ ...x })),
            i, j, tmp: { ...tmp }, line: 2, targetIdx: i,
            msg: `i=${i}: ${tmp.name}(金${tmp.gold}, 銀${tmp.silver}) を tmp に退避します。`
          });
          while (j >= 0 && better(tmp, arr[j])) {
            arr[j + 1] = { ...arr[j] };
            steps.push({
              arr: arr.map((x) => ({ ...x })),
              i, j, tmp: { ...tmp }, line: 5, targetIdx: j + 1,
              msg: `tmp(${tmp.name}) の方が上位なので [${j}] ${arr[j].name} を右へズラします。`
            });
            j -= 1;
          }
          arr[j + 1] = { ...tmp };
          steps.push({
            arr: arr.map((x) => ({ ...x })),
            i, j, tmp: { ...tmp }, line: 8, targetIdx: j + 1,
            msg: `空き位置 j+1 = [${j + 1}] に ${tmp.name} を挿入！`
          });
        }
        steps.push({
          arr: arr.map((x) => ({ ...x })),
          i: 5, j: "-", tmp: null, line: 9, targetIdx: -1,
          msg: "ソート完了！USA(金40・銀44) と CHN(金40・銀27) も銀メダル差で正しく並びました！"
        });
      }

      function draw() {
        const s = steps[cur];
        document.getElementById("sort-vars").textContent = `i=${s.i}, j=${s.j}, tmp=${s.tmp ? s.tmp.name : "なし"}`;
        document.getElementById("sort-msg").innerHTML = s.msg;
        document.getElementById("sort-code").innerHTML = buildCodeBox(sortCodeLines, s.line);
        document.getElementById("sort-tbody").innerHTML = s.arr.map((row, idx) => `
          <tr class="${idx === s.targetIdx ? "is-active-row" : ""}">
            <td>[${idx}]</td>
            <td><strong>${row.name}</strong></td>
            <td>${row.gold}</td>
            <td>${row.silver}</td>
            <td>${row.bronze}</td>
          </tr>
        `).join("");
      }

      function reset() { stop(); build(); cur = 0; draw(); }
      function next() {
        if (cur < steps.length - 1) { cur += 1; draw(); }
        else stop();
      }

      document.getElementById("sort-reset").addEventListener("click", reset);
      document.getElementById("sort-step").addEventListener("click", next);
      document.getElementById("sort-auto").addEventListener("click", () => {
        if (timer) { stop(); return; }
        if (cur >= steps.length - 1) cur = 0;
        timer = setInterval(next, 650);
      });
      reset();
    }

    function renderGauss() {
      stop();
      bodyEl.innerHTML = `
        <div class="sim-controls">
          <button id="gs-step" class="sim-btn" type="button">1ステップ進める</button>
          <button id="gs-auto" class="sim-btn is-outline" type="button">自動再生</button>
          <button id="gs-reset" class="sim-btn is-outline" type="button">リセット</button>
          <span id="gs-vars" style="font-family:var(--font-mono); font-size:0.86rem; font-weight:800; width:100%; overflow-wrap:anywhere;"></span>
        </div>
        <div class="sim-split">
          <div>
            <div class="table-scroll">
              <table class="data-table">
                <thead><tr><th>行</th><th>x1</th><th>x2</th><th>x3</th><th>右辺 b</th></tr></thead>
                <tbody id="gs-tbody"></tbody>
              </table>
            </div>
            <div id="gs-msg" class="feedback-box" style="margin-top:10px;"></div>
          </div>
          <div id="gs-code"></div>
        </div>
      `;

      const gaussCodeLines = [
        "for (i = 0; i < 3; i++) {",
        "    p = a[i][i];  // 操作A: 対角成分を保存",
        "    for (k = 0; k < 4; k++) a[i][k] /= p;",
        "    for (j = 0; j < 3; j++) {",
        "        if (j == i) continue;",
        "        c = a[j][i];  // 操作B: 消したい成分を保存",
        "        for (k = 0; k < 4; k++) a[j][k] -= c * a[i][k];",
        "    }",
        "}"
      ];

      let steps = [];
      let cur = 0;

      function cloneM(m) {
        return m.map((r) => r.slice());
      }

      function build() {
        // スライド77の連立一次方程式: 解は x1=2, x2=1, x3=-1
        const m = [
          [1, 1, 1, 2],
          [1, 2, 2, 2],
          [1, 1, 2, 1]
        ];
        steps = [{
          m: cloneM(m), i: 0, j: "-", p: "-", c: "-", pivot: null, target: null, line: 1,
          msg: "初期行列（スライド77）：x1+x2+x3=2, x1+2x2+2x3=2, x1+x2+2x3=1"
        }];
        for (let i = 0; i < 3; i++) {
          const p = m[i][i];
          for (let k = 0; k < 4; k++) m[i][k] /= p;
          steps.push({
            m: cloneM(m), i, j: "-", p: p.toFixed(2), c: "-", pivot: [i, i], target: null, line: 3,
            msg: `操作A (i=${i}): 対角成分 p=${p.toFixed(2)} を保存し、${i}行目を p で割って対角を 1 にします。`
          });
          for (let j = 0; j < 3; j++) {
            if (j === i) continue;
            const c = m[j][i];
            for (let k = 0; k < 4; k++) m[j][k] -= c * m[i][k];
            steps.push({
              m: cloneM(m), i, j, p: p.toFixed(2), c: c.toFixed(2), pivot: [i, i], target: [j, i], line: 7,
              msg: `操作B (i=${i}, j=${j}): 係数 c=${c.toFixed(2)} を保存し、${j}行目から ${i}行目の c 倍を引いて列 ${i} を 0 にします。`
            });
          }
        }
        steps.push({
          m: cloneM(m), i: 3, j: "-", p: "-", c: "-", pivot: null, target: null, line: 9,
          msg: `掃き出し完了！右辺 b を見ると解は x1=${m[0][3].toFixed(0)}, x2=${m[1][3].toFixed(0)}, x3=${m[2][3].toFixed(0)} です！`
        });
      }

      function draw() {
        const s = steps[cur];
        document.getElementById("gs-vars").textContent = `i=${s.i}, j=${s.j}, p=${s.p}, c=${s.c}`;
        document.getElementById("gs-msg").innerHTML = s.msg;
        document.getElementById("gs-code").innerHTML = buildCodeBox(gaussCodeLines, s.line);
        document.getElementById("gs-tbody").innerHTML = s.m.map((row, r) => `
          <tr>
            <th>${r}行</th>
            ${row.map((val, col) => {
              let cls = "";
              if (s.pivot && s.pivot[0] === r && s.pivot[1] === col) cls = "is-pivot";
              if (s.target && s.target[0] === r && s.target[1] === col) cls = "is-target";
              const clean = Math.abs(val) < 1e-9 ? 0 : val;
              return `<td class="${cls}">${Number.isInteger(clean) ? clean : clean.toFixed(2)}</td>`;
            }).join("")}
          </tr>
        `).join("");
      }

      function reset() { stop(); build(); cur = 0; draw(); }
      function next() {
        if (cur < steps.length - 1) { cur += 1; draw(); }
        else stop();
      }

      document.getElementById("gs-reset").addEventListener("click", reset);
      document.getElementById("gs-step").addEventListener("click", next);
      document.getElementById("gs-auto").addEventListener("click", () => {
        if (timer) { stop(); return; }
        if (cur >= steps.length - 1) cur = 0;
        timer = setInterval(next, 750);
      });
      reset();
    }

    root.querySelectorAll("[data-ch5-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        root.querySelectorAll("[data-ch5-tab]").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        if (btn.getAttribute("data-ch5-tab") === "sort") renderSort();
        else renderGauss();
      });
    });
    renderSort();
  }

  /** すべてのシミュレーターを一括初期化する */
  function initAll() {
    initCh1StringSim();
    initCh2MathSim();
    initCh3RecSim();
    initCh4FileSim();
    initCh5AlgoSim();
  }

  return { initAll };
})();
