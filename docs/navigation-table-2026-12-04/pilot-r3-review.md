# 先行4件 r3 独立レビュー

4件とも巨大な架空支持物の撤去は確認。**完成受理は保留**。Book/Stone/Inspectionは方向を維持し仕上げを再確認、FoldedはAの核を差戻す。寸法減少とA判定を同一にしない。

## Type Routes — 方向維持・motion修正後に再確認

`book-jacket-navigation`。旧見開き/中央継目がなくなり、現在語が全幅の一段を取り、残る行先の二列組みが変わる。紙面に実語が直接組まれ、旧表紙の小型化ではない。

- li全体FLIPのscale sx/syが文字とiconも変形。0.3–0.6秒標本で旧幅/新幅に伴う文字の縦横比変化が見える。面幅の受渡しと文字を一緒に拡縮しない方が端正。
- font-familyに Yu .sop-wb...incho というselector文字列が混入。意図した和文書体が適用されない可能性がある。

文字は自然なfont-size変化または読みやすい固定字面で位置を受渡し、罫線/面の幅だけを伸縮させる。二列から全幅への組版核は保持。

## Offset Band — 方向維持・狭幅核の再調整

`stone-terrace-navigation`。旧石台713pxから実4行先の幅の受渡しへ変わり、274pxの小さい経路としてまとまる。Bookの紙/全幅章行とは別の面と操作関係が見える。

- 320展開では4枚の縦カード＋小さい左右offsetになり、desktopの現在へ幅を譲るbandの核が薄い。一般縦カードへ戻った印象。
- Desktop選択変更もli全体scaleが作用し、短い区間で字面が面に追随して変形する。

狭幅では全幅札を並べるだけでなく、現在語/非現在語の保持面や実子の開く位置にbandの受渡しを残す。大舞台は再導入しない。

## Caliper — 方向維持・機構の造形を深めて再確認

`inspection-grid-table`。幅数値が実columnと対応し、keyboard/pointer resizeで測定面が追従する。値は平坦な表へ残り、table意味をカード化で失っていない。

- 81px級の高い角丸header4個が通常tableの上に載り、短いgripとpx数値が中心。実用的だが、計測器の核がheaderの装飾に留まる懸念。
- 320は選択列と名列で大半を占める。ただし現像では名列sticky解除があり、最後の列までの実横送りは今回未再実行。

実resizer/列境界と本文の伸縮面を連続させる。headerだけの大支持キーを増やさず、実幅を受ける薄い可動境界を主役へ。

## Transit Rows — Aとして差戻し・構成と体験の再設計

`folded-register-table`。紙端/折りの架空支持物は撤去でき、数値の整列と状態の区別は保たれる。抑えたgraphite色も読取りを妨げない。

- 静止は一般的な角丸row table、操作は汎用sort FLIPが中心。実row ID対応は妥当だが、それだけでは今回のAのcreative核として弱い。
- 並替0.3–0.5秒標本で離脱/到着rowが同じ読取り位置を交差し、名前や値の重なりが見える。opacity .62も重なりを解消しない。

実sort列から行面へ順序が受渡される機構など、通常FLIPに留まらない主役を一つ設計する。比較表の列軸/同じrow tupleは保ち、全件の共通rowカード見本として横展開しない。

## 証拠と限界

静止16像を原寸で独立確認。通常motionは主担当の4clipから10fps抽出し、Transit Rows全体と冒頭1秒、他3件は12時点の接触シートを確認した。実時間全再生/FPS評価ではない。sourceBefore/After/現在の10ファイルSHA一致は独立確認。SHAと所見は[pilot-r3-review.json](pilot-r3-review.json)、証拠は `.test-output/nt-review/pilot-r3/`。新browser検査は実施していない。

共有motionのopt-in/cleanup/paused/reduced境界はソースで確認した。実座標のCSS拡縮補正はsource上の潜在課題で、今回再現した不具合ではない。RTL/forced/manual制御、狭幅の全列横送り、labelの再mount時のAT名などは今回の審美標本から合格としない。
