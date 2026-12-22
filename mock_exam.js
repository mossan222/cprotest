/**
 * 第7章：本番形式・期末予想模擬テスト（100点満点＋別パターン予想2選）
 * 中間テスト（11/11）の4大問構成を再現し、60分タイマー・自動採点・自己採点・
 * localStorage保存・問題用紙印刷モードを提供する。
 * file:// 環境でそのまま動作するよう ES Module は使用しない。
 */
window.STUDY_MOCK_EXAM = (function () {
  "use strict";

  const STORAGE_KEY = "c_exam_mock_v1";
  const DEFAULT_SECONDS = 60 * 60; // 60分

  /** HTML特殊文字をエスケープ（入力値の復元・コード表示用） */
  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /**
   * 空白と全角スペースを正規化する。
   * クォーテーション（" と '）やセミコロンの有無は厳密に区別する。
   * @param {string} raw
   * @returns {string}
   */
  function normalizeCode(raw) {
    return String(raw == null ? "" : raw)
      .replace(/\u3000/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      // 演算子や記号周りの余分な空白を除去して比較ブレを防ぐ
      .replace(/\s*([=+\-*/<>!&|,()[\]{};:])\s*/g, "$1");
  }

  /** 単純なテキスト比較用の正規化（数値や識別子向け） */
  function normalizePlain(raw) {
    return String(raw == null ? "" : raw)
      .replace(/\u3000/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  /** 秒数を MM:SS 形式に整形 */
  function formatTime(sec) {
    const clamped = Math.max(0, Math.floor(sec));
    const m = Math.floor(clamped / 60);
    const s = clamped % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  /**
   * 模擬テストの問題データ定義（100点満点）
   * 自動採点：問2(20) + 問3(1)(16) + 問3(2)行番号(3) + 問4(20) = 59点
   * 自己採点：問1(26) + 問3(2)説明(5) + 問3(3)(10) = 41点
   */
  const EXAM_DATA = {
    q1Items: [
      // (1) 注意点3つ（各2点 = 6点）
      {
        id: "q1_1_1",
        group: "(1) ファイル操作・文字列の注意点（意味の重複なく3つ）",
        label: "注意点 1",
        placeholder: "例：fopen で開いたファイルは…",
        points: 2,
        model: "fopen で開いたファイルは、処理終了後に必ず fclose で閉じる。（または：NULLチェックを行う／終端 '\\0' 分を含め文字数+1以上のサイズを確保する／文字列コピーは strcpy を使う／%s の scanf・fscanf では & を付けない／\"w\" は上書きなので追記は \"a\" を使う）"
      },
      {
        id: "q1_1_2",
        group: "(1) ファイル操作・文字列の注意点（意味の重複なく3つ）",
        label: "注意点 2",
        placeholder: "1つ目と重複しない注意点",
        points: 2,
        model: "fopen の戻り値が NULL でないか確認し、ファイルを開けなかった場合のエラー処理を行う。（※他の注意点と意味が重複しなければ正解）"
      },
      {
        id: "q1_1_3",
        group: "(1) ファイル操作・文字列の注意点（意味の重複なく3つ）",
        label: "注意点 3",
        placeholder: "1・2つ目と重複しない注意点",
        points: 2,
        model: "文字列を格納する char 配列は、終端のヌル文字 '\\0' を含めて「文字数 + 1」以上のサイズを確保する。（または strcpy 使用・%s の & 不要・\"w\" と \"a\" の違い）"
      },
      // (2) 用語説明4問（各2点 = 8点）
      {
        id: "q1_2_1",
        group: "(2) 以下の単語・記号の意味を簡潔に説明しなさい。",
        label: "1. struct（構造体）",
        placeholder: "意味を簡潔に記述",
        points: 2,
        model: "異なる型の複数の変数（メンバ）を1つのまとまりとして扱うためのユーザー定義データ型。"
      },
      {
        id: "q1_2_2",
        group: "(2) 以下の単語・記号の意味を簡潔に説明しなさい。",
        label: "2. 再帰（再帰呼び出し）",
        placeholder: "意味を簡潔に記述",
        points: 2,
        model: "ある関数の中で自分自身の関数を呼び出す手法（無限ループを防ぐため終了条件が必要）。"
      },
      {
        id: "q1_2_3",
        group: "(2) 以下の単語・記号の意味を簡潔に説明しなさい。",
        label: "3. FILE*（ファイルポインタ）",
        placeholder: "意味を簡潔に記述",
        points: 2,
        model: "開いたファイルを管理・操作するための情報（位置など）を指し示すポインタ型。"
      },
      {
        id: "q1_2_4",
        group: "(2) 以下の単語・記号の意味を簡潔に説明しなさい。",
        label: "4. '\\0'（ヌル文字）",
        placeholder: "意味を簡潔に記述",
        points: 2,
        model: "C言語において文字列の終わり（終端）を表す特別な文字（文字コード0）。"
      },
      // (3) 標準関数4問（各2点 = 8点）
      {
        id: "q1_3_1",
        group: "(3) 下記の標準関数の役割と必要なヘッダファイル名を書きなさい。",
        label: "1. fopen",
        placeholder: "役割とヘッダファイル名（例：<...>）",
        points: 2,
        model: "【<stdio.h>】指定したファイル名とモード（\"r\", \"w\", \"a\" 等）でファイルを開き、ファイルポインタを返す。"
      },
      {
        id: "q1_3_2",
        group: "(3) 下記の標準関数の役割と必要なヘッダファイル名を書きなさい。",
        label: "2. fscanf",
        placeholder: "役割とヘッダファイル名（例：<...>）",
        points: 2,
        model: "【<stdio.h>】ファイルポインタで指定したファイルから、書式に従ってデータを読み込む。"
      },
      {
        id: "q1_3_3",
        group: "(3) 下記の標準関数の役割と必要なヘッダファイル名を書きなさい。",
        label: "3. strcpy",
        placeholder: "役割とヘッダファイル名（例：<...>）",
        points: 2,
        model: "【<string.h>】文字列を別の char 型配列へコピーする。"
      },
      {
        id: "q1_3_4",
        group: "(3) 下記の標準関数の役割と必要なヘッダファイル名を書きなさい。",
        label: "4. fabs",
        placeholder: "役割とヘッダファイル名（例：<...>）",
        points: 2,
        model: "【<math.h>】実数（double 型）の絶対値を返す。"
      },
      // (4) エラーメッセージ2問（各2点 = 4点）
      {
        id: "q1_4_1",
        group: "(4) 以下のコンパイルエラーメッセージの意味と主な原因を説明しなさい。",
        label: "1. f.cpp(12) : error C2143: 構文エラー : ';' が 'int' の前にありません。",
        placeholder: "意味と原因を記述",
        points: 2,
        model: "コンパイルエラー（構文エラー）。12行目の int の直前（通常は直前の行、たとえば構造体定義の終わり } の後ろや文末）にセミコロン ; が抜けている。"
      },
      {
        id: "q1_4_2",
        group: "(4) 以下のコンパイルエラーメッセージの意味と主な原因を説明しなさい。",
        label: "2. f.cpp(18) : error C3861: 'strcpy': 識別子が見つかりませんでした",
        placeholder: "意味と原因を記述",
        points: 2,
        model: "コンパイルエラー。18行目の strcpy という関数（識別子）が未定義である。主な原因は #include <string.h> の記述漏れ（または関数名のスペルミス）。"
      }
    ],

    q2: {
      prog1: {
        code: [
          " 1  int s[3][3] = { {80, 65, 0}, {70, 90, 0}, {0, 0, 0} };",
          " 2  int i, j;",
          " 3  for (i = 0; i < 2; i++) {",
          " 4      s[i][2] = (s[i][0] + s[i][1]) / 2;",
          " 5  }",
          " 6  for (j = 0; j < 3; j++) {",
          " 7      s[2][j] = (s[0][j] + s[1][j]) / 2;",
          " 8  }"
        ].join("\n"),
        fields: [
          { id: "q2_p1_02", label: "s[0][2]", answer: "72", points: 2 },
          { id: "q2_p1_12", label: "s[1][2]", answer: "80", points: 2 },
          { id: "q2_p1_20", label: "s[2][0]", answer: "75", points: 2 },
          { id: "q2_p1_21", label: "s[2][1]", answer: "77", points: 2 },
          { id: "q2_p1_22", label: "s[2][2]", answer: "76", points: 2 }
        ],
        explanation: "すべて int 型のため int / int は小数点以下が切り捨てられます。1つ目のループで s[0][2]=(80+65)/2=72、s[1][2]=(70+90)/2=80。2つ目のループで s[2][0]=75、s[2][1]=(65+90)/2=77、s[2][2]=(72+80)/2=76 となります。"
      },
      prog2: {
        code: [
          " 1  int func(int n) {",
          " 2      if (n <= 1) {",
          " 3          return 1;",
          " 4      }",
          " 5      return n + func(n - 2);",
          " 6  }",
          " 7  int main(void) {",
          " 8      int a, b;",
          " 9      a = func(6);",
          "10      b = func(5);",
          "11      printf(\"a=%d, b=%d\\n\", a, b);",
          "12      return 0;",
          "13  }"
        ].join("\n"),
        fields: [
          { id: "q2_p2_a", label: "a", answer: "13", points: 2 },
          { id: "q2_p2_b", label: "b", answer: "9", points: 2 }
        ],
        explanation: "func(0) も n <= 1 なので 1 を返します。func(6)=6+4+2+func(0)=6+4+2+1=13、func(5)=5+3+func(1)=5+3+1=9 です。画面出力は「a=13, b=9」になります。"
      },
      prog3: {
        code: [
          " 1  struct item {",
          " 2      char name[16];",
          " 3      int score;",
          " 4  };",
          " 5  int main(void) {",
          " 6      struct item a[3] = { {\"JPN\", 18}, {\"USA\", 35}, {\"FRA\", 22} };",
          " 7      struct item tmp;",
          " 8      int i, j;",
          " 9      for (i = 1; i < 3; i++) {",
          "10          tmp = a[i];",
          "11          j = i - 1;",
          "12          while (j >= 0 && tmp.score > a[j].score) {",
          "13              a[j + 1] = a[j];",
          "14              j = j - 1;",
          "15          }",
          "16          a[j + 1] = tmp;",
          "17      }",
          "18      strcpy(a[2].name, \"GBR\");",
          "19      for (i = 0; i < 3; i++) {",
          "20          printf(\"%s:%d \", a[i].name, a[i].score);",
          "21      }",
          "22      return 0;",
          "23  }"
        ].join("\n"),
        fields: [
          { id: "q2_p3_0", label: "1番目 (a[0])", answer: "USA:35", points: 2 },
          { id: "q2_p3_1", label: "2番目 (a[1])", answer: "FRA:22", points: 2 },
          { id: "q2_p3_2", label: "3番目 (a[2])", answer: "GBR:18", points: 2 }
        ],
        explanation: "降順の挿入ソートで [USA:35, FRA:22, JPN:18] に並んだあと、18行目で a[2].name だけを \"GBR\" に書き換える（score の 18 はそのまま）ため「USA:35 FRA:22 GBR:18 」が出力されます。"
      }
    },

    q3: {
      lines: [
        "#include <stdio.h>",
        "struct student {",
        "    char name[32];",
        "    int logic;",
        "    int cpro;",
        "    double ave;",
        "}",
        "int main(void) {",
        "    FILE fin, fout;",
        "    struct student s[3];",
        "    char top_name[32];",
        "    double max_ave = -1.0;",
        "    int i;",
        "    fin = fopen(\"in.txt\", 'r');",
        "    fout = fopen(\"out.txt\", \"w\");",
        "    if (fin = NULL || fout == NULL) {",
        "        return 1;",
        "    }",
        "    for (i = 0; i < 3; i++) {",
        "        fscanf(fin, \"%s %d %d\", &s[i].name, s[i].logic, s[i].cpro);",
        "        s[i].ave = (s[i].logic + s[i].cpro) / 2;",
        "        fprintf(\"%s %.1lf\\n\", s[i].name, s[i].ave);",
        "        if (s[i].ave > max_ave) {",
        "            max_ave = s[i].ave;",
        "            top_name = s[i].name;",
        "        }",
        "    }",
        "    printf(\"Top: %s (%.1lf)\\n\", top_name, max_ave);",
        "    fclose(fin);",
        "    fclose(fout);",
        "    return 0;",
        "}"
      ],
      bugLines: [1, 7, 9, 14, 16, 20, 22, 25],
      bugDetails: [
        { line: 1, wrong: "<string.h> がインクルードされていない", fix: "#include <string.h> を追加" },
        { line: 7, wrong: "構造体定義の末尾に ; がない", fix: "};" },
        { line: 9, wrong: "ファイルポインタ宣言に * がない", fix: "FILE *fin, *fout;" },
        { line: 14, wrong: "モード 'r' がシングルクォートになっている", fix: "fin = fopen(\"in.txt\", \"r\");" },
        { line: 16, wrong: "比較 == ではなく代入 = になっている", fix: "if (fin == NULL || fout == NULL) {" },
        { line: 20, wrong: "fscanf の & の有無が逆（配列に &、int メンバに & なし）", fix: "fscanf(fin, \"%s %d %d\", s[i].name, &s[i].logic, &s[i].cpro);" },
        { line: 22, wrong: "fprintf の第1引数にファイルポインタ fout が抜けている", fix: "fprintf(fout, \"%s %.1lf\\n\", s[i].name, s[i].ave);" },
        { line: 25, wrong: "文字列（char 配列）に = で直接代入している", fix: "strcpy(top_name, s[i].name);" }
      ],
      logicLine: 21,
      logicModel: "21行目の s[i].ave = (s[i].logic + s[i].cpro) / 2; は、分子・分母がともに int 型なので整数除算となり小数点以下が切り捨てられる（例：85 と 80 の平均が 82.0 になる）。割る数を 2.0 にし、s[i].ave = (s[i].logic + s[i].cpro) / 2.0; とする（または (double) でキャストする）。",
      funcModel: "double calc_ave(int a, int b) {\n    return (a + b) / 2.0;\n}\n\n// 21行目の書き換え：\ns[i].ave = calc_ave(s[i].logic, s[i].cpro);"
    },

    q4: {
      template: [
        " 1  // ヘッダファイル省略",
        " 2  struct medal {",
        " 3      char name[16];",
        " 4      int gold;",
        " 5      int silver;",
        " 6      int bronze;",
        " 7  ___a___",
        " 8",
        " 9  int main(void) {",
        "10      ___b___ fp;",
        "11      struct medal table[5], tmp;",
        "12      int i, j;",
        "13",
        "14      fp = fopen(\"medal.txt\", ___c___);     // 読み込みモードで開く",
        "15      if (fp == ___d___) { return 1; }      // 開けなかったら終了",
        "16      for (i = 0; i < 5; i++) {",
        "17          fscanf(fp, \"%s %d %d %d\",",
        "18                 ___e___, &table[i].gold, &table[i].silver, &table[i].bronze);",
        "19      }",
        "20      ___f___;                              // ファイルを閉じる",
        "21",
        "22      for (i = 1; i < 5; i++) {",
        "23          tmp = ___g___;                    // 挿入する要素を退避",
        "24          j = i - 1;",
        "25          while (___h___ && (tmp.gold > table[j].gold ||",
        "26                 (tmp.gold == table[j].gold && tmp.silver > table[j].silver))) {",
        "27              table[j + 1] = ___i___;       // 要素を1つ右へずらす",
        "28              j = j - 1;",
        "29          }",
        "30          ___j___ = tmp;                    // 退避した要素を挿入",
        "31      }",
        "32",
        "33      for (i = 0; i < 5; i++) {",
        "34          printf(\"%s %d %d %d\\n\",",
        "35                 table[i].name, table[i].gold, table[i].silver, table[i].bronze);",
        "36      }",
        "37      return 0;",
        "38  }"
      ].join("\n"),
      blanks: [
        { key: "a", answers: ["};"], display: "};", points: 2, placeholder: "2文字", note: "構造体定義の終わりにはセミコロン ; が必須です。" },
        { key: "b", answers: ["FILE*", "FILE *"], display: "FILE*", points: 2, placeholder: "型名", note: "ファイルポインタ宣言は FILE* です。" },
        { key: "c", answers: ["\"r\""], display: "\"r\"", points: 2, placeholder: "モード", note: "モードはダブルクォートで囲む文字列 \"r\" です（'r' はNG）。" },
        { key: "d", answers: ["NULL"], display: "NULL", points: 2, placeholder: "定数", note: "オープン失敗時は NULL が返されます。" },
        { key: "e", answers: ["table[i].name"], display: "table[i].name", points: 2, placeholder: "文字列メンバ", note: "配列名そのものがアドレスなので & は付けません。" },
        { key: "f", answers: ["fclose(fp)"], display: "fclose(fp)", points: 2, placeholder: "; は不要", note: "行末にすでに ; があるため fclose(fp) のみ書きます。", semicolonWarn: "fclose(fp);" },
        { key: "g", answers: ["table[i]"], display: "table[i]", points: 2, placeholder: "要素", note: "現在注目している要素 table[i] を退避します。" },
        { key: "h", answers: ["j >= 0", "j>=0"], display: "j >= 0", points: 2, placeholder: "条件", note: "配列外参照 table[-1] を防ぐため左側に j >= 0 を書きます。" },
        { key: "i", answers: ["table[j]"], display: "table[j]", points: 2, placeholder: "要素", note: "比較対象の table[j] を右隣 table[j + 1] へずらします。" },
        { key: "j", answers: ["table[j + 1]", "table[j+1]"], display: "table[j + 1]", points: 2, placeholder: "挿入先", note: "ループ終了後に空いた位置 table[j + 1] へ tmp を挿入します。" }
      ]
    },

    bonus: {
      "4b": {
        title: "問4-B：3元連立一次方程式の掃き出し法（6問）",
        desc: "期末で問4のテーマが掃き出し法に変わった場合の予想問題です。",
        template: [
          " 1  double a[3][4] = {",
          " 2      { 2, 1, -1,  8 },",
          " 3      {-3, -1, 2, -11},",
          " 4      {-2, 1,  2, -3 }",
          " 5  };",
          " 6  int i, j, k;",
          " 7  double p, c;",
          " 8  for (i = 0; i < 3; i++) {",
          " 9      p = ___a___;                                // 対角成分を保存",
          "10      for (k = 0; k < 4; k++) {",
          "11          a[i][k] = a[i][k] / ___b___;            // 操作A: 着目行を対角成分で割る",
          "12      }",
          "13      for (j = 0; j < 3; j++) {",
          "14          if (___c___) { continue; }              // 着目行自身は飛ばす",
          "15          c = ___d___;                            // 消したい列の係数を保存",
          "16          for (k = 0; k < 4; k++) {",
          "17              a[j][k] = a[j][k] - ___e___ * a[i][k]; // 操作B: 引き算で0にする",
          "18          }",
          "19      }",
          "20  }",
          "21  for (i = 0; i < 3; i++) {",
          "22      printf(\"x%d = %lf\\n\", i + 1, ___f___);      // 解を出力",
          "23  }"
        ].join("\n"),
        blanks: [
          { key: "a", answers: ["a[i][i]"], display: "a[i][i]" },
          { key: "b", answers: ["p"], display: "p", note: "a[i][i] はループ途中で1に上書きされるため必ず p で割ります。" },
          { key: "c", answers: ["j == i", "i == j"], display: "j == i" },
          { key: "d", answers: ["a[j][i]"], display: "a[j][i]" },
          { key: "e", answers: ["c"], display: "c" },
          { key: "f", answers: ["a[i][3]"], display: "a[i][3]" }
        ],
        explanation: "操作Aでは対角成分 a[i][i] を先に別変数 p に保存してから行全体を p で割ります。操作Bでは着目行自身（j == i）をスキップし、消したい係数 c = a[j][i] を保存して c * a[i][k] を引きます。最後は右辺列 a[i][3] が解です。"
      },
      "4c": {
        title: "問4-C：数値積分と再帰関数による組み合わせ nCr（6問）",
        desc: "期末で問4のテーマが数値積分・再帰に変わった場合の予想問題です。",
        template: [
          " 1  #include <stdio.h>",
          " 2  #include ___a___                    // log を使うためのヘッダ",
          " 3",
          " 4  double f(double x) {",
          " 5      return log(x);",
          " 6  }",
          " 7",
          " 8  int kai(int n) {                    // 再帰による階乗 n!",
          " 9      if (___b___) { return 1; }      // 終了条件（0! = 1, 1! = 1）",
          "10      return ___c___;                 // 再帰呼び出し",
          "11  }",
          "12",
          "13  int main(void) {",
          "14      double a = 1.0, b = 3.0, dx = 0.01, x, S = ___d___;",
          "15      for (x = a; x < ___e___; x += dx) { // 浮動小数点誤差を防ぐ終了条件",
          "16          S = S + ___f___;            // 短冊1枚の面積を加算",
          "17      }",
          "18      printf(\"S = %lf\\n\", S);",
          "19      printf(\"5C2 = %d\\n\", kai(5) / (kai(2) * kai(5 - 2)));",
          "20      return 0;",
          "21  }"
        ].join("\n"),
        blanks: [
          { key: "a", answers: ["<math.h>"], display: "<math.h>" },
          { key: "b", answers: ["n <= 1", "n == 0 || n == 1", "n == 1 || n == 0", "n < 2"], display: "n <= 1" },
          { key: "c", answers: ["n * kai(n - 1)", "kai(n - 1) * n"], display: "n * kai(n - 1)" },
          { key: "d", answers: ["0.0", "0"], display: "0.0" },
          { key: "e", answers: ["b - dx / 2", "b - dx / 2.0", "b - (dx / 2)", "b - (dx / 2.0)"], display: "b - dx / 2" },
          { key: "f", answers: ["f(x) * dx", "dx * f(x)", "log(x) * dx", "dx * log(x)"], display: "f(x) * dx" }
        ],
        explanation: "log を使うには <math.h> が必要。再帰の終了条件は 0! と 1! の両方に対応できる n <= 1（または n == 0 || n == 1）。数値積分では誤差による余分な1枚を防ぐため b - dx / 2 で止め、各短冊の面積 f(x) * dx を加算します。"
      }
    }
  };

  /**
   * 単一の穴埋め入力が期待する正解群に一致するか判定する
   * @param {string} userRaw
   * @param {string[]} answers
   * @returns {boolean}
   */
  function isCodeMatch(userRaw, answers) {
    const u = normalizeCode(userRaw);
    if (!u) return false;
    return answers.some((ans) => u === normalizeCode(ans));
  }

  /**
   * 自動採点パート（問2:20点 + 問3(1):16点 + 問3(2)行番号:3点 + 問4:20点 = 59点）を採点する
   * @param {object} state
   */
  function gradeAuto(state) {
    const inputs = state.inputs || {};
    const selectedBugs = Array.isArray(state.selectedBugs) ? state.selectedBugs : [];

    // 問2（20点）
    let q2Score = 0;
    const q2Results = {};
    ["prog1", "prog2", "prog3"].forEach((pk) => {
      EXAM_DATA.q2[pk].fields.forEach((f) => {
        const ok = normalizePlain(inputs[f.id]) === f.answer;
        q2Results[f.id] = ok;
        if (ok) q2Score += f.points;
      });
    });

    // 問3(1)（16点：正解8行との一致数 × 2点）
    const bugSet = new Set(EXAM_DATA.q3.bugLines);
    const hitLines = selectedBugs.filter((ln) => bugSet.has(ln));
    const q3BugScore = hitLines.length * 2;

    // 問3(2) 行番号（3点）
    const q3LogicLineOk = normalizePlain(inputs.q3_logic_line) === String(EXAM_DATA.q3.logicLine);
    const q3LogicLineScore = q3LogicLineOk ? 3 : 0;

    // 問4（20点）
    let q4Score = 0;
    const q4Results = {};
    EXAM_DATA.q4.blanks.forEach((b) => {
      const val = inputs[`q4_${b.key}`] || "";
      const ok = isCodeMatch(val, b.answers);
      const hasSemiWarn = !ok && b.semicolonWarn && isCodeMatch(val, [b.semicolonWarn]);
      q4Results[b.key] = { ok, hasSemiWarn };
      if (ok) q4Score += b.points;
    });

    return {
      q2Score,
      q2Results,
      q3BugScore,
      hitLines,
      q3LogicLineOk,
      q3LogicLineScore,
      q4Score,
      q4Results,
      autoTotal: q2Score + q3BugScore + q3LogicLineScore + q4Score
    };
  }

  /**
   * 自己採点パート（問1:26点 + 問3(2)説明:5点 + 問3(3):10点 = 41点）の合計を算出
   * @param {object} state
   */
  function calcSelfTotal(state) {
    const self = state.selfScores || {};
    let total = 0;
    EXAM_DATA.q1Items.forEach((it) => {
      if (typeof self[it.id] === "number") total += self[it.id];
    });
    if (typeof self.q3_logic_desc === "number") total += self.q3_logic_desc;
    if (typeof self.q3_func_def === "number") total += self.q3_func_def;
    if (typeof self.q3_func_call === "number") total += self.q3_func_call;
    return total;
  }

  /** 初期状態を生成 */
  function createInitialState() {
    return {
      remainingSec: DEFAULT_SECONDS,
      submitted: false,
      inputs: {},
      selectedBugs: [],
      selfScores: {},
      bonusTab: "4b",
      bonusSubmitted: { "4b": false, "4c": false }
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createInitialState();
      const parsed = JSON.parse(raw);
      return Object.assign(createInitialState(), parsed, {
        inputs: parsed.inputs || {},
        selectedBugs: Array.isArray(parsed.selectedBugs) ? parsed.selectedBugs : [],
        selfScores: parsed.selfScores || {},
        bonusSubmitted: Object.assign({ "4b": false, "4c": false }, parsed.bonusSubmitted || {})
      });
    } catch (e) {
      return createInitialState();
    }
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // file:// 環境等でストレージ制限がある場合はメモリ上で継続
    }
  }

  /**
   * 模擬テストUIを #mock-exam-root に初期化する
   */
  function init() {
    const root = document.getElementById("mock-exam-root");
    if (!root) return;

    let state = loadState();
    let timerId = null;

    function stopTimer() {
      if (timerId !== null) {
        clearInterval(timerId);
        timerId = null;
      }
      updateTimerUI();
    }

    function startTimer() {
      if (timerId !== null || state.remainingSec <= 0) return;
      timerId = setInterval(() => {
        state.remainingSec = Math.max(0, state.remainingSec - 1);
        saveState(state);
        updateTimerUI();
        if (state.remainingSec <= 0) {
          stopTimer();
        }
      }, 1000);
      updateTimerUI();
    }

    function updateTimerUI() {
      const clock = document.getElementById("mock-timer-clock");
      const status = document.getElementById("mock-timer-status");
      const startBtn = document.getElementById("mock-timer-start");
      const pauseBtn = document.getElementById("mock-timer-pause");
      if (!clock) return;

      clock.textContent = formatTime(state.remainingSec);
      const isUrgent = state.remainingSec > 0 && state.remainingSec < 600;
      const isTimeUp = state.remainingSec <= 0;
      clock.classList.toggle("is-urgent", isUrgent || isTimeUp);

      if (status) {
        if (isTimeUp) status.textContent = "タイムアップ！";
        else if (timerId !== null) status.textContent = "計測中";
        else if (state.remainingSec < DEFAULT_SECONDS) status.textContent = "一時停止中";
        else status.textContent = "制限時間 60分";
      }
      if (startBtn) startBtn.disabled = timerId !== null || isTimeUp;
      if (pauseBtn) pauseBtn.disabled = timerId === null;
    }

    /** スコアバーのみを軽量更新する */
    function updateScoreSummary() {
      const auto = gradeAuto(state);
      const selfTotal = calcSelfTotal(state);
      const grandTotal = auto.autoTotal + selfTotal;

      const totalEl = document.getElementById("mock-score-total");
      const autoEl = document.getElementById("mock-score-auto");
      const selfEl = document.getElementById("mock-score-self");
      const fillEl = document.getElementById("mock-score-fill");
      const rankEl = document.getElementById("mock-score-rank");
      const submitBadge = document.getElementById("mock-submit-badge");

      if (!state.submitted) {
        if (totalEl) totalEl.textContent = "--";
        if (autoEl) autoEl.textContent = "--";
        if (selfEl) selfEl.textContent = "--";
        if (fillEl) fillEl.style.width = "0%";
        if (rankEl) {
          rankEl.className = "mock-rank-badge";
          rankEl.textContent = "未採点";
        }
        if (submitBadge) submitBadge.textContent = "解き終わったら「採点して模範解答を見る」を押してください。";
        return;
      }

      if (totalEl) totalEl.textContent = String(grandTotal);
      if (autoEl) autoEl.textContent = String(auto.autoTotal);
      if (selfEl) selfEl.textContent = String(selfTotal);
      if (fillEl) fillEl.style.width = `${Math.min(100, grandTotal)}%`;
      if (rankEl) {
        if (grandTotal >= 80) {
          rankEl.className = "mock-rank-badge is-s";
          rankEl.textContent = "ランクS：合格圏内！";
        } else if (grandTotal >= 60) {
          rankEl.className = "mock-rank-badge is-a";
          rankEl.textContent = "ランクA：あと一息";
        } else {
          rankEl.className = "mock-rank-badge is-b";
          rankEl.textContent = "ランクB：要復習";
        }
      }
      if (submitBadge) {
        submitBadge.textContent = "記述問題（問1・問3(2)説明・問3(3)）は模範解答を見て自己採点ボタンを押すと合計点に反映されます。";
      }
    }

    /** 自己採点ボタングループHTMLを生成 */
    function renderSelfButtons(key, options) {
      if (!state.submitted) return "";
      const current = state.selfScores[key];
      const btns = options.map((opt) => {
        const active = current === opt.val ? "is-active" : "";
        return `<button class="mock-self-btn ${opt.cls} ${active}" data-self-key="${key}" data-self-val="${opt.val}" type="button">${esc(opt.label)}</button>`;
      }).join("");
      return `<div class="mock-self-row"><span class="mock-self-label">自己採点：</span>${btns}</div>`;
    }

    /** 問1の描画HTMLを生成 */
    function renderQ1() {
      let lastGroup = "";
      return EXAM_DATA.q1Items.map((it) => {
        const groupHead = it.group !== lastGroup
          ? `<h4 class="mock-sub-title">${esc(it.group)}</h4>`
          : "";
        lastGroup = it.group;
        const val = state.inputs[it.id] || "";
        const modelHtml = state.submitted
          ? `
            <div class="mock-model-box">
              <div class="mock-model-head">模範解答（配点：${it.points}点）</div>
              <div class="mock-model-text">${esc(it.model)}</div>
              ${renderSelfButtons(it.id, [
                { val: 2, label: "〇 満点 (+2)", cls: "is-ok" },
                { val: 1, label: "△ 部分点 (+1)", cls: "is-mid" },
                { val: 0, label: "× 不正解 (0)", cls: "is-ng" }
              ])}
            </div>`
          : "";

        return `
          ${groupHead}
          <div class="mock-q1-item">
            <label class="mock-q1-label" for="inp-${it.id}">${esc(it.label)} <span class="mock-pts">${it.points}点</span></label>
            <textarea id="inp-${it.id}" class="mock-textarea" rows="2" data-mock-input="${it.id}" placeholder="${esc(it.placeholder)}">${esc(val)}</textarea>
            ${modelHtml}
          </div>
        `;
      }).join("");
    }

    /** 問2の各プログラムブロックHTMLを生成 */
    function renderQ2Prog(progKey, title, prompt, autoRes) {
      const p = EXAM_DATA.q2[progKey];
      const fieldsHtml = p.fields.map((f) => {
        const val = state.inputs[f.id] || "";
        let cls = "";
        let judge = "";
        if (state.submitted) {
          const ok = autoRes.q2Results[f.id];
          cls = ok ? "is-ok" : "is-ng";
          judge = ok
            ? `<span class="mock-inline-ok">〇 正解 (+${f.points})</span>`
            : `<span class="mock-inline-ng">× 正解：<code>${esc(f.answer)}</code></span>`;
        }
        return `
          <div class="mock-trace-field">
            <label for="inp-${f.id}">${esc(f.label)} <span class="mock-pts">${f.points}点</span></label>
            <div class="mock-trace-input-wrap">
              <input id="inp-${f.id}" type="text" class="mock-text-input ${cls}" data-mock-input="${f.id}" value="${esc(val)}" placeholder="値を入力">
              ${judge}
            </div>
          </div>
        `;
      }).join("");

      const expHtml = state.submitted
        ? `<div class="mock-model-box"><div class="mock-model-head">解説</div><div class="mock-model-text">${esc(p.explanation)}</div></div>`
        : "";

      return `
        <div class="mock-sub-card">
          <h4 class="mock-sub-title">${esc(title)}</h4>
          <p class="mock-prompt">${esc(prompt)}</p>
          <div class="code-box mock-code-pre">${esc(p.code)}</div>
          <div class="mock-trace-grid">${fieldsHtml}</div>
          ${expHtml}
        </div>
      `;
    }

    /** 問3（プログラム4・32行）のHTMLを生成 */
    function renderQ3(autoRes) {
      const bugSet = new Set(EXAM_DATA.q3.bugLines);
      const selSet = new Set(state.selectedBugs);

      const codeLinesHtml = EXAM_DATA.q3.lines.map((line, idx) => {
        const ln = idx + 1;
        const isSel = selSet.has(ln);
        const isBug = bugSet.has(ln);
        let cls = "code-line is-clickable mock-q3-line";
        let tag = "";
        if (!state.submitted) {
          if (isSel) cls += " is-selected";
        } else if (isSel && isBug) {
          cls += " is-bug-hit";
          tag = `<span class="mock-line-tag is-hit">〇 正解</span>`;
        } else if (isSel && !isBug) {
          cls += " is-bug-miss";
          tag = `<span class="mock-line-tag is-miss">× 非該当</span>`;
        } else if (!isSel && isBug) {
          cls += " is-bug-missed";
          tag = `<span class="mock-line-tag is-missed">！見落とし</span>`;
        }
        return `<div class="${cls}" data-q3-line="${ln}"><span class="code-line-num">${ln}</span><span class="mock-line-text">${esc(line)}</span>${tag}</div>`;
      }).join("");

      const sortedSel = state.selectedBugs.slice().sort((a, b) => a - b);
      const selBadges = sortedSel.length > 0
        ? sortedSel.map((ln) => `<span class="mock-sel-badge">${ln}行目</span>`).join("")
        : `<span style="color:var(--ink-light); font-size:0.84rem;">まだ選択されていません</span>`;

      const bugTableHtml = state.submitted
        ? `
          <div class="mock-model-box">
            <div class="mock-model-head">(1) 自動採点結果：${autoRes.q3BugScore} / 16点（正解8行のうち ${autoRes.hitLines.length}行的中）</div>
            <div class="table-scroll">
              <table class="mock-answer-table">
                <thead><tr><th>行番号</th><th>誤り内容</th><th>訂正内容</th></tr></thead>
                <tbody>
                  ${EXAM_DATA.q3.bugDetails.map((d) => {
                    const hit = selSet.has(d.line);
                    return `<tr class="${hit ? "is-row-hit" : ""}"><td><strong>${d.line}</strong> ${hit ? "〇" : "×"}</td><td>${esc(d.wrong)}</td><td><code>${esc(d.fix)}</code></td></tr>`;
                  }).join("")}
                </tbody>
              </table>
            </div>
          </div>`
        : "";

      const logicLineVal = state.inputs.q3_logic_line || "";
      const logicLineCls = state.submitted ? (autoRes.q3LogicLineOk ? "is-ok" : "is-ng") : "";
      const logicLineJudge = state.submitted
        ? (autoRes.q3LogicLineOk
          ? `<span class="mock-inline-ok">〇 正解 (+3)</span>`
          : `<span class="mock-inline-ng">× 正解：<code>${EXAM_DATA.q3.logicLine}</code>行目</span>`)
        : "";

      const logicModelHtml = state.submitted
        ? `
          <div class="mock-model-box">
            <div class="mock-model-head">(2) 論理的誤りの模範解答（説明・解決案：5点）</div>
            <div class="mock-model-text">${esc(EXAM_DATA.q3.logicModel)}</div>
            ${renderSelfButtons("q3_logic_desc", [
              { val: 5, label: "〇 満点 (+5)", cls: "is-ok" },
              { val: 3, label: "△ 部分点 (+3)", cls: "is-mid" },
              { val: 0, label: "× 不正解 (0)", cls: "is-ng" }
            ])}
          </div>`
        : "";

      const funcModelHtml = state.submitted
        ? `
          <div class="mock-model-box">
            <div class="mock-model-head">(3) 関数 calc_ave と21行目の書き換え模範解答（合計10点）</div>
            <pre class="modal-code">${esc(EXAM_DATA.q3.funcModel)}</pre>
            ${renderSelfButtons("q3_func_def", [
              { val: 6, label: "定義 〇 (+6)", cls: "is-ok" },
              { val: 3, label: "定義 △ (+3)", cls: "is-mid" },
              { val: 0, label: "定義 × (0)", cls: "is-ng" }
            ])}
            ${renderSelfButtons("q3_func_call", [
              { val: 4, label: "21行目 〇 (+4)", cls: "is-ok" },
              { val: 2, label: "21行目 △ (+2)", cls: "is-mid" },
              { val: 0, label: "21行目 × (0)", cls: "is-ng" }
            ])}
          </div>`
        : "";

      return `
        <p class="mock-prompt">入力ファイル <code>in.txt</code> から3人分の学生データ（名前・論理回路・C言語の点数）を読み込み、平均点を計算して <code>out.txt</code> へ書き出すとともに最高平均点の学生名を表示するプログラムです。</p>
        <div class="mock-sub-card">
          <h4 class="mock-sub-title">(1) 文法的・記述的な誤りを 8箇所（行）クリックして選択しなさい <span class="mock-pts">16点（自動採点）</span></h4>
          <p class="mock-prompt">※同じ行に複数誤りがあっても1箇所とみなします。もう一度クリックすると選択解除できます。</p>
          <div class="mock-sel-status">
            <strong>選択中：${sortedSel.length} / 8行</strong>
            <div class="mock-sel-badges">${selBadges}</div>
          </div>
          <div class="code-box mock-q3-box">${codeLinesHtml}</div>
          <label class="mock-q1-label" for="inp-q3_fix_memo" style="margin-top:12px;">訂正メモ（任意・本番練習用）</label>
          <textarea id="inp-q3_fix_memo" class="mock-textarea" rows="3" data-mock-input="q3_fix_memo" placeholder="例：1行目 #include <string.h> を追加、7行目 }; に修正…">${esc(state.inputs.q3_fix_memo || "")}</textarea>
          ${bugTableHtml}
        </div>

        <div class="mock-sub-card">
          <h4 class="mock-sub-title">(2) 論理的な誤りを1箇所挙げ、説明と解決案を示しなさい <span class="mock-pts">8点（行番号3点自動＋説明5点自己）</span></h4>
          <div class="mock-trace-field" style="max-width:340px; margin-bottom:10px;">
            <label for="inp-q3_logic_line">誤りのある行番号 <span class="mock-pts">3点</span></label>
            <div class="mock-trace-input-wrap">
              <input id="inp-q3_logic_line" type="text" class="mock-text-input ${logicLineCls}" data-mock-input="q3_logic_line" value="${esc(logicLineVal)}" placeholder="数字のみ（例：10）">
              ${logicLineJudge}
            </div>
          </div>
          <label class="mock-q1-label" for="inp-q3_logic_desc">誤りの説明と解決案 <span class="mock-pts">5点</span></label>
          <textarea id="inp-q3_logic_desc" class="mock-textarea" rows="3" data-mock-input="q3_logic_desc" placeholder="なぜ問題か・どう直せばよいかを記述">${esc(state.inputs.q3_logic_desc || "")}</textarea>
          ${logicModelHtml}
        </div>

        <div class="mock-sub-card">
          <h4 class="mock-sub-title">(3) 2つの整数（int 型）から平均値（double 型）を返す関数 calc_ave を作成し、21行目を書き換えなさい <span class="mock-pts">10点（自己採点）</span></h4>
          <textarea id="inp-q3_func" class="mock-textarea mock-code-textarea" rows="6" data-mock-input="q3_func" placeholder="double calc_ave(int a, int b) { ... }&#10;// 21行目：s[i].ave = ...">${esc(state.inputs.q3_func || "")}</textarea>
          ${funcModelHtml}
        </div>
      `;
    }

    /** 問4（穴埋め `[a]`〜`[j]`）のHTMLを生成 */
    function renderQ4(autoRes) {
      let htmlCode = esc(EXAM_DATA.q4.template);
      EXAM_DATA.q4.blanks.forEach((b) => {
        const key = `q4_${b.key}`;
        const val = state.inputs[key] || "";
        const res = autoRes.q4Results[b.key];
        let cls = "mock-blank-input";
        if (state.submitted) cls += res.ok ? " is-ok" : " is-ng";
        const widthCh = Math.max(6, Math.min(18, b.display.length + 3));
        const inputHtml = `<input type="text" class="${cls}" style="width:${widthCh}ch;" data-mock-input="${key}" value="${esc(val)}" placeholder="[${b.key}]" aria-label="空欄${b.key}">`;
        htmlCode = htmlCode.replace(`___${b.key}___`, inputHtml);
      });

      const resultBox = state.submitted
        ? `
          <div class="mock-model-box">
            <div class="mock-model-head">問4 自動採点結果：${autoRes.q4Score} / 20点</div>
            <div class="table-scroll">
              <table class="mock-answer-table">
                <thead><tr><th>空欄</th><th>あなたの解答</th><th>判定</th><th>正解</th><th>ポイント</th></tr></thead>
                <tbody>
                  ${EXAM_DATA.q4.blanks.map((b) => {
                    const userVal = state.inputs[`q4_${b.key}`] || "";
                    const res = autoRes.q4Results[b.key];
                    const semiNote = res.hasSemiWarn ? `<div class="mock-semi-warn">※行末にすでに ; があるため末尾の ; は不要です！</div>` : "";
                    return `
                      <tr class="${res.ok ? "is-row-hit" : ""}">
                        <td><strong>[${b.key}]</strong></td>
                        <td><code>${esc(userVal || "(未入力)")}</code></td>
                        <td>${res.ok ? "〇 (+2)" : "× (0)"}</td>
                        <td><code>${esc(b.display)}</code></td>
                        <td>${esc(b.note)}${semiNote}</td>
                      </tr>`;
                  }).join("")}
                </tbody>
              </table>
            </div>
          </div>`
        : "";

      return `
        <p class="mock-prompt">国名と金・銀・銅のメダル数を <code>medal.txt</code> から読み込み、単純挿入ソートで金メダルの多い順（同点なら銀の多い順）に並べ替えるプログラムです。コメント文を参考に空欄 <code>[a]</code>〜<code>[j]</code> を埋めなさい（<strong>各2点・<code>;</code> や <code>"</code> の有無に注意！</strong>）。</p>
        <p class="mock-hint-line">※ <code>[f]</code> の後ろにはすでに <code>;</code> が書かれているため、セミコロンを除いて入力してください。</p>
        <div class="code-box mock-code-pre mock-fill-code">${htmlCode}</div>
        ${resultBox}
      `;
    }

    /** ボーナス別パターン（問4-B / 問4-C）を描画 */
    function renderBonus() {
      const tabKey = state.bonusTab === "4c" ? "4c" : "4b";
      const data = EXAM_DATA.bonus[tabKey];
      const isSub = !!state.bonusSubmitted[tabKey];

      let htmlCode = esc(data.template);
      let okCount = 0;
      const rows = data.blanks.map((b) => {
        const key = `bonus_${tabKey}_${b.key}`;
        const val = state.inputs[key] || "";
        const ok = isCodeMatch(val, b.answers);
        if (ok) okCount += 1;
        let cls = "mock-blank-input";
        if (isSub) cls += ok ? " is-ok" : " is-ng";
        const widthCh = Math.max(5, Math.min(18, b.display.length + 3));
        const inputHtml = `<input type="text" class="${cls}" style="width:${widthCh}ch;" data-mock-input="${key}" value="${esc(val)}" placeholder="[${b.key}]" aria-label="${tabKey}空欄${b.key}">`;
        htmlCode = htmlCode.replace(`___${b.key}___`, inputHtml);
        return { b, val, ok };
      });

      const resBox = isSub
        ? `
          <div class="mock-model-box">
            <div class="mock-model-head">${esc(data.title)} 採点結果：${okCount} / ${data.blanks.length} 問正解</div>
            <div class="mock-model-text" style="margin-bottom:8px;">${esc(data.explanation)}</div>
            <div class="table-scroll">
              <table class="mock-answer-table">
                <thead><tr><th>空欄</th><th>あなたの解答</th><th>判定</th><th>模範解答</th></tr></thead>
                <tbody>
                  ${rows.map((r) => `
                    <tr class="${r.ok ? "is-row-hit" : ""}">
                      <td><strong>[${r.b.key}]</strong></td>
                      <td><code>${esc(r.val || "(未入力)")}</code></td>
                      <td>${r.ok ? "〇" : "×"}</td>
                      <td><code>${esc(r.b.display)}</code>${r.b.note ? ` <span class="mock-note-small">${esc(r.b.note)}</span>` : ""}</td>
                    </tr>`).join("")}
                </tbody>
              </table>
            </div>
          </div>`
        : "";

      return `
        <div class="mock-bonus-card">
          <div class="mock-bonus-head">
            <span class="mock-bonus-badge">別パターン予想（本試験100点とは別枠）</span>
            <h3>問4が出題変更された場合の重要穴埋め2選</h3>
          </div>
          <div class="tab-row">
            <button class="tab-btn ${tabKey === "4b" ? "is-active" : ""}" data-bonus-tab="4b" type="button">問4-B：掃き出し法（6問）</button>
            <button class="tab-btn ${tabKey === "4c" ? "is-active" : ""}" data-bonus-tab="4c" type="button">問4-C：数値積分と再帰 nCr（6問）</button>
          </div>
          <h4 class="mock-sub-title">${esc(data.title)}</h4>
          <p class="mock-prompt">${esc(data.desc)}</p>
          <div class="code-box mock-code-pre mock-fill-code">${htmlCode}</div>
          <div class="mock-bonus-actions">
            <button class="sim-btn" data-bonus-grade="${tabKey}" type="button">この別パターンを採点する</button>
            <button class="sim-btn is-outline" data-bonus-reset="${tabKey}" type="button">入力をクリア</button>
          </div>
          ${resBox}
        </div>
      `;
    }

    /** 全体を再描画する */
    function renderAll() {
      const autoRes = gradeAuto(state);
      const q1SelfPts = EXAM_DATA.q1Items.reduce((acc, it) => acc + (typeof state.selfScores[it.id] === "number" ? state.selfScores[it.id] : 0), 0);

      root.innerHTML = `
        <div class="mock-print-header">
          <h1>Cプログラミング及び演習 期末予想模擬テスト</h1>
          <p>制限時間：60分 ／ 満点：100点　　学籍番号：＿＿＿＿＿＿＿＿＿　氏名：＿＿＿＿＿＿＿＿＿</p>
          <p>注意事項：答案は見やすく書くこと。;（セミコロン）・"（ダブルクォート）・&amp; の有無に注意！</p>
        </div>

        <div class="mock-toolbar">
          <div class="mock-timer-panel">
            <div>
              <div class="mock-timer-status" id="mock-timer-status">制限時間 60分</div>
              <div class="mock-timer-clock" id="mock-timer-clock">${formatTime(state.remainingSec)}</div>
            </div>
            <div class="mock-timer-btns">
              <button class="sim-btn" id="mock-timer-start" type="button">▶ 試験スタート</button>
              <button class="sim-btn is-outline" id="mock-timer-pause" type="button">⏸ 一時停止</button>
              <button class="sim-btn is-outline" id="mock-timer-reset" type="button">↻ 60分に戻す</button>
            </div>
          </div>

          <div class="mock-score-panel">
            <div class="mock-score-top">
              <div>
                <strong class="mock-score-main">合計：<span id="mock-score-total">--</span> / 100点</strong>
                <div class="mock-score-sub">自動採点：<span id="mock-score-auto">--</span> / 59点 ＋ 自己採点：<span id="mock-score-self">--</span> / 41点</div>
              </div>
              <span class="mock-rank-badge" id="mock-score-rank">未採点</span>
            </div>
            <div class="progress-track mock-progress-track">
              <div class="progress-fill" id="mock-score-fill" style="background:linear-gradient(90deg, var(--ch7), var(--ch3));"></div>
            </div>
            <div class="mock-submit-note" id="mock-submit-badge"></div>
          </div>

          <div class="mock-action-row">
            <button class="mock-submit-btn" id="mock-submit-btn" type="button">${state.submitted ? "再採点する" : "採点して模範解答を見る"}</button>
            <button class="sim-btn is-outline" id="mock-print-btn" type="button">問題用紙として印刷</button>
            <button class="sim-btn is-outline" id="mock-reset-all-btn" type="button">解き直す（全リセット）</button>
          </div>
        </div>

        <section class="mock-exam-card">
          <div class="mock-card-head">
            <h3>問1．基本知識・用語・関数・エラーメッセージ</h3>
            <span class="mock-card-pts">配点 26点（${state.submitted ? `自己採点 ${q1SelfPts} / 26点` : "記述・自己採点"}）</span>
          </div>
          ${renderQ1()}
        </section>

        <section class="mock-exam-card">
          <div class="mock-card-head">
            <h3>問2．プログラムの実行結果を答えなさい</h3>
            <span class="mock-card-pts">配点 20点（${state.submitted ? `自動採点 ${autoRes.q2Score} / 20点` : "完全自動採点"}）</span>
          </div>
          ${renderQ2Prog("prog1", "プログラム1（2次元配列・整数除算：10点）", "実行後、以下の各配列要素の値はいくつになりますか。", autoRes)}
          ${renderQ2Prog("prog2", "プログラム2（再帰関数：4点）", "実行したとき、画面に出力される a と b の値はいくつですか。", autoRes)}
          ${renderQ2Prog("prog3", "プログラム3（構造体配列の降順挿入ソート＋strcpy：6点）", "実行したとき、画面に出力される3組の「国名:点数」を入力してください。", autoRes)}
        </section>

        <section class="mock-exam-card">
          <div class="mock-card-head">
            <h3>問3．プログラム4 間違い探し・論理エラー・関数書き換え</h3>
            <span class="mock-card-pts">配点 34点（${state.submitted ? `自動 ${autoRes.q3BugScore + autoRes.q3LogicLineScore} / 19点 ＋ 自己採点15点` : "自動19点＋自己15点"}）</span>
          </div>
          ${renderQ3(autoRes)}
        </section>

        <section class="mock-exam-card">
          <div class="mock-card-head">
            <h3>問4．プログラム5 空欄補充（単純挿入ソート＋ファイル入力）</h3>
            <span class="mock-card-pts">配点 20点（${state.submitted ? `自動採点 ${autoRes.q4Score} / 20点` : "完全自動採点"}）</span>
          </div>
          ${renderQ4(autoRes)}
        </section>

        ${renderBonus()}
      `;

      bindEvents();
      updateTimerUI();
      updateScoreSummary();
    }

    /** 各種イベントリスナーを登録 */
    function bindEvents() {
      const startBtn = document.getElementById("mock-timer-start");
      const pauseBtn = document.getElementById("mock-timer-pause");
      const resetTimerBtn = document.getElementById("mock-timer-reset");
      const submitBtn = document.getElementById("mock-submit-btn");
      const resetAllBtn = document.getElementById("mock-reset-all-btn");
      const printBtn = document.getElementById("mock-print-btn");

      if (startBtn) startBtn.addEventListener("click", startTimer);
      if (pauseBtn) pauseBtn.addEventListener("click", stopTimer);
      if (resetTimerBtn) {
        resetTimerBtn.addEventListener("click", () => {
          stopTimer();
          state.remainingSec = DEFAULT_SECONDS;
          saveState(state);
          updateTimerUI();
        });
      }

      if (submitBtn) {
        submitBtn.addEventListener("click", () => {
          stopTimer();
          state.submitted = true;
          saveState(state);
          renderAll();
          const bar = root.querySelector(".mock-toolbar");
          if (bar) bar.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      }

      if (resetAllBtn) {
        resetAllBtn.addEventListener("click", () => {
          if (!window.confirm("入力内容・選択・採点結果・タイマーをすべてリセットしますか？")) return;
          stopTimer();
          state = createInitialState();
          saveState(state);
          renderAll();
        });
      }

      if (printBtn) {
        printBtn.addEventListener("click", () => {
          document.body.classList.add("is-printing-mock");
          const cleanup = () => {
            document.body.classList.remove("is-printing-mock");
            window.removeEventListener("afterprint", cleanup);
          };
          window.addEventListener("afterprint", cleanup);
          window.print();
          // afterprint 非対応ブラウザ向けフォールバック
          setTimeout(cleanup, 1200);
        });
      }

      // 入力変更のリアルタイム保存
      root.querySelectorAll("[data-mock-input]").forEach((el) => {
        el.addEventListener("input", () => {
          const key = el.getAttribute("data-mock-input");
          state.inputs[key] = el.value;
          saveState(state);
        });
      });

      // 問3 コード行クリック選択（最大8行までトグル）
      root.querySelectorAll("[data-q3-line]").forEach((row) => {
        row.addEventListener("click", () => {
          const ln = Number(row.getAttribute("data-q3-line"));
          const idx = state.selectedBugs.indexOf(ln);
          if (idx >= 0) {
            state.selectedBugs.splice(idx, 1);
          } else {
            if (state.selectedBugs.length >= 8) {
              window.alert("選択できるのは最大8行までです。別の行を選ぶには、先に選択中の行をクリックして解除してください。");
              return;
            }
            state.selectedBugs.push(ln);
          }
          saveState(state);
          renderAll();
        });
      });

      // 自己採点ボタン（再描画を最小限に抑え合計点を即時更新）
      root.querySelectorAll("[data-self-key]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const key = btn.getAttribute("data-self-key");
          const val = Number(btn.getAttribute("data-self-val"));
          state.selfScores[key] = val;
          saveState(state);
          btn.parentElement.querySelectorAll("[data-self-key]").forEach((b) => {
            b.classList.toggle("is-active", b === btn);
          });
          // 問1の見出し小計を更新
          const q1Card = root.querySelectorAll(".mock-exam-card")[0];
          if (q1Card) {
            const ptsEl = q1Card.querySelector(".mock-card-pts");
            const q1Sum = EXAM_DATA.q1Items.reduce((acc, it) => acc + (typeof state.selfScores[it.id] === "number" ? state.selfScores[it.id] : 0), 0);
            if (ptsEl && state.submitted) ptsEl.textContent = `配点 26点（自己採点 ${q1Sum} / 26点）`;
          }
          updateScoreSummary();
        });
      });

      // ボーナス別パターンタブ切替・採点・クリア
      root.querySelectorAll("[data-bonus-tab]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.bonusTab = btn.getAttribute("data-bonus-tab");
          saveState(state);
          renderAll();
        });
      });

      root.querySelectorAll("[data-bonus-grade]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const tk = btn.getAttribute("data-bonus-grade");
          state.bonusSubmitted[tk] = true;
          saveState(state);
          renderAll();
        });
      });

      root.querySelectorAll("[data-bonus-reset]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const tk = btn.getAttribute("data-bonus-reset");
          EXAM_DATA.bonus[tk].blanks.forEach((b) => {
            delete state.inputs[`bonus_${tk}_${b.key}`];
          });
          state.bonusSubmitted[tk] = false;
          saveState(state);
          renderAll();
        });
      });
    }

    renderAll();
  }

  return {
    init,
    // 自動検証用にテストヘルパーを公開
    _test: { normalizeCode, normalizePlain, isCodeMatch, gradeAuto, EXAM_DATA }
  };
})();
