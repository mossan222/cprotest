/**
 * スクロール連動ステージ（Scrollytelling）マルチフェーズ・アニメーションエンジン
 * 各ステップは3〜4フェーズのアニメーションを持ち、自動再生・ループ・一時停止・手動フェーズ移動に対応。
 * window.STUDY_SCENES としてグローバルに公開する。
 */
window.STUDY_SCENES = (function () {
  "use strict";

  /** SVGルートラッパー */
  function svgWrap(viewBox, inner) {
    return `<svg viewBox="${viewBox}" xmlns="http://www.w3.org/2000/svg" role="img">${inner}</svg>`;
  }

  /* ========================================================================
   * 第1章：型・メモリ箱・文字列（4ステップ）
   * ======================================================================== */
  const ch1 = [
    {
      label: "STEP 1 / 4：変数という名の「サイズの違う箱」",
      caption: "int は整数、double は精密小数、char は1文字。scanf の型合わせ＆整数除算に注意！",
      phases: [
        {
          title: "① 箱に値が入る",
          duration: 1800,
          render: () => svgWrap("0 0 560 270", `
            <rect x="20" y="34" width="156" height="202" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>
            <text x="98" y="60" text-anchor="middle" font-size="16" font-weight="900" fill="#0369a1">int（整数）</text>
            <rect x="44" y="84" width="108" height="58" rx="10" fill="#fff" stroke="#0284c7" stroke-width="2"/>
            <text x="98" y="121" text-anchor="middle" font-size="25" font-weight="900" fill="#0f172a" class="anim-drop">42</text>
            <text x="98" y="168" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">書式: %d</text>
            <rect x="44" y="188" width="108" height="28" rx="6" fill="#0f172a"/>
            <text x="98" y="206" text-anchor="middle" font-size="11" font-family="monospace" fill="#38bdf8">scanf("%d", &amp;n);</text>

            <rect x="202" y="34" width="168" height="202" rx="14" fill="#ffedd5" stroke="#ea580c" stroke-width="2.5"/>
            <text x="286" y="60" text-anchor="middle" font-size="16" font-weight="900" fill="#c2410c">double / float</text>
            <rect x="220" y="84" width="132" height="58" rx="10" fill="#fff" stroke="#ea580c" stroke-width="2"/>
            <text x="286" y="121" text-anchor="middle" font-size="21" font-weight="900" fill="#0f172a" class="anim-drop d-1">3.14159</text>
            <text x="286" y="168" text-anchor="middle" font-size="13" font-weight="700" fill="#9a3412">入力中…</text>
            <rect x="220" y="188" width="132" height="28" rx="6" fill="#0f172a"/>
            <text x="286" y="206" text-anchor="middle" font-size="11" font-family="monospace" fill="#fb923c">double x;</text>

            <rect x="396" y="34" width="144" height="202" rx="14" fill="#ecfccb" stroke="#65a30d" stroke-width="2.5"/>
            <text x="468" y="60" text-anchor="middle" font-size="16" font-weight="900" fill="#3f6212">char（1文字）</text>
            <rect x="424" y="84" width="88" height="58" rx="10" fill="#fff" stroke="#65a30d" stroke-width="2"/>
            <text x="468" y="121" text-anchor="middle" font-size="25" font-weight="900" fill="#0f172a" class="anim-drop d-2">'A'</text>
            <text x="468" y="168" text-anchor="middle" font-size="13" font-weight="700" fill="#3f6212">書式: %c</text>
            <rect x="412" y="188" width="112" height="28" rx="6" fill="#0f172a"/>
            <text x="468" y="206" text-anchor="middle" font-size="11" font-family="monospace" fill="#a3e635">char c = 'A';</text>
          `)
        },
        {
          title: "② double の鍵 %lf",
          duration: 1900,
          render: () => svgWrap("0 0 560 270", `
            <rect x="28" y="30" width="234" height="210" rx="14" fill="#fef2f2" stroke="#ef4444" stroke-width="2.5"/>
            <text x="145" y="62" text-anchor="middle" font-size="15" font-weight="900" fill="#991b1b">NG: %f で double を読む</text>
            <rect x="52" y="84" width="186" height="44" rx="8" fill="#fff" stroke="#ef4444" stroke-width="2"/>
            <text x="145" y="112" text-anchor="middle" font-size="14" font-family="monospace" font-weight="800" fill="#991b1b">scanf("%f", &amp;x);</text>
            <text x="145" y="172" text-anchor="middle" font-size="34" font-weight="900" fill="#dc2626" class="anim-shake">✕ 鍵が合わない！</text>
            <text x="145" y="212" text-anchor="middle" font-size="12" fill="#7f1d1d">値が壊れて 0.0000 になる原因</text>

            <rect x="298" y="30" width="234" height="210" rx="14" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>
            <text x="415" y="62" text-anchor="middle" font-size="15" font-weight="900" fill="#14532d">OK: %lf の鍵がカチッ！</text>
            <rect x="322" y="84" width="186" height="44" rx="8" fill="#0f172a" class="anim-pulse"/>
            <text x="415" y="112" text-anchor="middle" font-size="14" font-family="monospace" font-weight="900" fill="#4ade80">scanf("%lf", &amp;x);</text>
            <text x="415" y="172" text-anchor="middle" font-size="28" font-weight="900" fill="#15803d" class="anim-pop">◎ 3.14159</text>
            <text x="415" y="212" text-anchor="middle" font-size="12" font-weight="800" fill="#166534">double 入力は必ず %lf（エルエフ）</text>
          `)
        },
        {
          title: "③ 整数除算 5/2 の罠",
          duration: 2400,
          render: () => svgWrap("0 0 560 270", `
            <rect x="26" y="34" width="240" height="202" rx="14" fill="#fff7ed" stroke="#ea580c" stroke-width="2.5"/>
            <text x="146" y="66" text-anchor="middle" font-size="15" font-weight="900" fill="#c2410c">int どうし：5 / 2</text>
            <rect x="64" y="92" width="84" height="54" rx="8" fill="#fff" stroke="#0f172a" stroke-width="2"/>
            <text x="106" y="128" text-anchor="middle" font-size="28" font-weight="900" fill="#0f172a">2</text>
            <g class="anim-drop d-1">
              <rect x="150" y="92" width="66" height="54" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 3"/>
              <text x="183" y="128" text-anchor="middle" font-size="24" font-weight="900" fill="#dc2626">.5</text>
              <line x1="146" y1="82" x2="146" y2="156" stroke="#dc2626" stroke-width="3.5"/>
            </g>
            <text x="146" y="182" text-anchor="middle" font-size="13" font-weight="900" fill="#dc2626">小数点以下がチョキッと消滅！</text>
            <text x="146" y="208" text-anchor="middle" font-size="13" font-family="monospace" font-weight="800" fill="#9a3412">結果 = 2</text>

            <rect x="294" y="34" width="240" height="202" rx="14" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>
            <text x="414" y="66" text-anchor="middle" font-size="15" font-weight="900" fill="#14532d">片方を小数に：5 / 2.0</text>
            <rect x="334" y="92" width="160" height="54" rx="8" fill="#fff" stroke="#16a34a" stroke-width="2.5" class="anim-pop"/>
            <text x="414" y="128" text-anchor="middle" font-size="28" font-weight="900" fill="#15803d">2.5</text>
            <text x="414" y="182" text-anchor="middle" font-size="13" font-weight="800" fill="#14532d">小数点までそのまま残る！</text>
            <text x="414" y="208" text-anchor="middle" font-size="12" font-family="monospace" fill="#166534">(logic + cpro) / 2.0</text>
          `)
        }
      ]
    },
    {
      label: "STEP 2 / 4：文字列の最後には番兵 '\\0' がいる（スライド90）",
      caption: "\"Hello\" は5文字＋終端 '\\0' の合計6マスが必要！printf は '\\0' で止まります。",
      phases: [
        {
          title: "① 1文字ずつ箱へ",
          duration: 1600,
          render: () => {
            const chars = ["'H'", "'e'", "'l'", "'l'", "'o'"];
            const cells = [0, 1, 2, 3, 4, 5, 6, 7].map((idx) => {
              const x = 28 + idx * 64;
              const hasChar = idx < 5;
              const delayCls = idx < 5 ? `anim-drop d-${idx}` : "";
              return `
                <rect x="${x}" y="94" width="56" height="58" rx="8" fill="${hasChar ? "#e0f2fe" : "#f8fafc"}" stroke="${hasChar ? "#0284c7" : "#cbd5e1"}" stroke-width="2"/>
                ${hasChar ? `<text x="${x + 28}" y="130" text-anchor="middle" font-size="18" font-family="monospace" font-weight="900" fill="#0f172a" class="${delayCls}">${chars[idx]}</text>` : ""}
                <text x="${x + 28}" y="172" text-anchor="middle" font-size="12" font-family="monospace" fill="#64748b">[${idx === 7 ? "31" : idx}]</text>
              `;
            }).join("");
            return svgWrap("0 0 560 250", `
              <text x="28" y="42" font-size="15" font-weight="900" fill="#0369a1">char say[32];  strcpy(say, "Hello");</text>
              <text x="28" y="66" font-size="13" fill="#475569">0番目から順番に 'H','e','l','l','o' が1文字ずつ入ります…</text>
              ${cells}
            `);
          }
        },
        {
          title: "② 番兵 '\\0' が出現",
          duration: 1700,
          render: () => {
            const chars = ["'H'", "'e'", "'l'", "'l'", "'o'", "'\\0'"];
            const cells = [0, 1, 2, 3, 4, 5, 6, 7].map((idx) => {
              const x = 28 + idx * 64;
              const isNull = idx === 5;
              const hasChar = idx < 6;
              return `
                <rect x="${x}" y="94" width="56" height="58" rx="8" fill="${isNull ? "#fef3c7" : (hasChar ? "#e0f2fe" : "#f8fafc")}" stroke="${isNull ? "#d97706" : (hasChar ? "#0284c7" : "#cbd5e1")}" stroke-width="${isNull ? "3" : "2"}" class="${isNull ? "anim-pulse" : ""}"/>
                ${hasChar ? `<text x="${x + 28}" y="130" text-anchor="middle" font-size="17" font-family="monospace" font-weight="900" fill="${isNull ? "#b45309" : "#0f172a"}" class="${isNull ? "anim-drop" : ""}">${chars[idx]}</text>` : ""}
                <text x="${x + 28}" y="172" text-anchor="middle" font-size="12" font-family="monospace" fill="#64748b">[${idx === 7 ? "31" : idx}]</text>
              `;
            }).join("");
            return svgWrap("0 0 560 250", `
              <text x="28" y="42" font-size="15" font-weight="900" fill="#b45309">最後に自動で '\\0'（ヌル文字）がセットされる！</text>
              <text x="28" y="66" font-size="13" fill="#475569">これで 5文字 ＋ 1文字 ＝ 6マス使用</text>
              ${cells}
              <rect x="316" y="24" width="216" height="38" rx="10" fill="#d97706" class="anim-pop"/>
              <text x="424" y="48" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">終端の番兵 '\\0' が着地！</text>
            `);
          }
        },
        {
          title: "③ printf がスキャン停止",
          duration: 2400,
          render: () => {
            const chars = ["'H'", "'e'", "'l'", "'l'", "'o'", "'\\0'"];
            const cells = [0, 1, 2, 3, 4, 5, 6, 7].map((idx) => {
              const x = 28 + idx * 64;
              const isNull = idx === 5;
              const hasChar = idx < 6;
              return `
                <rect x="${x}" y="94" width="56" height="58" rx="8" fill="${isNull ? "#fef3c7" : (hasChar ? "#dcfce7" : "#f8fafc")}" stroke="${isNull ? "#d97706" : (hasChar ? "#16a34a" : "#cbd5e1")}" stroke-width="2"/>
                ${hasChar ? `<text x="${x + 28}" y="130" text-anchor="middle" font-size="17" font-family="monospace" font-weight="900" fill="#0f172a">${chars[idx]}</text>` : ""}
                <text x="${x + 28}" y="172" text-anchor="middle" font-size="12" font-family="monospace" fill="#64748b">[${idx === 7 ? "31" : idx}]</text>
              `;
            }).join("");
            return svgWrap("0 0 560 250", `
              <text x="28" y="42" font-size="15" font-weight="900" fill="#15803d">printf("%s", say) が [0] → [5] へスキャンしてピタッと停止！</text>
              ${cells}
              <g class="anim-scan-x">
                <rect x="30" y="88" width="52" height="70" rx="10" fill="none" stroke="#0284c7" stroke-width="3.5"/>
              </g>
              <rect x="28" y="192" width="504" height="40" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="2" class="anim-pop"/>
              <text x="280" y="217" text-anchor="middle" font-size="14" font-weight="900" fill="#065f46">画面出力: "Hello" （'\\0' を見つけたから安全にストップ！）</text>
            `);
          }
        }
      ]
    },
    {
      label: "STEP 3 / 4：Bad! char say[5] に \"Hello\" を入れると暴走",
      caption: "5マスしか用意しないと '\\0' が壁を突き破って予期せぬ動作に！",
      phases: [
        {
          title: "① 5マスが満杯",
          duration: 1600,
          render: () => {
            const chars = ["'H'", "'e'", "'l'", "'l'", "'o'"];
            const cells = chars.map((c, idx) => {
              const x = 44 + idx * 72;
              return `
                <rect x="${x}" y="94" width="62" height="58" rx="8" fill="#ffedd5" stroke="#ea580c" stroke-width="2.5"/>
                <text x="${x + 31}" y="130" text-anchor="middle" font-size="18" font-family="monospace" font-weight="900" fill="#9a3412" class="anim-drop d-${idx}">${c}</text>
                <text x="${x + 31}" y="172" text-anchor="middle" font-size="12" font-family="monospace" fill="#64748b">[${idx}]</text>
              `;
            }).join("");
            return svgWrap("0 0 560 250", `
              <text x="44" y="42" font-size="15" font-weight="900" fill="#c2410c">Bad: char say[5];  strcpy(say, "Hello");</text>
              <text x="44" y="66" font-size="13" fill="#475569">まず 5文字で [0]〜[4] がギッチリ満員になります…</text>
              ${cells}
              <line x1="402" y1="78" x2="402" y2="178" stroke="#0f172a" stroke-width="5"/>
              <text x="466" y="128" text-anchor="middle" font-size="12" font-weight="800" fill="#64748b">ここから領域外</text>
            `);
          }
        },
        {
          title: "② '\\0' が壁に激突",
          duration: 1700,
          render: () => {
            const chars = ["'H'", "'e'", "'l'", "'l'", "'o'"];
            const cells = chars.map((c, idx) => {
              const x = 44 + idx * 72;
              return `
                <rect x="${x}" y="94" width="62" height="58" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="2.5"/>
                <text x="${x + 31}" y="130" text-anchor="middle" font-size="18" font-family="monospace" font-weight="900" fill="#991b1b">${c}</text>
                <text x="${x + 31}" y="172" text-anchor="middle" font-size="12" font-family="monospace" fill="#64748b">[${idx}]</text>
              `;
            }).join("");
            return svgWrap("0 0 560 250", `
              <text x="44" y="42" font-size="15" font-weight="900" fill="#dc2626">6マス目がないので '\\0' が配列の壁を破壊してハミ出す！</text>
              ${cells}
              <line x1="402" y1="78" x2="402" y2="178" stroke="#dc2626" stroke-width="5" stroke-dasharray="6 4" class="anim-shake"/>
              <g class="anim-shake">
                <rect x="416" y="94" width="104" height="58" rx="8" fill="#7f1d1d" stroke="#ef4444" stroke-width="3"/>
                <text x="468" y="120" text-anchor="middle" font-size="16" font-family="monospace" font-weight="900" fill="#fff">'\\0' 衝突!</text>
                <text x="468" y="140" text-anchor="middle" font-size="11" fill="#fecaca">領域外へ侵入</text>
              </g>
            `);
          }
        },
        {
          title: "③ ゴミを読んで暴走",
          duration: 2400,
          render: () => {
            const chars = ["'H'", "'e'", "'l'", "'l'", "'o'"];
            const cells = chars.map((c, idx) => {
              const x = 44 + idx * 72;
              return `
                <rect x="${x}" y="94" width="62" height="58" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
                <text x="${x + 31}" y="130" text-anchor="middle" font-size="18" font-family="monospace" font-weight="900" fill="#991b1b">${c}</text>
              `;
            }).join("");
            return svgWrap("0 0 560 250", `
              <text x="44" y="42" font-size="15" font-weight="900" fill="#dc2626">終端が読めず printf がメモリを突き抜けて暴走！</text>
              ${cells}
              <rect x="416" y="94" width="104" height="58" rx="8" fill="#991b1b"/>
              <text x="468" y="128" text-anchor="middle" font-size="16" font-family="monospace" font-weight="900" fill="#fef2f2">?#$@%&amp;</text>
              <g class="anim-scan-x">
                <rect x="44" y="88" width="62" height="70" rx="10" fill="none" stroke="#ef4444" stroke-width="4"/>
              </g>
              <rect x="44" y="190" width="476" height="44" rx="10" fill="#fef2f2" stroke="#ef4444" stroke-width="2.5" class="anim-pop"/>
              <text x="282" y="217" text-anchor="middle" font-size="14" font-weight="900" fill="#991b1b">NG! "Hello" は最小でも char say[6];（安全なら [32]）にしよう</text>
            `);
          }
        }
      ]
    },
    {
      label: "STEP 4 / 4：文字列のコピーは strcpy、scanf の & ルール",
      caption: "配列は「=」でコピーできない！そして配列名には & を付けない！",
      phases: [
        {
          title: "① strcpy コンベア",
          duration: 1800,
          render: () => svgWrap("0 0 560 260", `
            <rect x="30" y="28" width="500" height="54" rx="10" fill="#fee2e2" stroke="#ef4444" stroke-width="2"/>
            <text x="280" y="61" text-anchor="middle" font-size="16" font-family="monospace" font-weight="900" fill="#991b1b">NG: say = "Hello";   ✕ 配列は「=」で代入できない！</text>

            <rect x="30" y="102" width="500" height="130" rx="14" fill="#ecfdf5" stroke="#16a34a" stroke-width="2.5"/>
            <text x="280" y="132" text-anchor="middle" font-size="15" font-family="monospace" font-weight="900" fill="#14532d">OK: #include &lt;string.h&gt;  →  strcpy(say, "Hello");</text>
            <rect x="60" y="156" width="120" height="48" rx="10" fill="#fff" stroke="#16a34a" stroke-width="2"/>
            <text x="120" y="185" text-anchor="middle" font-size="15" font-family="monospace" font-weight="900">say[32]</text>
            <path d="M 380 180 L 190 180" stroke="#16a34a" stroke-width="4" class="anim-dash"/>
            <polygon points="184,180 198,172 198,188" fill="#16a34a"/>
            <rect x="384" y="156" width="116" height="48" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2" class="anim-slide-l"/>
            <text x="442" y="185" text-anchor="middle" font-size="15" font-family="monospace" font-weight="900">"Hello"</text>
          `)
        },
        {
          title: "② 普通の変数には &",
          duration: 1800,
          render: () => svgWrap("0 0 560 260", `
            <rect x="36" y="34" width="488" height="192" rx="16" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>
            <text x="280" y="70" text-anchor="middle" font-size="16" font-weight="900" fill="#0369a1">int / double は「住所タグ &amp;」を付けて scanf に渡す！</text>
            <rect x="64" y="102" width="188" height="58" rx="10" fill="#0f172a"/>
            <text x="158" y="137" text-anchor="middle" font-size="15" font-family="monospace" font-weight="900" fill="#38bdf8">scanf("%d", &amp;gold);</text>
            <path d="M 258 131 L 348 131" stroke="#dc2626" stroke-width="4" class="anim-dash"/>
            <polygon points="354,131 340,123 340,139" fill="#dc2626"/>
            <rect x="360" y="96" width="136" height="70" rx="12" fill="#fff" stroke="#0284c7" stroke-width="2.5" class="anim-pulse"/>
            <text x="428" y="124" text-anchor="middle" font-size="12" fill="#475569">住所: 0x1040</text>
            <text x="428" y="148" text-anchor="middle" font-size="16" font-family="monospace" font-weight="900">gold = 20</text>
            <text x="280" y="200" text-anchor="middle" font-size="13" font-weight="800" fill="#0c4a6e">変数名だけだと「値」になるため、&amp; で場所（アドレス）を教える</text>
          `)
        },
        {
          title: "③ 配列名には & 不要",
          duration: 2400,
          render: () => svgWrap("0 0 560 260", `
            <rect x="36" y="34" width="488" height="192" rx="16" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>
            <text x="280" y="70" text-anchor="middle" font-size="16" font-weight="900" fill="#14532d">char配列（%s）は「名前そのものが先頭住所」だから &amp; 不要！</text>
            <rect x="58" y="102" width="198" height="58" rx="10" fill="#0f172a"/>
            <text x="157" y="137" text-anchor="middle" font-size="14" font-family="monospace" font-weight="900" fill="#4ade80">scanf("%s", p.name);</text>
            <path d="M 262 131 L 340 131" stroke="#16a34a" stroke-width="4" class="anim-dash"/>
            <polygon points="346,131 332,123 332,139" fill="#16a34a"/>
            <g class="anim-pulse">
              <rect x="352" y="102" width="46" height="58" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>
              <text x="375" y="136" text-anchor="middle" font-size="15" font-family="monospace" font-weight="900">[0]</text>
              <rect x="404" y="102" width="46" height="58" rx="8" fill="#fff" stroke="#16a34a" stroke-width="2"/>
              <text x="427" y="136" text-anchor="middle" font-size="15" font-family="monospace">[1]</text>
              <rect x="456" y="102" width="46" height="58" rx="8" fill="#fff" stroke="#16a34a" stroke-width="2"/>
              <text x="479" y="136" text-anchor="middle" font-size="15" font-family="monospace">[2]</text>
            </g>
            <text x="280" y="200" text-anchor="middle" font-size="13" font-weight="900" fill="#14532d">テスト頻出！ scanf("%s", &amp;p.name) と書いてあったら間違い！</text>
          `)
        }
      ]
    }
  ];

  /* ========================================================================
   * 第2章：分岐・二分法・数値積分（5ステップ）
   * ======================================================================== */
  const ch2 = [
    {
      label: "STEP 1 / 5：if / else if / else の3分岐レール（課題 7-1・7-3）",
      caption: "判別式 d = b*b - 4*a*c の符号で3つのレールに分かれる！",
      phases: [
        {
          title: "① d > 0 実数2解",
          duration: 1600,
          render: () => svgWrap("0 0 560 270", `
            <rect x="20" y="96" width="144" height="72" rx="12" fill="#0f172a"/>
            <text x="92" y="124" text-anchor="middle" font-size="12" fill="#94a3b8">例: d = +5</text>
            <text x="92" y="148" text-anchor="middle" font-size="14" font-family="monospace" font-weight="900" fill="#4ade80">d = b*b - 4*a*c</text>
            <path d="M 164 132 C 210 132, 200 50, 250 50" fill="none" stroke="#16a34a" stroke-width="4.5" class="anim-dash"/>
            <path d="M 164 132 L 250 132" fill="none" stroke="#cbd5e1" stroke-width="2.5"/>
            <path d="M 164 132 C 210 132, 200 214, 250 214" fill="none" stroke="#cbd5e1" stroke-width="2.5"/>
            <circle cx="215" cy="78" r="10" fill="#16a34a" class="anim-pop"/>
            <rect x="250" y="22" width="290" height="56" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="3" class="anim-pulse"/>
            <text x="266" y="45" font-size="13" font-family="monospace" font-weight="900" fill="#14532d">if (d &gt; 0) ★ここを実行！</text>
            <text x="266" y="64" font-size="12" fill="#166534">異なる2つの実数解 x1, x2 を出力</text>
            <rect x="250" y="104" width="290" height="56" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
            <text x="266" y="137" font-size="13" font-family="monospace" fill="#94a3b8">else if (d == 0) （スキップ）</text>
            <rect x="250" y="186" width="290" height="56" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
            <text x="266" y="219" font-size="13" font-family="monospace" fill="#94a3b8">else /* d &lt; 0 */ （スキップ）</text>
          `)
        },
        {
          title: "② d == 0 重解",
          duration: 1600,
          render: () => svgWrap("0 0 560 270", `
            <rect x="20" y="96" width="144" height="72" rx="12" fill="#0f172a"/>
            <text x="92" y="124" text-anchor="middle" font-size="12" fill="#94a3b8">例: d = 0</text>
            <text x="92" y="148" text-anchor="middle" font-size="14" font-family="monospace" font-weight="900" fill="#fb923c">d = b*b - 4*a*c</text>
            <path d="M 164 132 C 210 132, 200 50, 250 50" fill="none" stroke="#cbd5e1" stroke-width="2.5"/>
            <path d="M 164 132 L 250 132" fill="none" stroke="#ea580c" stroke-width="4.5" class="anim-dash"/>
            <path d="M 164 132 C 210 132, 200 214, 250 214" fill="none" stroke="#cbd5e1" stroke-width="2.5"/>
            <circle cx="208" cy="132" r="10" fill="#ea580c" class="anim-pop"/>
            <rect x="250" y="22" width="290" height="56" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
            <text x="266" y="55" font-size="13" font-family="monospace" fill="#94a3b8">if (d &gt; 0) （偽なので通過）</text>
            <rect x="250" y="104" width="290" height="56" rx="10" fill="#ffedd5" stroke="#ea580c" stroke-width="3" class="anim-pulse"/>
            <text x="266" y="127" font-size="13" font-family="monospace" font-weight="900" fill="#9a3412">else if (d == 0) ★ここを実行！</text>
            <text x="266" y="146" font-size="12" fill="#c2410c">重解 x = -b / (2*a) を1つだけ出力</text>
            <rect x="250" y="186" width="290" height="56" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
            <text x="266" y="219" font-size="13" font-family="monospace" fill="#94a3b8">else /* d &lt; 0 */ （スキップ）</text>
          `)
        },
        {
          title: "③ d < 0 虚数解",
          duration: 2100,
          render: () => svgWrap("0 0 560 270", `
            <rect x="20" y="96" width="144" height="72" rx="12" fill="#0f172a"/>
            <text x="92" y="124" text-anchor="middle" font-size="12" fill="#94a3b8">例: d = -4</text>
            <text x="92" y="148" text-anchor="middle" font-size="14" font-family="monospace" font-weight="900" fill="#c084fc">d = b*b - 4*a*c</text>
            <path d="M 164 132 C 210 132, 200 50, 250 50" fill="none" stroke="#cbd5e1" stroke-width="2.5"/>
            <path d="M 164 132 L 250 132" fill="none" stroke="#cbd5e1" stroke-width="2.5"/>
            <path d="M 164 132 C 210 132, 200 214, 250 214" fill="none" stroke="#7c3aed" stroke-width="4.5" class="anim-dash"/>
            <circle cx="215" cy="186" r="10" fill="#7c3aed" class="anim-pop"/>
            <rect x="250" y="22" width="290" height="56" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
            <text x="266" y="55" font-size="13" font-family="monospace" fill="#94a3b8">if (d &gt; 0) （偽）</text>
            <rect x="250" y="104" width="290" height="56" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
            <text x="266" y="137" font-size="13" font-family="monospace" fill="#94a3b8">else if (d == 0) （偽）</text>
            <rect x="250" y="186" width="290" height="56" rx="10" fill="#ede9fe" stroke="#7c3aed" stroke-width="3" class="anim-pulse"/>
            <text x="266" y="209" font-size="13" font-family="monospace" font-weight="900" fill="#5b21b6">else /* d &lt; 0 */ ★ここを実行！</text>
            <text x="266" y="228" font-size="12" fill="#6d28d9">負の数に sqrt しないよう sqrt(-d) を使用！</text>
          `)
        }
      ]
    },
    {
      label: "STEP 2 / 5：二分法（課題 7-2）— 半分ずつ壁を狭める！",
      caption: "l と h の真ん中 m で2乗し、大きすぎたら h=m、小さすぎたら l=m",
      phases: [
        {
          title: "① 区間 [0, 2]",
          duration: 1500,
          render: () => svgWrap("0 0 560 250", `
            <text x="28" y="38" font-size="15" font-weight="900" fill="#c2410c">1回目：√2 を探す（l = 0.0, h = 2.0）</text>
            <line x1="50" y1="120" x2="510" y2="120" stroke="#cbd5e1" stroke-width="8" stroke-linecap="round"/>
            <rect x="50" y="106" width="460" height="28" rx="8" fill="rgba(234, 88, 12, 0.2)" stroke="#ea580c" stroke-width="2.5"/>
            <circle cx="375" cy="120" r="6" fill="#dc2626"/>
            <text x="375" y="160" text-anchor="middle" font-size="12" font-weight="900" fill="#dc2626">真の答え √2≒1.414</text>
            <line x1="280" y1="86" x2="280" y2="148" stroke="#0284c7" stroke-width="4" class="anim-drop"/>
            <text x="280" y="76" text-anchor="middle" font-size="14" font-weight="900" fill="#0284c7">m = 1.0 → 1.0² = 1.0 &lt; 2 (小さすぎ！)</text>
            <text x="280" y="205" text-anchor="middle" font-size="14" font-weight="900" fill="#ea580c">左の壁 l を 1.0 まで右へ進める →</text>
          `)
        },
        {
          title: "② 半分 [1, 2]",
          duration: 1500,
          render: () => svgWrap("0 0 560 250", `
            <text x="28" y="38" font-size="15" font-weight="900" fill="#c2410c">2回目：区間が半分になった！（l = 1.0, h = 2.0）</text>
            <line x1="50" y1="120" x2="510" y2="120" stroke="#cbd5e1" stroke-width="8" stroke-linecap="round"/>
            <rect x="280" y="106" width="230" height="28" rx="8" fill="rgba(234, 88, 12, 0.28)" stroke="#ea580c" stroke-width="2.5" class="anim-slide-r"/>
            <circle cx="375" cy="120" r="6" fill="#dc2626"/>
            <text x="375" y="160" text-anchor="middle" font-size="12" font-weight="900" fill="#dc2626">√2≒1.414</text>
            <line x1="395" y1="86" x2="395" y2="148" stroke="#7c3aed" stroke-width="4" class="anim-drop"/>
            <text x="370" y="76" text-anchor="middle" font-size="14" font-weight="900" fill="#7c3aed">m = 1.5 → 1.5² = 2.25 &gt; 2 (大きすぎ！)</text>
            <text x="280" y="205" text-anchor="middle" font-size="14" font-weight="900" fill="#7c3aed">← 右の壁 h を 1.5 まで左へ縮める</text>
          `)
        },
        {
          title: "③ [1.25, 1.5]",
          duration: 1500,
          render: () => svgWrap("0 0 560 250", `
            <text x="28" y="38" font-size="15" font-weight="900" fill="#0369a1">3〜4回目：さらに半分！（l = 1.25, h = 1.5）</text>
            <line x1="50" y1="120" x2="510" y2="120" stroke="#cbd5e1" stroke-width="8" stroke-linecap="round"/>
            <rect x="337" y="106" width="58" height="28" rx="8" fill="rgba(16, 185, 129, 0.35)" stroke="#10b981" stroke-width="3" class="anim-pop"/>
            <circle cx="375" cy="120" r="6" fill="#dc2626"/>
            <line x1="366" y1="84" x2="366" y2="148" stroke="#0f172a" stroke-width="3.5"/>
            <text x="366" y="74" text-anchor="middle" font-size="14" font-weight="900" fill="#065f46">m = 1.375 → どんどん迫る！</text>
            <text x="280" y="205" text-anchor="middle" font-size="14" font-weight="800" fill="#475569">たった20回ほどで小数第6位までピタリと一致します</text>
          `)
        },
        {
          title: "④ √2 へロックオン",
          duration: 2100,
          render: () => svgWrap("0 0 560 250", `
            <text x="28" y="38" font-size="15" font-weight="900" fill="#15803d">収束完了：m = 1.414214（誤差 1e-6 未満！）</text>
            <line x1="50" y1="120" x2="510" y2="120" stroke="#cbd5e1" stroke-width="8" stroke-linecap="round"/>
            <rect x="370" y="102" width="12" height="36" rx="4" fill="#10b981" class="anim-pulse"/>
            <circle cx="376" cy="120" r="24" fill="none" stroke="#10b981" stroke-width="3" class="anim-pop"/>
            <rect x="130" y="170" width="300" height="48" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5" class="anim-pop"/>
            <text x="280" y="199" text-anchor="middle" font-size="15" font-weight="900" fill="#14532d">挟み撃ち成功！ √2 = 1.414214</text>
          `)
        }
      ]
    },
    {
      label: "STEP 3 / 5：while の終了条件と fabs(s) > 1e-6",
      caption: "プラスでもマイナスでも「差の絶対値」が 0.000001 以下ならゴール！",
      phases: [
        {
          title: "① 左側のズレ(負)",
          duration: 1600,
          render: () => svgWrap("0 0 560 250", `
            <rect x="30" y="24" width="500" height="58" rx="12" fill="#0f172a"/>
            <text x="280" y="59" text-anchor="middle" font-size="16" font-family="monospace" font-weight="900" fill="#fb923c">while (fabs(s) &gt; 1e-6)  // s = -1.0</text>
            <line x1="60" y1="158" x2="500" y2="158" stroke="#64748b" stroke-width="3"/>
            <rect x="210" y="134" width="140" height="48" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
            <text x="280" y="163" text-anchor="middle" font-size="12" font-weight="900" fill="#14532d">ゴール [-1e-6, +1e-6]</text>
            <circle cx="100" cy="158" r="12" fill="#ef4444" class="anim-pulse"/>
            <text x="100" y="124" text-anchor="middle" font-size="13" font-weight="900" fill="#dc2626">s = -1.0 → fabs(s) = 1.0 &gt; 1e-6 (続行!)</text>
          `)
        },
        {
          title: "② 右側のズレ(正)",
          duration: 1600,
          render: () => svgWrap("0 0 560 250", `
            <rect x="30" y="24" width="500" height="58" rx="12" fill="#0f172a"/>
            <text x="280" y="59" text-anchor="middle" font-size="16" font-family="monospace" font-weight="900" fill="#fb923c">while (fabs(s) &gt; 1e-6)  // s = +0.25</text>
            <line x1="60" y1="158" x2="500" y2="158" stroke="#64748b" stroke-width="3"/>
            <rect x="210" y="134" width="140" height="48" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
            <text x="280" y="163" text-anchor="middle" font-size="12" font-weight="900" fill="#14532d">ゴール [-1e-6, +1e-6]</text>
            <circle cx="430" cy="158" r="12" fill="#ea580c" class="anim-slide-r"/>
            <text x="415" y="124" text-anchor="middle" font-size="13" font-weight="900" fill="#c2410c">s = +0.25 → まだ大きい (続行!)</text>
          `)
        },
        {
          title: "③ 緑ゾーン着地！",
          duration: 2300,
          render: () => svgWrap("0 0 560 250", `
            <rect x="30" y="24" width="500" height="58" rx="12" fill="#0f172a"/>
            <text x="280" y="59" text-anchor="middle" font-size="16" font-family="monospace" font-weight="900" fill="#4ade80">fabs(-0.0000004) &lt;= 1e-6 → ループ終了！</text>
            <line x1="60" y1="158" x2="500" y2="158" stroke="#64748b" stroke-width="3"/>
            <rect x="210" y="134" width="140" height="48" rx="10" fill="#bbf7d0" stroke="#16a34a" stroke-width="3" class="anim-pulse"/>
            <circle cx="274" cy="158" r="12" fill="#16a34a" class="anim-pop"/>
            <text x="280" y="216" text-anchor="middle" font-size="14" font-weight="900" fill="#14532d">ピッタリ合格ゾーンに着地！fabs() のおかげで左右どちらも判定OK</text>
          `)
        }
      ]
    },
    {
      label: "STEP 4 / 5：数値積分（スライド95・課題 12-1）",
      caption: "積分とは「幅 dx の長方形（短冊）を1本ずつ並べて足すだけの計算」！",
      phases: [
        {
          title: "① 最初の短冊2本",
          duration: 1500,
          render: () => {
            const bars = [0, 1].map((i) => {
              const x = 120 + i * 52;
              const h = Math.max(22, Math.round(Math.log(1.35 + i * 0.35) * 115));
              return `<rect x="${x}" y="${212 - h}" width="50" height="${h}" fill="rgba(16, 185, 129, 0.45)" stroke="#059669" stroke-width="2" class="anim-grow d-${i}"/>`;
            }).join("");
            return svgWrap("0 0 560 265", `
              <line x1="60" y1="212" x2="500" y2="212" stroke="#0f172a" stroke-width="2.5"/>
              <line x1="80" y1="30" x2="80" y2="230" stroke="#0f172a" stroke-width="2.5"/>
              ${bars}
              <path d="M 92 204 Q 190 120, 460 54" fill="none" stroke="#dc2626" stroke-width="3.5"/>
              <text x="120" y="236" text-anchor="middle" font-size="13" font-weight="900" fill="#dc2626">a</text>
              <text x="432" y="236" text-anchor="middle" font-size="13" font-weight="900" fill="#dc2626">b</text>
              <rect x="270" y="24" width="256" height="46" rx="10" fill="#fffdf7" stroke="#0f172a" stroke-width="2"/>
              <text x="398" y="52" text-anchor="middle" font-size="14" font-family="monospace" font-weight="900" fill="#059669">S = f(a)*dx + ... (増加中!)</text>
            `);
          }
        },
        {
          title: "② 真ん中も追加",
          duration: 1500,
          render: () => {
            const bars = [0, 1, 2, 3].map((i) => {
              const x = 120 + i * 52;
              const h = Math.max(22, Math.round(Math.log(1.35 + i * 0.35) * 115));
              const cls = i >= 2 ? `anim-grow d-${i - 2}` : "";
              return `<rect x="${x}" y="${212 - h}" width="50" height="${h}" fill="rgba(16, 185, 129, 0.45)" stroke="#059669" stroke-width="2" class="${cls}"/>`;
            }).join("");
            return svgWrap("0 0 560 265", `
              <line x1="60" y1="212" x2="500" y2="212" stroke="#0f172a" stroke-width="2.5"/>
              <line x1="80" y1="30" x2="80" y2="230" stroke="#0f172a" stroke-width="2.5"/>
              ${bars}
              <path d="M 92 204 Q 190 120, 460 54" fill="none" stroke="#dc2626" stroke-width="3.5"/>
              <text x="120" y="236" text-anchor="middle" font-size="13" font-weight="900" fill="#dc2626">a</text>
              <text x="432" y="236" text-anchor="middle" font-size="13" font-weight="900" fill="#dc2626">b</text>
              <rect x="270" y="24" width="256" height="46" rx="10" fill="#fffdf7" stroke="#0f172a" stroke-width="2"/>
              <text x="398" y="52" text-anchor="middle" font-size="14" font-family="monospace" font-weight="900" fill="#059669">S += f(x) * dx; （どんどん積算）</text>
            `);
          }
        },
        {
          title: "③ 面積 S が完成！",
          duration: 2200,
          render: () => {
            const bars = [0, 1, 2, 3, 4, 5].map((i) => {
              const x = 120 + i * 52;
              const h = Math.max(22, Math.round(Math.log(1.35 + i * 0.35) * 115));
              const cls = i >= 4 ? `anim-grow d-${i - 4}` : "";
              return `<rect x="${x}" y="${212 - h}" width="50" height="${h}" fill="rgba(16, 185, 129, 0.5)" stroke="#059669" stroke-width="2" class="${cls}"/>`;
            }).join("");
            return svgWrap("0 0 560 265", `
              <line x1="60" y1="212" x2="500" y2="212" stroke="#0f172a" stroke-width="2.5"/>
              <line x1="80" y1="30" x2="80" y2="230" stroke="#0f172a" stroke-width="2.5"/>
              ${bars}
              <path d="M 92 204 Q 190 120, 460 54" fill="none" stroke="#dc2626" stroke-width="3.5"/>
              <text x="120" y="236" text-anchor="middle" font-size="13" font-weight="900" fill="#dc2626">a</text>
              <text x="432" y="236" text-anchor="middle" font-size="13" font-weight="900" fill="#dc2626">b</text>
              <rect x="240" y="24" width="290" height="50" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5" class="anim-pop"/>
              <text x="385" y="54" text-anchor="middle" font-size="14" font-weight="900" fill="#14532d">合計 S ≒ 積分値！ dx が小さいほど高精度</text>
            `);
          }
        }
      ]
    },
    {
      label: "STEP 5 / 5：足し合わせる範囲に注意！（x < b - dx / 2）",
      caption: "b の位置に短冊を置くと右にはみ出す＆小数誤差を防ぐため b - dx/2 で止める！",
      phases: [
        {
          title: "① b の手前まで並ぶ",
          duration: 1600,
          render: () => svgWrap("0 0 560 250", `
            <rect x="70" y="106" width="100" height="94" fill="#bbf7d0" stroke="#16a34a" stroke-width="2.5"/>
            <rect x="170" y="86" width="100" height="114" fill="#bbf7d0" stroke="#16a34a" stroke-width="2.5"/>
            <rect x="270" y="66" width="100" height="134" fill="#bbf7d0" stroke="#16a34a" stroke-width="2.5" class="anim-grow"/>
            <line x1="40" y1="200" x2="520" y2="200" stroke="#0f172a" stroke-width="3"/>
            <line x1="370" y1="26" x2="370" y2="215" stroke="#0284c7" stroke-width="3"/>
            <text x="370" y="236" text-anchor="middle" font-size="14" font-weight="900" fill="#0284c7">b (ゴール)</text>
            <text x="320" y="48" text-anchor="middle" font-size="13" font-weight="800" fill="#16a34a">b - dx の短冊でちょうど b に届く！</text>
          `)
        },
        {
          title: "② x < b だとハミ出し",
          duration: 1700,
          render: () => svgWrap("0 0 560 250", `
            <rect x="70" y="106" width="100" height="94" fill="#bbf7d0" stroke="#16a34a" stroke-width="2"/>
            <rect x="170" y="86" width="100" height="114" fill="#bbf7d0" stroke="#16a34a" stroke-width="2"/>
            <rect x="270" y="66" width="100" height="134" fill="#bbf7d0" stroke="#16a34a" stroke-width="2"/>
            <g class="anim-shake">
              <rect x="370" y="46" width="100" height="154" fill="#fee2e2" stroke="#dc2626" stroke-width="3" stroke-dasharray="6 4"/>
              <text x="420" y="128" text-anchor="middle" font-size="13" font-weight="900" fill="#991b1b">誤差ではみ出し!</text>
            </g>
            <line x1="40" y1="200" x2="520" y2="200" stroke="#0f172a" stroke-width="3"/>
            <line x1="370" y1="26" x2="370" y2="215" stroke="#0284c7" stroke-width="3"/>
            <text x="200" y="46" text-anchor="middle" font-size="13" font-weight="900" fill="#dc2626">2.999999 &lt; 3.0 が真になり余計な1本が足される罠！</text>
          `)
        },
        {
          title: "③ b - dx/2 の壁",
          duration: 2300,
          render: () => svgWrap("0 0 560 250", `
            <rect x="70" y="106" width="100" height="94" fill="#bbf7d0" stroke="#16a34a" stroke-width="2.5"/>
            <rect x="170" y="86" width="100" height="114" fill="#bbf7d0" stroke="#16a34a" stroke-width="2.5"/>
            <rect x="270" y="66" width="100" height="134" fill="#bbf7d0" stroke="#16a34a" stroke-width="2.5"/>
            <line x1="40" y1="200" x2="520" y2="200" stroke="#0f172a" stroke-width="3"/>
            <line x1="320" y1="30" x2="320" y2="215" stroke="#ea580c" stroke-width="4" class="anim-drop"/>
            <rect x="332" y="130" width="166" height="44" rx="10" fill="#0f172a" class="anim-pop"/>
            <text x="415" y="157" text-anchor="middle" font-size="13" font-family="monospace" font-weight="900" fill="#fb923c">x &lt; b - dx / 2</text>
            <text x="320" y="236" text-anchor="middle" font-size="13" font-weight="900" fill="#ea580c">ストッパー壁 b - dx/2 で安全ストップ！</text>
          `)
        }
      ]
    }
  ];

  /* ========================================================================
   * 第3章：関数と再帰（5ステップ：スライド18・課題11-1完全アニメーション）
   * ======================================================================== */
  const ch3 = [
    {
      label: "STEP 1 / 5：関数は「引数を入れて return で返す工場」",
      caption: "課題 8-1 では for ループで 5! = 5×4×3×2×1 を計算した",
      phases: [
        {
          title: "① 材料 n=5 を送る",
          duration: 1500,
          render: () => svgWrap("0 0 560 250", `
            <rect x="28" y="82" width="124" height="84" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>
            <text x="90" y="112" text-anchor="middle" font-size="14" font-weight="900" fill="#0369a1">main()</text>
            <text x="90" y="138" text-anchor="middle" font-size="13" font-family="monospace" font-weight="800">ans = kai(5);</text>
            <path d="M 156 124 L 222 124" stroke="#dc2626" stroke-width="4" class="anim-dash"/>
            <circle cx="190" cy="124" r="14" fill="#dc2626" class="anim-slide-r"/>
            <text x="190" y="129" text-anchor="middle" font-size="12" font-weight="900" fill="#fff">5</text>
            <rect x="230" y="54" width="204" height="144" rx="16" fill="#ecfccb" stroke="#65a30d" stroke-width="2.5"/>
            <text x="332" y="88" text-anchor="middle" font-size="16" font-weight="900" fill="#3f6212">int kai(int n)</text>
            <text x="332" y="126" text-anchor="middle" font-size="13" fill="#475569">材料 n=5 を受け取った！</text>
          `)
        },
        {
          title: "② 工場内で計算中",
          duration: 1600,
          render: () => svgWrap("0 0 560 250", `
            <rect x="28" y="82" width="124" height="84" rx="12" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/>
            <text x="90" y="126" text-anchor="middle" font-size="13" fill="#64748b">main() 待機中…</text>
            <rect x="210" y="44" width="234" height="164" rx="16" fill="#ecfccb" stroke="#65a30d" stroke-width="3"/>
            <g class="anim-spin" transform="translate(414, 74)">
              <circle cx="0" cy="0" r="14" fill="none" stroke="#65a30d" stroke-width="4" stroke-dasharray="5 3"/>
              <circle cx="0" cy="0" r="4" fill="#65a30d"/>
            </g>
            <text x="320" y="78" text-anchor="middle" font-size="16" font-weight="900" fill="#3f6212">int kai(int n)</text>
            <text x="327" y="114" text-anchor="middle" font-size="13" font-family="monospace" font-weight="800">for (i=5; i&gt;=1; i--)</text>
            <text x="327" y="138" text-anchor="middle" font-size="13" font-family="monospace" font-weight="800">  ans *= i;</text>
            <rect x="242" y="156" width="170" height="34" rx="8" fill="#65a30d" class="anim-pulse"/>
            <text x="327" y="178" text-anchor="middle" font-size="14" font-family="monospace" font-weight="900" fill="#fff">5*4*3*2*1 = 120</text>
          `)
        },
        {
          title: "③ return 120 をお届け",
          duration: 2100,
          render: () => svgWrap("0 0 560 250", `
            <rect x="28" y="82" width="144" height="84" rx="12" fill="#dbeafe" stroke="#2563eb" stroke-width="3" class="anim-pulse"/>
            <text x="100" y="112" text-anchor="middle" font-size="14" font-weight="900" fill="#1d4ed8">main()</text>
            <text x="100" y="140" text-anchor="middle" font-size="15" font-family="monospace" font-weight="900" fill="#0f172a">ans = 120!</text>
            <path d="M 244 124 L 176 124" stroke="#2563eb" stroke-width="4" class="anim-dash"/>
            <polygon points="172,124 184,117 184,131" fill="#2563eb"/>
            <rect x="186" y="76" width="54" height="28" rx="8" fill="#2563eb" class="anim-slide-l"/>
            <text x="213" y="95" text-anchor="middle" font-size="13" font-weight="900" fill="#fff">120</text>
            <rect x="250" y="54" width="194" height="144" rx="16" fill="#ecfccb" stroke="#65a30d" stroke-width="2"/>
            <text x="347" y="118" text-anchor="middle" font-size="14" font-family="monospace" font-weight="900" fill="#3f6212">return ans;</text>
            <rect x="460" y="82" width="84" height="84" rx="12" fill="#f8fafc" stroke="#16a34a" stroke-width="2" class="anim-pop"/>
            <text x="502" y="118" text-anchor="middle" font-size="12" font-weight="800" fill="#16a34a">出力</text>
            <text x="502" y="142" text-anchor="middle" font-size="14" font-weight="900">5!=120</text>
          `)
        }
      ]
    },
    {
      label: "STEP 2 / 5：再帰の前半（スライド18 ①関数呼び出し・赤矢印）",
      caption: "自分自身を呼び出しながら、解決を後回しにして階段を降りていく！",
      phases: [
        {
          title: "① kai(5) が呼ぶ",
          duration: 1400,
          render: () => svgWrap("0 0 560 265", `
            <rect x="40" y="22" width="210" height="40" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="2.5" class="anim-pop"/>
            <text x="52" y="47" font-size="13" font-family="monospace" font-weight="900" fill="#0f172a">kai(5): return 5 * kai(4);</text>
            <path d="M 130 64 L 130 96" stroke="#ef4444" stroke-width="3.5" class="anim-dash"/>
            <rect x="118" y="96" width="210" height="40" rx="8" fill="#fff" stroke="#ef4444" stroke-width="2" stroke-dasharray="5 3" class="anim-drop"/>
            <text x="130" y="121" font-size="13" font-family="monospace" fill="#dc2626">kai(4) を呼び出し中…</text>
          `)
        },
        {
          title: "② kai(3) へ潜る",
          duration: 1400,
          render: () => svgWrap("0 0 560 265", `
            <rect x="40" y="22" width="200" height="36" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>
            <text x="52" y="45" font-size="12" font-family="monospace" font-weight="800">kai(5): return 5 * kai(4);</text>
            <rect x="118" y="66" width="200" height="36" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="2" class="anim-drop"/>
            <text x="130" y="89" font-size="12" font-family="monospace" font-weight="800">kai(4): return 4 * kai(3);</text>
            <rect x="196" y="110" width="200" height="36" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="2.5" class="anim-drop d-1"/>
            <text x="208" y="133" font-size="12" font-family="monospace" font-weight="900">kai(3): return 3 * kai(2);</text>
          `)
        },
        {
          title: "③ kai(1) まで到達！",
          duration: 2100,
          render: () => {
            const frames = [
              { n: 5, text: "return 5 * kai(4);" },
              { n: 4, text: "return 4 * kai(3);" },
              { n: 3, text: "return 3 * kai(2);" },
              { n: 2, text: "return 2 * kai(1);" },
              { n: 1, text: "return 1;" }
            ];
            const boxes = frames.map((f, idx) => {
              const x = 40 + idx * 78;
              const y = 20 + idx * 44;
              const cls = idx >= 3 ? `anim-drop d-${idx - 3}` : "";
              return `
                <rect x="${x}" y="${y}" width="176" height="38" rx="8" fill="${idx === 4 ? "#dcfce7" : "#fef2f2"}" stroke="${idx === 4 ? "#16a34a" : "#dc2626"}" stroke-width="2" class="${cls}"/>
                <text x="${x + 10}" y="${y + 24}" font-size="12" font-family="monospace" font-weight="800" fill="#0f172a">kai(${f.n}): ${f.text}</text>
              `;
            }).join("");
            return svgWrap("0 0 560 265", `
              ${boxes}
              <line x1="38" y1="70" x2="310" y2="234" stroke="#ef4444" stroke-width="4" class="anim-dash"/>
              <polygon points="315,237 300,234 308,222" fill="#ef4444"/>
              <text x="120" y="216" font-size="14" font-weight="900" fill="#dc2626">① 関数呼び出し（下に潜る！）</text>
            `);
          }
        }
      ]
    },
    {
      label: "STEP 3 / 5：底に到達！終了条件（ベースケース）が発動",
      caption: "kai(1) で if (n <= 1) return 1; が光って折り返す！",
      phases: [
        {
          title: "① if (n <= 1) 点灯",
          duration: 1500,
          render: () => svgWrap("0 0 560 255", `
            <rect x="60" y="24" width="440" height="90" rx="12" fill="#0f172a"/>
            <text x="80" y="54" font-size="14" font-family="monospace" fill="#94a3b8">int kai(int n) {</text>
            <rect x="74" y="64" width="412" height="34" rx="6" fill="#166534" class="anim-pulse"/>
            <text x="88" y="86" font-size="14" font-family="monospace" font-weight="900" fill="#bbf7d0">  if (n &lt;= 1) { return 1; }  // ← n=1 でヒット！</text>
            <rect x="150" y="142" width="260" height="78" rx="14" fill="#dcfce7" stroke="#16a34a" stroke-width="3" class="anim-pop"/>
            <text x="280" y="186" text-anchor="middle" font-size="18" font-weight="900" fill="#14532d">ここで折り返し！</text>
          `)
        },
        {
          title: "② 戻り値 1 が浮上",
          duration: 1600,
          render: () => svgWrap("0 0 560 255", `
            <rect x="130" y="34" width="300" height="96" rx="16" fill="#dcfce7" stroke="#16a34a" stroke-width="3.5"/>
            <text x="280" y="70" text-anchor="middle" font-size="17" font-weight="900" fill="#14532d">kai(1) が 1 を確定！</text>
            <text x="280" y="98" text-anchor="middle" font-size="13" font-weight="700" fill="#166534">もう下には潜らず、上へ値を返す</text>
            <g class="anim-float">
              <circle cx="280" cy="186" r="32" fill="#eab308" stroke="#854d0e" stroke-width="3"/>
              <text x="280" y="194" text-anchor="middle" font-size="22" font-weight="900" fill="#fff">1</text>
            </g>
          `)
        },
        {
          title: "③ 忘れると墜落注意",
          duration: 2100,
          render: () => svgWrap("0 0 560 255", `
            <rect x="28" y="34" width="244" height="184" rx="14" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>
            <text x="150" y="66" text-anchor="middle" font-size="15" font-weight="900" fill="#14532d">OK：終了条件あり</text>
            <text x="150" y="108" text-anchor="middle" font-size="13" font-family="monospace" font-weight="800">if (n &lt;= 1) return 1;</text>
            <text x="150" y="156" text-anchor="middle" font-size="14" font-weight="900" fill="#16a34a">kai(1) で安全に Uターン</text>

            <rect x="288" y="34" width="244" height="184" rx="14" fill="#fef2f2" stroke="#ef4444" stroke-width="2.5" class="anim-shake"/>
            <text x="410" y="66" text-anchor="middle" font-size="15" font-weight="900" fill="#991b1b">NG：終了条件なし</text>
            <text x="410" y="106" text-anchor="middle" font-size="12" font-family="monospace" fill="#991b1b">kai(1)→kai(0)→kai(-1)</text>
            <text x="410" y="132" text-anchor="middle" font-size="12" font-family="monospace" fill="#991b1b">→kai(-2)→kai(-3)…</text>
            <text x="410" y="176" text-anchor="middle" font-size="14" font-weight="900" fill="#dc2626">無限再帰でクラッシュ！</text>
          `)
        }
      ]
    },
    {
      label: "STEP 4 / 5：再帰の後半（スライド18 戻り値・青矢印）",
      caption: "1 → 2 → 6 → 24 → 120 と掛け算しながら階段を駆け上がる！",
      phases: [
        {
          title: "① 1 → 2 → 6",
          duration: 1500,
          render: () => svgWrap("0 0 560 265", `
            <rect x="350" y="204" width="180" height="36" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
            <text x="362" y="227" font-size="12" font-family="monospace" font-weight="900">kai(1) → 1</text>
            <rect x="274" y="160" width="180" height="36" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5" class="anim-pop"/>
            <text x="286" y="183" font-size="12" font-family="monospace" font-weight="900">kai(2) = 2 * 1 = 2</text>
            <rect x="198" y="116" width="180" height="36" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5" class="anim-pop d-1"/>
            <text x="210" y="139" font-size="12" font-family="monospace" font-weight="900">kai(3) = 3 * 2 = 6</text>
            <rect x="122" y="72" width="180" height="36" rx="8" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.5"/>
            <text x="134" y="95" font-size="12" font-family="monospace" fill="#64748b">kai(4) = 4 * ?</text>
            <rect x="46" y="28" width="180" height="36" rx="8" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.5"/>
            <text x="58" y="51" font-size="12" font-family="monospace" fill="#64748b">kai(5) = 5 * ?</text>
          `)
        },
        {
          title: "② 24 → 120 確定",
          duration: 1500,
          render: () => svgWrap("0 0 560 265", `
            <rect x="350" y="204" width="180" height="36" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
            <text x="362" y="227" font-size="12" font-family="monospace" font-weight="900">kai(1) → 1</text>
            <rect x="274" y="160" width="180" height="36" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
            <text x="286" y="183" font-size="12" font-family="monospace" font-weight="900">kai(2) = 2</text>
            <rect x="198" y="116" width="180" height="36" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
            <text x="210" y="139" font-size="12" font-family="monospace" font-weight="900">kai(3) = 6</text>
            <rect x="122" y="72" width="180" height="36" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5" class="anim-pop"/>
            <text x="134" y="95" font-size="12" font-family="monospace" font-weight="900">kai(4) = 4 * 6 = 24</text>
            <rect x="46" y="28" width="184" height="36" rx="8" fill="#dbeafe" stroke="#1d4ed8" stroke-width="3" class="anim-pop d-1"/>
            <text x="58" y="51" font-size="12" font-family="monospace" font-weight="900">kai(5) = 5 * 24 = 120</text>
          `)
        },
        {
          title: "③ main に 120 到着",
          duration: 2100,
          render: () => svgWrap("0 0 560 265", `
            <rect x="350" y="204" width="180" height="36" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
            <text x="362" y="227" font-size="12" font-family="monospace" font-weight="900">kai(1) → 1</text>
            <rect x="274" y="160" width="180" height="36" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
            <text x="286" y="183" font-size="12" font-family="monospace" font-weight="900">kai(2) = 2</text>
            <rect x="198" y="116" width="180" height="36" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
            <text x="210" y="139" font-size="12" font-family="monospace" font-weight="900">kai(3) = 6</text>
            <rect x="122" y="72" width="180" height="36" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
            <text x="134" y="95" font-size="12" font-family="monospace" font-weight="900">kai(4) = 24</text>
            <rect x="46" y="28" width="184" height="36" rx="8" fill="#dbeafe" stroke="#1d4ed8" stroke-width="3"/>
            <text x="58" y="51" font-size="12" font-family="monospace" font-weight="900">kai(5) = 120</text>
            <line x1="210" y1="74" x2="54" y2="230" stroke="#2563eb" stroke-width="5" class="anim-dash"/>
            <polygon points="48,236 66,232 54,218" fill="#2563eb"/>
            <rect x="76" y="210" width="224" height="36" rx="10" fill="#1d4ed8" class="anim-pop"/>
            <text x="188" y="233" text-anchor="middle" font-size="13" font-weight="900" fill="#fff">main の ans に 120 が戻る！</text>
          `)
        }
      ]
    },
    {
      label: "STEP 5 / 5：課題 11-1（nCr = n! / (r! * (n-r)!)）",
      caption: "ncr(n, r) の中から、再帰関数 kai() を3回呼び出して組み合わせを計算！",
      phases: [
        {
          title: "① 3つの kai を実行",
          duration: 1500,
          render: () => svgWrap("0 0 560 265", `
            <rect x="24" y="42" width="110" height="176" rx="12" fill="#f8fafc" stroke="#64748b" stroke-width="2"/>
            <text x="79" y="88" text-anchor="middle" font-size="16" font-weight="900">n = 5</text>
            <text x="79" y="136" text-anchor="middle" font-size="16" font-weight="900">r = 3</text>
            <text x="79" y="182" text-anchor="middle" font-size="13" font-weight="800" fill="#65a30d">n - r = 2</text>
            <rect x="174" y="34" width="166" height="48" rx="10" fill="#ecfccb" stroke="#65a30d" stroke-width="2.5" class="anim-pop"/>
            <text x="257" y="63" text-anchor="middle" font-size="14" font-family="monospace" font-weight="900" fill="#3f6212">kai(5) = 120</text>
            <rect x="174" y="106" width="166" height="48" rx="10" fill="#ecfccb" stroke="#65a30d" stroke-width="2.5" class="anim-pop d-1"/>
            <text x="257" y="135" text-anchor="middle" font-size="14" font-family="monospace" font-weight="900" fill="#3f6212">kai(3) = 6</text>
            <rect x="174" y="178" width="166" height="48" rx="10" fill="#ecfccb" stroke="#65a30d" stroke-width="2.5" class="anim-pop d-2"/>
            <text x="257" y="207" text-anchor="middle" font-size="14" font-family="monospace" font-weight="900" fill="#3f6212">kai(2) = 2</text>
            <path d="M 134 84 L 174 58 M 134 132 L 174 130 M 134 176 L 174 202" stroke="#65a30d" stroke-width="2.5" class="anim-dash"/>
          `)
        },
        {
          title: "② 割り算マシンへ合流",
          duration: 1500,
          render: () => svgWrap("0 0 560 265", `
            <rect x="24" y="42" width="110" height="176" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
            <text x="79" y="132" text-anchor="middle" font-size="14" font-weight="800">5C3</text>
            <rect x="174" y="34" width="166" height="48" rx="10" fill="#ecfccb" stroke="#65a30d" stroke-width="2"/>
            <text x="257" y="63" text-anchor="middle" font-size="14" font-family="monospace" font-weight="900">120</text>
            <rect x="174" y="106" width="166" height="48" rx="10" fill="#ecfccb" stroke="#65a30d" stroke-width="2"/>
            <text x="257" y="135" text-anchor="middle" font-size="14" font-family="monospace" font-weight="900">6</text>
            <rect x="174" y="178" width="166" height="48" rx="10" fill="#ecfccb" stroke="#65a30d" stroke-width="2"/>
            <text x="257" y="207" text-anchor="middle" font-size="14" font-family="monospace" font-weight="900">2</text>
            <path d="M 340 58 L 386 120 M 340 130 L 386 130 M 340 202 L 386 140" stroke="#0284c7" stroke-width="3.5" class="anim-dash"/>
            <rect x="386" y="74" width="152" height="114" rx="14" fill="#0f172a" class="anim-pulse"/>
            <text x="462" y="114" text-anchor="middle" font-size="13" font-weight="800" fill="#a3e635">計算中…</text>
            <text x="462" y="148" text-anchor="middle" font-size="15" font-family="monospace" font-weight="900" fill="#fff">120 / (6 * 2)</text>
          `)
        },
        {
          title: "③ 10通りが完成！",
          duration: 2100,
          render: () => svgWrap("0 0 560 265", `
            <rect x="174" y="34" width="166" height="48" rx="10" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="2"/>
            <text x="257" y="63" text-anchor="middle" font-size="14" font-family="monospace">kai(5) = 120</text>
            <rect x="174" y="106" width="166" height="48" rx="10" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="2"/>
            <text x="257" y="135" text-anchor="middle" font-size="14" font-family="monospace">kai(3) = 6</text>
            <rect x="174" y="178" width="166" height="48" rx="10" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="2"/>
            <text x="257" y="207" text-anchor="middle" font-size="14" font-family="monospace">kai(2) = 2</text>
            <rect x="374" y="66" width="166" height="128" rx="16" fill="#0f172a" stroke="#65a30d" stroke-width="3" class="anim-pop"/>
            <text x="457" y="104" text-anchor="middle" font-size="13" font-weight="800" fill="#a3e635">ncr(5, 3) 完了</text>
            <text x="457" y="134" text-anchor="middle" font-size="14" font-family="monospace" fill="#cbd5e1">120 / 12</text>
            <text x="457" y="172" text-anchor="middle" font-size="22" font-weight="900" fill="#38bdf8" class="anim-pop d-1">= 10 通り</text>
          `)
        }
      ]
    }
  ];

  /* ========================================================================
   * 第4章：ファイル入出力と2次元配列（4ステップ：スライド89・課題9-1）
   * ======================================================================== */
  const ch4 = [
    {
      label: "STEP 1 / 4：ファイル操作の3手順＋NULLチェック（スライド89）",
      caption: "開く(fopen) → 読み書き(fscanf/fprintf) → 閉じる(fclose) の黄金ルート！",
      phases: [
        {
          title: "① 扉を開く (fopen)",
          duration: 1600,
          render: () => svgWrap("0 0 560 250", `
            <rect x="44" y="42" width="180" height="130" rx="14" fill="#ede9fe" stroke="#7c3aed" stroke-width="3" class="anim-pop"/>
            <text x="134" y="76" text-anchor="middle" font-size="15" font-weight="900" fill="#5b21b6">① ファイルを開く</text>
            <text x="134" y="108" text-anchor="middle" font-size="14" font-family="monospace" font-weight="900">fopen("a.txt","r")</text>
            <rect x="74" y="126" width="120" height="28" rx="6" fill="#16a34a" class="anim-pulse"/>
            <text x="134" y="145" text-anchor="middle" font-size="12" font-weight="900" fill="#fff">fp != NULL OK!</text>
            <rect x="270" y="74" width="246" height="68" rx="12" fill="#fef2f2" stroke="#ef4444" stroke-width="2"/>
            <text x="393" y="103" text-anchor="middle" font-size="12" font-family="monospace" font-weight="900" fill="#991b1b">if (fp == NULL) return 1;</text>
            <text x="393" y="126" text-anchor="middle" font-size="12" fill="#7f1d1d">開けなかったら即ストップ！</text>
          `)
        },
        {
          title: "② 読み書き (コンベア)",
          duration: 1700,
          render: () => svgWrap("0 0 560 250", `
            <rect x="30" y="54" width="150" height="114" rx="14" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
            <text x="105" y="104" text-anchor="middle" font-size="14" font-weight="900" fill="#5b21b6">ファイル倉庫</text>
            <text x="105" y="128" text-anchor="middle" font-size="12" font-family="monospace">80 90 / 70 75</text>

            <path d="M 186 111 L 366 111" stroke="#0284c7" stroke-width="5" class="anim-dash"/>
            <rect x="242" y="84" width="76" height="32" rx="8" fill="#0284c7" class="anim-slide-r"/>
            <text x="280" y="105" text-anchor="middle" font-size="12" font-family="monospace" font-weight="900" fill="#fff">80  90</text>

            <rect x="372" y="54" width="158" height="114" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="3" class="anim-pulse"/>
            <text x="451" y="92" text-anchor="middle" font-size="14" font-weight="900" fill="#0369a1">② 読み書き中</text>
            <text x="451" y="120" text-anchor="middle" font-size="13" font-family="monospace" font-weight="900">fscanf(fp, ...)</text>
            <text x="451" y="144" text-anchor="middle" font-size="13" font-family="monospace" font-weight="900">fprintf(fp, ...)</text>
          `)
        },
        {
          title: "③ 扉を閉じる (fclose)",
          duration: 2100,
          render: () => svgWrap("0 0 560 250", `
            <rect x="130" y="42" width="300" height="134" rx="16" fill="#dcfce7" stroke="#16a34a" stroke-width="3" class="anim-pop"/>
            <text x="280" y="82" text-anchor="middle" font-size="16" font-weight="900" fill="#14532d">③ 最後に必ず扉を閉める！</text>
            <rect x="190" y="104" width="180" height="44" rx="10" fill="#0f172a" class="anim-pulse"/>
            <text x="280" y="131" text-anchor="middle" font-size="16" font-family="monospace" font-weight="900" fill="#4ade80">fclose(fp);</text>
            <text x="280" y="212" text-anchor="middle" font-size="13" font-weight="800" fill="#166534">書き込みのときは fclose() しないと保存が確定しないよ</text>
          `)
        }
      ]
    },
    {
      label: "STEP 2 / 4：\"r\"（読込）・\"w\"（上書）・\"a\"（追記）の違い",
      caption: "\"w\" は中身を真っ白にして書き直すので注意！付け足すなら \"a\"！",
      phases: [
        {
          title: "① \"r\" 読み込み",
          duration: 1600,
          render: () => svgWrap("0 0 560 250", `
            <rect x="44" y="34" width="472" height="184" rx="16" fill="#e0f2fe" stroke="#0284c7" stroke-width="3"/>
            <text x="280" y="70" text-anchor="middle" font-size="18" font-family="monospace" font-weight="900" fill="#0369a1">fopen("sample.txt", "r")  [read]</text>
            <rect x="86" y="96" width="180" height="86" rx="10" fill="#fff" stroke="#0284c7" stroke-width="2"/>
            <text x="176" y="128" text-anchor="middle" font-size="13" font-family="monospace">元の行1: 80 90</text>
            <text x="176" y="156" text-anchor="middle" font-size="13" font-family="monospace">元の行2: 70 75</text>
            <path d="M 274 139 L 334 139" stroke="#0284c7" stroke-width="4" class="anim-dash"/>
            <rect x="342" y="102" width="144" height="74" rx="10" fill="#0f172a" class="anim-pop"/>
            <text x="414" y="136" text-anchor="middle" font-size="13" font-weight="800" fill="#38bdf8">読むだけ！</text>
            <text x="414" y="158" text-anchor="middle" font-size="11" fill="#cbd5e1">中身はそのまま残る</text>
          `)
        },
        {
          title: "② \"w\" 全消し上書き",
          duration: 1700,
          render: () => svgWrap("0 0 560 250", `
            <rect x="44" y="34" width="472" height="184" rx="16" fill="#ffedd5" stroke="#ea580c" stroke-width="3"/>
            <text x="280" y="70" text-anchor="middle" font-size="18" font-family="monospace" font-weight="900" fill="#c2410c">fopen("sample.txt", "w")  [write]</text>
            <rect x="76" y="96" width="190" height="86" rx="10" fill="#fee2e2" stroke="#ef4444" stroke-width="2" class="anim-shake"/>
            <text x="171" y="128" text-anchor="middle" font-size="13" font-family="monospace" fill="#991b1b" text-decoration="line-through">元の行1: 80 90</text>
            <text x="171" y="156" text-anchor="middle" font-size="13" font-weight="900" fill="#dc2626">いったん全部消去！</text>
            <path d="M 274 139 L 330 139" stroke="#ea580c" stroke-width="4" class="anim-dash"/>
            <rect x="336" y="102" width="154" height="74" rx="10" fill="#fff" stroke="#ea580c" stroke-width="2.5" class="anim-drop"/>
            <text x="413" y="136" text-anchor="middle" font-size="13" font-weight="900" fill="#c2410c">新しいデータのみ</text>
            <text x="413" y="158" text-anchor="middle" font-size="11" fill="#9a3412">新規作成＆上書き</text>
          `)
        },
        {
          title: "③ \"a\" 末尾に追記",
          duration: 2100,
          render: () => svgWrap("0 0 560 250", `
            <rect x="44" y="34" width="472" height="184" rx="16" fill="#ede9fe" stroke="#7c3aed" stroke-width="3"/>
            <text x="280" y="70" text-anchor="middle" font-size="18" font-family="monospace" font-weight="900" fill="#5b21b6">fopen("sample.txt", "a")  [append]</text>
            <rect x="120" y="92" width="320" height="104" rx="10" fill="#fff" stroke="#7c3aed" stroke-width="2"/>
            <text x="142" y="120" font-size="13" font-family="monospace">元の行1: 80 90 （そのまま残る）</text>
            <text x="142" y="144" font-size="13" font-family="monospace">元の行2: 70 75 （そのまま残る）</text>
            <rect x="136" y="156" width="288" height="28" rx="6" fill="#ddd6fe" class="anim-drop"/>
            <text x="280" y="175" text-anchor="middle" font-size="13" font-family="monospace" font-weight="900" fill="#5b21b6">+ 追記行: 100 100 （末尾に追加！）</text>
          `)
        }
      ]
    },
    {
      label: "STEP 3 / 4：2次元配列 score[6][3] へデータを入れる（課題 9-1）",
      caption: "6行×3列の成績表。まず sample.txt から5人分の logic と cpro を読み込む",
      phases: [
        {
          title: "① 1〜2人目を読込",
          duration: 1500,
          render: () => {
            const rows = [0, 1, 2, 3, 4, 5].map((r) => {
              const y = 62 + r * 30;
              const filled = r <= 1;
              return `
                <text x="36" y="${y + 18}" font-size="12" font-family="monospace" font-weight="800" fill="#475569">${r === 5 ? "[5]平均" : `[${r}]${r + 1}人目`}</text>
                <rect x="124" y="${y}" width="118" height="25" rx="5" fill="${filled ? "#bae6fd" : "#f8fafc"}" stroke="#0284c7" stroke-width="1.5" class="${filled ? `anim-slide-r d-${r}` : ""}"/>
                <text x="183" y="${y + 17}" text-anchor="middle" font-size="12" font-family="monospace" font-weight="800">${filled ? (75 + r * 3) : "0"}</text>
                <rect x="252" y="${y}" width="118" height="25" rx="5" fill="${filled ? "#bae6fd" : "#f8fafc"}" stroke="#0284c7" stroke-width="1.5" class="${filled ? `anim-slide-r d-${r}` : ""}"/>
                <text x="311" y="${y + 17}" text-anchor="middle" font-size="12" font-family="monospace" font-weight="800">${filled ? (82 - r * 2) : "0"}</text>
                <rect x="380" y="${y}" width="118" height="25" rx="5" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
                <text x="439" y="${y + 17}" text-anchor="middle" font-size="12" font-family="monospace" fill="#94a3b8">0</text>
              `;
            }).join("");
            return svgWrap("0 0 560 258", `
              <text x="183" y="46" text-anchor="middle" font-size="13" font-weight="900" fill="#0369a1">[0] logic</text>
              <text x="311" y="46" text-anchor="middle" font-size="13" font-weight="900" fill="#0369a1">[1] cpro</text>
              <text x="439" y="46" text-anchor="middle" font-size="13" font-weight="900" fill="#64748b">[2] 平均</text>
              ${rows}
            `);
          }
        },
        {
          title: "② 5人分すべて到着",
          duration: 1600,
          render: () => {
            const rows = [0, 1, 2, 3, 4, 5].map((r) => {
              const y = 62 + r * 30;
              const isNew = r >= 2 && r <= 4;
              const filled = r <= 4;
              return `
                <text x="36" y="${y + 18}" font-size="12" font-family="monospace" font-weight="800" fill="#475569">${r === 5 ? "[5]平均" : `[${r}]${r + 1}人目`}</text>
                <rect x="124" y="${y}" width="118" height="25" rx="5" fill="${filled ? "#e0f2fe" : "#f8fafc"}" stroke="#0284c7" stroke-width="1.5" class="${isNew ? `anim-slide-r d-${r - 2}` : ""}"/>
                <text x="183" y="${y + 17}" text-anchor="middle" font-size="12" font-family="monospace" font-weight="800">${filled ? (75 + r * 3) : "0"}</text>
                <rect x="252" y="${y}" width="118" height="25" rx="5" fill="${filled ? "#e0f2fe" : "#f8fafc"}" stroke="#0284c7" stroke-width="1.5" class="${isNew ? `anim-slide-r d-${r - 2}` : ""}"/>
                <text x="311" y="${y + 17}" text-anchor="middle" font-size="12" font-family="monospace" font-weight="800">${filled ? (82 - r * 2) : "0"}</text>
                <rect x="380" y="${y}" width="118" height="25" rx="5" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
                <text x="439" y="${y + 17}" text-anchor="middle" font-size="12" font-family="monospace" fill="#94a3b8">0</text>
              `;
            }).join("");
            return svgWrap("0 0 560 258", `
              <text x="183" y="46" text-anchor="middle" font-size="13" font-weight="900" fill="#0369a1">[0] logic</text>
              <text x="311" y="46" text-anchor="middle" font-size="13" font-weight="900" fill="#0369a1">[1] cpro</text>
              <text x="439" y="46" text-anchor="middle" font-size="13" font-weight="900" fill="#64748b">[2] 平均</text>
              ${rows}
            `);
          }
        },
        {
          title: "③ fclose で次へ",
          duration: 1900,
          render: () => svgWrap("0 0 560 258", `
            <rect x="64" y="40" width="432" height="176" rx="16" fill="#ede9fe" stroke="#7c3aed" stroke-width="3" class="anim-pop"/>
            <text x="280" y="88" text-anchor="middle" font-size="17" font-weight="900" fill="#5b21b6">5人分の読込完了 → fclose(fp);</text>
            <text x="280" y="128" text-anchor="middle" font-size="14" fill="#334155">データを取り終えたらファイルを閉じてOK！</text>
            <rect x="130" y="150" width="300" height="42" rx="10" fill="#0f172a" class="anim-pulse"/>
            <text x="280" y="176" text-anchor="middle" font-size="13" font-weight="800" fill="#c4b5fd">次は配列だけで横・縦の平均を計算しよう</text>
          `)
        }
      ]
    },
    {
      label: "STEP 4 / 4：横（個人平均）と縦（科目平均）を2重ループで埋める",
      caption: "score[i][2] に横の平均、score[5][j] に縦5人分の平均を順番に計算！",
      phases: [
        {
          title: "① 横スキャン(個人平均)",
          duration: 1700,
          render: () => {
            const rows = [0, 1, 2, 3, 4, 5].map((r) => {
              const y = 62 + r * 30;
              const isAvgRow = r === 5;
              const c0 = isAvgRow ? "0" : (75 + r * 3);
              const c1 = isAvgRow ? "0" : (82 - r * 2);
              const c2 = isAvgRow ? "0" : (((75 + r * 3) + (82 - r * 2)) / 2).toFixed(1);
              return `
                <text x="36" y="${y + 18}" font-size="12" font-family="monospace" font-weight="800">${isAvgRow ? "[5]平均" : `[${r}]${r + 1}人目`}</text>
                <rect x="124" y="${y}" width="118" height="25" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
                <text x="183" y="${y + 17}" text-anchor="middle" font-size="12" font-family="monospace">${c0}</text>
                <rect x="252" y="${y}" width="118" height="25" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
                <text x="311" y="${y + 17}" text-anchor="middle" font-size="12" font-family="monospace">${c1}</text>
                <rect x="380" y="${y}" width="118" height="25" rx="5" fill="${isAvgRow ? "#f8fafc" : "#fef3c7"}" stroke="${isAvgRow ? "#cbd5e1" : "#d97706"}" stroke-width="2" class="${isAvgRow ? "" : `anim-pop d-${r}`}"/>
                <text x="439" y="${y + 17}" text-anchor="middle" font-size="12" font-family="monospace" font-weight="900">${c2}</text>
              `;
            }).join("");
            return svgWrap("0 0 560 258", `
              <text x="280" y="38" text-anchor="middle" font-size="14" font-weight="900" fill="#b45309">横方向ループ：score[i][2] = (score[i][0] + score[i][1]) / 2;</text>
              ${rows}
              <g class="anim-scan-y">
                <rect x="120" y="60" width="382" height="29" rx="6" fill="none" stroke="#f59e0b" stroke-width="2.5"/>
              </g>
            `);
          }
        },
        {
          title: "② 縦スキャン(科目平均)",
          duration: 1700,
          render: () => {
            const rows = [0, 1, 2, 3, 4, 5].map((r) => {
              const y = 62 + r * 30;
              const isAvgRow = r === 5;
              const c0 = isAvgRow ? "81.0" : (75 + r * 3);
              const c1 = isAvgRow ? "78.0" : (82 - r * 2);
              const c2 = isAvgRow ? "79.5" : (((75 + r * 3) + (82 - r * 2)) / 2).toFixed(1);
              return `
                <text x="36" y="${y + 18}" font-size="12" font-family="monospace" font-weight="800" fill="${isAvgRow ? "#7c3aed" : "#475569"}">${isAvgRow ? "[5]平均" : `[${r}]${r + 1}人目`}</text>
                <rect x="124" y="${y}" width="118" height="25" rx="5" fill="${isAvgRow ? "#ede9fe" : "#f8fafc"}" stroke="${isAvgRow ? "#7c3aed" : "#cbd5e1"}" stroke-width="${isAvgRow ? "2.5" : "1"}" class="${isAvgRow ? "anim-pop" : ""}"/>
                <text x="183" y="${y + 17}" text-anchor="middle" font-size="12" font-family="monospace" font-weight="800">${c0}</text>
                <rect x="252" y="${y}" width="118" height="25" rx="5" fill="${isAvgRow ? "#ede9fe" : "#f8fafc"}" stroke="${isAvgRow ? "#7c3aed" : "#cbd5e1"}" stroke-width="${isAvgRow ? "2.5" : "1"}" class="${isAvgRow ? "anim-pop d-1" : ""}"/>
                <text x="311" y="${y + 17}" text-anchor="middle" font-size="12" font-family="monospace" font-weight="800">${c1}</text>
                <rect x="380" y="${y}" width="118" height="25" rx="5" fill="${isAvgRow ? "#dcfce7" : "#fef3c7"}" stroke="${isAvgRow ? "#16a34a" : "#d97706"}" stroke-width="2" class="${isAvgRow ? "anim-pop d-2" : ""}"/>
                <text x="439" y="${y + 17}" text-anchor="middle" font-size="12" font-family="monospace" font-weight="900">${c2}</text>
              `;
            }).join("");
            return svgWrap("0 0 560 258", `
              <text x="280" y="38" text-anchor="middle" font-size="14" font-weight="900" fill="#6d28d9">縦方向2重ループ：j列ごとに5人分を足して / 5 する！</text>
              ${rows}
            `);
          }
        },
        {
          title: "③ 全マス集計完了！",
          duration: 2100,
          render: () => {
            const rows = [0, 1, 2, 3, 4, 5].map((r) => {
              const y = 62 + r * 30;
              const isAvgRow = r === 5;
              const c0 = isAvgRow ? "81.0" : (75 + r * 3);
              const c1 = isAvgRow ? "78.0" : (82 - r * 2);
              const c2 = isAvgRow ? "79.5" : (((75 + r * 3) + (82 - r * 2)) / 2).toFixed(1);
              return `
                <text x="36" y="${y + 18}" font-size="12" font-family="monospace" font-weight="800">${isAvgRow ? "[5]平均" : `[${r}]${r + 1}人目`}</text>
                <rect x="124" y="${y}" width="118" height="25" rx="5" fill="${isAvgRow ? "#ede9fe" : "#e0f2fe"}" stroke="#cbd5e1"/>
                <text x="183" y="${y + 17}" text-anchor="middle" font-size="12" font-family="monospace" font-weight="800">${c0}</text>
                <rect x="252" y="${y}" width="118" height="25" rx="5" fill="${isAvgRow ? "#ede9fe" : "#e0f2fe"}" stroke="#cbd5e1"/>
                <text x="311" y="${y + 17}" text-anchor="middle" font-size="12" font-family="monospace" font-weight="800">${c1}</text>
                <rect x="380" y="${y}" width="118" height="25" rx="5" fill="${isAvgRow ? "#bbf7d0" : "#fef3c7"}" stroke="${isAvgRow ? "#16a34a" : "#d97706"}" stroke-width="${isAvgRow ? "3" : "1.5"}" class="${isAvgRow ? "anim-pulse" : ""}"/>
                <text x="439" y="${y + 17}" text-anchor="middle" font-size="12" font-family="monospace" font-weight="900">${c2}</text>
              `;
            }).join("");
            return svgWrap("0 0 560 258", `
              <text x="280" y="38" text-anchor="middle" font-size="14" font-weight="900" fill="#15803d">表が完成！右下の score[5][2] = 79.5 が全体の平均点</text>
              ${rows}
            `);
          }
        }
      ]
    }
  ];

  /* ========================================================================
   * 第5章：構造体・挿入ソート・掃き出し法（6ステップ）
   * ======================================================================== */
  const ch5 = [
    {
      label: "STEP 1 / 6：配列だけの書き方（スライド26左）のつらさ",
      caption: "名前・点数が別々の配列にあると、コピーもすべて1行ずつ書くハメに…",
      phases: [
        {
          title: "① まず名前を strcpy",
          duration: 1500,
          render: () => svgWrap("0 0 560 250", `
            <text x="28" y="38" font-size="15" font-weight="900" fill="#dc2626">配列のみ：まず name だけ特別に strcpy しないといけない</text>
            <rect x="28" y="58" width="504" height="40" rx="8" fill="#fee2e2" stroke="#ef4444" stroke-width="2.5" class="anim-pulse"/>
            <text x="44" y="83" font-size="13" font-family="monospace" font-weight="900">char name[100][32];  →  strcpy(name[4], name[3]);</text>
            <rect x="28" y="108" width="504" height="36" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
            <text x="44" y="131" font-size="13" font-family="monospace" fill="#94a3b8">int logic[100];      （まだコピー前）</text>
            <rect x="28" y="154" width="504" height="36" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
            <text x="44" y="177" font-size="13" font-family="monospace" fill="#94a3b8">int cpro[100];       （まだコピー前）</text>
            <rect x="28" y="200" width="504" height="36" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
            <text x="44" y="223" font-size="13" font-family="monospace" fill="#94a3b8">float ave[100];      （まだコピー前）</text>
          `)
        },
        {
          title: "② 残りも1行ずつコピー",
          duration: 1600,
          render: () => svgWrap("0 0 560 250", `
            <text x="28" y="38" font-size="15" font-weight="900" fill="#c2410c">続いて logic, cpro, ave も 1つずつ代入…</text>
            <rect x="28" y="58" width="504" height="36" rx="8" fill="#fee2e2" stroke="#ef4444"/>
            <text x="44" y="81" font-size="13" font-family="monospace" font-weight="800">strcpy(name[4], name[3]);</text>
            <rect x="28" y="104" width="504" height="36" rx="8" fill="#ffedd5" stroke="#ea580c" stroke-width="2" class="anim-slide-r"/>
            <text x="44" y="127" font-size="13" font-family="monospace" font-weight="900">logic[4] = logic[3];</text>
            <rect x="28" y="150" width="504" height="36" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2" class="anim-slide-r d-1"/>
            <text x="44" y="173" font-size="13" font-family="monospace" font-weight="900">cpro[4]  = cpro[3];</text>
            <rect x="28" y="196" width="504" height="36" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2" class="anim-slide-r d-2"/>
            <text x="44" y="219" font-size="13" font-family="monospace" font-weight="900">ave[4]   = ave[3];</text>
          `)
        },
        {
          title: "③ 1行忘れるとバグ！",
          duration: 2100,
          render: () => svgWrap("0 0 560 250", `
            <rect x="44" y="42" width="472" height="168" rx="16" fill="#fef2f2" stroke="#ef4444" stroke-width="3" class="anim-shake"/>
            <text x="280" y="92" text-anchor="middle" font-size="18" font-weight="900" fill="#991b1b">コピーだけで 4行も必要！</text>
            <text x="280" y="130" text-anchor="middle" font-size="14" fill="#7f1d1d">もし ave[4] = ave[3]; を1行書き忘れると、</text>
            <text x="280" y="156" text-anchor="middle" font-size="14" font-weight="800" fill="#dc2626">名前と平均点が別人のデータになって大惨事！</text>
          `)
        }
      ]
    },
    {
      label: "STEP 2 / 6：構造体配列なら p[4] = p[3]; の1発！（スライド26右）",
      caption: "関連する変数を1台のトラック（struct）にまとめれば丸ごとコピーできる！",
      phases: [
        {
          title: "① トラックに積む",
          duration: 1500,
          render: () => svgWrap("0 0 560 250", `
            <rect x="40" y="40" width="200" height="156" rx="14" fill="#ccfbf1" stroke="#0d9488" stroke-width="3" class="anim-pop"/>
            <text x="140" y="68" text-anchor="middle" font-size="15" font-weight="900" fill="#115e59">p[3] トラック</text>
            <rect x="58" y="84" width="164" height="28" rx="6" fill="#fff" class="anim-drop"/><text x="140" y="103" text-anchor="middle" font-size="12" font-family="monospace">name: "Tanaka"</text>
            <rect x="58" y="118" width="164" height="28" rx="6" fill="#fff" class="anim-drop d-1"/><text x="140" y="137" text-anchor="middle" font-size="12" font-family="monospace">logic: 90, cpro: 85</text>
            <rect x="58" y="152" width="164" height="28" rx="6" fill="#fff" class="anim-drop d-2"/><text x="140" y="171" text-anchor="middle" font-size="12" font-family="monospace">ave: 87.5</text>

            <rect x="330" y="40" width="190" height="156" rx="14" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6 4"/>
            <text x="425" y="122" text-anchor="middle" font-size="14" font-weight="800" fill="#64748b">p[4] 空き枠</text>
          `)
        },
        {
          title: "② p[4] = p[3] 発進！",
          duration: 1600,
          render: () => svgWrap("0 0 560 250", `
            <path d="M 140 120 L 420 120" stroke="#0d9488" stroke-width="5" class="anim-dash"/>
            <g class="anim-slide-r">
              <rect x="200" y="44" width="200" height="148" rx="14" fill="#ccfbf1" stroke="#0d9488" stroke-width="3"/>
              <text x="300" y="72" text-anchor="middle" font-size="15" font-weight="900" fill="#115e59">p[3] → p[4] 走行中</text>
              <rect x="218" y="86" width="164" height="26" rx="6" fill="#fff"/><text x="300" y="103" text-anchor="middle" font-size="12" font-family="monospace">name: "Tanaka"</text>
              <rect x="218" y="118" width="164" height="26" rx="6" fill="#fff"/><text x="300" y="135" text-anchor="middle" font-size="12" font-family="monospace">logic: 90, cpro: 85</text>
              <rect x="218" y="150" width="164" height="26" rx="6" fill="#fff"/><text x="300" y="167" text-anchor="middle" font-size="12" font-family="monospace">ave: 87.5</text>
            </g>
            <rect x="180" y="206" width="200" height="32" rx="999" fill="#0f172a"/>
            <text x="280" y="227" text-anchor="middle" font-size="14" font-family="monospace" font-weight="900" fill="#5eead4">p[4] = p[3];</text>
          `)
        },
        {
          title: "③ 1発コピー完了！",
          duration: 2100,
          render: () => svgWrap("0 0 560 250", `
            <rect x="34" y="40" width="186" height="148" rx="14" fill="#ccfbf1" stroke="#0d9488" stroke-width="2.5"/>
            <text x="127" y="68" text-anchor="middle" font-size="15" font-weight="900" fill="#115e59">p[3] トラック</text>
            <text x="127" y="118" text-anchor="middle" font-size="12" font-family="monospace">"Tanaka" / 90 / 85 / 87.5</text>

            <path d="M 228 114 L 330 114" stroke="#16a34a" stroke-width="4"/>
            <polygon points="336,114 322,105 322,123" fill="#16a34a"/>

            <rect x="342" y="40" width="186" height="148" rx="14" fill="#dcfce7" stroke="#16a34a" stroke-width="3" class="anim-pop"/>
            <text x="435" y="68" text-anchor="middle" font-size="15" font-weight="900" fill="#14532d">p[4] 到着！</text>
            <rect x="360" y="82" width="150" height="26" rx="6" fill="#fff"/><text x="435" y="99" text-anchor="middle" font-size="12" font-family="monospace">name: "Tanaka"</text>
            <rect x="360" y="114" width="150" height="26" rx="6" fill="#fff"/><text x="435" y="131" text-anchor="middle" font-size="12" font-family="monospace">logic: 90, cpro: 85</text>
            <rect x="360" y="146" width="150" height="26" rx="6" fill="#fff"/><text x="435" y="163" text-anchor="middle" font-size="12" font-family="monospace">ave: 87.5</text>

            <text x="280" y="224" text-anchor="middle" font-size="14" font-weight="900" fill="#0f766e">たった1行で strcpy まで丸ごとコピー完了！</text>
          `)
        }
      ]
    },
    {
      label: "STEP 3 / 6：単純挿入ソート（前半：tmp に退避して右へズラす）",
      caption: "課題 10-1：並び替え済みの右端から比べ、自分より弱い国を右隣へシフト！",
      phases: [
        {
          title: "① CHN を tmp へ退避",
          duration: 1600,
          render: () => svgWrap("0 0 560 255", `
            <rect x="36" y="118" width="120" height="72" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>
            <text x="96" y="148" text-anchor="middle" font-size="14" font-weight="900">[0] USA</text>
            <text x="96" y="172" text-anchor="middle" font-size="13" font-family="monospace">金:40</text>
            <rect x="170" y="118" width="120" height="72" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>
            <text x="230" y="148" text-anchor="middle" font-size="14" font-weight="900">[1] JPN</text>
            <text x="230" y="172" text-anchor="middle" font-size="13" font-family="monospace">金:20</text>
            <rect x="304" y="118" width="120" height="72" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5 3"/>
            <text x="364" y="158" text-anchor="middle" font-size="12" fill="#64748b">[2] 空いた！</text>
            <g class="anim-float">
              <rect x="364" y="22" width="144" height="72" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="3"/>
              <text x="436" y="48" text-anchor="middle" font-size="12" font-weight="900" fill="#0369a1">tmp = table[2];</text>
              <text x="436" y="74" text-anchor="middle" font-size="15" font-weight="900">CHN 金:27</text>
            </g>
            <text x="280" y="226" text-anchor="middle" font-size="13" font-weight="800" fill="#0369a1">まず挿入したい CHN(金27) を tmp に持ち上げる！</text>
          `)
        },
        {
          title: "② 27 > 20 比較！",
          duration: 1500,
          render: () => svgWrap("0 0 560 255", `
            <rect x="36" y="118" width="120" height="72" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
            <text x="96" y="148" text-anchor="middle" font-size="14" font-weight="900">[0] USA</text>
            <text x="96" y="172" text-anchor="middle" font-size="13" font-family="monospace">金:40</text>
            <rect x="170" y="118" width="120" height="72" rx="10" fill="#fef3c7" stroke="#ea580c" stroke-width="3" class="anim-pulse"/>
            <text x="230" y="148" text-anchor="middle" font-size="14" font-weight="900">[1] JPN</text>
            <text x="230" y="172" text-anchor="middle" font-size="13" font-family="monospace" font-weight="900">金:20 ← 負け!</text>
            <rect x="304" y="118" width="120" height="72" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5 3"/>
            <rect x="364" y="22" width="144" height="72" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="3"/>
            <text x="436" y="48" text-anchor="middle" font-size="12" font-weight="900" fill="#0369a1">tmp</text>
            <text x="436" y="74" text-anchor="middle" font-size="15" font-weight="900">CHN 金:27</text>
            <text x="280" y="226" text-anchor="middle" font-size="13" font-weight="900" fill="#c2410c">tmp.gold(27) &gt; JPN.gold(20) → JPN を右へズラそう！</text>
          `)
        },
        {
          title: "③ JPN が右へスライド",
          duration: 2000,
          render: () => svgWrap("0 0 560 255", `
            <rect x="36" y="118" width="120" height="72" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
            <text x="96" y="148" text-anchor="middle" font-size="14" font-weight="900">[0] USA</text>
            <text x="96" y="172" text-anchor="middle" font-size="13" font-family="monospace">金:40</text>
            <rect x="170" y="118" width="120" height="72" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2.5" stroke-dasharray="5 3"/>
            <text x="230" y="158" text-anchor="middle" font-size="13" font-weight="900" fill="#b45309">[1] 空き枠</text>
            <rect x="304" y="118" width="120" height="72" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="3" class="anim-slide-r"/>
            <text x="364" y="148" text-anchor="middle" font-size="14" font-weight="900">[2] JPN</text>
            <text x="364" y="172" text-anchor="middle" font-size="13" font-family="monospace">金:20 (右へ!)</text>
            <rect x="364" y="22" width="144" height="72" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>
            <text x="436" y="64" text-anchor="middle" font-size="14" font-weight="900">tmp: CHN(27)</text>
            <text x="280" y="226" text-anchor="middle" font-size="13" font-family="monospace" font-weight="900" fill="#0f172a">table[j + 1] = table[j];  j--;</text>
          `)
        }
      ]
    },
    {
      label: "STEP 4 / 6：単純挿入ソート（後半：空き位置 j + 1 にストンと挿入）",
      caption: "同点なら銀→銅で比較！while (j >= 0 && ...) の左側は絶対 j >= 0！",
      phases: [
        {
          title: "① USA(40) でストップ",
          duration: 1500,
          render: () => svgWrap("0 0 560 255", `
            <rect x="36" y="112" width="136" height="74" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="3" class="anim-pulse"/>
            <text x="104" y="142" text-anchor="middle" font-size="14" font-weight="900">[0] USA 金:40</text>
            <text x="104" y="166" text-anchor="middle" font-size="12" font-weight="900" fill="#15803d">40 &gt; 27 で壁になる!</text>
            <rect x="198" y="112" width="136" height="74" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2.5" stroke-dasharray="5 3"/>
            <text x="266" y="152" text-anchor="middle" font-size="13" font-weight="900" fill="#b45309">[1] j + 1</text>
            <rect x="360" y="112" width="136" height="74" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
            <text x="428" y="152" text-anchor="middle" font-size="14" font-weight="900">[2] JPN 金:20</text>
            <rect x="198" y="20" width="136" height="64" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="3"/>
            <text x="266" y="56" text-anchor="middle" font-size="14" font-weight="900">tmp: CHN(27)</text>
          `)
        },
        {
          title: "② j+1 へストンと着地",
          duration: 1600,
          render: () => svgWrap("0 0 560 255", `
            <rect x="36" y="112" width="136" height="74" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>
            <text x="104" y="152" text-anchor="middle" font-size="14" font-weight="900">[0] USA 金:40</text>
            <rect x="198" y="112" width="136" height="74" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="3.5" class="anim-drop"/>
            <text x="266" y="142" text-anchor="middle" font-size="14" font-weight="900" fill="#0369a1">[1] CHN 金:27</text>
            <text x="266" y="166" text-anchor="middle" font-size="12" font-weight="900" fill="#0284c7">table[j+1] = tmp;</text>
            <rect x="360" y="112" width="136" height="74" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>
            <text x="428" y="152" text-anchor="middle" font-size="14" font-weight="900">[2] JPN 金:20</text>
            <text x="280" y="222" text-anchor="middle" font-size="14" font-weight="900" fill="#15803d">きれいな降順に並んだ！</text>
          `)
        },
        {
          title: "③ j >= 0 は左に書く！",
          duration: 2100,
          render: () => svgWrap("0 0 560 255", `
            <rect x="32" y="34" width="496" height="186" rx="14" fill="#fffdf7" stroke="#0f172a" stroke-width="2.5"/>
            <text x="280" y="70" text-anchor="middle" font-size="15" font-weight="900" fill="#0f766e">テスト最頻出の配列外アクセス防止ルール</text>
            <rect x="52" y="90" width="456" height="46" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2" class="anim-pulse"/>
            <text x="280" y="118" text-anchor="middle" font-size="13" font-family="monospace" font-weight="900" fill="#14532d">OK: while (j &gt;= 0 &amp;&amp; tmp.gold &gt; table[j].gold)</text>
            <rect x="52" y="148" width="456" height="46" rx="8" fill="#fee2e2" stroke="#ef4444" stroke-width="2"/>
            <text x="280" y="176" text-anchor="middle" font-size="13" font-family="monospace" font-weight="900" fill="#991b1b">NG: while (tmp.gold &gt; table[j].gold &amp;&amp; j &gt;= 0) → j=-1 で暴走!</text>
          `)
        }
      ]
    },
    {
      label: "STEP 5 / 6：掃き出し法・操作A（対角成分を 1 にする｜スライド62）",
      caption: "まず対角成分 p = a[i][i] を保存し、行全体を p で割る（右辺 b も忘れずに）",
      phases: [
        {
          title: "① 対角成分 p を保存",
          duration: 1600,
          render: () => svgWrap("0 0 560 255", `
            <text x="28" y="34" font-size="15" font-weight="900" fill="#0f766e">操作A (i=0)：まず対角成分 a[0][0] = 3 をポケット p に保存！</text>
            <rect x="44" y="56" width="250" height="132" rx="12" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
            <rect x="58" y="66" width="44" height="32" rx="6" fill="#bbf7d0" stroke="#16a34a" stroke-width="3" class="anim-pulse"/>
            <text x="169" y="88" text-anchor="middle" font-size="15" font-family="monospace" font-weight="900"> 3    1    2  |  8</text>
            <text x="169" y="126" text-anchor="middle" font-size="15" font-family="monospace"> 1    2   -1  | -4</text>
            <text x="169" y="162" text-anchor="middle" font-size="15" font-family="monospace">-2   -3    2  |  5</text>

            <rect x="336" y="72" width="184" height="90" rx="14" fill="#dcfce7" stroke="#16a34a" stroke-width="3" class="anim-pop"/>
            <text x="428" y="104" text-anchor="middle" font-size="13" font-weight="800" fill="#166534">保存ポケット</text>
            <text x="428" y="138" text-anchor="middle" font-size="22" font-family="monospace" font-weight="900" fill="#14532d">p = 3</text>
            <text x="280" y="222" text-anchor="middle" font-size="13" font-weight="800" fill="#475569">途中で a[0][0] が 1 に変わるので、先に p へ逃がすのが絶対ルール！</text>
          `)
        },
        {
          title: "② 行全体を p で割る",
          duration: 1600,
          render: () => svgWrap("0 0 560 255", `
            <text x="28" y="34" font-size="15" font-weight="900" fill="#15803d">k ループ：0行目の全4成分（右辺含む）を p=3 で割る！</text>
            <rect x="64" y="58" width="432" height="132" rx="12" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
            <rect x="80" y="68" width="400" height="36" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="3" class="anim-pulse"/>
            <text x="280" y="92" text-anchor="middle" font-size="15" font-family="monospace" font-weight="900" fill="#14532d">3÷3      1÷3      2÷3   |   8÷3</text>
            <text x="280" y="130" text-anchor="middle" font-size="15" font-family="monospace" fill="#64748b"> 1        2       -1    |   -4</text>
            <text x="280" y="164" text-anchor="middle" font-size="15" font-family="monospace" fill="#64748b">-2       -3        2    |    5</text>
            <rect x="64" y="204" width="432" height="34" rx="8" fill="#0f172a"/>
            <text x="280" y="226" text-anchor="middle" font-size="13" font-family="monospace" font-weight="900" fill="#4ade80">for (k = 0; k &lt; 4; k++) a[i][k] /= p;</text>
          `)
        },
        {
          title: "③ 対角が 1 に確定！",
          duration: 2100,
          render: () => svgWrap("0 0 560 255", `
            <text x="28" y="34" font-size="15" font-weight="900" fill="#15803d">操作A 完了：0行目の対角成分が 1 になった！</text>
            <rect x="110" y="58" width="340" height="132" rx="12" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
            <rect x="124" y="68" width="312" height="34" rx="6" fill="#bbf7d0" stroke="#16a34a" stroke-width="2.5" class="anim-pop"/>
            <text x="280" y="90" text-anchor="middle" font-size="15" font-family="monospace" font-weight="900" fill="#14532d"> 1    1/3    2/3  |  8/3</text>
            <text x="280" y="128" text-anchor="middle" font-size="15" font-family="monospace"> 1     2     -1   | -4</text>
            <text x="280" y="164" text-anchor="middle" font-size="15" font-family="monospace">-2    -3      2   |  5</text>
            <text x="280" y="224" text-anchor="middle" font-size="14" font-weight="900" fill="#0f766e">次は操作Bで 0列目の「1」と「-2」を 0 に掃除するぞ！</text>
          `)
        }
      ]
    },
    {
      label: "STEP 6 / 6：掃き出し法・操作B（着目列の他行を 0 に掃除｜スライド62）",
      caption: "消したい値 c = a[j][i] を保存し、j行 から (i行 × c) を引く！",
      phases: [
        {
          title: "① 1行目の先頭を 0 に",
          duration: 1600,
          render: () => svgWrap("0 0 560 255", `
            <text x="28" y="34" font-size="15" font-weight="900" fill="#1d4ed8">操作B (j=1)：c = a[1][0] = 1 を保存し、1行目 − 1 × 0行目</text>
            <rect x="64" y="58" width="432" height="132" rx="12" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
            <text x="280" y="88" text-anchor="middle" font-size="14" font-family="monospace" font-weight="800" fill="#16a34a"> 1    1/3    2/3   |   8/3  （基準の0行目）</text>
            <rect x="80" y="104" width="400" height="34" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5" class="anim-pulse"/>
            <text x="280" y="126" text-anchor="middle" font-size="14" font-family="monospace" font-weight="900" fill="#1e40af">[0]   5/3   -5/3   | -20/3  ← 掃除完了!</text>
            <text x="280" y="164" text-anchor="middle" font-size="14" font-family="monospace" fill="#64748b">-2    -3      2    |   5    （次は j=2）</text>
            <text x="280" y="222" text-anchor="middle" font-size="13" font-family="monospace" font-weight="800" fill="#1d4ed8">c = a[1][0];  a[1][k] -= c * a[0][k];</text>
          `)
        },
        {
          title: "② 2行目の先頭を 0 に",
          duration: 1600,
          render: () => svgWrap("0 0 560 255", `
            <text x="28" y="34" font-size="15" font-weight="900" fill="#1d4ed8">操作B (j=2)：c = a[2][0] = -2 を保存し、2行目 − (-2) × 0行目</text>
            <rect x="64" y="58" width="432" height="132" rx="12" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
            <text x="280" y="88" text-anchor="middle" font-size="14" font-family="monospace" font-weight="800" fill="#16a34a"> 1    1/3    2/3   |   8/3</text>
            <text x="280" y="126" text-anchor="middle" font-size="14" font-family="monospace" font-weight="800" fill="#1e40af"> 0    5/3   -5/3   | -20/3</text>
            <rect x="80" y="140" width="400" height="34" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5" class="anim-pulse"/>
            <text x="280" y="162" text-anchor="middle" font-size="14" font-family="monospace" font-weight="900" fill="#1e40af">[0]  -7/3   10/3   |  31/3  ← 掃除完了!</text>
            <text x="280" y="222" text-anchor="middle" font-size="13" font-weight="800" fill="#dc2626">※ j == i のときは自分自身を引いて0になるのを防ぐためスキップ！</text>
          `)
        },
        {
          title: "③ 0列目が [1, 0, 0] に！",
          duration: 2100,
          render: () => svgWrap("0 0 560 255", `
            <text x="28" y="34" font-size="15" font-weight="900" fill="#15803d">0列目が [1, 0, 0] に掃き出された！i=1, i=2 と繰り返せば解が出る</text>
            <rect x="100" y="58" width="360" height="132" rx="12" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
            <rect x="128" y="66" width="54" height="114" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="3" class="anim-pop"/>
            <text x="280" y="88" text-anchor="middle" font-size="15" font-family="monospace" font-weight="900" fill="#14532d"> 1    1/3    2/3   |   8/3</text>
            <text x="280" y="126" text-anchor="middle" font-size="15" font-family="monospace" font-weight="900" fill="#14532d"> 0    5/3   -5/3   | -20/3</text>
            <text x="280" y="164" text-anchor="middle" font-size="15" font-family="monospace" font-weight="900" fill="#14532d"> 0   -7/3   10/3   |  31/3</text>
            <text x="280" y="224" text-anchor="middle" font-size="13" font-weight="900" fill="#0f766e">下の実験ラボ「掃き出し法」で最後まで1ステップずつ動かしてみよう！</text>
          `)
        }
      ]
    }
  ];

  const scenesByChapter = { ch1, ch2, ch3, ch4, ch5 };

  /** 各章の再生状態を保持（独立したタイマー管理でリーク防止） */
  const chapterState = {};

  function getStageEl(chapterId) {
    return typeof document !== "undefined" ? document.getElementById(`stage-${chapterId}`) : null;
  }

  function clearChapterTimer(chapterId) {
    const st = chapterState[chapterId];
    if (st && st.timerId) {
      clearTimeout(st.timerId);
      st.timerId = null;
    }
  }

  function renderPhase(chapterId, stepIdx, phaseIdx) {
    const list = scenesByChapter[chapterId];
    if (!list || list.length === 0) return;

    const sIdx = Math.max(0, Math.min(stepIdx, list.length - 1));
    const scene = list[sIdx];
    const pIdx = Math.max(0, Math.min(phaseIdx, scene.phases.length - 1));
    const phase = scene.phases[pIdx];

    const stageEl = getStageEl(chapterId);
    if (!stageEl) return;

    const labelEl = stageEl.querySelector(".stage-label");
    const phaseBarEl = stageEl.querySelector(".stage-phase-bar");
    const bodyEl = stageEl.querySelector(".stage-body");
    const captionEl = stageEl.querySelector(".stage-caption-text");
    const dots = stageEl.querySelectorAll(".stage-dot");
    const pauseBtn = stageEl.querySelector(`[data-pause="${chapterId}"]`);

    if (labelEl) labelEl.textContent = scene.label;
    if (captionEl) captionEl.textContent = scene.caption;
    if (bodyEl) bodyEl.innerHTML = phase.render();

    if (phaseBarEl) {
      phaseBarEl.innerHTML = scene.phases.map((p, i) => {
        const arrow = i < scene.phases.length - 1 ? '<span class="stage-phase-arrow">→</span>' : "";
        return `<button class="stage-phase-pill ${i === pIdx ? "is-active" : ""}" data-phase-jump="${chapterId}:${i}" type="button">${p.title}</button>${arrow}`;
      }).join("");
    }

    dots.forEach((dot, dIdx) => {
      dot.classList.toggle("is-active", dIdx === sIdx);
    });

    if (pauseBtn) {
      const paused = !!(chapterState[chapterId] && chapterState[chapterId].paused);
      pauseBtn.classList.toggle("is-paused", paused);
      pauseBtn.textContent = paused ? "▶ 再開" : "⏸ 停止";
    }
  }

  function scheduleNextPhase(chapterId) {
    clearChapterTimer(chapterId);
    const st = chapterState[chapterId];
    if (!st || st.paused) return;

    const list = scenesByChapter[chapterId];
    const scene = list && list[st.stepIdx];
    if (!scene || scene.phases.length <= 1) return;

    const currentPhase = scene.phases[st.phaseIdx];
    const waitMs = (currentPhase && currentPhase.duration) || 1800;

    st.timerId = setTimeout(() => {
      if (!chapterState[chapterId] || chapterState[chapterId].paused) return;
      const nextPhaseIdx = (st.phaseIdx + 1) % scene.phases.length;
      st.phaseIdx = nextPhaseIdx;
      renderPhase(chapterId, st.stepIdx, nextPhaseIdx);
      scheduleNextPhase(chapterId);
    }, waitMs);
  }

  /**
   * 指定した章・ステップを描画してフェーズ0からアニメーション再生を開始する
   * （同じステップへの重複呼び出し時はリセットせず継続する）
   */
  function render(chapterId, stepIndex) {
    const list = scenesByChapter[chapterId];
    if (!list || list.length === 0) return;

    const sIdx = Math.max(0, Math.min(stepIndex, list.length - 1));
    const prev = chapterState[chapterId];
    if (prev && prev.stepIdx === sIdx && prev.initialized) {
      return;
    }

    clearChapterTimer(chapterId);
    chapterState[chapterId] = {
      stepIdx: sIdx,
      phaseIdx: 0,
      timerId: null,
      paused: prev ? prev.paused : false,
      initialized: true
    };
    renderPhase(chapterId, sIdx, 0);
    scheduleNextPhase(chapterId);
  }

  /** 現在のステップをフェーズ0から強制リプレイする */
  function replay(chapterId) {
    const st = chapterState[chapterId] || { stepIdx: 0 };
    clearChapterTimer(chapterId);
    chapterState[chapterId] = {
      stepIdx: st.stepIdx,
      phaseIdx: 0,
      timerId: null,
      paused: false,
      initialized: true
    };
    renderPhase(chapterId, st.stepIdx, 0);
    scheduleNextPhase(chapterId);
  }

  /** 一時停止／再開を切り替える */
  function togglePause(chapterId) {
    const st = chapterState[chapterId];
    if (!st) return;
    st.paused = !st.paused;
    if (st.paused) {
      clearChapterTimer(chapterId);
    } else {
      scheduleNextPhase(chapterId);
    }
    renderPhase(chapterId, st.stepIdx, st.phaseIdx);
  }

  /** 任意のアニメーションフェーズへジャンプする */
  function goToPhase(chapterId, phaseIdx) {
    const st = chapterState[chapterId];
    if (!st) return;
    const list = scenesByChapter[chapterId];
    const scene = list && list[st.stepIdx];
    if (!scene) return;
    st.phaseIdx = Math.max(0, Math.min(phaseIdx, scene.phases.length - 1));
    renderPhase(chapterId, st.stepIdx, st.phaseIdx);
    scheduleNextPhase(chapterId);
  }

  function getStepCount(chapterId) {
    return (scenesByChapter[chapterId] || []).length;
  }

  function getPhaseCount(chapterId, stepIndex) {
    const list = scenesByChapter[chapterId] || [];
    return (list[stepIndex] && list[stepIndex].phases.length) || 0;
  }

  /** テスト・検証用：特定フェーズのHTMLを直接取得する */
  function getPhaseMarkup(chapterId, stepIndex, phaseIndex) {
    const list = scenesByChapter[chapterId] || [];
    const scene = list[stepIndex];
    const phase = scene && scene.phases[phaseIndex];
    return phase ? phase.render() : "";
  }

  return {
    render,
    replay,
    togglePause,
    goToPhase,
    getStepCount,
    getPhaseCount,
    getPhaseMarkup
  };
})();
