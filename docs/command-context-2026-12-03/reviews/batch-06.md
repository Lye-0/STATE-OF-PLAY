# B06 最終独立レビュー

**10件受理。既知の差戻し残件なし。** 実装は編集していない。最終作者sourceは `.test-output/cc-review/final-review-source`、各ファイルSHA-256は同名JSON。

| ID / 名称 | 受理根拠 |
|---|---|
| `stepped-list-command` / Stepped List Command | 実候補の段とgroupの読取層を保存。copyを横offsetで細くせず、段差を背面に集めたため文字面が安定。 |
| `cradle-command` / Cradle Command | 曲面の受けと実候補の保持を保存。選択と断面を対応させ、青い押し面でも説明/kbdを読める明度へ。 |
| `typecase-command` / Typecase Command | 実groupの組版領域を保存。狭幅で横2列へ文字を押し込まず実検索を優先し、placeholderの減衰を除去。 |
| `shortcut-column-command` / Shortcut Column Command | Bの実shortcut照合列を保存。狭幅でtriggerが細く割れず、queryとshortcutを実用的な優先度で読める。 |
| `ticket-context` / Ticket Menu | 実menuを連続した切符紙に置く形を保存。鋸歯は固定4pxの端に縮め、紙面を食う支持物にせず、実shortcutを濃くした。 |
| `ink-context` / Ink Menu | iconを退かせ実活字と罫で操作を読む骨格を保存。行のリズムを保ち、kbd/見出し/dangerを紙面に合わせた。 |
| `switch-context` / Switch Menu | 実actionの押しキーを保存。native文字/hitを静止させ、押し感を素材背面へ移し、選択shortcutを明確にした。 |
| `paper-context` / Paper Menu | Bの明るい連続menuとして保存。紙の静かな連続面を崩さず、dangerとshortcutを読める濃度へ。 |
| `groove-action-context` / Groove Action Context | 実glyphを欄外の溝へ置く構成を保存。色境界はsemanticな欄外に限定し、本文中央を分断しない。 |
| `hanger-action-context` / Hanger Action Context | 実操作札が共通背へ掛かる関係を保存。仮の青面を既存Bronzeへ戻し、重い二重枠を抑え、実glyph/kbdを明確にした。 |

通常・狭幅の開状態と閉状態を全件再読した。初回に保存した実group/読字軸/材料関係を基準とし、他の成功例へ横展開していない。Aは実操作の材料と関係を保存し、Bは素直な照合・可読性を優先した。巨大対象3件は小型化だけで済ませず、閉状態の材料・palette・実openerとの構成を改めた。

局所色は全36点を同じ方法で点検した。実computed前景色とopacityを、文字だけ非表示にした同位置背景pixelへ合成して比を算出（disabled除外、Chromium320px/reduced静止）。`legacy-color-sampled.json`での残件をpalette内で修正し、`legacy-color-r2-sampled.json`と最終3点`final-local-color-sampled.json`で再照合。最終の観測点では全36点に4.5未満の実文字サンプルなし。これは選んだ読字位置の近似測定で、全状態/全pixel適合を意味しない。Shelf/Cradle/DoubleSillの最後の3部位も4.718/4.561/4.735へ改善した。

5compact対象×440/320×LTR/RTLの20条件でcopy/opener重複0・横overflow0・opener44pxを確認。Amberの旧container負marginによる説明潜りは解消。通常/狭幅画像は各batchの`*-images`、測定・差分画像とJSONは `.test-output/cc-review/` に保存。

最終の全96 API/keyboard/IME/async/error/recover/longRTL/destroy、両engineのhit/paused/reduced/forced、gallery/detail、配布/buildは主担当の統合検査へ分離する。今回の独立範囲で全てを重複実行したとは記載しない。最終sourceに共有anchor/前景同期/文字とnative hitの静止化が加わるため、作者造形を保つ部品も完全pixel不変とは扱わない。
