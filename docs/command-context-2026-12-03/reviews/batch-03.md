# B03 最終独立レビュー

**10件を最終受理。** 部品実装は編集していない。最終snapshotは `.test-output/cc-review/batch03final-source`。全10作者ファイルのSHA-256は同名JSON。R1/R2の差戻し記録は履歴として保持。

| ID / 名称 | 判定・根拠 |
|---|---|
| `scroll-command` / Flip Plates | 受理。R1は一枚card＋罫線で二枚flapが成立せず差戻し。R2は実strongと実smallを別の対向backingへ載せ、下/上の保持端が実内容へ対応する形になった。 |
| `pressboard-command` / Pressure Keys | 受理。紫の樹脂キーの厚い基部と選択時の沈みを実候補へ対応。実文字とhitを固定したまま素材面が動く。選択説明は#fbf0ffへ補正し最明面でも4.953。 |
| `corner-gate-command` / Vector Window | 受理。実shortcut側の厚いprismと固定した操作名が主役。白/朱色の読字面と深青の側面で役割を分ける。 |
| `monogram-command` / Type Slugs | 受理。実名の先頭文字そのものを活字へ組み、黒/銀の打刻面を実候補に対応。架空の番号や支持物へ依存しない。 |
| `bay-window-command` / Glazed Ribs | 受理。青緑から琥珀へ返る非対称の施釉面と厚い端が実操作を保持。queryと実キーの形を対応させ、前景は静止。 |
| `oblique-action-command` / Oblique Stages | 受理。固定した実操作名を紫/レモンの切り出した舞台へ載せ、背後面だけが角度を反転。強い形と配色を実操作面に集中。 |
| `cabled-command` / Forked Actions | 受理。実childだけを緑の内向き分岐、leafを青い外向き端とし、装飾でなく実階層を形へ反映。 |
| `hinge-context` / State Rack | 受理。実action列と状態bayの別素材構造。320px状態ラベル折れを解消し、全状態のgroup/kbd/説明/danger前景を実面へ合わせた。 |
| `orbit-context` / Halo Menu | 受理。実件数/順序と中央の実対象の対応、長文一覧/phone2列fallbackが成立。7件native hit重複を修正し、list/focus説明の対比も保持。 |
| `slip-context` / Contrast Tabs | 受理。実分類が1/2/3列の操作tabを保持し、実名/shortcut/checkedを黒と橙の強い操作面へ一体化。通常長文とsystem配色でも読める。 |

## 最終局所修正

Vectorのforced kbd backingを非表示、Type Slugsのforced first-letterをinheritへ戻し、両engine実像でsystem文字に揃った。State Rackはaction説明6.226/focus4.997、group6.226、danger focus4.914へ補正。dark bayのgroup/kbdは明色を維持。Haloのlist説明5.457/radial focus説明6.017を確認した。

差分はcontext2×4viewports×LTR/RTL×両engineの32条件と、command2×両engineの強制配色4画像を再確認。新たな差戻しなし。証拠 `batch03final-context-{chromium|webkit}.json`、`batch03final-forced-{chromium|webkit}`（全て `.test-output/cc-review/`）。

## 確認した範囲

新7commandはChromium / Playwright WebKit 27.2（Linux）、720/440/320px、LTR/RTLの84条件で起動・disabled skip・階層・検索empty・false実行・error・Escape復帰を通過。Scroll/PressureのR2差分24条件も通過。実名/説明/入力の0/300ms rect/opacity/transformは不変。

context3は720/440/320pxに加え720x540短高、LTR/RTL、両engineの48条件で、check/radio/child/back/false実行/error/Escape復帰・長文保持・横overflowなし・文字静止を確認。disabled項目もフォーカス可能な既存menu契約を保っており、commandのdisabled skipと混同していない。Haloは別途実3〜8件の96条件でnative click/キー順序/文字保持/実bbox非重複を確認。

通常の造形は単にBへ色を足したと判断していない。Pressureの物理キー、Vectorの実kbd側面、Type Slugsの実頭文字、Glazedの施釉面、Obliqueの傾く背面、Forkedの実階層をそれぞれ根拠とした。Scrollは一枚cardのままでは受理せず、実名/実説明の対向面へ変更されたことを目視とCSSで確認して方向受理した。Scroll上下の面境界は別の実内容と保持端を持つため、意味のない中央分断とは扱わない。

React/StrictMode/配布とLGC pixel一致は別の最終統合範囲。通常motionはサンプル時点の検査であり、全フレーム動画検査ではない。
