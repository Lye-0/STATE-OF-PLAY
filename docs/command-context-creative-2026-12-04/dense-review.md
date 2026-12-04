# Dense menu 追補レビュー

320×700px、12実項目＋補足、縮小motion、通常色/LTRの主担当保存50像を全件独立に再読した。本文・補足と面の明暗関係に、新たな明白な不整合は見つけていない。多くは最初の実項目までscrollされた画像で見出しが含まれず、50件すべての見出し色を実像確認したとは書かない。LGC2は互換像として見ただけで、今回の新しい審美受理へ含めない。

`context.ts`のdenseScene guardは、scene opt-inかつcompact=false時だけ、panelをoverflow:auto/読み面色、見出しをinkへ切替える。通常少数の構図とB/LGCを一律に変更しない方針に整合する。RTL/forced、End/Home等の実assertは主担当の検証であり、独立再実行は行っていない。

**発見した残件1・解消済み**：Inspectionは絶対配置readoutがcompact=falseの縦リストでも残り、「操作9」へ「操作0＋補足」が重なる。原寸像は `.test-output/context-dense-chromium/inspection-card-context.png`。作者CSSのdense限定非表示で解消。Chromium/WebKitの差替え原寸像で「操作9」が読めることを確認し、通常reelの新録画3秒8fpsではreadoutが保持されることも確認した。共有修正後の36本＋Inspection1本、command37本の実依存SHAは収録前後・現在のfreezeと全74件一致。新36本を全再生したという意味ではなく、既読の通常motion像に対する限定変更・依存一致として扱う。

画像ごとのSHAと条件は [dense-review.json](dense-review.json)。
