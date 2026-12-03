# 既存31件の調整：最終独立レビュー

31件を受理する。元の造形を保ち、読み取り面・密度・実入力の優先を調整した。初回のDialmark実文字とPromenade内部focusの検出履歴は [legacy-r1.md](legacy-r1.md) に残す。

| ID | 最終受理根拠 |
| --- | --- |
| spectrum-fan | 扇の面積を抑え、実SVを先に読む比率へ調整。扇の放射と色の広がりは残る。 |
| darkroom-color | SV上の強い走査ノイズを除き、暗室枠と実色の階調を分離した。色を判断する連続面を保つ。 |
| folded-swatch | 折り紙の現在色標本を小さくし、見出しとSVの距離を短くした。紙の返しを維持する。 |
| spectral-wave | 分光片を低くして、波のリズムを残しつつ実SV/軸を優先する。 |
| folding-skeleton | hero中央の硬い斜め明暗境界を連続した反射へ変え、予定面を不自然に分断しない。 |
| tide-skeleton | 波の曲線を予定heroの領域へ収め、横へ突き出して見える状態を整理する。 |
| scanner-skeleton | 暗い走査面の中でも予定画像と行の輪郭が読める濃淡へ調整する。 |
| chronicle-timeline | 日付活字と内容の対比を保ち、狭幅の本文列と記録間隔を整える。 |
| rgb-pipe-studio | RGB管の実軸と値の対応は保ち、外枠と支持余白を整理した。 |
| spectral-register | SVと縦の登録色票を近づけ、上下の空きを減らして比較の一体性を保つ。 |
| pigment-pipes | 実HSV管の支持面を軽くし、ラベル/数値を読みやすくした。縦管という固有構成を残す。 |
| chromatic-windowpane | SV中央の十字桟を除き、窓の支持は外縁へ残す。実色の連続階調を強い線で切らない。 |
| rgb-control-board | 行の外枠と太いバーを抑え、実軸中央5pxのRGBと数値を主役にする。palette非表示はこの盤の仕様として扱う。 |
| gradient-desk | 縦パレットとSVの配置を保ち、軸の別色面と重複横線の優先を下げて同じ作業台へまとめる。 |
| color-plate-trio | 積層する実色板の端を残し、過度の額縁と行間を整理する。 |
| editorial-type-skeleton | 見出し活字と本文・小片の強弱を分け、基本ブロックだけだった組版のリズムを深める。 |
| portrait-column-skeleton | 肖像列の形を保ち、右の予定行を背景から明確にして内容の関係を読めるようにする。 |
| receipt-column-skeleton | 紙の切断端と明細/合計を残し、下の大きい空白を整理する。 |
| gallery-route-history | 日付を本文と同じ記録の横へ戻し、額縁カードの面積を抑える。展示経路の小さい下辺を残す。 |
| folding-map-history | 日時を横向きに読める形へ戻し、地図の経路/展開区切りを淡く保つ。 |
| promenade-history | 横へ歩く時系列と次の記録の見切れを保持する。focus中はsnapを外し、実Tab/ShiftTabで内部窓だけへ対象をrevealする。通常/.75/1.25倍率、LTR/RTL、狭幅で開閉記号まで可視となる。 |
| dialmark-history | 日時盤を小さくして本文列を広げ、長日時では可変高さと固定端半径で全文を保持する。短い既定日付は円盤の形を残す。 |
| shelved-history | 各記録の棚端を保ち、全幅の台面と縦余白の重さを整理する。 |
| chapter-ribbon-history | 活字の日時と章の区切りを同じ行へ近づけ、大きい展開面と段間を抑える。 |
| hinged-record-history | 日時の蝶番と本文の接続を残し、二重の展開面と太い縁を薄くする。 |
| summary-row-history | 本文の奥へ入る内余白と線の重複を整理し、Bの要約行から詳細へ近い距離で読めるようにする。 |
| soft-theme-color | SV下の大きい空白を除き、軸・実HEX色票を近づける。柔らかいBの比率を保つ。 |
| warm-studio-color | 活字とRGBの役割を保ち、軸と見本の行間を詰めて調整対象を近くするB。 |
| warm-card-skeleton | 予定画像と本文の呼吸を保ち、下の空きと補助領域を小さくまとめるB。 |
| clear-process-timeline | 番号・日付・本文を近い工程単位へまとめ、別段の空白を減らすB。 |
| warm-journal-timeline | 日記の活字と穏やかな罫を残し、各イベント間の空きを整えるB。 |

両engineで色13件の長文LTR/RTL各26条件＋実操作、skeleton7件のrows/方向各28条件＋loading/slot/focus/paused/destroy、timeline11件の長日時/見出し/本文各22条件＋全開閉/44px/focusを検査。非表示paletteは意図した仕様として、実可視軸とHEXで操作を検査した。

Chromium/WebKit各12条件：実幅360/280、LTR/RTL、CSS scale1/.75/1.25。Tab2/3→ShiftTab2/1の対象全体可視・page横overflowなし、destroy前1 listener/後0を確認。

Dialmarkは要素boxの外れ判定だけでは発見できない日時の実文字溢れを検出し、可変高さと固定端半径の修正後、文字Rangeの実boundsまで確認した。Promenadeも意図した横scrollをpage overflowと混同せず、実Tabでの内部窓の可視性を確認している。

旧skeleton6件の既定slotは汎用content例。読み込み予定形と任意の利用先contentの実配置一致は利用先依存。Warm Cardは同梱の対応作例を確認。Safari/iOS実機、配布/React総合、全色座標/drag精度は未検証。

証拠 `.test-output/cst-review/legacy-*`、最終Dialmark `dialfinal-*`、Promenade `promenade-final2-*`。最終説明SHAは [legacy-final.json](legacy-final.json)。新群の共通配置への再設計とは分けて評価した。
