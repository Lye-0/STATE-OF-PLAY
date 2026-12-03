# B05 最終独立レビュー

**10件受理。既知の差戻し残件なし。** 実装は編集していない。最終作者sourceは `.test-output/cc-review/final-review-source`、各ファイルSHA-256は同名JSON。

| ID / 名称 | 受理根拠 |
|---|---|
| `stitched-file-context` / Mulberry Binding | 閉対象の大きい台紙と糸を撤去して、実名称と44pxopenerをMulberryの小さい同一面へ。menuの実groupを留める薄い関係は残した。 |
| `bookplate-tools-context` / Amber Comb | 巨大札を暖いAmberの名称/opener面へ再構成。元menuの照合行を保持し、旧containerの負marginを消して320pxの説明潜りを解消。 |
| `blueprint-file-context` / Glacier Cantilever | 巨大な背と分離openerをGlacierのcompact対象へ変更。menuの小さいgroup支持部は保持し、dangerを素材色から読める赤へ戻した。 |
| `terminal-command` / Terminal Command | 実queryのpromptと単色consoleを主とし、一般cardの支持物を増やさない端末の読取面として保存。placeholderの不要な減衰を除去。 |
| `index-command` / Index Command | 罫と編集字面による実索引を保存。狭幅でも候補のcopyを読める密度とし、group/実shortcut/placeholderを同じ紙色に合わせた。 |
| `piano-command` / Piano Command | 実候補の奇数/偶数に対応する明暗鍵を保存し、backingも実鍵と同じ明暗へ。選択読字を材料面へ合わせ、nativeキーの移動を除いた。 |
| `constellation-command` / Constellation Command | 実候補の節点とgroup経路を保存し、選択の位置を実列へ集中。文字/クリックが動かず、説明の明度を補正。 |
| `docket-command` / Docket Command | 実queryと欄外見出しの編集骨格を保存。狭幅copy列を圧迫する支持面を減らし、説明/kbdは紙面に対して読める濃度へ。 |
| `shelf-command` / Shelf Command | 実groupを保持する段の反復を保存。青い広面に対する実タイトル/説明/kbdの対比を補正し、静止した文字の下で素材段を見せる。 |
| `call-sign-command` / Call Sign Command | 実iconの信号面と候補列の横線を保存。選択面と実名/説明/kbdを同じ明暗へ揃え、円の装飾だけへ頼らない焦点を持たせた。 |

通常・狭幅の開状態と閉状態を全件再読した。初回に保存した実group/読字軸/材料関係を基準とし、他の成功例へ横展開していない。Aは実操作の材料と関係を保存し、Bは素直な照合・可読性を優先した。巨大対象3件は小型化だけで済ませず、閉状態の材料・palette・実openerとの構成を改めた。

局所色は全36点を同じ方法で点検した。実computed前景色とopacityを、文字だけ非表示にした同位置背景pixelへ合成して比を算出（disabled除外、Chromium320px/reduced静止）。`legacy-color-sampled.json`での残件をpalette内で修正し、`legacy-color-r2-sampled.json`と最終3点`final-local-color-sampled.json`で再照合。最終の観測点では全36点に4.5未満の実文字サンプルなし。これは選んだ読字位置の近似測定で、全状態/全pixel適合を意味しない。Shelf/Cradle/DoubleSillの最後の3部位も4.718/4.561/4.735へ改善した。

5compact対象×440/320×LTR/RTLの20条件でcopy/opener重複0・横overflow0・opener44pxを確認。Amberの旧container負marginによる説明潜りは解消。通常/狭幅画像は各batchの`*-images`、測定・差分画像とJSONは `.test-output/cc-review/` に保存。

最終の全96 API/keyboard/IME/async/error/recover/longRTL/destroy、両engineのhit/paused/reduced/forced、gallery/detail、配布/buildは主担当の統合検査へ分離する。今回の独立範囲で全てを重複実行したとは記載しない。最終sourceに共有anchor/前景同期/文字とnative hitの静止化が加わるため、作者造形を保つ部品も完全pixel不変とは扱わない。
