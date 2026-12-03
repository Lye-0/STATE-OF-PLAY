# B04 最終独立レビュー

**10件受理。既知の差戻し残件なし。** 実装は編集していない。最終作者sourceは `.test-output/cc-review/final-review-source`、各ファイルSHA-256は同名JSON。

| ID / 名称 | 受理根拠 |
|---|---|
| `rail-context` / Citrus Junction | 実child操作だけが2列を跨ぐ明色gate、leafは実活字とcodeの対に変更。長文は全幅へ戻り、色付き標準行から実階層の構成へ進んだ。 |
| `fold-context` / Ultraviolet Slats | 実glyphの金色側キーと実copy羽根が別の対向面を持つ。普通の切角cardから実内容ごとの保持関係へ変更し、文字は固定。 |
| `petal-context` / Bloom Switches | 実actionの葉型と状態の対の丸面を区別。長文状態は1列・kbd下段へ戻して細い巨大縦面を解消し、明暗両面の文字を維持。 |
| `facet-context` / Chrome Selection | 実操作片のクロム稜面と朱色の選択面を保持。光の濃淡は連続し、本文の中央に継目を作らない。 |
| `petrol-label-context` / Shortcut Louvers | 実shortcutを先頭のルーバー面へ、実名を隣へ置く用途に即した照合構成。checkedとchildでも実glyph/矢印の役割を保つ。 |
| `cut-corner-context` / Cherry Tiles | 2列の実操作を厚いチェリー樹脂キーとして保持。沈むのは背面だけで、選択説明とdangerを明色へ補正。 |
| `crosshair-action-context` / Editorial Spread | 実活字の2列領域とchild見開き、実kbdの独立読取段へ変更。長文は全幅に戻り、斜体だけの標準menuから進んだ。 |
| `rail-brace-context` / Gasket Split | 実action群と状態群を並列溝へ収め、状態2キーを縦に保持。状態を含まないsubmenuと長文は全幅へ戻すため架空の空き支持面を残さない。 |
| `file-jacket-context` / Jade Junction | 巨大な閉対象を名称と44pxopenerの近いcompact面へ全面変更。元の健全なmenuの実group接続は保存し、新しいJade系の材料へ統一。 |
| `folding-dossier-context` / Cobalt Sleeve | 巨大な折り台紙を名称と44pxopenerへ再構成。Cobalt系のcompact対象と、実menuの小さい折り支持面を区別して保存。 |

4件はR1の普通の行/小切角/字体差では受理せず、実child・実glyph/copy・実状態群の関係へ再設計された後に受理した。Citrus/Editorialの長文は1列へ戻し、Slatsの説明/危険色を補正。Petalは長い状態を全幅＋kbd下段へ戻して細い巨大縦面を解消。選択説明/危険色はPetal5.357/4.920、Cherry5.278/4.728。Gasketは状態がないsubmenuを全幅に戻す。

R1固定sourceの160機能条件、R2/R3固定sourceの通常440/320pxと長文RTL/forced各10×両engineの画像を区別して確認した。R3では文字面外/実bbox重複0、hierarchy先も全幅。新しい子backingを含めsystem配色の本文/shortcut/状態印が読めることを確認。元の形が健全だったFile/Folding menuは保持し、巨大対象の材料/配色/構成だけを根本変更した。最後の対象margin差分は20条件で別検証。

最終の全96 API/keyboard/IME/async/error/recover/longRTL/destroy、両engineのhit/paused/reduced/forced、gallery/detail、配布/buildは主担当の統合検査へ分離する。今回の独立範囲で全てを重複実行したとは記載しない。最終sourceに共有anchor/前景同期/文字とnative hitの静止化が加わるため、作者造形を保つ部品も完全pixel不変とは扱わない。
