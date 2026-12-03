# 初回・審美再レビュー

旧全受理は今回の根拠にしない。前回は「実内容との形の対応」「文字の対比」「native hit固定」を重く見過ぎ、全体のおしゃれさ・質感の自然さ・構図の重複を十分に審査できていなかった。

基準ae207313、旧参照24bad852。Liquid Glass4件を除く96件を、通常720pxの新旧open192画像と現320pxの96画像で再比較した。個別IDの判断・理由・CSS SHAは [initial-review.json](initial-review.json)。これは初回方針であり、最終受理ではない。

## まず残すもの

- 旧Terminalの暗い一体面とprompt、旧Deck/Observatory/Monogramのnavy/plumの光量と余白。旧構図を全件へ戻すのでなく、配色と階層の良い参照にする。
- Terminal/Index/Inkなど少数の洗練listと、Pianoの穏やかな明暗、帳簿/紙の字面が先に見える代表例。
- Iris/Haloの非list、Typecase/Slot Matrix/Gasket等の配置の発想。ただし厚い切角板・金属片・大きい縁は残す理由にならない。
- 5巨大targetのcompact化と、読み取り/操作の実用上の改善。旧の巨大支持物へは戻さない。
- B22件の素直な階層。Aと同じ造形の派手さを要求しない。

## 根本から見直すもの

Voltage/Cobalt/Pressure/Tangerine/Prism、Scrollの二色短冊、Column Press、Citrus/Slats/Chrome等は、強彩度・硬い側面・厚いkey・小切角が主役になっている。色を低彩度にするだけでは同じplateの反復が残るため、材料と主構図を同時に改める。

Shelf/Stepped/CradleとDouble Sill/Arc Label/Chamferは似た青い反復行に寄る。紙系file群も角・縁・見出し帯だけの差が多い。Citrus/Editorialは2列leaf＋全幅childが同じで、色/字体だけで2種類として残さない。分類の発想を保つ案も、同じgridへ収束させない。

数値的に読みやすく、実名に面が対応しても、そのまま格好良いとは限らない。今回の判定は一つの道具としての色・余白・字面・面のまとまりを先に見る。

## motionとskillの扱い

ui-designとdesign-taste-frontendを読み、配色・階層・余白を参照した。Aへone-accent/neutral比率/tilt禁止などのpreset制約を押し付けない。自然な常時浮遊やpress、各項目の応答も適切なら残す。毎行動くこと自体では拒否せず、実像で滑らか・自然・追いやすく・おしゃれかを判定する。

今回ここまでの証拠はstill比較であり、motionの自然さを承認していない。新実装は少数の方向例を連続実像で比較し、質感/運動が成立してから展開する。機能テストの膨大な反復で審美の検討時間を置き換えない。

## 初回集計

- 核を残して再設計：20件
- 保持候補：29件
- 構図から再設計：47件

保持候補も無条件受理ではなく、少数listの選別や全体重複・motionの審査を残す。「核を残す」は現在のpalette/厚みを残す意味ではない。

証拠は `.test-output/cc-refinement-review/`。旧完了資料は変更していない。
