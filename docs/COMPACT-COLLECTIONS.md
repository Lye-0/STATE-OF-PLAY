# ページ送り・パンくず・タグ・アバターの比較

[代表例を開く](compact-highlights.webp)

各比較画像は、左が変更前、右が変更後。Chromiumで同じ幅の枠に各作品の初期データを表示し、動きを抑えて撮影した。内容も用途に合わせて変更したため、同一文言での比較ではない。旧版で高さが枠を超えたアバターは一部が切れている。画像内の番号はこの資料用。

- ページ送りでは、読む位置を見せたい作品と、目的の番号へすぐ移りたい作品を分けた。前後ボタンの位置を保ち、長距離の移動には確定前のプレビューを用意した。
- パンくずでは、現在地の強調と経路全体の一覧性を使い分けた。省略リンクは上下キーと Home・End でもたどれる。
- タグは件数や選択状態の読み分けを優先し、選択面と削除ボタンの当たり判定を分けた。
- アバターは顔を探す構成、署名を読む構成、選択中の一人を大きく取り上げる構成を分けた。名前や肩書きの長さで顔の位置が崩れにくいようにした。

判定は各作品固有の見た目と操作に対するもの。維持した作品にも共有機能の変更が及ぶ。比較画像は初期状態の記録で、操作の回帰検査は `npm run test:compact-collections` で実行できる。

## ページ送り

[50点の比較画像](compact-pagination.webp)

|番号|作品|判定|設計上の判断|
|---|---|---|---|
|000|[Aurora Pages](../src/parts/pagination/aurora-pages)|微調整|選択膜の伸びを残し、光の索引を短く示す。|
|001|[Bead Track Pages](../src/parts/pagination/bead-track-pages)|全面再設計|一本のワイヤ上を玉が進む。下のつまみでも遠くの番号へ移れる。|
|002|[Blueprint Pages](../src/parts/pagination/blueprint-pages)|微調整|座標面の罫線と番号の照準を維持。|
|003|[Bookplate Pages](../src/parts/pagination/bookplate-pages)|部分再設計|目録の背に朱のしおりを挟む。下端の切り込みが現在の頁を示す。|
|004|[Botanical Pages](../src/parts/pagination/botanical-pages)|微調整|葉が開く動きと有機的な輪郭を保つ。|
|005|[Bracket Pages](../src/parts/pagination/bracket-pages)|部分再設計|二つの角括弧で番号列を囲う。選択番号だけに上下の線が寄る。|
|006|[Channel Pages](../src/parts/pagination/channel-pages)|全面再設計|溝の中にキーを収め、下の再生位置をドラッグして試聴先を決める。|
|007|[Cog Register Pages](../src/parts/pagination/cog-register-pages)|部分再設計|個別の歯の短い目盛りが、選んだ場所で長く噛み合う。|
|008|[Coin Stack Pages](../src/parts/pagination/coin-stack-pages)|部分再設計|円い硬貨を横から重ね、選択した一枚の縁だけに段差をつける。|
|009|[Compact Data Pages](../src/parts/pagination/compact-data-pages)|部分再設計|総数を右寄せにして一覧の下端に添える。|
|010|[Condensed Pages](../src/parts/pagination/condensed-pages)|全面再設計|前後の大きなキーと現在番号に絞った一行のページ送り。|
|011|[Console Pages](../src/parts/pagination/console-pages)|部分再設計|固定幅のログ番号。光る縦のカーソルで移動先を探る。|
|012|[Copper Pages](../src/parts/pagination/copper-pages)|微調整|銅の反射と版の厚みを生かす。|
|013|[Divider Pages](../src/parts/pagination/divider-pages)|部分再設計|罫線だけで隣の番号と区切る。|
|014|[Essential Pages](../src/parts/pagination/essential-pages)|部分再設計|コンパクトな角丸キーで前後移動を優先。|
|015|[Folded Tab Pages](../src/parts/pagination/folded-tab-pages)|部分再設計|折り返した付箋が下の罫に接続する。|
|016|[Folio Pages](../src/parts/pagination/folio-pages)|微調整|活字と余白でめくった量を示す。|
|017|[Folio Spread Pages](../src/parts/pagination/folio-spread-pages)|部分再設計|左右の紙面をまたぐ中央の綴じと大きなノンブル。|
|018|[Imprint Pages](../src/parts/pagination/imprint-pages)|部分再設計|現在番号を二重丸で刻印。候補は細い囲みで示す。|
|019|[Ledger Page Tabs](../src/parts/pagination/ledger-page-tabs)|部分再設計|頁ごとの見出しを揃え、現在月を上の段へ引き出す。|
|020|[Lens Pages](../src/parts/pagination/lgc-pagination-lens)|維持|ガラス越しの階調とコンパクトな配置を残す。光をまとい、いつもの操作へ。|
|021|[Mist Pages](../src/parts/pagination/lgc-pagination-mist)|維持|ガラス越しの階調とコンパクトな配置を残す。読みやすく、静かな透明感。|
|022|[Line Navigation Pages](../src/parts/pagination/line-navigation-pages)|部分再設計|余白の中に短い現在線を置く。|
|023|[Margin Line Pages](../src/parts/pagination/margin-line-pages)|部分再設計|欄外の大きな番号と赤い縦罫を索引にする。|
|024|[Mercury Pages](../src/parts/pagination/mercury-pages)|微調整|液体の継ぎ目と左側のカウンターを維持。|
|025|[Nixie Pages](../src/parts/pagination/nixie-pages)|微調整|放電管の桁が切り替わる読み取り面を生かす。|
|026|[Obsidian Pages](../src/parts/pagination/obsidian-pages)|微調整|光沢のある選択面を保ち、余白を絞る。|
|027|[Open Bracket Pages](../src/parts/pagination/open-bracket-pages)|全面再設計|見開きの端を開くと内側の照準が番号を囲う。|
|028|[Outline Pages](../src/parts/pagination/outline-pages)|部分再設計|枠と太さで現在番号を区別する。|
|029|[Perforated Pages](../src/parts/pagination/perforated-pages)|部分再設計|ミシン目に沿って、切り離す位置をつまみで移す。|
|030|[Pinwheel Pages](../src/parts/pagination/pinwheel-pages)|部分再設計|回転見本帳のように左右に傾く縁。選択した札の枠が正立する。|
|031|[Plain Result Pages](../src/parts/pagination/plain-result-pages)|部分再設計|上部の行で総数を先に確認し、その下で移動する。|
|032|[Prism Pages](../src/parts/pagination/prism-pages)|微調整|角度で反射が変わる面を維持。|
|033|[Ribbon Ticket Pages](../src/parts/pagination/ribbon-ticket-pages)|部分再設計|端に切り込みのあるリボンが選択位置を示す。|
|034|[Shuttle Key Pages](../src/parts/pagination/shuttle-key-pages)|全面再設計|往復するシャトルキーと横長のつまみを組み合わせた。|
|035|[Slatted Pages](../src/parts/pagination/slatted-pages)|部分再設計|スリット越しにフレーム番号を選ぶ。押し出した白い面に黒で印字する。|
|036|[Soft Pages](../src/parts/pagination/soft-pages)|部分再設計|柔らかな円形の選択面と控えめな左右キー。|
|037|[Soft Reading Pages](../src/parts/pagination/soft-reading-pages)|部分再設計|上段の左右ボタンを広く取り、下段の番号に直接移れる。|
|038|[Spaced Serif Pages](../src/parts/pagination/spaced-serif-pages)|部分再設計|文字の大小で現在の頁を際立たせる。|
|039|[Spine Index Pages](../src/parts/pagination/spine-index-pages)|部分再設計|厚みの違う本の背を下揃えにし、選択した冊子を引き出す。|
|040|[Split Level Pages](../src/parts/pagination/split-level-pages)|全面再設計|高低差のある番号列と下の水平スケールを往復できる。|
|041|[Stitched Index Pages](../src/parts/pagination/stitched-index-pages)|部分再設計|一針ずつ結ぶ破線に沿って布の見本を送る。|
|042|[Stone Step Pages](../src/parts/pagination/stone-step-pages)|部分再設計|選択した石が沈み込み、足元の影が短くなる。|
|043|[Suspended Pages](../src/parts/pagination/suspended-pages)|部分再設計|吊り下げた札。触れた場所の吊り線が光る。|
|044|[Ticket Roll Pages](../src/parts/pagination/ticket-roll-pages)|全面再設計|連番の券をスライドし、太い数字で送り先を確認する。|
|045|[Track Stop Pages](../src/parts/pagination/track-stop-pages)|全面再設計|停車駅の印をたどるように、線をドラッグして駅を選ぶ。|
|046|[Upper Deck Pages](../src/parts/pagination/upper-deck-pages)|部分再設計|角丸の窓の下に太いフロア表示を通した。|
|047|[Velvet Pages](../src/parts/pagination/velvet-pages)|微調整|ベルベットの陰影と押し込みを維持。|
|048|[Warm Book Pages](../src/parts/pagination/warm-book-pages)|部分再設計|本文の組み幅に合わせて細い上下罫で挟む。|
|049|[Wide Touch Pages](../src/parts/pagination/wide-touch-pages)|部分再設計|タッチ用の大きなキーを保ち、長い列は中央だけスクロールする。|

## パンくず

[50点の比較画像](compact-breadcrumbs.webp)

|番号|作品|判定|設計上の判断|
|---|---|---|---|
|050|[Archive Route Trail](../src/parts/breadcrumbs/archive-route-trail)|部分再設計|箱の見出しから一段下の資料名へ視線を送る。|
|051|[Aurora Trail](../src/parts/breadcrumbs/aurora-trail)|微調整|波がリンクへ応答する曲線を維持。|
|052|[Blueprint Trail](../src/parts/breadcrumbs/blueprint-trail)|微調整|階層の段差を測った配線を維持。|
|053|[Bookmark Route Trail](../src/parts/breadcrumbs/bookmark-route-trail)|部分再設計|頁の外に下がる栞が読みかけの章を指す。|
|054|[Border Route Trail](../src/parts/breadcrumbs/border-route-trail)|部分再設計|横線が触れた階層の下だけに伸びる。|
|055|[Botanical Trail](../src/parts/breadcrumbs/botanical-trail)|微調整|縦のつるに沿って枝を戻る構図を維持。|
|056|[Branch Trail](../src/parts/breadcrumbs/branch-trail)|全面再設計|フォルダの親子を罫線で示し、現在のファイルを固定幅の活字で読む。|
|057|[Bypass Trail](../src/parts/breadcrumbs/bypass-trail)|部分再設計|折り畳んだ区間を線路の上へ持ち上げ、展開中は色が反転する。|
|058|[Caption Route Trail](../src/parts/breadcrumbs/caption-route-trail)|全面再設計|キャプションの下に大きな地名を組む。|
|059|[Compact Home Trail](../src/parts/breadcrumbs/compact-home-trail)|部分再設計|ホームを起点に短い階層を一行でたどる。|
|060|[Compact Workspace Trail](../src/parts/breadcrumbs/compact-workspace-trail)|部分再設計|ワークスペース名と階層を分け、共有中の場所を強調。|
|061|[Console Route Trail](../src/parts/breadcrumbs/console-route-trail)|部分再設計|プロンプトに続く等幅の経路。現在位置の末尾にカーソルが立つ。|
|062|[Copper Trail](../src/parts/breadcrumbs/copper-trail)|微調整|銅色の細い経路と活字の対応を維持。|
|063|[Corner Ribbon Trail](../src/parts/breadcrumbs/corner-ribbon-trail)|部分再設計|右端を折った伝票に加工の工程を刻む。|
|064|[Current Location Trail](../src/parts/breadcrumbs/current-location-trail)|部分再設計|ホームから現在地へ、最後の行だけ淡い面で支える。|
|065|[Dropcap Trail](../src/parts/breadcrumbs/dropcap-trail)|全面再設計|誌名の頭文字から始まる、扉のような経路。|
|066|[Essential Trail](../src/parts/breadcrumbs/essential-trail)|部分再設計|文字と斜線を残し、頻繁な上位移動に絞る。|
|067|[Etched Level Trail](../src/parts/breadcrumbs/etched-level-trail)|部分再設計|彫り込んだ細長い面に階層の番号を打つ。|
|068|[Folded Index Trail](../src/parts/breadcrumbs/folded-index-trail)|部分再設計|手前に重なる見出しで現在地だけを浮かせる。|
|069|[Folio Trail](../src/parts/breadcrumbs/folio-trail)|微調整|本の折り目に沿う繊細な経路を維持。|
|070|[Gutter Trail](../src/parts/breadcrumbs/gutter-trail)|部分再設計|面の左端を背に見立て、階層に合わせて字下げする。|
|071|[Label Stack Trail](../src/parts/breadcrumbs/label-stack-trail)|全面再設計|黒いラベルの束に案内を印字。横から重なる値札の輪郭を保つ。|
|072|[Ledger Margin Trail](../src/parts/breadcrumbs/ledger-margin-trail)|部分再設計|余白に細い縦罫を通し、登録名を別行で読む。|
|073|[Letterpress Trail](../src/parts/breadcrumbs/letterpress-trail)|部分再設計|活字の並びを一字ずつの木枠で支える。|
|074|[Lucent Trail](../src/parts/breadcrumbs/lgc-breadcrumbs-lens)|維持|ガラス越しの階調とコンパクトな配置を残す。光をまとい、いつもの操作へ。|
|075|[Mist Trail](../src/parts/breadcrumbs/lgc-breadcrumbs-mist)|維持|ガラス越しの階調とコンパクトな配置を残す。読みやすく、静かな透明感。|
|076|[Line Location Trail](../src/parts/breadcrumbs/line-location-trail)|部分再設計|下線と太さで現在地を示す。|
|077|[Looped Route Trail](../src/parts/breadcrumbs/looped-route-trail)|部分再設計|つながる輪の内側にリンクを置く。|
|078|[Mercury Trail](../src/parts/breadcrumbs/mercury-trail)|微調整|経路に沿う液体の下線を残す。|
|079|[Nixie Trail](../src/parts/breadcrumbs/nixie-trail)|微調整|信号の発光に合わせた分岐を維持。|
|080|[Obsidian Trail](../src/parts/breadcrumbs/obsidian-trail)|微調整|奥行きのある切断面を維持。|
|081|[Open Marker Trail](../src/parts/breadcrumbs/open-marker-trail)|部分再設計|最終地点を左右から照準で挟み、ホバーで別の地点を試す。|
|082|[Perforated Path Trail](../src/parts/breadcrumbs/perforated-path-trail)|部分再設計|ミシン目で区切る経路と別刷りの宛先。|
|083|[Plain Location Trail](../src/parts/breadcrumbs/plain-location-trail)|部分再設計|余分な装飾を省き、矢印で読む方向を示す。|
|084|[Prism Trail](../src/parts/breadcrumbs/prism-trail)|微調整|プリズムの屈折面を残す。|
|085|[Rail Junction Trail](../src/parts/breadcrumbs/rail-junction-trail)|全面再設計|各駅に丸い印を置き、ホームの線で結ぶ。|
|086|[Rail Stop Trail](../src/parts/breadcrumbs/rail-stop-trail)|部分再設計|路線番号と駅名を縦に追える停留所の表示。|
|087|[Range Mark Trail](../src/parts/breadcrumbs/range-mark-trail)|部分再設計|経路全体の左右に計測器の目盛りを入れる。|
|088|[Recessed Route Trail](../src/parts/breadcrumbs/recessed-route-trail)|部分再設計|深くくぼんだトレーに印を並べ、選択した面を明るくする。|
|089|[Separator Location Trail](../src/parts/breadcrumbs/separator-location-trail)|部分再設計|設定の区切りに細い縦線を使う。|
|090|[Slope Trail](../src/parts/breadcrumbs/slope-trail)|部分再設計|標高が上がるように最後の地点まで緩やかに登る。|
|091|[Soft Location Trail](../src/parts/breadcrumbs/soft-location-trail)|部分再設計|担当チームと開いている案件を明確に区別する。|
|092|[Soft Trail](../src/parts/breadcrumbs/soft-trail)|部分再設計|角を丸めた小さな経路バー。|
|093|[Station Label Trail](../src/parts/breadcrumbs/station-label-trail)|部分再設計|ターミナル駅の名前を経路の下に掲げる。|
|094|[Stitched Route Trail](../src/parts/breadcrumbs/stitched-route-trail)|部分再設計|糸で縫った輪郭を共有する柔らかな経路。|
|095|[Stone Path Trail](../src/parts/breadcrumbs/stone-path-trail)|部分再設計|不揃いの石をつなぎ、小道の先を示す。|
|096|[Tunnel Trail](../src/parts/breadcrumbs/tunnel-trail)|部分再設計|アーチ状の門を連ね、最後だけ扉に色を入れる。|
|097|[Velvet Trail](../src/parts/breadcrumbs/velvet-trail)|微調整|舞台のような曲線のトレイルを生かす。|
|098|[Vertical Location Trail](../src/parts/breadcrumbs/vertical-location-trail)|全面再設計|各段を広い行で押せる縦型の階層表示。|
|099|[Warm Reading Trail](../src/parts/breadcrumbs/warm-reading-trail)|部分再設計|章題を斜体にした静かな書誌。|

## タグ／チップ

[50点の比較画像](compact-badges.webp)

|番号|作品|判定|設計上の判断|
|---|---|---|---|
|100|[Aperture Tags](../src/parts/badges/aperture-tags)|微調整|取り外し可能な小さな窓を二列の撮影設定に整理。|
|101|[Aurora Tags](../src/parts/badges/aurora-tags)|微調整|光の膜を維持して短い波長名を選別する。|
|102|[Binding Tag](../src/parts/badges/binding-tag)|部分再設計|綴じた背表紙に沿って開く二段の見本札。|
|103|[Blueprint Tags](../src/parts/badges/blueprint-tags)|微調整|四隅の照準で図面の表示対象を選ぶ。|
|104|[Bookbinding Tags](../src/parts/badges/bookbinding-tags)|部分再設計|索引の耳を揃え、選んだ紙に朱の見出しを挟む。|
|105|[Botanical Tags](../src/parts/badges/botanical-tags)|微調整|葉が開く形を残し種別ごとの選択へ。|
|106|[Bracket Tags](../src/parts/badges/bracket-tags)|部分再設計|角括弧を閉じて選んだ言語を囲う。|
|107|[Caption Band Tag](../src/parts/badges/caption-band-tag)|部分再設計|写真の下に置くキャプションのように線と大きな文字だけで示す。|
|108|[Ceramic Tags](../src/parts/badges/ceramic-tags)|微調整|丸みのある磁器を色見本のように二列で選ぶ。|
|109|[Chamfered Tag](../src/parts/badges/chamfered-tag)|部分再設計|角を切り落とした操作面に加工方法を刻み、下端の線で選択数を示す。|
|110|[Compact Metadata Tags](../src/parts/badges/compact-metadata-tags)|部分再設計|件数を含む短い形式名を一つの押下領域にする。|
|111|[Compact Tags](../src/parts/badges/compact-tags)|部分再設計|取り消す宛先に直接触れる、小さい削除キー付きの札。|
|112|[Contour Tags](../src/parts/badges/contour-tags)|微調整|起伏の輪郭と除去時の余韻を維持。|
|113|[Copper Tags](../src/parts/badges/copper-tags)|微調整|銅箔の段差を保ち、加工名の取り消しに使う。|
|114|[Count Chip Tag](../src/parts/badges/count-chip-tag)|部分再設計|件数を独立した右端の数字で比較。|
|115|[Disc Tab Tag](../src/parts/badges/disc-tab-tag)|全面再設計|レコードの中心穴が選択時に回転し、短い曲種を添える。|
|116|[Drafting Note Tags](../src/parts/badges/drafting-note-tags)|部分再設計|製図の引き出し線のように、下罫の終端を小さな点で止める。|
|117|[Embossed Label Tags](../src/parts/badges/embossed-label-tags)|部分再設計|刻印の影が押したときに裏返る。|
|118|[Essential Tags](../src/parts/badges/essential-tags)|部分再設計|複数の対象を選び、件数と選択状態を分けて読める。|
|119|[Fold Line Tag](../src/parts/badges/fold-line-tag)|部分再設計|ひだを折った用紙を隙間なくつなぎ、選択面だけを開く。|
|120|[Foldback Tags](../src/parts/badges/foldback-tags)|部分再設計|めくれた紙の端が選択すると小さく畳まれる。|
|121|[Folio Tags](../src/parts/badges/folio-tags)|微調整|紙片の反りと取り除いた後の動きを残す。|
|122|[Index Flag Tags](../src/parts/badges/index-flag-tags)|部分再設計|行頭に色の旗を差し、活字で分類を選ぶ。|
|123|[Instrument Tags](../src/parts/badges/instrument-tags)|全面再設計|押し込むキーと小さな通電灯を組み合わせる。|
|124|[Letterpress Tags](../src/parts/badges/letterpress-tags)|全面再設計|太い欧文と細い数字を隣り合わせ、印刷のように反転。|
|125|[Glass Tokens](../src/parts/badges/lgc-badges-lens)|維持|ガラス越しの階調とコンパクトな配置を残す。光をまとい、いつもの操作へ。|
|126|[Mist Chips](../src/parts/badges/lgc-badges-mist)|微調整|淡い地の上で静的タグの文字が白く埋もれるため、面と文字の明暗を分ける。|
|127|[Loop Label Tags](../src/parts/badges/loop-label-tags)|部分再設計|横長の輪をつなぎ、選んだ輪を塗る。|
|128|[Mercury Tags](../src/parts/badges/mercury-tags)|微調整|液体金属の反射が選択に追従。|
|129|[Nixie Tags](../src/parts/badges/nixie-tags)|微調整|放電表示の読みやすさを優先。|
|130|[Obsidian Tags](../src/parts/badges/obsidian-tags)|微調整|黒曜石の削り面と取り外し動作を残す。|
|131|[Outline Filter Tags](../src/parts/badges/outline-filter-tags)|部分再設計|チェック枠と件数をひとつの条件にまとめる。|
|132|[Outline Tags](../src/parts/badges/outline-tags)|部分再設計|暗い画面でも境界と状態が分かる細い枠。|
|133|[Paper Tags](../src/parts/badges/paper-tags)|部分再設計|削除キーに余白を確保した資料リスト。|
|134|[Plain Filter Tags](../src/parts/badges/plain-filter-tags)|部分再設計|余分な枠を省き、選択を太い下線で示す。|
|135|[Prism Tags](../src/parts/badges/prism-tags)|微調整|光の分離と除去時の反射を残す。|
|136|[Rail Marker Tags](../src/parts/badges/rail-marker-tags)|部分再設計|路線の上に並ぶ駅を複数選び、停車位置を示す。|
|137|[Receipt Tags](../src/parts/badges/receipt-tags)|部分再設計|明細を縦に読み、選択した行の右端に数量を残す。|
|138|[Recessed Chip Tags](../src/parts/badges/recessed-chip-tags)|部分再設計|奥に沈む目盛り付きの小さな角形キー。|
|139|[Relay Tags](../src/parts/badges/relay-tags)|微調整|信号を示す光の残像を維持。|
|140|[Ribbon End Tags](../src/parts/badges/ribbon-end-tags)|部分再設計|先端を切り込んだリボンが受賞作の印になる。|
|141|[Riveted Tag](../src/parts/badges/riveted-tag)|部分再設計|金具を打ったプレートの左端に留め具を置く。|
|142|[Soft Tags](../src/parts/badges/soft-tags)|部分再設計|小さな丸いラベルを本文に添える。|
|143|[Soft Topic Tags](../src/parts/badges/soft-topic-tags)|部分再設計|興味のあるテーマを穏やかな色の面で選択。|
|144|[Stitched Label Tags](../src/parts/badges/stitched-label-tags)|部分再設計|針目で囲んだ布札に印を縫い付ける。|
|145|[Stone Chip Tags](../src/parts/badges/stone-chip-tags)|部分再設計|丸みの違う小石を並べ、触れると影が縮む。|
|146|[Tide Tags](../src/parts/badges/tide-tags)|微調整|波の縁が伝える状態を維持。|
|147|[Transit Tags](../src/parts/badges/transit-tags)|微調整|切り欠きの残る乗車券を区間で選択。|
|148|[Velvet Tags](../src/parts/badges/velvet-tags)|微調整|起毛面の陰影を残し、短い色名を添える。|
|149|[Warm Category Tags](../src/parts/badges/warm-category-tags)|部分再設計|見出しの下に控えめな分類を置き、本文の読み順を守る。|

## アバター／ユーザーチップ

[50点の比較画像](compact-avatars.webp)

|番号|作品|判定|設計上の判断|
|---|---|---|---|
|150|[Aperture Ticket Profile](../src/parts/avatars/aperture-ticket-profile)|部分再設計|チケットの切り離し線の左に顔を置き、選んだ券にだけ光の帯が通る。|
|151|[Arch Portrait Profile](../src/parts/avatars/arch-portrait-profile)|部分再設計|アーチの中に収まる肖像。選択すると足元から門が開く。|
|152|[Blueprint Id Profile](../src/parts/avatars/blueprint-id-profile)|全面再設計|設計図の四辺の座標を写真の外に刻み、選択すると交点が揃う。|
|153|[Bookend Portrait](../src/parts/avatars/bookend-portrait)|部分再設計|両端のブックエンドが外へ開き、間の著者を一人選ぶ。|
|154|[Bookplate Profile](../src/parts/avatars/bookplate-profile)|部分再設計|蔵書票の署名と選択中の栞を上下罫の間に収めた。|
|155|[Cameo Profile](../src/parts/avatars/cameo-profile)|部分再設計|楕円のカメオを細い二重の輪で留める。選ぶと傾きが戻る。|
|156|[Circle Profile](../src/parts/avatars/circle-profile)|部分再設計|在席と選択を別の円で示す、小さなチーム表示。|
|157|[Compact Person Profile](../src/parts/avatars/compact-person-profile)|部分再設計|顔と氏名を揃え、担当領域は右へ送る短い名簿。|
|158|[Contact Sheet](../src/parts/avatars/contact-sheet-portrait)|全面再設計|コンタクトシートの縁にコマ番号を焼き込み、採用カットの縁を白くする。|
|159|[Crossmount Profile](../src/parts/avatars/crossmount-profile)|部分再設計|十字に重なる二つの外枠。触れると正方形が一枚に重なる。|
|160|[Cutout Portrait](../src/parts/avatars/cutout-portrait)|全面再設計|大胆な切り抜きの中に太いイニシャルを組む。選ぶと切り口が反転する。|
|161|[Deskplate](../src/parts/avatars/deskplate-identity)|部分再設計|金属製の卓上名札。足元のプレートに役割を刻む。|
|162|[Dossier Identity](../src/parts/avatars/dossier-identity)|部分再設計|人物ファイルの左端にラベルを差し、選んだ行だけ背の色が変わる。|
|163|[Echo Identity](../src/parts/avatars/echo-identity)|全面再設計|同心円の残響が選択した人から広がる。|
|164|[Edge Light Portrait](../src/parts/avatars/edge-light-portrait)|部分再設計|長方形の縁を細い光が走り、選んだ一枚に光が集まる。|
|165|[Folded Id Profile](../src/parts/avatars/folded-id-profile)|全面再設計|折り紙の角に肖像を置き、選ぶと端の折り返しが深くなる。|
|166|[Frontispiece Profile](../src/parts/avatars/frontispiece-profile)|全面再設計|扉絵のように名前を上に掲げ、下から肖像が現れる。|
|167|[Initials Profile](../src/parts/avatars/initials-profile)|部分再設計|頭文字を大きく読み、本人の名前をすぐ下で確認できる。|
|168|[Iris Portrait](../src/parts/avatars/iris-portrait)|維持|八枚の絞り羽根が開き、肖像を一段奥から浮かび上がらせる。|
|169|[Keyhole Portrait](../src/parts/avatars/keyhole-portrait)|全面再設計|鍵穴の形の窓に、選択中の人の頭文字を浮かべる。|
|170|[Lattice Portrait](../src/parts/avatars/lattice-portrait)|部分再設計|白いフレームを斜めに重ね、選んだ写真だけ水平に揃える。|
|171|[Letterhead Profile](../src/parts/avatars/letterhead-profile)|全面再設計|氏名を主役に大きな斜体を組み、行末に小さな署名を押す。|
|172|[Lens Portraits](../src/parts/avatars/lgc-avatars-lens)|維持|ガラス越しの階調とコンパクトな配置を残す。光をまとい、いつもの操作へ。|
|173|[Mist Profiles](../src/parts/avatars/lgc-avatars-mist)|維持|ガラス越しの階調とコンパクトな配置を残す。読みやすく、静かな透明感。|
|174|[Liquid Orbit](../src/parts/avatars/liquid-orbit-profile)|維持|丸い肖像を包む透明な膜が、触れると少し流れ出す。|
|175|[Loop Handle Profile](../src/parts/avatars/loop-handle-profile)|部分再設計|小さな持ち手の付いたケース。選択すると持ち手が上がる。|
|176|[Medallion Sash Profile](../src/parts/avatars/medallion-sash-profile)|部分再設計|メダルの下に二本の帯を添え、受賞者の帯だけ長く伸びる。|
|177|[Medallion Seat Profile](../src/parts/avatars/medallion-seat-profile)|部分再設計|薄い台座の上に名前の印を載せ、選択した台座に影が差す。|
|178|[Orbital Portrait](../src/parts/avatars/orbital-portrait)|維持|人に触れると軌道が傾き、選んだ輪郭へ光が集まる。|
|179|[Outline Person Profile](../src/parts/avatars/outline-person-profile)|部分再設計|担当者の写真と名前を行頭に揃え、選択中の行を線で囲む。|
|180|[Outline User](../src/parts/avatars/outline-user-chip)|部分再設計|通話参加者を横長の小さなチップで選ぶ。|
|181|[Passport Chip](../src/parts/avatars/passport-chip)|全面再設計|搭乗券型の名札。切り取り線の右に座席順を印字する。|
|182|[Pearl Medallion](../src/parts/avatars/pearl-medallion)|部分再設計|貝殻のような細い同心の縁を重ね、選択時に一つの輪へ寄せる。|
|183|[Pebble Frame Profile](../src/parts/avatars/pebble-frame-profile)|部分再設計|丸い小石をひとりずつ異なる輪郭のくぼみにはめる。|
|184|[Plain Team Profile](../src/parts/avatars/plain-team-profile)|部分再設計|役割と氏名を一緒に読める簡素な横並び。|
|185|[Postmark Portrait](../src/parts/avatars/postmark-portrait)|全面再設計|丸い消印の周囲の破線が、選択に合わせて回る。|
|186|[Presence Chip](../src/parts/avatars/presence-profile)|部分再設計|在席表示を顔の右下に揃え、アイコンと文章を分ける。|
|187|[Rail Pass Profile](../src/parts/avatars/rail-pass-profile)|部分再設計|乗務証の左に通る一本の路線。今の担当にだけ駅の印を付ける。|
|188|[Ribbon Badge Profile](../src/parts/avatars/ribbon-badge-profile)|部分再設計|胸章の下端を山形にし、選択したリボンだけ長く垂らす。|
|189|[Ribbon Pass](../src/parts/avatars/ribbon-pass)|部分再設計|一枚ずつ横に延びる通行証。選択した帯だけ右の切り口が開く。|
|190|[Slotted Card Profile](../src/parts/avatars/slotted-card-profile)|部分再設計|横長の差込口に名札を留め、選択時は小窓を開く。|
|191|[Soft Contact Profile](../src/parts/avatars/soft-contact-profile)|部分再設計|連絡先を小さな角丸の写真で揃える。|
|192|[Square Profile](../src/parts/avatars/square-profile)|部分再設計|正方形の頭文字と氏名を直線的に並べる。|
|193|[Stacked Profiles](../src/parts/avatars/stacked-profiles)|維持|重ねた肖像を、触れると少しずつ開く。|
|194|[Staggered Portrait](../src/parts/avatars/staggered-portrait)|全面再設計|上下交互の名札。文字の位置を保ったまま両端に印を出す。|
|195|[Stitch Label Profile](../src/parts/avatars/stitch-label-profile)|部分再設計|刺繍枠を模した縫い目の中に役割と氏名を並べる。|
|196|[Stone Relief Profile](../src/parts/avatars/stone-relief-profile)|部分再設計|石版に名前を彫り込む。押した位置の陰影が浅く変わる。|
|197|[Tessellated](../src/parts/avatars/tessellated-portrait)|維持|六角形の肖像の周囲で、薄い多面体が向きを変える。|
|198|[Viewfinder Profile](../src/parts/avatars/viewfinder-profile)|全面再設計|四隅のピント枠が顔に寄り、今撮影する人を示す。|
|199|[Warm Author Profile](../src/parts/avatars/warm-author-profile)|全面再設計|著者の署名を左に、写真を右に添える。|

## 検証範囲

- Chromium の幅 720px と 320px で、各作品の初期状態と操作後の横幅を検査した。連続ページ移動、階層選択とフォーカス復帰、タグの選択解除・削除、アバターの選択と長い日本語名への更新を、該当する作品で確認した。
- 別途、操作可能な作品でマウスの進入・押下・解放・退出を試し、押下点と横幅を確認した。狭幅では実行中のアニメーションを 0.25 倍速にした。全遷移の目視評価や実機でのフレーム計測は含まない。
- Bead Track Pages、Branch Trail、Count Chip Tag、Letterhead Profile はタッチのエミュレーションも実施。実機の指操作、Firefox、Safari は未検証。
- TS・JS・TSX・JSX の各2構成で初期マークアップと依存を展開した CSS を照合した。実行は TS・TSX の original と JS・JSX の portable が対象。アバターは初回の幅検査と React の初期化直後の選択検査で問題があり、装飾と初期描画を修正し、React のイベント登録後に操作する条件で50点を再検査した。
