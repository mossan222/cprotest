/**
 * テスト対策サイト用データ定義（グローバル名前空間 window.STUDY_DATA）
 * file:// 環境でそのまま動くよう ES Module は使用しない。
 */
window.STUDY_DATA = {
  /**
   * テスト範囲チェックリスト（12月23日 第13回 総合演習スライド準拠・全14項目）
   */
  checklist: [
    { id: "chk-types", label: "型（int, float, double, char）と書式指定子", chapter: "#ch1" },
    { id: "chk-io", label: "scanf（&の有無）と printf・整数除算の罠", chapter: "#ch1" },
    { id: "chk-string", label: "<string.h> と strcpy・終端ヌル文字 '\\0'", chapter: "#ch1" },
    { id: "chk-branch", label: "if / else if / else（判別式と分岐の順序）", chapter: "#ch2" },
    { id: "chk-loop", label: "while / for と二分法（fabs による収束判定）", chapter: "#ch2" },
    { id: "chk-math", label: "<math.h>（sqrt, fabs, log）と数値積分（dx/2）", chapter: "#ch2" },
    { id: "chk-func", label: "ユーザー定義関数と return の受け渡し", chapter: "#ch3" },
    { id: "chk-rec", label: "再帰呼び出し（終了条件と戻り値の積み上げ）", chapter: "#ch3" },
    { id: "chk-file", label: "FILE*・fopen(\"r\"/\"w\"/\"a\")・fclose・NULL判定", chapter: "#ch4" },
    { id: "chk-file-rw", label: "fscanf と fprintf の書き方", chapter: "#ch4" },
    { id: "chk-arr2d", label: "2次元配列（行と列の2重 for ループ集計）", chapter: "#ch4" },
    { id: "chk-struct", label: "struct 構造体・構造体配列・一括コピー（=）", chapter: "#ch5" },
    { id: "chk-sort", label: "単純挿入ソート（j >= 0 の左配置とシフト）", chapter: "#ch5" },
    { id: "chk-gauss", label: "掃き出し法（操作A・操作Bの3重ループ）", chapter: "#ch5" }
  ],

  /**
   * 画面上部追従チートシート（章ごとの1行重要構文＋詳細メモ）
   */
  cheatSheets: {
    top: {
      tag: "全体",
      color: "#1e293b",
      soft: "#f1f5f9",
      formula: "読む問題（出力予測・間違い探し）＋ 書く問題（穴埋め・書き換え）",
      detail: "12月23日（第13回）総合演習のテスト範囲は授業全範囲です。まずはこのチートシートと各章の図解で『なぜそう動くのか』をつかみましょう。"
    },
    ch1: {
      tag: "第1章 型と文字列",
      color: "#0284c7",
      soft: "#e0f2fe",
      formula: "char s[N];  strcpy(s, \"Hi\");  scanf(\"%lf\", &d);  scanf(\"%s\", s);",
      detail: "double の scanf は必ず %lf！文字列は最後の '\\0'（ヌル文字）用に＋1文字大きく確保し、コピーは = ではなく strcpy を使います。"
    },
    ch2: {
      tag: "第2章 分岐と数値計算",
      color: "#ea580c",
      soft: "#ffedd5",
      formula: "while (fabs(s) > 1e-6) { ... }  /  for (x = a; x < b - dx / 2; x += dx)",
      detail: "<math.h> の sqrt / fabs / log が主役。二分法は区間 [l, h] を半分に狭め、数値積分は短冊の合計 S = Σ f(x)*dx を求めます。"
    },
    ch3: {
      tag: "第3章 関数と再帰",
      color: "#65a30d",
      soft: "#ecfccb",
      formula: "int kai(int n) { if (n <= 1) return 1; return n * kai(n - 1); }",
      detail: "再帰は『①終了条件（ベースケース）で折り返す』のが命！呼び出し時は下に潜り、戻り値は底から順番に掛け算して持ち帰ります。"
    },
    ch4: {
      tag: "第4章 ファイルと2次元配列",
      color: "#7c3aed",
      soft: "#ede9fe",
      formula: "FILE *fp = fopen(\"a.txt\", \"r\"); if (fp == NULL) return 1; fscanf(fp, ...); fclose(fp);",
      detail: "開く（fopen）→ NULLチェック → 読み書き（fscanf / fprintf）→ 閉じる（fclose）の3ステップ。\"w\" は上書き、\"a\" は追記です。"
    },
    ch5: {
      tag: "第5章 構造体・ソート・掃き出し",
      color: "#0d9488",
      soft: "#ccfbf1",
      formula: "struct medal { ... };  p[4] = p[3];  while (j >= 0 && tmp.gold > table[j].gold)",
      detail: "構造体なら p[4] = p[3] で丸ごとコピー可能。挿入ソートは j >= 0 を必ず左側に書き、掃き出し法は p と c を別変数に保存してループします。"
    },
    ch6: {
      tag: "第6章 実戦ドリル",
      color: "#dc2626",
      soft: "#fee2e2",
      formula: "テスト本番形式：間違い探し10問 ＋ 出力予測9問 ＋ 穴埋め・書き換え10問（上級・鬼難問12問収録）",
      detail: "実際のテスト形式『プログラムを読む問題』『書く問題』を全29問収録。難易度フィルターで上級・鬼難問だけを集中演習することもできます。"
    },
    ch7: {
      tag: "第7章 模擬テスト",
      color: "#1d4ed8",
      soft: "#dbeafe",
      formula: "60分タイマー・100点満点（問1〜問4＋別パターン2選）",
      detail: "中間テストと同じ4大問構成で期末範囲を総点検できます。問2・問3(1)(2行番号)・問4は自動採点、記述問題は模範解答を見ながら自己採点でき、印刷にも対応しています。"
    }
  },

  /**
   * 「＋」ピルボタンで開く補足解説モーダル（全12項目）
   */
  modals: {
    "format-specifiers": {
      kicker: "第1章 補足メモ",
      color: "#0284c7",
      soft: "#e0f2fe",
      title: "%d・%f・%lf・%s の使い分けと double の罠",
      body: "整数（int）は <code>%d</code>、文字1つ（char）は <code>%c</code>、文字列（char配列）は <code>%s</code> です。<br>テストで一番狙われるのが小数！<code>float</code> の scanf は <code>%f</code> ですが、<code>double</code> の scanf は必ず <strong><code>%lf</code></strong>（エルエフ）を使います。<code>%f</code> のままだと正しく読み込めません。",
      code: "int n;\nfloat f;\ndouble d;\nscanf(\"%d\", &n);\nscanf(\"%f\", &f);\nscanf(\"%lf\", &d);  // double の scanf は %lf が必須！"
    },
    "amp-rule": {
      kicker: "第1章 補足メモ",
      color: "#0284c7",
      soft: "#e0f2fe",
      title: "なぜ scanf(\"%s\", name) には & を付けないの？",
      body: "<code>scanf</code> は『メモリ上のどこに書き込むか（住所＝アドレス）』を受け取る関数です。普通の変数 <code>n</code> や <code>p.gold</code> には <code>&</code> を付けて住所を教えます。<br>一方、配列名（<code>name</code> や <code>p.name</code>）は<strong>それ自体が先頭の住所</strong>を表すため、<code>&</code> を付けてはいけません。",
      code: "struct medal p;\nscanf(\"%s\", p.name);   // 配列なので & 不要！\nscanf(\"%d\", &p.gold);  // int メンバなので & が必要！"
    },
    "null-char": {
      kicker: "第1章 補足メモ（スライド90）",
      color: "#0284c7",
      soft: "#e0f2fe",
      title: "ヌル文字 '\\0' と最小サイズ char say[6]",
      body: "C言語の文字列は、最後に『ここで終わり！』という目印の<strong>ヌル文字 <code>'\\0'</code>（文字コード0）</strong>が入って初めて完成します。<br><code>\"Hello\"</code> は5文字ですが、<code>'\\0'</code> の1マスが余分に必要なので最小サイズは <code>char say[6]</code>。<code>char say[5]</code> に <code>strcpy</code> すると終端が書けず、<code>printf(\"%s\")</code> がメモリを突き抜けて暴走します。",
      code: "// 良い例：余裕を持って確保\nchar say[32];\nstrcpy(say, \"Hello\");  // ['H']['e']['l']['l']['o']['\\0']\n\n// 悪い例：5マスでは '\\0' が入らない！\nchar bad[5];\nstrcpy(bad, \"Hello\");  // 予期せぬ動作（バッファオーバーラン）"
    },
    "int-division": {
      kicker: "第1章 補足メモ（スライド25）",
      color: "#0284c7",
      soft: "#e0f2fe",
      title: "5 / 2 が 2 になる！整数どうしの割り算と 2.0",
      body: "C言語では、<code>int / int</code> の結果は<strong>小数点以下が切り捨てられて整数</strong>になります。たとえば <code>logic = 85, cpro = 80</code> のとき、<code>(85 + 80) / 2</code> は <code>82</code> になってしまいます。<br>スライド25のように <strong><code>/ 2.0</code></strong> と小数付きで割れば、自動的に小数計算（<code>82.5</code>）になります。",
      code: "p.ave = (p.logic + p.cpro) / 2;    // 82.0 になってしまう（罠！）\np.ave = (p.logic + p.cpro) / 2.0;  // 82.5 になる（正解！）"
    },
    "sqrt-negative": {
      kicker: "第2章 補足メモ（課題 7-1 / 7-3）",
      color: "#ea580c",
      soft: "#ffedd5",
      title: "課題 7-1 の隠れた注意点：d < 0 なのに sqrt を先に呼んでいる",
      body: "課題 <code>6057-7-1.c</code> では <code>if (d > 0)</code> の<strong>前</strong>に <code>x1 = (-b + sqrt(b*b - 4*a*c)) / (2*a);</code> を計算しています。<br>テストの『間違い探し』では、<strong>判別式 <code>d < 0</code> のときに負の数へ <code>sqrt</code> すると NaN（非数）になる</strong>点が狙われることがあります。本来は <code>d >= 0</code> を確認してから <code>sqrt(d)</code> を呼ぶのが安全です。",
      code: "d = b * b - 4 * a * c;\nif (d > 0) {\n    x1 = (-b + sqrt(d)) / (2 * a);\n    x2 = (-b - sqrt(d)) / (2 * a);\n    printf(\"x1=%lf,x2=%lf\\n\", x1, x2);\n} else if (d == 0) {\n    printf(\"x=%lf\\n\", -b / (2 * a));\n} else {\n    printf(\"x1=%lf+%lfi\\n\", -b/(2*a), sqrt(-d)/(2*a));\n}"
    },
    "dx-half": {
      kicker: "第2章 補足メモ（課題 12-1 / スライド95）",
      color: "#ea580c",
      soft: "#ffedd5",
      title: "なぜ x < b がダメで x < b - dx / 2 なの？",
      body: "コンピュータは小数を2進数で記憶するため、<code>0.1</code> を何回も足すと <code>2.9999999999999996</code> のようにわずかな誤差が出ます。<br>もし条件を <code>x < b</code> にすると、最後の <code>x = b</code>（本来は足してはいけない位置！）が誤差で <code>3.0</code> 未満と判定され、短冊が1枚多く足されることがあります。半幅だけ手前の <strong><code>b - dx / 2</code></strong> にしておけば絶対にズレません！",
      code: "// a=1, b=3, dx=0.1 のとき、x は 1.0 ～ 2.9 まで動いて止まる\nfor (x = a; x < b - dx / 2; x += dx) {\n    S = S + f(x) * dx;\n}"
    },
    "base-case": {
      kicker: "第3章 補足メモ（課題 11-1 / スライド18）",
      color: "#65a30d",
      soft: "#ecfccb",
      title: "再帰の終了条件（ベースケース）を忘れるとどうなる？",
      body: "再帰関数で <code>if (n <= 1) return 1;</code> のような<strong>折り返し地点（終了条件）</strong>を書き忘れると、<code>kai(0) → kai(-1) → kai(-2) ...</code> と永遠に関数を呼び出し続け、メモリを使い切って異常終了（スタックオーバーフロー）します。<br>また課題11-1の <code>n == 0</code>（$0! = 1$）にも対応できるよう <code>n <= 1</code> または <code>n == 0 || n == 1</code> にするのが鉄則です。",
      code: "int kai(int n) {\n    if (n <= 1) {       // 終了条件がないと無限ループでクラッシュ！\n        return 1;\n    }\n    return n * kai(n - 1);\n}"
    },
    "file-modes": {
      kicker: "第4章 補足メモ（スライド89）",
      color: "#7c3aed",
      soft: "#ede9fe",
      title: "fopen の \"r\"・\"w\"・\"a\" と NULL チェック",
      body: "<code>fopen(ファイル名, モード)</code> の第2引数は必ず<strong>ダブルクォーテーション</strong>の文字列にします（<code>'r'</code> ではなく <code>\"r\"</code>）。<br>・<code>\"r\"</code>（read）：読み込み専用。ファイルが無いと <code>NULL</code> を返してエラー。<br>・<code>\"w\"</code>（write）：書き込み専用。<strong>既存の中身は全部消えて上書き</strong>される。<br>・<code>\"a\"</code>（append）：追記専用。既存の末尾に書き足す。",
      code: "FILE *fp;\nfp = fopen(\"sample.txt\", \"r\");\nif (fp == NULL) {\n    printf(\"ファイルが開けません\\n\");\n    return 1;\n}"
    },
    "fprintf-vs-printf": {
      kicker: "第4章 補足メモ（スライド89）",
      color: "#7c3aed",
      soft: "#ede9fe",
      title: "fprintf / fscanf は先頭に fp, を足すだけ！",
      body: "画面に出力する <code>printf</code> をファイル出力に変えたいときは、関数名を <code>fprintf</code> にして第1引数にファイルポインタ <code>fp</code> を入れるだけ。<code>scanf</code> → <code>fscanf</code> もまったく同じルールです。<br>使い終わったら最後に <strong><code>fclose(fp);</code></strong> を書くのを絶対に忘れないでください（書き込み内容が保存されない原因になります）。",
      code: "fprintf(fp, \"%d人目: %.2f\\n\", i + 1, score[i][2]);\nfscanf(fp, \"%f %f\", &score[i][0], &score[i][1]);\nfclose(fp);"
    },
    "struct-semicolon": {
      kicker: "第5章 補足メモ（スライド25・26）",
      color: "#0d9488",
      soft: "#ccfbf1",
      title: "struct 定義の末尾 ; と一括コピーの便利さ",
      body: "テストの間違い探し常連ミスが<strong>構造体定義 <code>struct medal { ... };</code> の最後のセミコロン <code>;</code> 忘れ</strong>です。また、メンバーごとに <code>;</code> が抜けるミスも要注意。<br>構造体どうしなら <code>p[4] = p[3];</code> と <code>=</code> だけで文字配列 <code>name</code> まで一括コピーできるのが最大のメリットです。",
      code: "struct seiseki {\n    char name[32];\n    int logic;\n    int cpro;\n    float ave;\n};  // ← このセミコロンを忘れるとコンパイルエラー！"
    },
    "short-circuit": {
      kicker: "第5章 補足メモ（課題 10-1）",
      color: "#0d9488",
      soft: "#ccfbf1",
      title: "while (j >= 0 && ...) で j >= 0 を左に書く理由",
      body: "C言語の <code>&&</code>（かつ）は<strong>左側から順番に評価し、左が偽（false）なら右側を見ない（短絡評価）</strong>という性質があります。<br>もし <code>table[j].gold</code> を左に書いてしまうと、<code>j</code> が <code>-1</code> になった瞬間に存在しない <code>table[-1]</code> を読んでしまいバグになります。必ず <code>j >= 0</code> を左に置きましょう！",
      code: "// 正しい順番：j が -1 なら右側の table[j] は読まれない\nwhile (j >= 0 && tmp.gold > table[j].gold) {\n    table[j + 1] = table[j];\n    j = j - 1;\n}"
    },
    "pivot-save": {
      kicker: "第5章 補足メモ（スライド62・77）",
      color: "#0d9488",
      soft: "#ccfbf1",
      title: "掃き出し法でなぜ p と c を別変数に保存するの？",
      body: "操作Aで着目行 <code>i</code> を対角成分 <code>a[i][i]</code> で割るとき、<code>k</code> が <code>i</code> のところで <strong><code>a[i][i]</code> 自身が <code>1</code> に書き換わってしまいます</strong>。<br>もし <code>a[i][k] /= a[i][i]</code> と書くと、それより右の列が全部 <code>1</code> で割られて計算が崩壊します！操作Bの <code>c = a[j][i]</code> も同じ理由で、必ずループの前に保存します。",
      code: "p = a[i][i];                    // 先に保存！\nfor (k = 0; k < 4; k++) {\n    a[i][k] = a[i][k] / p;      // a[i][i]が1になっても p は変わらない\n}"
    }
  },

  /**
   * 第6章 実戦ドリル全29問（間違い探し10問・出力予測9問・穴埋め＆書き換え10問）
   * level: "basic"（基本17問） / "hard"（上級7問） / "oni"（鬼難問5問）
   */
  drills: {
    bugs: [
      {
        id: "bug-1",
        level: "basic",
        title: "文字列の終端と配列サイズ（スライド90）",
        prompt: "実行すると文字化けや暴走を起こす危険な行を1つクリックしてください。",
        lines: [
          "#include <stdio.h>",
          "#include <string.h>",
          "int main(void) {",
          "    char say[5];",
          "    strcpy(say, \"Hello\");",
          "    printf(\"%s\\n\", say);",
          "    return 0;",
          "}"
        ],
        bugLine: 4,
        explanation: "<code>\"Hello\"</code> は5文字ですが、最後にヌル文字 <code>'\\0'</code> が入るため最低6要素（<code>char say[6];</code>）が必要です。<code>say[5]</code> だと終端文字が配列の外にはみ出してしまいます。",
        fixedLine: "    char say[6];  // 余裕を持って char say[32]; などにすると安全"
      },
      {
        id: "bug-2",
        level: "basic",
        title: "double 型の入力（課題 7-1 関連）",
        prompt: "入力した小数が正しく変数に入らない間違い行をクリックしてください。",
        lines: [
          "#include <stdio.h>",
          "#include <math.h>",
          "int main(void) {",
          "    double x;",
          "    scanf(\"%f\", &x);",
          "    printf(\"sqrt = %f\\n\", sqrt(x));",
          "    return 0;",
          "}"
        ],
        bugLine: 5,
        explanation: "<code>x</code> は <code>double</code> 型なので、<code>scanf</code> の書式指定子は <code>%f</code>（<code>float</code>用）ではなく <strong><code>%lf</code></strong> にする必要があります。",
        fixedLine: "    scanf(\"%lf\", &x);"
      },
      {
        id: "bug-3",
        level: "basic",
        title: "構造体メンバーへの scanf（スライド25・課題10-1）",
        prompt: "コンパイル警告やメモリ破壊の原因になる間違った行をクリックしてください。",
        lines: [
          "#include <stdio.h>",
          "struct medal {",
          "    char name[16];",
          "    int gold;",
          "};",
          "int main(void) {",
          "    struct medal m;",
          "    scanf(\"%s\", &m.name);",
          "    scanf(\"%d\", &m.gold);",
          "    return 0;",
          "}"
        ],
        bugLine: 8,
        explanation: "<code>m.name</code> は <code>char</code> 型の<strong>配列</strong>なので、それ自体がアドレスを表します。<code>%s</code> で読み込むときは <code>&</code> を付けてはいけません（<code>&m.gold</code> は <code>int</code> なので <code>&</code> が必要）。",
        fixedLine: "    scanf(\"%s\", m.name);"
      },
      {
        id: "bug-4",
        level: "basic",
        title: "ファイルオープンとクローズ（スライド89）",
        prompt: "ファイルを開く指定に文法ミスがある行をクリックしてください。",
        lines: [
          "#include <stdio.h>",
          "int main(void) {",
          "    FILE *fp;",
          "    fp = fopen(\"out.txt\", 'w');",
          "    if (fp == NULL) return 1;",
          "    fprintf(fp, \"Score: %d\\n\", 100);",
          "    fclose(fp);",
          "    return 0;",
          "}"
        ],
        bugLine: 4,
        explanation: "<code>fopen</code> の第2引数（オープンモード）は1文字の <code>char</code> ではなく<strong>文字列</strong>なので、シングルクォート <code>'w'</code> ではなくダブルクォート <code>\"w\"</code> で囲む必要があります。",
        fixedLine: "    fp = fopen(\"out.txt\", \"w\");"
      },
      {
        id: "bug-5",
        level: "basic",
        title: "再帰関数の無限呼び出し（課題 11-1・スライド18）",
        prompt: "実行すると止まらず異常終了してしまう原因の行をクリックしてください。",
        lines: [
          "#include <stdio.h>",
          "int kai(int n) {",
          "    return n * kai(n - 1);",
          "}",
          "int main(void) {",
          "    printf(\"%d\\n\", kai(5));",
          "    return 0;",
          "}"
        ],
        bugLine: 3,
        explanation: "再帰の終了条件（ベースケース：<code>if (n <= 1) return 1;</code>）が書かれていないため、<code>kai(0)</code>, <code>kai(-1)</code> ... と無限に呼び出されてクラッシュします。",
        fixedLine: "    if (n <= 1) return 1;\n    return n * kai(n - 1);"
      },
      {
        id: "bug-6",
        level: "basic",
        title: "単純挿入ソートの配列外参照（課題 10-1）",
        prompt: "先頭までずらしたときに配列外アクセスを起こす危険な行をクリックしてください。",
        lines: [
          "for (i = 1; i < 8; i++) {",
          "    tmp = table[i];",
          "    j = i - 1;",
          "    while (tmp.gold > table[j].gold && j >= 0) {",
          "        table[j + 1] = table[j];",
          "        j = j - 1;",
          "    }",
          "    table[j + 1] = tmp;",
          "}"
        ],
        bugLine: 4,
        explanation: "<code>&&</code> は左側から評価されます。<code>j</code> が <code>-1</code> になったとき、左に <code>table[j].gold</code> があると存在しない <code>table[-1]</code> を読んでしまいます。<code>j >= 0</code> を必ず左に書きましょう。",
        fixedLine: "    while (j >= 0 && tmp.gold > table[j].gold) {"
      },
      {
        id: "bug-7",
        level: "hard",
        title: "掃き出し法のピボット上書きバグ（スライド62・77）",
        prompt: "行の割り算の途中で計算が崩壊してしまう原因の行をクリックしてください。",
        lines: [
          "for (i = 0; i < 3; i++) {",
          "    for (k = 0; k < 4; k++) {",
          "        a[i][k] = a[i][k] / a[i][i];",
          "    }",
          "    for (j = 0; j < 3; j++) {",
          "        if (j == i) continue;",
          "        c = a[j][i];",
          "        for (k = 0; k < 4; k++) a[j][k] -= c * a[i][k];",
          "    }",
          "}"
        ],
        bugLine: 3,
        explanation: "ループ内で <code>k == i</code> になった瞬間に <code>a[i][i]</code> 自身が <code>1</code> に書き換わってしまいます。その結果、より右の成分と右辺が全部 <code>1</code> で割られて答えが崩壊します。必ずループ前に別変数 <code>p = a[i][i];</code> へ保存しましょう。",
        fixedLine: "    p = a[i][i];  // ループ前に保存！\n    for (k = 0; k < 4; k++) {\n        a[i][k] = a[i][k] / p;\n    }"
      },
      {
        id: "bug-8",
        level: "hard",
        title: "二分法の fabs 忘れによる即終了（課題 7-2）",
        prompt: "実行しても 1.000000 のまま一切計算が進まない原因の行をクリックしてください。",
        lines: [
          "double n = 2.0, l = 0, h = n, m, s;",
          "m = (l + h) / 2;",
          "s = m * m - n;",
          "while (s > 1e-6) {",
          "    if (s > 0) h = m;",
          "    else l = m;",
          "    m = (l + h) / 2;",
          "    s = m * m - n;",
          "}",
          "printf(\"%lf\\n\", m);"
        ],
        bugLine: 4,
        explanation: "初期値は <code>m = 1.0</code> なので <code>s = 1.0 - 2.0 = -1.0</code> です。<code>fabs()</code> を忘れると <code>-1.0 &gt; 1e-6</code> が最初から偽になり、ループを1回も回らず終了してしまいます。",
        fixedLine: "while (fabs(s) > 1e-6) {  // <math.h> の fabs() が必須！"
      },
      {
        id: "bug-9",
        level: "hard",
        title: "2次元配列の累積加算と初期化忘れ（課題 9-1）",
        prompt: "科目別平均が毎回デタラメな巨大数値や NaN になる原因の行をクリックしてください。",
        lines: [
          "float score[6][3];",
          "int i, j;",
          "for (i = 0; i < 5; i++) {",
          "    fscanf(fp, \"%f %f\", &score[i][0], &score[i][1]);",
          "    score[i][2] = (score[i][0] + score[i][1]) / 2;",
          "}",
          "for (j = 0; j < 3; j++) {",
          "    for (i = 0; i < 5; i++) score[5][j] += score[i][j];",
          "    score[5][j] /= 5;",
          "}"
        ],
        bugLine: 1,
        explanation: "関数内のローカル配列は宣言しただけだと中身が<strong>ゴミ値（不定値）</strong>です。<code>score[5][j] += ...</code> で足し込む前に <code>= { 0 }</code> でゼロ初期化しないと、ゴミ値に点数が加算されて結果が壊れます。",
        fixedLine: "float score[6][3] = { 0 };  // 合計を += する配列は必ず0初期化！"
      },
      {
        id: "bug-10",
        level: "oni",
        title: "解の公式における演算子優先順位の罠（課題 7-1/7-3）",
        prompt: "a = 1 では正しく動くのに、a = 2 にすると答えが4倍ズレる致命的な行をクリックしてください。",
        lines: [
          "double a, b, c, d, x1, x2;",
          "scanf(\"%lf %lf %lf\", &a, &b, &c);",
          "d = b * b - 4 * a * c;",
          "if (d > 0) {",
          "    x1 = (-b + sqrt(d)) / 2 * a;",
          "    x2 = (-b - sqrt(d)) / (2 * a);",
          "    printf(\"x1=%lf x2=%lf\\n\", x1, x2);",
          "}"
        ],
        bugLine: 5,
        explanation: "C言語の <code>/</code> と <code>*</code> は同じ優先順位で<strong>左から順に計算</strong>されます。<code>/ 2 * a</code> は「2で割ってから <code>a</code> を掛ける」意味になり、分母 <code>2 * a</code> で割るには <code>(2 * a)</code> のカッコが必須です。",
        fixedLine: "    x1 = (-b + sqrt(d)) / (2 * a);"
      }
    ],

    predict: [
      {
        id: "pred-1",
        level: "basic",
        title: "if 3連 と else の違い（課題 7-1 / 7-3）",
        code: [
          "int x = 10;",
          "if (x > 5) {",
          "    x = x - 5;",
          "}",
          "if (x == 5) {",
          "    printf(\"A\");",
          "} else {",
          "    printf(\"B\");",
          "}"
        ].join("\n"),
        inputNote: "初期値 x = 10 のとき、出力はどうなる？",
        choices: ["A", "B", "AB", "何も出力されない"],
        answer: 0,
        explanation: "最初の <code>if (x > 5)</code> は <code>else if</code> ではない独立した <code>if</code> です。そのため1つ目の <code>if</code> で <code>x</code> が <code>10 - 5 = 5</code> に書き換わり、次の <code>if (x == 5)</code> も真になって <strong>A</strong> が出力されます。"
      },
      {
        id: "pred-2",
        level: "basic",
        title: "再帰関数と組み合わせ nCr（課題 11-1）",
        code: [
          "int kai(int n) {",
          "    if (n <= 1) return 1;",
          "    return n * kai(n - 1);",
          "}",
          "int ncr(int n, int r) {",
          "    return kai(n) / (kai(r) * kai(n - r));",
          "}",
          "// main内で printf(\"%d\", ncr(5, 2));"
        ].join("\n"),
        inputNote: "n = 5, r = 2 を渡したときの出力は？",
        choices: ["5", "10", "20", "120"],
        answer: 1,
        explanation: "<code>kai(5) = 120</code>、<code>kai(2) = 2</code>、<code>kai(5 - 2) = kai(3) = 6</code> です。よって <code>120 / (2 * 6) = 120 / 12 = 10</code> が出力されます。"
      },
      {
        id: "pred-3",
        level: "basic",
        title: "2次元配列の集計トレース（課題 9-1 型）",
        code: [
          "int s[3][3] = {",
          "    {80, 60, 0},",
          "    {70, 90, 0},",
          "    {0,  0,  0}",
          "};",
          "int i, j;",
          "for (i = 0; i < 2; i++) {",
          "    s[i][2] = (s[i][0] + s[i][1]) / 2;",
          "}",
          "for (j = 0; j < 3; j++) {",
          "    s[2][j] = (s[0][j] + s[1][j]) / 2;",
          "}",
          "printf(\"%d\", s[2][2]);"
        ].join("\n"),
        inputNote: "最後に表示される s[2][2] の値は？",
        choices: ["70", "75", "80", "150"],
        answer: 1,
        explanation: "1つ目のループで <code>s[0][2] = (80+60)/2 = 70</code>、<code>s[1][2] = (70+90)/2 = 80</code> が入ります。2つ目のループで <code>j = 2</code> のとき <code>s[2][2] = (70 + 80) / 2 = 75</code> となります。"
      },
      {
        id: "pred-4",
        level: "basic",
        title: "構造体の一括コピーと値渡し（スライド26）",
        code: [
          "struct medal { char name[8]; int gold; };",
          "struct medal a = {\"JPN\", 20};",
          "struct medal b;",
          "b = a;",
          "b.gold = 99;",
          "printf(\"%s:%d %s:%d\", a.name, a.gold, b.name, b.gold);"
        ].join("\n"),
        inputNote: "表示される文字列はどれ？",
        choices: [
          "JPN:99 JPN:99",
          "JPN:20 JPN:99",
          "JPN:20 JPN:20",
          "コンパイルエラー"
        ],
        answer: 1,
        explanation: "<code>b = a;</code> は構造体の中身を別メモリに丸ごとコピーします。その後 <code>b.gold</code> を <code>99</code> に変えても、元の <code>a.gold</code> は <code>20</code> のまま変わりません。"
      },
      {
        id: "pred-5",
        level: "basic",
        title: "数値積分ループの回数と境界（スライド95・課題12-1）",
        code: [
          "double a = 1.0, b = 3.0, dx = 1.0;",
          "double x, S = 0.0;",
          "for (x = a; x < b - dx / 2; x += dx) {",
          "    S = S + (x * x) * dx;",
          "}",
          "printf(\"%.0f\", S);"
        ].join("\n"),
        inputNote: "出力される値 S はいくつ？",
        choices: ["1", "5", "14", "13"],
        answer: 1,
        explanation: "<code>b - dx / 2 = 3.0 - 0.5 = 2.5</code> です。<code>x = 1.0</code>（<code>1*1*1 = 1</code>）と <code>x = 2.0</code>（<code>2*2*1 = 4</code>）の2回だけ実行され、次の <code>x = 3.0</code> は <code>3.0 < 2.5</code> が偽となり終了します。合計 <code>1 + 4 = 5</code> です。"
      },
      {
        id: "pred-6",
        level: "hard",
        title: "再帰の「行き」と「帰り」両方での出力（スライド18応用）",
        code: [
          "void f(int n) {",
          "    if (n <= 0) return;",
          "    printf(\"%d\", n);",
          "    f(n - 1);",
          "    printf(\"%d\", n);",
          "}",
          "// main内で f(3); を呼び出す"
        ].join("\n"),
        inputNote: "f(3) を実行したときの画面出力はどれ？",
        choices: ["321123", "321", "123321", "32123"],
        answer: 0,
        explanation: "呼び出し（行き）で <code>3 → 2 → 1</code> を出力し、<code>f(0)</code> で折り返します。その後、戻り（帰り）で保留していた後ろの <code>printf</code> が <code>f(1) → f(2) → f(3)</code> の順に実行されて <code>1 → 2 → 3</code> を出力するため、合計 <strong>321123</strong> になります。"
      },
      {
        id: "pred-7",
        level: "hard",
        title: "単純挿入ソートと同点時の並び順（課題 10-1応用）",
        code: [
          "struct medal { char name[4]; int gold; };",
          "struct medal t[4] = {{\"A\",10}, {\"B\",30}, {\"C\",20}, {\"D\",30}}, tmp;",
          "int i, j;",
          "for (i = 1; i < 4; i++) {",
          "    tmp = t[i]; j = i - 1;",
          "    while (j >= 0 && tmp.gold > t[j].gold) {",
          "        t[j + 1] = t[j]; j--;",
          "    }",
          "    t[j + 1] = tmp;",
          "}",
          "for (i = 0; i < 4; i++) printf(\"%s \", t[i].name);"
        ].join("\n"),
        inputNote: "金メダルの多い順に並べたとき、出力順はどうなる？",
        choices: ["B D C A", "D B C A", "B C D A", "A C B D"],
        answer: 0,
        explanation: "<code>i=1</code>で <code>B(30) A(10)</code>、<code>i=2</code>で <code>B(30) C(20) A(10)</code>。<code>i=3</code>の <code>D(30)</code> は <code>A</code> と <code>C</code> を追い越しますが、<code>B(30)</code> に対して <code>30 &gt; 30</code> は偽なので停止します（安定ソート）。よって <strong>B D C A</strong> です。"
      },
      {
        id: "pred-8",
        level: "oni",
        title: "文字列途中への '\\0' 代入と残りメモリ（スライド90応用）",
        code: [
          "char s[16];",
          "strcpy(s, \"ABCDE\");",
          "s[2] = '\\0';",
          "printf(\"%s %c\", s, s[3]);"
        ].join("\n"),
        inputNote: "表示される内容はどれ？",
        choices: ["AB D", "AB C", "ABCDE D", "AB (何も出ない)"],
        answer: 0,
        explanation: "<code>%s</code> は先頭から <code>'\\0'</code> が現れた位置（<code>s[2]</code>）で止まるため <strong>AB</strong> と出力されます。しかし後ろのメモリが消えたわけではないので、<code>s[3]</code> を <code>%c</code> で直接読むと元の文字 <strong>D</strong> がそのまま出力されます。"
      },
      {
        id: "pred-9",
        level: "oni",
        title: "掃き出し法（2元連立）の1ステップ追跡（スライド62・77応用）",
        code: [
          "double a[2][3] = { {2, 4, 10}, {1, 3, 7} };",
          "double p = a[0][0];",
          "for (int k = 0; k < 3; k++) a[0][k] /= p;",
          "double c = a[1][0];",
          "for (int k = 0; k < 3; k++) a[1][k] -= c * a[0][k];",
          "printf(\"%.0f %.0f\", a[1][1], a[1][2]);"
        ].join("\n"),
        inputNote: "i = 0 の操作A・Bを終えた直後の出力は？",
        choices: ["1 2", "3 7", "2 5", "1 3"],
        answer: 0,
        explanation: "操作Aで 0行目を <code>p = 2</code> で割ると <code>{1, 2, 5}</code>。次に操作Bで <code>c = a[1][0] = 1</code> を保存し、1行目 <code>{1, 3, 7}</code> から <code>1 × {1, 2, 5}</code> を引くと <code>{0, 1, 2}</code> になります。よって <code>a[1][1]=1, a[1][2]=2</code> で <strong>1 2</strong> です。"
      }
    ],

    fill: [
      {
        id: "fill-1",
        level: "basic",
        title: "文字列のコピーとヘッダ（スライド90）",
        prompt: "空欄を埋めて、配列 copy に文字列 \"Test\" を安全にコピーして表示してください。",
        template: [
          "#include <stdio.h>",
          "#include ___1___",
          "int main(void) {",
          "    char copy[___2___];",
          "    ___3___(copy, \"Test\");",
          "    printf(\"%s\\n\", copy);",
          "    return 0;",
          "}"
        ].join("\n"),
        blanks: [
          { key: "1", options: ["<math.h>", "<string.h>", "<stdlib.h>"], answer: "<string.h>" },
          { key: "2", options: ["3", "4", "16"], answer: "16" },
          { key: "3", options: ["strcpy", "scanf", "copy ="], answer: "strcpy" }
        ],
        explanation: "<code>strcpy</code> を使うには <code>&lt;string.h&gt;</code> が必須です。<code>\"Test\"</code> は4文字＋ヌル文字 <code>'\\0'</code> で最低5文字分必要なため、<code>3</code> や <code>4</code> はNGで余裕のある <code>16</code> が正解です。"
      },
      {
        id: "fill-2",
        level: "basic",
        title: "ファイルへの追記書き込み（スライド89）",
        prompt: "既存ファイル log.txt の末尾に文字を追記（append）し、安全に閉じるプログラムを完成させてください。",
        template: [
          "___1___ fp;",
          "fp = fopen(\"log.txt\", ___2___);",
          "if (fp == NULL) { return 1; }",
          "___3___(fp, \"Done!\\n\");",
          "___4___(fp);"
        ].join("\n"),
        blanks: [
          { key: "1", options: ["FILE", "FILE*", "char*"], answer: "FILE*" },
          { key: "2", options: ["\"r\"", "\"w\"", "\"a\""], answer: "\"a\"" },
          { key: "3", options: ["printf", "fscanf", "fprintf"], answer: "fprintf" },
          { key: "4", options: ["fclose", "close", "fend"], answer: "fclose" }
        ],
        explanation: "ファイルポインタの型は <code>FILE*</code>、末尾に追記するモードは <code>\"a\"</code>（<code>\"w\"</code> は上書き消去）、ファイル出力は <code>fprintf</code>、最後は <code>fclose(fp);</code> で閉じます。"
      },
      {
        id: "fill-3",
        level: "basic",
        title: "書き換え問題：forループ階乗 → 再帰階乗（課題8-1 → 11-1）",
        prompt: "forループで書いていた kai(n) を、再帰呼び出しを使った kai(n) に書き換えてください。",
        template: [
          "int kai(int n) {",
          "    if (___1___) {",
          "        return 1;",
          "    } else {",
          "        return ___2___;",
          "    }",
          "}"
        ].join("\n"),
        blanks: [
          { key: "1", options: ["n <= 1", "n == 5", "n > 1"], answer: "n <= 1" },
          { key: "2", options: ["n * kai(n)", "n * kai(n - 1)", "kai(n - 1)"], answer: "n * kai(n - 1)" }
        ],
        explanation: "<code>n <= 1</code>（0または1）のとき <code>1</code> を返して再帰を止め、それ以外は自分より1小さい <code>kai(n - 1)</code> に <code>n</code> を掛けて返します。"
      },
      {
        id: "fill-4",
        level: "basic",
        title: "書き換え問題：バラバラ配列 → 構造体配列（スライド26）",
        prompt: "3番目の要素を4番目にコピーする処理を、構造体配列 p[100] を使って1行に書き換えてください。",
        template: [
          "struct seiseki {",
          "    char name[32];",
          "    int logic;",
          "    float ave;",
          "___1___",
          "struct seiseki p[100];",
          "// 添字3を添字4に一括コピー",
          "___2___;",
          "p[4].ave = (p[4].logic + 80) / ___3___;"
        ].join("\n"),
        blanks: [
          { key: "1", options: ["}", "};", "];"], answer: "};" },
          { key: "2", options: ["strcpy(p[4], p[3])", "p[4] = p[3]", "p[3] = p[4]"], answer: "p[4] = p[3]" },
          { key: "3", options: ["2", "2.0", "\"2\""], answer: "2.0" }
        ],
        explanation: "構造体定義の終わりには必ず <code>};</code> を付けます。コピーは <code>p[4] = p[3]</code> で一発、平均が小数になるように <code>2.0</code> で割ります。"
      },
      {
        id: "fill-5",
        level: "basic",
        title: "数値積分プログラムの穴埋め（課題12-1・スライド95）",
        prompt: "f(x) = log(x) を区間 [a, b] で幅 dx の短冊に分けて数値積分するコードを完成させてください。",
        template: [
          "double x, S = ___1___;",
          "for (x = a; ___2___; x += dx) {",
          "    S = S + ___3___;",
          "}"
        ].join("\n"),
        blanks: [
          { key: "1", options: ["0", "1", "a"], answer: "0" },
          { key: "2", options: ["x <= b", "x < b - dx / 2", "x < b + dx"], answer: "x < b - dx / 2" },
          { key: "3", options: ["f(x)", "f(x) * dx", "log(dx)"], answer: "f(x) * dx" }
        ],
        explanation: "総和変数 <code>S</code> は必ず <code>0</code> で初期化します。短冊1枚の面積は高さ <code>f(x)</code> × 幅 <code>dx</code> なので <code>f(x) * dx</code> を足し合わせます。"
      },
      {
        id: "fill-6",
        level: "basic",
        title: "掃き出し法アルゴリズムの穴埋め（スライド62・77）",
        prompt: "3×4拡大係数行列 a[3][4] の掃き出し法（操作Aと操作B）のコア部分を完成させてください。",
        template: [
          "for (i = 0; i < 3; i++) {",
          "    p = ___1___; // 対角成分を保存",
          "    for (k = 0; k < 4; k++) { a[i][k] /= p; }",
          "    for (j = 0; j < 3; j++) {",
          "        if (___2___) continue; // 着目行はスキップ",
          "        c = a[j][i];",
          "        for (k = 0; k < 4; k++) { a[j][k] -= ___3___; }",
          "    }",
          "}"
        ].join("\n"),
        blanks: [
          { key: "1", options: ["a[i][i]", "a[j][i]", "a[i][0]"], answer: "a[i][i]" },
          { key: "2", options: ["j == i", "j == k", "i == 0"], answer: "j == i" },
          { key: "3", options: ["c * a[i][k]", "p * a[j][k]", "c * a[j][k]"], answer: "c * a[i][k]" }
        ],
        explanation: "操作Aでは対角成分 <code>a[i][i]</code> を保存して行 <code>i</code> 全体を割ります。操作Bでは着目行自身（<code>j == i</code>）を除いた行 <code>j</code> から「<code>c</code> 倍した着目行 <code>a[i][k]</code>」を引きます。"
      },
      {
        id: "fill-7",
        level: "hard",
        title: "複合問題：ファイル読込→構造体配列→別ファイル書出（第4＋5章）",
        prompt: "data.txt から名前と点数を読み込み、最高得点者を top.txt に書き出す処理を完成させてください。",
        template: [
          "FILE *in = fopen(\"data.txt\", ___1___);",
          "FILE *out = fopen(\"top.txt\", \"w\");",
          "if (in == NULL || out == NULL) return 1;",
          "for (i = 0; i < 5; i++) {",
          "    fscanf(in, \"%s %d\", ___2___, ___3___);",
          "}",
          "___4___(out, \"%s %d\\n\", list[max_i].name, list[max_i].score);"
        ].join("\n"),
        blanks: [
          { key: "1", options: ["\"r\"", "\"w\"", "'r'"], answer: "\"r\"" },
          { key: "2", options: ["list[i].name", "&list[i].name", "list.name[i]"], answer: "list[i].name" },
          { key: "3", options: ["list[i].score", "&list[i].score", "*list[i].score"], answer: "&list[i].score" },
          { key: "4", options: ["printf", "fscanf", "fprintf"], answer: "fprintf" }
        ],
        explanation: "読込モードは文字列 <code>\"r\"</code>、構造体配列の文字列メンバは <code>list[i].name</code>（<code>&amp;</code>不要）、整数メンバは <code>&amp;list[i].score</code>（<code>&amp;</code>必要）、ファイル書出は <code>fprintf</code> です。"
      },
      {
        id: "fill-8",
        level: "hard",
        title: "金・銀・銅の3段階比較条件の完成（課題 10-1）",
        prompt: "課題 10-1 の単純挿入ソートで、金→同点なら銀→さらに同点なら銅で並べる while 条件を完成させてください。",
        template: [
          "while (___1___ && (",
          "    tmp.gold > table[j].gold ||",
          "    (___2___ && tmp.silver > table[j].silver) ||",
          "    (tmp.gold == table[j].gold && tmp.silver == table[j].silver && ___3___)",
          ")) {"
        ].join("\n"),
        blanks: [
          { key: "1", options: ["j >= 0", "j > 0", "i >= 0"], answer: "j >= 0" },
          { key: "2", options: ["tmp.gold = table[j].gold", "tmp.gold == table[j].gold", "tmp.gold >= table[j].gold"], answer: "tmp.gold == table[j].gold" },
          { key: "3", options: ["tmp.bronze > table[j].bronze", "tmp.bronze < table[j].bronze", "table[j].bronze > tmp.bronze"], answer: "tmp.bronze > table[j].bronze" }
        ],
        explanation: "先頭要素 <code>[0]</code> とも比較するため <code>j &gt;= 0</code>（<code>j &gt; 0</code> だと先頭を見落とす！）。同点比較は代入 <code>=</code> ではなく <code>==</code>、銅メダルも <code>tmp</code> の方が多い条件なので <code>tmp.bronze &gt; table[j].bronze</code> です。"
      },
      {
        id: "fill-9",
        level: "oni",
        title: "再帰応用：フィボナッチ数列 fib(n)（2分岐再帰）",
        prompt: "fib(0)=0, fib(1)=1, fib(n)=fib(n-1)+fib(n-2) を再帰関数で完成させてください。",
        template: [
          "int fib(int n) {",
          "    if (n == 0) return ___1___;",
          "    if (___2___) return 1;",
          "    return ___3___;",
          "}"
        ].join("\n"),
        blanks: [
          { key: "1", options: ["0", "1", "n"], answer: "0" },
          { key: "2", options: ["n == 1", "n > 1", "n < 0"], answer: "n == 1" },
          { key: "3", options: ["n * fib(n - 1)", "fib(n - 1) + fib(n - 2)", "fib(n) + fib(n - 1)"], answer: "fib(n - 1) + fib(n - 2)" }
        ],
        explanation: "2分岐再帰は<strong>終了条件が2つ（n==0 と n==1）</strong>必要なのがポイントです。<code>fib(n)</code> の定義そのままに <code>fib(n - 1) + fib(n - 2)</code> を返せば、<code>fib(5) = 5</code> のように求まります。"
      },
      {
        id: "fill-10",
        level: "oni",
        title: "書き換え応用：数値積分を「台形公式」へ進化（課題 12-1応用）",
        prompt: "長方形 f(x) * dx よりも高精度な台形公式（(上底 + 下底) × 高さ ÷ 2）へ書き換えてください。",
        template: [
          "double x, S = ___1___;",
          "for (x = a; ___2___; x += dx) {",
          "    S += (___3___) * dx / 2.0;",
          "}"
        ].join("\n"),
        blanks: [
          { key: "1", options: ["0.0", "1.0", "a"], answer: "0.0" },
          { key: "2", options: ["x <= b", "x < b - dx / 2", "x < b + dx / 2"], answer: "x < b - dx / 2" },
          { key: "3", options: ["f(x) * f(x + dx)", "f(x) + f(x + dx)", "f(x) - f(x + dx)"], answer: "f(x) + f(x + dx)" }
        ],
        explanation: "各区間 <code>[x, x+dx]</code> の左の高さ <code>f(x)</code> と右の高さ <code>f(x+dx)</code> を足して幅 <code>dx</code> を掛け、<code>2.0</code> で割ると台形の面積になります。長方形法より格段に誤差が小さくなります！"
      }
    ]
  }
};
