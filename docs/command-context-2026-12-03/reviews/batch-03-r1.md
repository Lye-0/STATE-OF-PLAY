# B03 独立レビュー R1・局所再検査

**ScrollのR2を含め10件の意匠方向を受理。最終受理は6件、局所色4件を保留。** 部品実装は編集していない。snapshotは `.test-output/cc-review/batch03-source`（R1）と `batch03r2-source`（Scroll/Pressure差分）。同名JSONに後者全10作者ファイルのSHA-256を記録。

| ID / 名称 | 判定・根拠 |
|---|---|
| `scroll-command` / Flip Plates | 受理。R1は一枚card＋罫線で二枚flapが成立せず差戻し。R2は実strongと実smallを別の対向backingへ載せ、下/上の保持端が実内容へ対応する形になった。 |
| `pressboard-command` / Pressure Keys | 受理。紫の樹脂キーの厚い基部と選択時の沈みを実候補へ対応。実文字とhitを固定したまま素材面が動く。選択説明は#fbf0ffへ補正し最明面でも4.953。 |
| `corner-gate-command` / Vector Window | 局所修正待ち。実shortcut側の厚いprismと固定した操作名が主役。白/朱色の読字面と深青の側面で役割を分ける。ただしforcedでkbd::beforeの赤面が残る。 |
| `monogram-command` / Type Slugs | 局所修正待ち。実名の先頭文字そのものを活字へ組み、黒/銀の打刻面を実候補に対応。架空の番号や支持物へ依存しない。ただしforced WebKitでfirst-letterの暗緑が残る。 |
| `bay-window-command` / Glazed Ribs | 受理。青緑から琥珀へ返る非対称の施釉面と厚い端が実操作を保持。queryと実キーの形を対応させ、前景は静止。 |
| `oblique-action-command` / Oblique Stages | 受理。固定した実操作名を紫/レモンの切り出した舞台へ載せ、背後面だけが角度を反転。強い形と配色を実操作面に集中。 |
| `cabled-command` / Forked Actions | 受理。実childだけを緑の内向き分岐、leafを青い外向き端とし、装飾でなく実階層を形へ反映。 |
| `hinge-context` / State Rack | 局所修正待ち。実action列と状態bayの別素材構造は受理。320px状態ラベル折れは解消。ただしdark bay group/kbd、通常/focus action説明の対比補正が必要。 |
| `orbit-context` / Halo Menu | 局所修正待ち。実action件数/順と中央の実対象の対応、長文の一覧fallbackは成立。7件hit重複は修正済み。fallback説明とradial focus説明の端点対比が4.5未満。 |
| `slip-context` / Contrast Tabs | 受理。実分類が1/2/3列の操作tabを保持し、実名/shortcut/checkedを黒と橙の強い操作面へ一体化。通常長文とsystem配色でも読める。 |

## 局所残件

1. Vectorのforced kbd::beforeが赤いまま残る。
2. Type Slugsのforced first-letterがdark Canvas上で暗緑のまま残る。
3. State Rackの状態bayにあるgroup/kbd、通常/focusのaction説明を素材面ごとに補正する。説明は通常4.187、focus最明stopで2.678。
4. Haloのlist fallback説明4.308、radial focus説明4.150を補正する。

強制配色画像は `batch03-forced-{chromium|webkit}`、長文contextは `batch03-context-{chromium|webkit}` に保存（全て `.test-output/cc-review/`）。特に `hinge-context-ltr-long.png` で状態見出し/shortcutとfocus説明の弱さが再現する。

## 確認した範囲

新7commandはChromium / Playwright WebKit 27.2（Linux）、720/440/320px、LTR/RTLの84条件で起動・disabled skip・階層・検索empty・false実行・error・Escape復帰を通過。Scroll/PressureのR2差分24条件も通過。実名/説明/入力の0/300ms rect/opacity/transformは不変。

context3は720/440/320pxに加え720x540短高、LTR/RTL、両engineの48条件で、check/radio/child/back/false実行/error/Escape復帰・長文保持・横overflowなし・文字静止を確認。disabled項目もフォーカス可能な既存menu契約を保っており、commandのdisabled skipと混同していない。Haloは別途実3〜8件の96条件でnative click/キー順序/文字保持/実bbox非重複を確認。

通常の造形は単にBへ色を足したと判断していない。Pressureの物理キー、Vectorの実kbd側面、Type Slugsの実頭文字、Glazedの施釉面、Obliqueの傾く背面、Forkedの実階層をそれぞれ根拠とした。Scrollは一枚cardのままでは受理せず、実名/実説明の対向面へ変更されたことを目視とCSSで確認して方向受理した。Scroll上下の面境界は別の実内容と保持端を持つため、意味のない中央分断とは扱わない。

React/StrictMode/配布とLGC pixel一致は別の最終統合範囲。通常motionはサンプル時点の検査であり、全フレーム動画検査ではない。
