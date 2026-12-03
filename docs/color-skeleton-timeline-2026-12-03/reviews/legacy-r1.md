# 既存31件の調整：独立レビュー

30件受理、Promenade Historyの内部窓のfocus可視性1件を保留。大きく再構成した新群とは区別し、元の意匠を保った密度・可読性・線の優先を評価した。

| ID | 判定 | 根拠 |
| --- | --- | --- |
| spectrum-fan | 受理 | 扇の面積を抑え、実SVを先に読む比率へ調整。扇の放射と色の広がりは残る。 |
| darkroom-color | 受理 | SV上の強い走査ノイズを除き、暗室枠と実色の階調を分離した。色を判断する連続面を保つ。 |
| folded-swatch | 受理 | 折り紙の現在色標本を小さくし、見出しとSVの距離を短くした。紙の返しを維持する。 |
| spectral-wave | 受理 | 分光片を低くして、波のリズムを残しつつ実SV/軸を優先する。 |
| folding-skeleton | 受理 | hero中央の硬い斜め明暗境界を連続した反射へ変え、予定面を不自然に分断しない。 |
| tide-skeleton | 受理 | 波の曲線を予定heroの領域へ収め、横へ突き出して見える状態を整理する。 |
| scanner-skeleton | 受理 | 暗い走査面の中でも予定画像と行の輪郭が読める濃淡へ調整する。 |
| chronicle-timeline | 受理 | 日付活字と内容の対比を保ち、狭幅の本文列と記録間隔を整える。 |
| rgb-pipe-studio | 受理 | RGB管の実軸と値の対応は保ち、外枠と支持余白を整理した。 |
| spectral-register | 受理 | SVと縦の登録色票を近づけ、上下の空きを減らして比較の一体性を保つ。 |
| pigment-pipes | 受理 | 実HSV管の支持面を軽くし、ラベル/数値を読みやすくした。縦管という固有構成を残す。 |
| chromatic-windowpane | 受理 | SV中央の十字桟を除き、窓の支持は外縁へ残す。実色の連続階調を強い線で切らない。 |
| rgb-control-board | 受理 | 行の外枠と太いバーを抑え、実軸中央5pxのRGBと数値を主役にする。palette非表示はこの盤の仕様として扱う。 |
| gradient-desk | 受理 | 縦パレットとSVの配置を保ち、軸の別色面と重複横線の優先を下げて同じ作業台へまとめる。 |
| color-plate-trio | 受理 | 積層する実色板の端を残し、過度の額縁と行間を整理する。 |
| editorial-type-skeleton | 受理 | 見出し活字と本文・小片の強弱を分け、基本ブロックだけだった組版のリズムを深める。 |
| portrait-column-skeleton | 受理 | 肖像列の形を保ち、右の予定行を背景から明確にして内容の関係を読めるようにする。 |
| receipt-column-skeleton | 受理 | 紙の切断端と明細/合計を残し、下の大きい空白を整理する。 |
| gallery-route-history | 受理 | 日付を本文と同じ記録の横へ戻し、額縁カードの面積を抑える。展示経路の小さい下辺を残す。 |
| folding-map-history | 受理 | 日時を横向きに読める形へ戻し、地図の経路/展開区切りを淡く保つ。 |
| promenade-history | 保留 | 横へ歩く時系列と次カードの見切れは保持できる。ただし実Tabで2番目がfocusされても内部窓へ十分revealされず、末尾と開閉記号が隠れる。内部scrollの補正が必要。 |
| dialmark-history | 受理 | 日時盤を小さくして本文列を広げ、長日時では可変高さと固定端半径で全文を保持する。短い既定日付は円盤の形を残す。 |
| shelved-history | 受理 | 各記録の棚端を保ち、全幅の台面と縦余白の重さを整理する。 |
| chapter-ribbon-history | 受理 | 活字の日時と章の区切りを同じ行へ近づけ、大きい展開面と段間を抑える。 |
| hinged-record-history | 受理 | 日時の蝶番と本文の接続を残し、二重の展開面と太い縁を薄くする。 |
| summary-row-history | 受理 | 本文の奥へ入る内余白と線の重複を整理し、Bの要約行から詳細へ近い距離で読めるようにする。 |
| soft-theme-color | 受理 | SV下の大きい空白を除き、軸・実HEX色票を近づける。柔らかいBの比率を保つ。 |
| warm-studio-color | 受理 | 活字とRGBの役割を保ち、軸と見本の行間を詰めて調整対象を近くするB。 |
| warm-card-skeleton | 受理 | 予定画像と本文の呼吸を保ち、下の空きと補助領域を小さくまとめるB。 |
| clear-process-timeline | 受理 | 番号・日付・本文を近い工程単位へまとめ、別段の空白を減らすB。 |
| warm-journal-timeline | 受理 | 日記の活字と穏やかな罫を残し、各イベント間の空きを整えるB。 |

両engineで色13件の操作＋長文LTR/RTL各26条件、skeleton7件のrows2/8×LTR/RTL各28条件とloading/slot/inert/focus/paused/destroy、timeline11件の全開閉/44px/focus＋長日時/見出し/本文のLTR/RTL各22条件を検査。RGB Control Boardで非表示のpaletteをクリックする汎用検査は修正し、実可視軸とHEXを検査した。

Dialmarkは要素boxが収まっても実日時の文字が円外へ出る問題を追加検出し、可変高さ/固定18px端/上下余白へ修正後、文字Rangeの実boundsまで両engineで再確認した。

Promenadeは意図した内部横scrollであり、窓外のカードを通常のpage overflowとは扱わない。ただし実Tabで2番目をfocusして650ms待っても、LTR実幅360でsummary x257..437に対し窓x35..365、scrollLeft0。実幅280・RTLも同様。開閉記号まで見える内部窓revealが必要。証拠 `promenade-final-chromium.json`／`promenade-focus-chromium-320-ltr-1.png`。

旧skeleton6件の既定slotは汎用content例。読み込み予定形と任意の利用先contentの実配置一致は利用先依存。Warm Cardは同梱の対応作例を確認。Safari/iOS実機、配布/React総合、全色座標/drag精度は未検証。

固定証拠 `.test-output/cst-review/legacy-source/`、`legacy-images/`、`legacy-sheet-0..3.jpg`、`legacy-{chromium,webkit}-{colors,skeletons,timelines}/`、最終Dialmarkは`finalshared-source/`と`dialfinal-*`。最終説明SHAは [legacy-r1.json](legacy-r1.json)。
