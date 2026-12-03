# 最終候補1の独立レビュー（差戻しあり）

全96×720/320の通常motion open192画像を独自固定sourceから撮影し、全件を実読した。配色と薄い質感は前回より改善したが、構図重複18件と狭幅文字配分4件を差戻す。**全96の最終受理ではない。** 作者が差分修正中のため本snapshotは履歴として固定する。

| 区分 | 件数 |
|---|---:|
| 構図差戻し |18|
| 狭幅調整 |4|
| その他A方向受理 |52|
| B基本造形維持妥当 |22|

- cradle-command: B Essentialとicon角・余白以外の差が乏しい。Aの候補配置そのものを変える。
- stepped-list-command: Deckと同じ分類group囲い＋一列候補へ収束。
- monogram-command: Observatoryと同じglyphなし大活字＋説明の一列。
- open-frame-command: Monogram/Observatoryと同じ大活字list。
- spectrum-command: Blueprintと同じCREATE片→NAVIGATE二列→PREFERENCES複数列。
- ribbon-command: Blueprint/Spectrumと同じ分類tileの骨格。
- bookplate-command: Indexと同じ生成り番号list。
- caption-command: Scrollと同じ実名/補足の横照合list。
- stitch-command: Constellationと同じ丸glyph＋一列。周回光自体は自然だが小glyphのみの差。
- crosshair-action-context: Inkと同じglyphなし大活字list。
- open-corner-context: Ink/Crosshairの大活字listにgreen差が主。
- groove-action-context: Fold等のdark一列にglyph背景等の微差のみ。
- rail-clamp-context: dark一列の小glyph保持枠だけが主差。
- arc-label-context: dark一列の角・区切り差へ寄る。
- index-pocket-context: 淡青listに左header印だけでFacet/Inspectionとの差が弱い。
- receipt-file-context: Ticketとほぼ同じ生成りlist、罫線の微差が主。
- thin-step-context: FoldingDossierのgroup囲いを淡青へ移した構図に寄る。
- chamfer-tool-context: Orbit/Hangerと同じglyph/kbd上・label下の二列tile。

狭幅：

- aperture-command: 320の先頭label末尾「ト」が孤立。二列を保つならcopy幅の配分改善。
- pressboard-command: 320二列tileで先頭label末尾が孤立。
- index-command: 320で「プロジェクトを開く」末尾「く」が孤立。番号/shortcut/余白を再配分。
- blueprint-command: 320のCREATE片が半幅に残りlabel/補足を細く押し込む。

B22は全作者CSSがae207313と完全一致。実用listの読順・密度・狭幅を保持しており、Aの構図へ寄せない維持判断が妥当。

Motionは一律禁止しない。Atlas/Orbitの浮遊とphase修正、Facetの研磨光、Folded通常/reduced配置、Hangerの8.4秒sway、Railの遅い円周光、Constellationの5秒breath、Stitchの8秒周回光を実操作と時間差画像で確認。粗い厚みや急な傾斜へ戻っていない。ただしStitchの小glyph motionだけではConstellationとの主構図差に不足する。

新オプションのコード独立読解と4部品の対象実操作は通過。Shelf/Drawerの実group filter・controlledgroup・不正group解除・inputfocus、SearchLedgerの/・空結果・Escapeクリア・IME中Enter抑止とcompositionend後filter、Cabledの実ancestor→root、destroyを確認。groupNavigationのtabs/railはnative buttonの視覚配置でありARIA tab widgetを装っていない。実データをescapeして作り、検索inputを再描画で置き換えず、listenerはAbortSignalで解除する。phase保存は実ID/animation名で無限loopのみを保持、delay差/経過時間/pausedを補正する。新blocking機能問題は未検出。

検証範囲：独自Chromium。Safari実機・今回の全96独立機能完走は主張しない（rootが両engine機能検証）。基本muted/paperトークン検査で4.5未満候補は無かったが、選択面の全合成pixel対比を保証する検査ではなく、数値だけで審美受理しない。全ID理由と作者/共有SHA256をJSONへ保存。source集合SHA256 `9523c11b8c0c596768cf3a1ca0339c73ef8259a653699442ee2ad69186ddc98d`。
