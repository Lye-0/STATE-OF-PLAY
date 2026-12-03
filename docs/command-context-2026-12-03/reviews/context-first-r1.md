# B03 context先行3件 独立初見

全3件の意匠方向は受理可能。正式B03受理は局所修正・残る操作範囲の確認後とする。固定snapshot `.test-output/cc-review/context-first-source`、SHA-256は同名JSON。

| ID | 意匠と残件 |
|---|---|
| `hinge-context` / State Rack | 実actionの明るい保持列とcheckbox/radioの深い状態bayを分ける構成は固有。ただし320px既定状態行ラベルが1字ずつ縦に折れ、右に大きな空きが残る。 |
| `orbit-context` / Halo Menu | 対象を中央へ、実action順を放射キーへ対応する構成は成立。phoneの2列も読めるが、7件時のみ実button bboxの角が2組重なる。 |
| `slip-context` / Contrast Tabs | 実分類が1/2/3列のタブ状操作片を持ち、実名と状態を強い濃淡面へ配置。細い装飾をBのカードへ加えるだけの構成を越える。 |

通常440/320pxの開閉・menu/checked/階層/error画像を独立再読した。Haloは実3〜8件、720/440/401/320px、LTR/RTL、Chromium/Playwright WebKit 27.2（Linux）の96条件を検査。nativeクリック、全候補のArrowDown順、Escapeを通過。文字面外0だが、7件の12条件でnative button矩形の角が重なる。見えるpseudoの切角が離れていても実hitは長方形のため、実bboxを離す必要がある。

証拠: `context-first-images/hinge-context-320-open.png`、`halo-r1-chromium/401-ltr-7.png`、`halo-r1-{chromium|webkit}.json`（全て `.test-output/cc-review/`）。長文/group付き/多数/短高fallback、3件全体の対比/強制配色/通常motionは正式B03レビューで確認する。この先行検査は全B03または全96の最終受理を意味しない。
