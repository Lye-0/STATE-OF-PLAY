# ナビゲーションとアクションメニューの再検査

比較元は `503c2ab27`。各組の左が旧版、右が新版。番号はこの資料内での照合用。Chromium の表示領域 850 × 760、親幅 476 CSS px で、ナビゲーション本体と展開したメニューの外接矩形を記録した。縮小画像では動きを抑制。Arc Bloom は透明な全画面レイヤーを使うため寸法比較から除外した。

- [ナビゲーション 000〜024](compact-0.webp) ・ [025〜049](compact-25.webp)
- [アクションメニュー 100〜124](compact-100.webp) ・ [125〜150](compact-125.webp)

## 比較の観点

102 は中央の空洞と点線を取り除き、上からファイル操作、オン・オフ、削除と権限制限の順に整理した。125 は検索中に結果を上から読めるようにした。円形の 130 と 138 は指を動かす空間も操作に使うため、一律の面積制限を設けていない。

ナビゲーションでは、短い経路は一列、説明を読むものは行、章を切り替えるものは見開きに分けた。項目自体の位置を変えずに現在地を表現する。見開きでは子を選んだ後も所属する章を示す。

## 操作と配布の検査範囲

Chromium で全101点について幅850・320pxで長い日本語、選択、キー操作、遷移の途中での再操作を検査。動きは通常速度と再生速度を落とした状態で調べた。別途、押下中の離脱、タッチ、Escape、メニューの非同期失敗・再試行・キャンセルを検査。画像は静止時の比較で、全フレームの目視評価はしていない。

配布物は TS・JS・TSX・JSX の original / portable を幅320pxで起動し、基本操作を検査した。最終の折り返しと配色調整後は対象の表示と操作を再検査し、配布全形式の再実行はしていない。他ブラウザと実機は未検査。

## ナビゲーション

|番号|パーツ|判断|変更前 → 変更後（px）|理由・操作の特徴|
|---|---|---|---|---|
|000|[arc-dock](../src/parts/navigation/arc-dock/)|維持|476×163 → 476×163|弧の浮き上がりを見せる余白が既に小さい。|
|001|[arched-route-navigation](../src/parts/navigation/arched-route-navigation/)|再設計|476×252 → 476×162|浅いアーチに行先を収める。移動先のアーチに色が満ち、番号は上端に残る。|
|002|[axis-rail-nav](../src/parts/navigation/axis-rail-nav/)|維持|330×355 → 330×355|軸と行の間隔が揃い、縦方向の走査がしやすい。|
|003|[blueprint-dock-navigation](../src/parts/navigation/blueprint-dock-navigation/)|再設計|476×400 → 476×160|曲面の光が隣のキーに滑る。立体感を保ち、文字は平面で読む。|
|004|[book-jacket-navigation](../src/parts/navigation/book-jacket-navigation/)|再設計|476×402 → 476×206|一枚のブックジャケットを開くように、左の題字と右の章名を並べる。選んだ章の下に朱の線を引く。|
|005|[cantoned-navigation](../src/parts/navigation/cantoned-navigation/)|部分修正|476×344 → 476×305|角でつながる上下の余白を詰めた。|
|006|[caption-rail-navigation](../src/parts/navigation/caption-rail-navigation/)|部分修正|476×344 → 476×309|見出しと補足の距離を短縮。|
|007|[ceramic-dock-navigation](../src/parts/navigation/ceramic-dock-navigation/)|再設計|476×361 → 476×160|柔らかくかみ合う陶器の四片。選んだ面だけが深い青緑に変わる。|
|008|[chapter-spine-navigation](../src/parts/navigation/chapter-spine-navigation/)|再設計|476×392 → 476×206|左に現在の章、右に次の候補。背表紙の色と移動する細い罫線を対応させる。|
|009|[clear-line-navigation](../src/parts/navigation/clear-line-navigation/)|部分修正|476×349 → 476×339|罫線を基準に上下の空きを調整。|
|010|[compact-navigation](../src/parts/navigation/compact-navigation/)|維持|476×129 → 476×129|ヘッダー内で短い行先を一度に読める。|
|011|[compact-tool-navigation](../src/parts/navigation/compact-tool-navigation/)|維持|476×137 → 476×137|ツールと行先を区別しやすい高さ。|
|012|[compartment-navigation](../src/parts/navigation/compartment-navigation/)|再設計|476×447 → 476×120|小さなライム色の窓が横一列の行先を滑る。名前は同じ場所に留まる。|
|013|[contour-navigation](../src/parts/navigation/contour-navigation/)|再設計|420×450 → 330×302|軌道上の小さな円が選択した行を捉え、輪郭が経路の幅に伸びる。|
|014|[corner-flag-navigation](../src/parts/navigation/corner-flag-navigation/)|部分修正|476×344 → 476×307|小さな旗と項目の間隔を短縮。|
|015|[essential-header](../src/parts/navigation/essential-header/)|維持|476×141 → 476×141|ブランドと経路が同じ目線に収まる。|
|016|[folded-index-navigation](../src/parts/navigation/folded-index-navigation/)|部分修正|476×344 → 476×303|折り目を残して左右の面を浅くした。|
|017|[folio-column-navigation](../src/parts/navigation/folio-column-navigation/)|再設計|476×350 → 476×206|左の扉と右の目次に分けた横長の見開き。章の番号と見出しに沿って選択線が移る。|
|018|[glass-horizon-nav](../src/parts/navigation/glass-horizon-nav/)|再設計|476×399 → 476×121|水平線から空色の光が立ち上がり、移動先の下に収まる。|
|019|[ledger-index-navigation](../src/parts/navigation/ledger-index-navigation/)|部分修正|476×315 → 476×315|幅の狭い列でも「プロジェクト」を一行に収める。|
|020|[letterhead-navigation](../src/parts/navigation/letterhead-navigation/)|再設計|476×390 → 476×179|紙面の上に現在地を大きく示し、その下に控えめな横組みの見出しを綴じる。|
|021|[lgc-navigation-lens](../src/parts/navigation/lgc-navigation-lens/)|維持|476×141 → 476×141|レンズの動きを見せる余白が必要。|
|022|[lgc-navigation-mist](../src/parts/navigation/lgc-navigation-mist/)|維持|476×140 → 476×140|霧の輪郭とラベルの距離が適切。|
|023|[light-sidebar](../src/parts/navigation/light-sidebar/)|部分修正|330×358 → 330×349|サイドバーの行間を縮小。|
|024|[mobile-navigation](../src/parts/navigation/mobile-navigation/)|維持|476×126 → 476×126|タッチに必要な間隔を優先。|
|025|[mosaic-navigation](../src/parts/navigation/mosaic-navigation/)|部分修正|476×344 → 476×303|タイル間の空白を抑えた。|
|026|[open-bracket-navigation](../src/parts/navigation/open-bracket-navigation/)|再設計|476×330 → 476×120|現在の行先を明るい角括弧で挟む。次の語を指すと括弧が開く。|
|027|[orbital-dock](../src/parts/navigation/orbital-dock/)|維持|440×362 → 440×362|円周上で隣の対象と距離を取るため。|
|028|[paper-index-nav](../src/parts/navigation/paper-index-nav/)|部分修正|330×413 → 330×383|紙の索引を短くして末尾までの視線移動を減らした。|
|029|[pill-navigation](../src/parts/navigation/pill-navigation/)|維持|476×138 → 476×138|丸い選択面が文字に干渉しない。|
|030|[plain-workspace-navigation](../src/parts/navigation/plain-workspace-navigation/)|維持|476×141 → 476×141|作業領域を圧迫しない一段構成。|
|031|[portal-header](../src/parts/navigation/portal-header/)|維持|476×126 → 476×126|短い入口と主要経路のバランスがよい。|
|032|[product-dock](../src/parts/navigation/product-dock/)|維持|476×140 → 476×140|アイコンと語を読める最小限の高さ。|
|033|[rail-dock-navigation](../src/parts/navigation/rail-dock-navigation/)|再設計|476×507 → 476×296|接続された線上を紫の光が走る。アイコンと説明文を同じ行で読み取れる。|
|034|[receipt-index-navigation](../src/parts/navigation/receipt-index-navigation/)|部分修正|476×406 → 476×381|番号の段差を残し、長い項目名の改行を修正。|
|035|[ribbon-header](../src/parts/navigation/ribbon-header/)|再設計|476×492 → 476×120|行先を一枚のリボンに沿わせる。現在地の下だけ裏地の色がのぞく。|
|036|[ribbon-top-navigation](../src/parts/navigation/ribbon-top-navigation/)|再設計|476×512 → 476×179|見出しの下に張った細い帯。選んだ語へ向けて緑の線が伸び、移動時に短くしなる。|
|037|[scored-route-navigation](../src/parts/navigation/scored-route-navigation/)|部分修正|476×348 → 476×348|小幅時の見出しの組み方を変更。|
|038|[sill-dock-navigation](../src/parts/navigation/sill-dock-navigation/)|再設計|476×406 → 476×160|窪みの中を一枚のキーが横断し、選択したアイコンが少し浮く。|
|039|[simple-sidebar](../src/parts/navigation/simple-sidebar/)|部分修正|330×358 → 330×349|行の内側の余白を縮小。|
|040|[soft-section-navigation](../src/parts/navigation/soft-section-navigation/)|維持|476×289 → 476×289|面の境界が淡く、項目の間隔が区別に役立つ。|
|041|[split-gate-nav](../src/parts/navigation/split-gate-nav/)|維持|476×118 → 476×118|左右の経路が既に一段に収まる。|
|042|[station-board-navigation](../src/parts/navigation/station-board-navigation/)|再設計|476×490 → 476×296|駅の案内板を短い四行にまとめる。番線の数字と現在地を黄緑で結ぶ。|
|043|[stitched-map-navigation](../src/parts/navigation/stitched-map-navigation/)|部分修正|476×508 → 476×410|分岐の高さを抑え、細い列での折り返しを修正。|
|044|[stone-terrace-navigation](../src/parts/navigation/stone-terrace-navigation/)|再設計|476×399 → 476×144|浅い段に削り出した四つの踏み面。選択した石に琥珀色の縁が残る。|
|045|[switchplate-navigation](../src/parts/navigation/switchplate-navigation/)|再設計|476×294 → 476×123|小さな接点と行先を横一列にまとめる。選んだ接点だけが点灯する。|
|046|[terminal-routes](../src/parts/navigation/terminal-routes/)|再設計|330×358 → 330×302|端末のプロンプトが選択した経路に移る。実際の行先名が入力欄のように際立つ。|
|047|[underline-navigation](../src/parts/navigation/underline-navigation/)|維持|476×139 → 476×139|細い下線を見分けられる余白を確保。|
|048|[vertical-register-navigation](../src/parts/navigation/vertical-register-navigation/)|再設計|476×490 → 476×206|縦の登録番号と行先を同じ高さに置く。現在地を左の黒い表題部に映す。|
|049|[warm-editorial-navigation](../src/parts/navigation/warm-editorial-navigation/)|部分修正|476×327 → 476×305|見出しの大きさと余白を調整。|

## アクションメニュー

|番号|パーツ|判断|変更前 → 変更後（px）|理由・操作の特徴|
|---|---|---|---|---|
|100|[arc-bloom-context](../src/parts/contextmenus/arc-bloom-context/)|部分修正|対象外|展開方向と半径を再計算し、画面端で円形ボタンの重なりを避ける。|
|101|[arc-label-context](../src/parts/contextmenus/arc-label-context/)|再設計|370×527 → 305×405|弧を描く細い帯が選択位置に向かって伸びる。短い距離で上下の項目をたどれる。|
|102|[blueprint-file-context](../src/parts/contextmenus/blueprint-file-context/)|再設計|425×421 → 320×253|図面の接点を三つの工具と二つのスイッチにまとめる。選択した工具の足元に青い目盛りが伸びる。|
|103|[bookplate-tools-context](../src/parts/contextmenus/bookplate-tools-context/)|再設計|430×419 → 318×276|開く操作を扉絵に見立て、余白を隔てて小さな活字の索引へ続ける。|
|104|[ceramic-file-context](../src/parts/contextmenus/ceramic-file-context/)|再設計|430×467 → 338×265|丸い釉薬の面を二枚ずつ対にし、押すと縁に光が残る。|
|105|[chamfer-tool-context](../src/parts/contextmenus/chamfer-tool-context/)|再設計|420×449 → 336×251|三つの工具を面取りしたキーとして並べる。押すと影が沈み、下の状態ランプはその場に残る。|
|106|[clear-action-context](../src/parts/contextmenus/clear-action-context/)|部分修正|284×424 → 258×386|キー列の外側の空白を削減。|
|107|[compact-context](../src/parts/contextmenus/compact-context/)|維持|238×320 → 238×320|既に幅238px。これ以上詰めると操作名とキーが近すぎる。|
|108|[compact-row-context](../src/parts/contextmenus/compact-row-context/)|部分修正|284×384 → 258×376|短い操作名に合わせて幅を絞る。|
|109|[crosshair-action-context](../src/parts/contextmenus/crosshair-action-context/)|再設計|435×508 → 328×276|大きい動詞を起点にした黒い活字面。細い照準が次の語の左へ移る。|
|110|[cut-corner-context](../src/parts/contextmenus/cut-corner-context/)|再設計|360×485 → 276×405|切り落とした角から縁の光が伸びる。一行ごとの高さを保って階層をたどる。|
|111|[double-sill-context](../src/parts/contextmenus/double-sill-context/)|再設計|400×458 → 332×265|左右二枚の薄い扉が向かい合う。選択した側の内縁だけが浮く。|
|112|[essential-context](../src/parts/contextmenus/essential-context/)|部分修正|284×378 → 258×376|行の高さをほぼ維持し横幅を短縮。|
|113|[explained-action-context](../src/parts/contextmenus/explained-action-context/)|部分修正|284×503 → 304×410|説明文には横幅を渡し、縦の空白を減らす。|
|114|[facet-context](../src/parts/contextmenus/facet-context/)|再設計|420×557 → 320×265|二列の小さなレンズに照明が映る。焦点を合わせた面だけ輪郭が濃くなる。|
|115|[file-jacket-context](../src/parts/contextmenus/file-jacket-context/)|再設計|420×441 → 308×276|表紙の見出しから小口の索引へ移る。選択中の見出しに紙の折り返しが現れる。|
|116|[fold-context](../src/parts/contextmenus/fold-context/)|再設計|380×475 → 276×405|紙の背を一列に通し、行を選ぶと端から薄い折り目が開く。|
|117|[folded-label-context](../src/parts/contextmenus/folded-label-context/)|再設計|410×532 → 342×265|向かい合う二列のラベルの端がめくれ、活字の足元に短い影を落とす。|
|118|[folding-dossier-context](../src/parts/contextmenus/folding-dossier-context/)|再設計|445×474 → 344×252|書類を開く見開き。左にファイル操作、右に状態をまとめ、注意を要する操作は下に分ける。|
|119|[groove-action-context](../src/parts/contextmenus/groove-action-context/)|再設計|440×396 → 350×251|溝に収まるキーの列。操作名と実際のショートカットを一緒に読む。|
|120|[hanger-action-context](../src/parts/contextmenus/hanger-action-context/)|再設計|420×513 → 324×253|上から吊った三枚の札を指先でそろえる。切り替えは下段の二つの留め具に集約する。|
|121|[hinge-context](../src/parts/contextmenus/hinge-context/)|再設計|430×405 → 324×252|中央の継ぎ目を境に操作と切り替えを分ける。選択した側の金具が立ち上がる。|
|122|[index-pocket-context](../src/parts/contextmenus/index-pocket-context/)|再設計|415×433 → 336×276|ポケットの口から先頭の操作がのぞく。残りの見出しを下に積む。|
|123|[ink-context](../src/parts/contextmenus/ink-context/)|部分修正|300×505 → 262×403|墨色の文字を近い距離で追えるよう行間を調整。|
|124|[inspection-card-context](../src/parts/contextmenus/inspection-card-context/)|部分修正|445×355 → 364×291|横送りするカードと背景のぼかしを縮小。|
|125|[ledger-spur-context](../src/parts/contextmenus/ledger-spur-context/)|再設計|430×590 → 352×307|検索欄の直下で操作と状態を左右に読み分ける。絞り込み後は一列の索引へ戻る。|
|126|[ledger-tools-context](../src/parts/contextmenus/ledger-tools-context/)|再設計|405×510 → 304×409|操作、設定、管理の区切りを細い罫線で刻む。設定行は丸い確認印で読む。|
|127|[lgc-contextmenus-lens](../src/parts/contextmenus/lgc-contextmenus-lens/)|維持|284×380 → 284×380|レンズの移動域を保ち、チェックの位置を固定。|
|128|[lgc-contextmenus-mist](../src/parts/contextmenus/lgc-contextmenus-mist/)|維持|284×380 → 284×380|透過面の縁とキーの分離を優先。|
|129|[open-corner-context](../src/parts/contextmenus/open-corner-context/)|再設計|420×530 → 336×265|余白の四隅を細い光で切り取る。選択した区画だけが閉じた枠になる。|
|130|[orbit-context](../src/parts/contextmenus/orbit-context/)|維持|448×408 → 448×408|円周上のラベルの衝突を避ける。|
|131|[outline-context](../src/parts/contextmenus/outline-context/)|部分修正|284×378 → 258×376|輪郭の内側にある余白を調整。|
|132|[paper-context](../src/parts/contextmenus/paper-context/)|部分修正|284×405 → 258×380|紙面を細くして行を短縮。|
|133|[petal-context](../src/parts/contextmenus/petal-context/)|再設計|420×414 → 342×251|上段の花弁が開き、二つの丸い状態面が下から受け止める。|
|134|[petrol-label-context](../src/parts/contextmenus/petrol-label-context/)|再設計|590×249 → 356×251|短い信号灯を備えた工具列。キーの明暗と操作名が一緒に切り替わる。|
|135|[plain-document-context](../src/parts/contextmenus/plain-document-context/)|部分修正|284×378 → 258×376|文書操作を幅258pxに収める。|
|136|[rail-brace-context](../src/parts/contextmenus/rail-brace-context/)|再設計|410×428 → 305×405|短い括弧が左端で対象を捉える。子階層でも軸を固定する。|
|137|[rail-clamp-context](../src/parts/contextmenus/rail-clamp-context/)|再設計|430×427 → 332×252|左右の締め具で操作と状態を分ける。内側の縁が選択面を挟む。|
|138|[rail-context](../src/parts/contextmenus/rail-context/)|維持|450×446 → 450×446|回転中に隣の操作を誤って押さない間隔を優先。|
|139|[receipt-file-context](../src/parts/contextmenus/receipt-file-context/)|再設計|345×487 → 268×409|切り取り線を境にレシートの活字を詰め、キーを右端に揃える。|
|140|[ribbon-file-context](../src/parts/contextmenus/ribbon-file-context/)|再設計|420×492 → 332×265|左右へ渡るリボンを二列の操作に畳む。選ぶと帯の端に光が流れる。|
|141|[shortcut-rail-context](../src/parts/contextmenus/shortcut-rail-context/)|部分修正|284×392 → 258×374|ショートカット列と本文の距離を短縮。|
|142|[slip-context](../src/parts/contextmenus/slip-context/)|再設計|380×542 → 296×409|伝票の左端を青いインデックスにする。選択した行の色だけが用紙に広がる。|
|143|[slipcase-context](../src/parts/contextmenus/slipcase-context/)|再設計|370×581 → 300×283|ケースからのぞく一枚を主操作とし、次の札を下にまとめる。|
|144|[soft-resource-context](../src/parts/contextmenus/soft-resource-context/)|部分修正|284×441 → 288×387|補足の横幅を残し、縦の間隔を短縮。|
|145|[stepped-document-context](../src/parts/contextmenus/stepped-document-context/)|再設計|370×546 → 288×405|活字の段差を残しながら行間を絞る。選択した語の左側に印が入る。|
|146|[stitched-file-context](../src/parts/contextmenus/stitched-file-context/)|再設計|440×489 → 346×252|綴じた二枚の紙を横組みで開く。操作と状態を背の両側に並べる。|
|147|[switch-context](../src/parts/contextmenus/switch-context/)|再設計|410×433 → 316×252|切り替えを右の独立したスイッチ列に置き、オンの面に色を留める。|
|148|[thin-step-context](../src/parts/contextmenus/thin-step-context/)|再設計|400×465 → 322×265|薄い段を交互に並べる。選んだ段の下辺から白い光が入る。|
|149|[ticket-context](../src/parts/contextmenus/ticket-context/)|部分修正|300×459 → 270×402|券面の縦横の余白を削減。|
|150|[warm-project-context](../src/parts/contextmenus/warm-project-context/)|部分修正|284×449 → 296×391|長い操作名に幅を渡し、行間を詰める。|
