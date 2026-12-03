# B08 最終独立レビュー

**6件受理。既知の差戻し残件なし。** 実装は編集していない。最終作者sourceは `.test-output/cc-review/final-review-source`、各ファイルSHA-256は同名JSON。

| ID / 名称 | 受理根拠 |
|---|---|
| `rail-clamp-context` / Rail Clamp Context | 実groupを小さい固定具と側railで保持する構成を保存。閉対象を実内容へ合わせ、本文面の平面性を保ちkbdを濃くした。 |
| `open-corner-context` / Open Corner Context | 実groupの外角を小さく保持する形を保存。閉対象の空白を減らしても、本文を割らない外角の保持関係が残る。 |
| `index-pocket-context` / Index Pocket Context | 実見出しを小さい索引口へ保持する形を保存。紙端の比率を実対象へ合わせ、openerを近付けた。 |
| `ribbon-file-context` / Ribbon File Context | 実groupを囲う連続帯の関係を保存。対象の空白を減らし、帯を読取り面の外へ置いたまま実選択を支える。 |
| `ceramic-file-context` / Ceramic File Context | 実groupを立体の媒体片へ分ける構成を保存。本文を横切らず、対象の背とgroup端の厚さを抑えて材料関係を残した。 |
| `receipt-file-context` / Receipt File Context | 実group間の小さい切断と連続紙面を保存。opener/空白を整理し、shortcutを紙色に対して読める濃さへ。 |

通常・狭幅の開状態と閉状態を全件再読した。初回に保存した実group/読字軸/材料関係を基準とし、他の成功例へ横展開していない。Aは実操作の材料と関係を保存し、Bは素直な照合・可読性を優先した。巨大対象3件は小型化だけで済ませず、閉状態の材料・palette・実openerとの構成を改めた。

局所色は全36点を同じ方法で点検した。実computed前景色とopacityを、文字だけ非表示にした同位置背景pixelへ合成して比を算出（disabled除外、Chromium320px/reduced静止）。`legacy-color-sampled.json`での残件をpalette内で修正し、`legacy-color-r2-sampled.json`と最終3点`final-local-color-sampled.json`で再照合。最終の観測点では全36点に4.5未満の実文字サンプルなし。これは選んだ読字位置の近似測定で、全状態/全pixel適合を意味しない。Shelf/Cradle/DoubleSillの最後の3部位も4.718/4.561/4.735へ改善した。

5compact対象×440/320×LTR/RTLの20条件でcopy/opener重複0・横overflow0・opener44pxを確認。Amberの旧container負marginによる説明潜りは解消。通常/狭幅画像は各batchの`*-images`、測定・差分画像とJSONは `.test-output/cc-review/` に保存。

最終の全96 API/keyboard/IME/async/error/recover/longRTL/destroy、両engineのhit/paused/reduced/forced、gallery/detail、配布/buildは主担当の統合検査へ分離する。今回の独立範囲で全てを重複実行したとは記載しない。最終sourceに共有anchor/前景同期/文字とnative hitの静止化が加わるため、作者造形を保つ部品も完全pixel不変とは扱わない。
