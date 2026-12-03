# B07 最終独立レビュー

**10件受理。既知の差戻し残件なし。** 実装は編集していない。最終作者sourceは `.test-output/cc-review/final-review-source`、各ファイルSHA-256は同名JSON。

| ID / 名称 | 受理根拠 |
|---|---|
| `ledger-spur-context` / Ledger Spur Context | 実操作を罫の読取帯へ置く関係を保存。黄緑面と欄外を小さく保ち、実kbdを濃い文字で照合できる。 |
| `double-sill-context` / Double Sill Context | 実操作群の小さい段を保存。段の保持とfocusを一体化し、青い選択面上のkbdとdangerを補正。 |
| `arc-label-context` / Arc Label Context | 実操作の曲面ラベルを保存。曲面と選択を一体にし、丸glyphだけへ頼らず、実名/kbdを青い読字面に合わせた。 |
| `folded-label-context` / Folded Label Context | 読取列の外端にある折り返しを保存。focusも元のGold系へ揃え、実kbdを明るくして本文を平面のまま読める。 |
| `chamfer-tool-context` / Chamfer Tool Context | 実actionの小さい工具断面を保存。明枠と密度を整理し、選択kbd/dangerを同じ青い操作面へ合わせた。 |
| `thin-step-context` / Thin Step Context | 実actionの順序を作る薄い段を保存。横ずれを背面へ限定し、元のGreen材料上でも実名/kbdの対比を保持。 |
| `inspection-card-context` / Inspection Card Context | 実glyph欄/checked面の読取軸を保存。誤った暗い行を明色台紙へ戻し、focus paddingを通常と揃えてnative面を安定化。 |
| `stepped-document-context` / Stepped Document Context | 実groupの浅い段を保存。対象を実名称/44pxopenerに合わせ、hover/focus paddingも通常と揃えて高さ変化をなくした。 |
| `ledger-tools-context` / Ledger Tools Context | 実番号・罫・checkboxの照合軸と活字を保存。compact対象とpaddingの安定化により番号の小飾りだけでない帳簿構成を維持。 |
| `slipcase-context` / Slipcase Context | 実操作群が薄い外端を持つ小さいcaseへ収まる形を保存。閉対象の大枠と狭幅空白を減らし、shortcutを読みやすくした。 |

通常・狭幅の開状態と閉状態を全件再読した。初回に保存した実group/読字軸/材料関係を基準とし、他の成功例へ横展開していない。Aは実操作の材料と関係を保存し、Bは素直な照合・可読性を優先した。巨大対象3件は小型化だけで済ませず、閉状態の材料・palette・実openerとの構成を改めた。

局所色は全36点を同じ方法で点検した。実computed前景色とopacityを、文字だけ非表示にした同位置背景pixelへ合成して比を算出（disabled除外、Chromium320px/reduced静止）。`legacy-color-sampled.json`での残件をpalette内で修正し、`legacy-color-r2-sampled.json`と最終3点`final-local-color-sampled.json`で再照合。最終の観測点では全36点に4.5未満の実文字サンプルなし。これは選んだ読字位置の近似測定で、全状態/全pixel適合を意味しない。Shelf/Cradle/DoubleSillの最後の3部位も4.718/4.561/4.735へ改善した。

5compact対象×440/320×LTR/RTLの20条件でcopy/opener重複0・横overflow0・opener44pxを確認。Amberの旧container負marginによる説明潜りは解消。通常/狭幅画像は各batchの`*-images`、測定・差分画像とJSONは `.test-output/cc-review/` に保存。

最終の全96 API/keyboard/IME/async/error/recover/longRTL/destroy、両engineのhit/paused/reduced/forced、gallery/detail、配布/buildは主担当の統合検査へ分離する。今回の独立範囲で全てを重複実行したとは記載しない。最終sourceに共有anchor/前景同期/文字とnative hitの静止化が加わるため、作者造形を保つ部品も完全pixel不変とは扱わない。
