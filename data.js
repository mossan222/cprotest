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
      formula: "テスト本番形式：間違い探し6問 ＋ 出力予測5問 ＋ 穴埋め・書き換え6問",
      detail: "実際のテスト形式『プログラムを読む問題』『書く問題』を17問収録。間違い探しは怪しい行をクリックしてみてください。"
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
   * 第6章 実戦ドリル全17問（間違い探し6問・出力予測5問・穴埋め＆書き換え6問）
   */
  drills: {
    bugs: [
      {
        id: "bug-1",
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
      }
    ],

    predict: [
      {
        id: "pred-1",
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
      }
    ],

    fill: [
      {
        id: "fill-1",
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
      }
    ]
  }
};
