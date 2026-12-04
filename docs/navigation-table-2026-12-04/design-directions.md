# 再設計の出発点と集合の重複リスク

この資料は実装前の予備助言。各IDの具体案は [initial-review.md](initial-review.md) にある。旧名・旧素材を守ることは条件にしない。とくに新15ナビの大きい台座/札/外板をそのまま縮める案は避ける。

## 先に決める主役

ナビは「現在いる場所」「行ける場所」「実親子の開き」を形と動きへ届かせる。入口だけ格好よくして、展開後を全て同じ縦カードにしない。現在地を別の大札へ複製せず、実リンク自身の形・位置・連続面に保持する案を優先する。

表は行/列比較が本体。普通のtable DOMを使うことは失敗ではなく、比較すべき値をバラバラのカードへ逃がすことも創造性ではない。実sortで同じ行IDが移る、実column resizeが面を伸縮する、実選択行の比較面が開く、実横scrollが現在列を送る、といった異なる操作の核を使い分ける。どの表にも同じ押下/傾斜/光を付けてA化しない。

## 新15ナビの構図候補

|ID|外す旧支持物|実操作へ届く核の候補|通常少数/狭幅の扱い|
|---|---|---|---|
|chapter-spine-navigation|背/上下表紙|現在地が行先の基準高を変える短い昇降経路|現在リンクの小さい保持点を残し、子をそこから分岐|
|station-board-navigation|太い駅レール/支柱|実親子を切り替える分岐器|子なしでは分岐を描かず、細い本線だけ|
|folded-index-navigation|広い紙/大きい折帯|現在の実リンクへ幅を譲る光学帯|長文は平坦な読み面、queryのような入力は追加不要|
|stone-terrace-navigation|石の外形/下台|黒白の実行先語と偏心した保持面|1〜2行先でも同じ小さい文字の場で終わる|
|ledger-index-navigation|重複現在地札/段切り|実親子の二経路が現在地で接する|同名の別札を置かず、接点を実リンクへ|
|letterhead-navigation|大きいレターヘッド/番号余白|実行先と補足を受ける可動の小窓|補足なしは窓を縮め、巨大な空面を残さない|
|rail-dock-navigation|分離した上下板|実リンクがつながる連続した薄い媒体|狭幅は短い経路へ折り、外枠は増やさない|
|stitched-map-navigation|布/縫いの背景|実階層から生成する経路図|架空のノードや線を足さず、子数に応じて縮む|
|open-bracket-navigation|各行の太い括弧台|実現在地を受ける一つの開口|未選択語は外に残し、子のみ開口から展開|
|book-jacket-navigation|空の左表紙/中央継目|行先語/子語の非対称な活字組み|読み面を分断せず、語数と長さで場を作る|
|caption-rail-navigation|項目間へ横切る現在地板|現在リンク自身へ寄る基準と補足の開き|別captionを複製せず、現在語を同じ読取り面へ|
|blueprint-dock-navigation|架台/中央柱|実リンクが正面へ来る短い円筒経路|長文/多数は平坦化し、読字を遠近で潰さない|
|ribbon-top-navigation|大板同士の太い連結|実行先の位置で張りが変わる一本の媒体|狭幅も同じ張りの関係を小さく保持|
|ceramic-dock-navigation|厚い釉薬枠/長柱|実現在片が子の薄い面を受ける接合|子なしは小片だけ、巨大な器は置かない|
|receipt-index-navigation|下の大ポケット|実行先語の段と、子の出入りで変わる経路|語が尽きた位置で終わり、空の紙送りを残さない|

この15案も、そのまま全採用とはしない。Chapter/Captionの「基準へ寄る」、Rail/Ribbonの「連続媒体」、Stone/Book/Receiptの「文字主体」は集合内で重なりやすい。実装前に代表同士を比べ、主役の形・動く対象・操作の因果が違わなければ別方向へ変える。回転軸や色だけの差は足りない。

## 新15表の操作候補

|ID|外す旧支持物|核の候補|保持する実データ関係|
|---|---|---|---|
|archive-ledger-table|外背/大ページ札|実ページを送る一体の記録面|実page/件数と列軸|
|inspection-grid-table|太い溝header|実列resizeの可動caliper|header幅=実列幅、値は同じ基準|
|folded-register-table|紙端/折り|実sortの行IDの連続した再配置|安定した行ID、sort列と方向|
|stone-record-table|斜め石板/太い上下帯|実数値の大小を読む軽い比較面|正確な数値、同じ列の比較|
|letterpress-data-table|活版風の外罫|実sort列を渡る柔らかいscan面|headerと対応する全セル|
|index-drawer-table|分離した引出箱|固定名列と可動値列の薄い媒体|実横閲覧位置と列の順|
|rail-dataset-table|大slider支持帯|header自身で実表示列を送る経路|scroll位置と読める値列|
|stitched-register-table|紫の留め/糸|実列幅の受渡しによる張り|resizerと値の整列|
|open-sheet-table|3枚の外紙台|実行のaction面が開く一体表|既存の実action、行ID|
|folio-register-table|波状の太い折header|headerとsort列が共有する薄いlouver|並替対象と値の連続|
|caption-register-table|大caption帯|名前列そのものをcaptionにする組版|名前/値/単位の同じ行|
|blueprint-register-table|背景の方眼|実row/column交点を読む焦点場|実セル、sort/resize座標|
|ribbon-register-table|外綴じ/太い帯|実比較列へ幅を譲る連続面|列の関係と横閲覧可能性|
|ceramic-register-table|厚い釉薬の器|実progress/数値を読む薄い液面|割合/数値と面の対応|
|receipt-register-table|ギザギザ/上下紙帯|実ページの記録面が列軸へ到着する媒体|実page、行順、入力位置|

TableのLetterpress/Blueprint/Opticalの焦点面、Inspection/Stitched/Tensionの列幅、Archive/Receiptのページ送りも近縁になる。全部を同じ光学列・同じ行FLIPへ揃えず、代表を選んで別の読み方へ分ける。データの意味が同じなら、追加機能数を水増しする必要はない。意味を保った上で、面・組版・運動の主役が十分強いか実像で判断する。

## 配色と運動

新15の旧パレットを既定にしない。主面・文字・補足・現在地・無効・状態色の役割から、新しい素材へ合わせて選ぶ。全件navy/plumや全件薄い紙に寄せることも避ける。静かな既存代表が担う紙/端末を、新設計の共通見本にしない。

動く核は実操作へ届かせるが、全件を派手に動かす義務はない。常時の滑らかな揺れを使う案も、実sort/route変更だけで動く案もあり得る。入力/caretを不意に移さず、実リンク・値・click位置が追えることを通常motionで確認する。静止像とCSS宣言だけで「自然」と確定しない。
