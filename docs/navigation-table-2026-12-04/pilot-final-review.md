# 先行4試作 — 審美方向の最終レビュー

**Type Routes / Offset Band / Caliper / Column Relayの4方向を受理。** 全96件の受理や、4種の機構を残りへ共通展開する承認ではない。実装の機能統合は別途確認する。

## Type Routes

`book-jacket-navigation`：実現在語が全幅の章行を取り、残る語と実子が非対称に組み上がる。文字比率を歪めるscaleは撤去済み。静かな活字Aの代表として成立。

## Offset Band

`stone-terrace-navigation`：現在地が幅/高さを受ける実経路。狭幅も四枚の独立cardをやめ連続bandにし、group末尾切れと明暗前景の遅れを解消。

## Caliper

`inspection-grid-table`：大きいheader支持キーをやめ、実列境界が本文全高へ延びる操作面。計測値と列幅が対応し、本文の列比較も保つ。

## Column Relay（旧Transit Rows）

`folded-register-table`：sortした実列のheader＋値群が一枚の比較面としてschema先頭へ渡り、他の列と読み順を組み直す。汎用row FLIP/値の消去とは別の核へ改善。rankとtupleの対応も保持。

Relayはr8で落着き後の42pxずれと隣列遮蔽が解消。原寸1040/320選択像とsort→checkbox→resize→次pageの全clip10fps標本で整列を確認した。列の移動途中0.5–0.7秒では前面比較面が隣列の文字の一部を通過遮蔽する。これは前版の恒常ずれとは分け、**全文が全フレーム非遮蔽**とは認定しない。文字をclipで一度消す機構は撤回され、移動先・比較列・実値の関係を追えるため審美方向を受理した。

Bookは文字比率を保つ活字の組み替え、Stoneは現在地へ幅/高さを受渡す経路、Caliperは実列境界の伸縮、Relayは実比較列の転置が主役。同じ色違い/小押下へ収束せず、旧巨大支持物を外した4つの異なる出発点になった。静かな案を全件へ強制する意図もない。

## 証拠と境界

最終録画 `.test-output/nt/pilot-motion-r8/clips.json` の前後・現在・独立snapshotの10ファイルSHA一致。全SHAは[pilot-final-review.json](pilot-final-review.json)。Relay最終差分は原寸2像と約45枚の10fps標本を再読。ほか3件はr5/r7の独立実像レビューを引継ぎ、r8全clipの実時間再生はしていない。

共有pin処理はA opt-in内で選択列の実幅と窓幅から条件/offsetを同期し、table/scrollのResizeObserverをcleanupで解除するソースを確認。RTL/長文/全列横送り/manual/controlled/React/非表示列・選択なし等を今回の審美標本で合格とはしない。これらは統合検証と分離する。

過去r3/r5/r7の差戻しは履歴として保持。作者sourceは変更していない。
