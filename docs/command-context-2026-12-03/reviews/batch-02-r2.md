# B02 R2 独立レビュー

**9件受理。Irisは意匠方向を受理し、文字の保持1点を保留。** 実装は変更していない。固定snapshotは `.test-output/cc-review/batch02r2-source`。各作者ファイルおよび共有3ファイルのSHA-256は同名JSONに記録。

| ID / 名称 | 判定 | 根拠 |
|---|---|---|
| `caption-command` / Relay Blocks | 受理 | 実分類の件数を1/2/3列の横操作片へ反映。分類札と複数キーの実構造がVoltageの側列と異なり、狭幅は同じ保持面の縦列として成立。 |
| `blueprint-command` / Porcelain Channels | 受理 | 黒い検索slotと白い成形操作面、赤い押し面を実候補に対応。Saddleの下部dockとも区別される。 |
| `ribbon-command` / Signal Fold | 受理 | 実候補の角を切った信号片と独立kbdの色面が主体。文字面を割らず選択背面を切替える。 |
| `ceramic-command` / Lacquer Command | 受理 | 実操作を深い漆面、shortcutを金色キーへ配置。B01の分類filmではなく実候補の保持が主体。 |
| `receipt-command` / Carbon Link | 受理 | 先頭の実codeと操作本文を対にする構成が成立。Spectralの分類内2列キーと区別される。 |
| `aperture-command` / Iris Command | 局所修正待ち | 実候補数と順序で放射配置し、現在の実分類を中央へ置く構成へ全面的に変更。短い候補では独立した操作片が成立。ただしcompact判定境界の日本語でkbdが面外へ落ちる。 |
| `deck-command` / Depth Stack | 受理 | 各実候補と親キーのbackingに遠近の傾きと押下を集め、静止した文字とnativeキーを実立体面に保持。一般的な枠付き一覧から深化。 |
| `arc-command` / Saddle Dock | 受理 | 実候補の下へqueryをdockし、非対称の保持端を実操作面に付与。上部検索slotのPorcelainとの同形性を解消。 |
| `spectrum-command` / Spectral Gates | 受理 | 実分類内2列の屈折キーと実kbdを対応。phoneでは横長キーへ戻り、RTLでも全面の選択面を維持。 |
| `observatory-command` / Marquee Actions | 受理 | 実操作名そのものを発光活字と黒い表示窓にし、琥珀kbdを並べた表示盤。従来の普通の説明列に小装飾を足す構成から変更。 |

## 残件

Irisのcompact境界内であるlabel12字・description16字・shortcut5字の日本語を使用すると、440/401pxでkbdが実操作片の下へ出る。両engine、LTR/RTL、3〜6件の32条件で再現。操作bbox同士の重なりは0だが、shortcutが切断面や隙間へ落ちるため、この状態は受理できない。文字長判定を保守化する、または中幅で一覧へ戻す等の調整が必要。

画像: `.test-output/cc-review/iris-r2-chromium/440-1000-ltr-6-max.png`。全数値は `iris-r2-{chromium|webkit}.json`。

## 確認範囲

- Chromium / Playwright WebKit 27.2（Linux）、720/440/320px、LTR/RTLの120条件。native起動、フォーカス、disabled skip、階層Enter/Backspace、空検索、実行false、error、Escape復帰は通過。文字・入力の0/300ms座標/opacity/transformは不変。
- populated query/name/description/group/kbd/SVGを含む強制配色20条件を通過。両engineの全10画像を独立再読。reduced-motionを併用した静止表示を確認。
- Irisは3〜6件、720/440/401/320px、短高540px、短文/compact境界日本語、両方向/両engineの160条件。全条件でnativeクリック、キー順序、フィルタ前後のquery座標・focus保持を確認。文字保持の32条件のみ残件。320pxと短画面の2列fallback、長文一覧fallbackは成立。
- 修正された通常色の保守的なgradient端点対比はPorcelain5.149/選択5.021、Signal見出し4.592/説明4.509、Lacquer選択4.884、Depth選択4.551、Saddle本文5.005。Spectral RTLの選択背景は実面全体へ戻り、62pxの欠けは解消。

共有command/contextの追加は実データのcount/index/group-size/compactで、実行・状態管理の変更は見当たらない。group件数は表示時の連続runに一致し、番号は内部数値。非LGC限定のlogical RTL矢印補正も妥当。全96共有回帰・LGC pixel一致、React/StrictMode、配布物は最終統合レビューの対象として残す。通常motionは0/300msのサンプルであり、全フレーム動画検査は行っていない。
