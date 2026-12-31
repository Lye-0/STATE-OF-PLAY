# スケルトン・タイムライン・進捗表示の点検記録

[代表例](flow-highlights.webp) ・ [読み込み後の50例](flow-loaded.webp)

比較画像は左が修正前、右が修正後。Chromium、各枠480px、縮小モーション、各作品の初期値で撮影した。用途に合わせて例文も変更した。読み込み後は同じ番号で追える。

## 見た目と操作の判断

- **静止時の読みやすさ**　時刻と本文の優先順位を用途で変えた。運行案内は数字を大きく左揃えに、文章中心の手帳では日付を余白に置いた。
- **触れる場所**　履歴の見出しは行全体を押せる。横送りのフィルムは次のコマを覗かせた。スケルトンや進捗の図形には押せそうな操作を足していない。
- **操作に対する反応**　月の欠けやログのカーソルは詳細の開閉に連動する。日時や処理状態は閲覧によって変化しない。本文は静止させ、対応環境では開閉領域の高さを補間する。
- **選ぶ理由**　同じ数値を読む場合も、短い同期は一行、登頂は高さ、読書は行数の感覚に結び付けた。既に固有の形が伝わっていた絞り羽根や折り尺は仕組みを残した。
- **継続利用**　見本の読み込み切替で高さが揺れないようにした。独自の子要素には高さを強制しない。割合不明は以前の目盛りを消す。100%は上限に達したときに限り、送信の成功を保証する意味は持たせない。

## 確認範囲

修正前は幅320pxと720pxのどちらでも、少なくとも47点のスケルトンで見本の切り替えに伴う2px以上の高さの変化を検出した。例えば幅720pxのBlueprint Wireは206pxから265pxに伸びた。変更後は50点すべてで両幅とも差が2px未満。利用側が差し込む任意の内容は、この計測に含めていない。

`npm run test:flow` は150点を幅720pxと320pxで取り付け、通常とCSSアニメーションの再生速度を1/4にしたフレームで寸法を検査する。表示の再切替、長い日本語、展開の反転、測定不能からの復帰を各用途に合わせて試す。履歴50点ではタッチの開閉と矢印・Home・End・Spaceを確認する。JS描画を含む全動作のスロー目視、実機や別ブラウザでの評価、長時間の性能測定は範囲外。

配布検査では各150点のTS・TSX・JS・JSXについてoriginalとportableのマークアップと展開したCSSを照合し、TSとTSXのoriginal、JSとJSXのportableを起動した。通常HTMLのスケルトン見本はJSのportableとTSのoriginalの全50点でボタンによる切替と復帰も確認した。個別の判定は各作品の造形と構成に対するもの。共通の状態処理と用途別の見本は全点に反映している。

## スケルトン

[50点の比較画像](flow-skeletons.webp)

|番号|作品|判定|設計上の判断|
|---|---|---|---|
|000|[Archive File Skeleton](../src/parts/skeletons/archive-file-skeleton)|維持|資料の背と本文を分けた構図を残し、活字の幅を短冊で表す|
|001|[Blueprint Draw](../src/parts/skeletons/blueprint-skeleton)|維持|格子に図面を描く動きが住宅の実測図と対応する|
|002|[Blueprint Wire Skeleton](../src/parts/skeletons/blueprint-wire-skeleton)|維持|大小の枠を残し、画面遷移を三場面の見本で提示|
|003|[Book Jacket Skeleton](../src/parts/skeletons/book-jacket-skeleton)|維持|見開きの背を残し、表紙には水面と月を配置|
|004|[Ceramic Card Skeleton](../src/parts/skeletons/ceramic-card-skeleton)|全面再設計|四角い写真欄をやめ、釉薬と器の輪郭で商品を予告|
|005|[Checkout Row Skeleton](../src/parts/skeletons/checkout-row-skeleton)|部分再設計|商品欄に明細と短い小計を添え、過大な下段を整理|
|006|[Column Copy Skeleton](../src/parts/skeletons/column-copy-skeleton)|維持|細長い写真枠に和紙の積層を合わせる|
|007|[Compact List Skeleton](../src/parts/skeletons/compact-list-skeleton)|全面再設計|一枚の大きな記事を差出人、件名、時刻の四行に再編|
|008|[Control Console Skeleton](../src/parts/skeletons/control-console-skeleton)|維持|横並びの小さな目盛りが音声出力の設定に合う|
|009|[Conversation Skeleton](../src/parts/skeletons/conversation-skeleton)|微調整|吹き出しの長さと左右の発話順を分ける|
|010|[Dashboard Slot Skeleton](../src/parts/skeletons/dashboard-slot-skeleton)|維持|三つの集計枠は残し、読み込み後は実数と前週比を区別|
|011|[Editorial Spread Skeleton](../src/parts/skeletons/editorial-spread-skeleton)|維持|大判写真と本文の左右構成を町の特集に生かす|
|012|[Editorial Type Skeleton](../src/parts/skeletons/editorial-type-skeleton)|全面再設計|見出しを二行に拡大し、本文だけを行頭から組み上げる|
|013|[Feature Grid Skeleton](../src/parts/skeletons/feature-grid-skeleton)|維持|三つの補助枠を製本の三工程に対応させる|
|014|[File Tree Skeleton](../src/parts/skeletons/file-tree-skeleton)|維持|字下げの違いでフォルダの深さを予告できる|
|015|[Folded Cover Skeleton](../src/parts/skeletons/folded-cover-skeleton)|維持|折りのある縦枠を夜間開園の小冊子に対応させる|
|016|[Folding Placeholder](../src/parts/skeletons/folding-skeleton)|維持|折りの陰影を残し、等高線と道を地図に見立てる|
|017|[Gallery Grid Skeleton](../src/parts/skeletons/gallery-grid-skeleton)|維持|三連の額と余白を残し、反復する光の輪を収める|
|018|[Glass Refraction](../src/parts/skeletons/glass-skeleton)|部分再設計|横長の写真に半透明の情報帯を重ねて高さを圧縮|
|019|[Isometric Load](../src/parts/skeletons/isometric-skeleton)|維持|立体的な面の分割を模型の三景につなぐ|
|020|[Letterpress Layout Skeleton](../src/parts/skeletons/letterpress-layout-skeleton)|維持|版面の太細は保ち、印刷の短文へ切り替える|
|021|[Glass Placeholder](../src/parts/skeletons/lgc-skeletons-lens)|部分再設計|汎用カードを円形の月と観測情報の二列へ変更|
|022|[Mist Skeleton](../src/parts/skeletons/lgc-skeletons-mist)|部分再設計|大きな写真を霧の横縞に換えて、一行の予報に圧縮|
|023|[List Cell Skeleton](../src/parts/skeletons/list-cell-skeleton)|部分再設計|角形の図をレコードの溝に変え、音源一件の高さへ|
|024|[List Column Skeleton](../src/parts/skeletons/list-column-skeleton)|維持|小見出しが連なるリズムを目次の行として利用|
|025|[Mosaic Placeholders](../src/parts/skeletons/mosaic-skeleton)|維持|大小の面が作る間を残し、砂紋の図版を並べる|
|026|[Navigation Bar Skeleton](../src/parts/skeletons/navigation-bar-skeleton)|維持|上部の四分割を案内先の順に読ませる|
|027|[Neutral Article Skeleton](../src/parts/skeletons/neutral-article-skeleton)|維持|装飾を控え、短い陶芸記事の段落に合わせる|
|028|[Open Grid Skeleton](../src/parts/skeletons/open-grid-skeleton)|維持|左の展示枠を舞台照明の光束に対応させる|
|029|[Photo Caption Skeleton](../src/parts/skeletons/photo-caption-skeleton)|維持|大きな写真の下に撮影地と時間の短い説明を置く|
|030|[Plain Content Skeleton](../src/parts/skeletons/plain-content-skeleton)|部分再設計|汎用の写真枠を外し、案内文の冒頭と段落で構成|
|031|[Portrait Column Skeleton](../src/parts/skeletons/portrait-column-skeleton)|維持|縦長の人物欄に顔と肩を簡略化した肖像を入れる|
|032|[Profile Skeleton](../src/parts/skeletons/profile-skeleton)|維持|一行で収まる人物紹介をイニシャルと所属で構成|
|033|[Pulse Skeleton](../src/parts/skeletons/pulse-skeleton)|全面再設計|発車標の信号のように高さの違う灯が順に明滅する|
|034|[Radar Sketch](../src/parts/skeletons/radar-skeleton)|維持|既存の走査円をそのまま降雨の観測面へつなぐ|
|035|[Receipt Column Skeleton](../src/parts/skeletons/receipt-column-skeleton)|微調整|受取票が極端に細くなる問題を直し、合計を中央に置く|
|036|[Ribbon Heading Skeleton](../src/parts/skeletons/ribbon-heading-skeleton)|維持|帯見出しと市のポスターを同じ暖色で対応させる|
|037|[Scanner Skeleton](../src/parts/skeletons/scanner-skeleton)|全面再設計|一般的な光の帯を、送り穴のあるネガを横切る露光線へ変更|
|038|[Schedule Grid Skeleton](../src/parts/skeletons/schedule-grid-skeleton)|維持|曜日の列を残し、週間予定を簡潔に表示|
|039|[Shimmer Skeleton](../src/parts/skeletons/shimmer-skeleton)|部分再設計|光の移動を川面に限定し見出しを静かに保つ|
|040|[Soft Preview Skeleton](../src/parts/skeletons/soft-preview-skeleton)|全面再設計|栞の切れ込みを残して保存記事の行に圧縮|
|041|[Stitched Page Skeleton](../src/parts/skeletons/stitched-page-skeleton)|維持|糸の綴じ目と冊子の背を合わせる|
|042|[Stone Mosaic Skeleton](../src/parts/skeletons/stone-mosaic-skeleton)|維持|石板の三分割を石材の比較見本に利用|
|043|[Table Skeleton](../src/parts/skeletons/table-skeleton)|維持|列頭をそろえた配置を在庫数の読み取りに利用|
|044|[Text Skeleton](../src/parts/skeletons/text-skeleton)|維持|短い詩に必要な行間を確保し、画像欄は設けない|
|045|[Thread Skeleton](../src/parts/skeletons/thread-skeleton)|部分再設計|織り地を左へ寄せ、動く糸と固定の記録欄を分離|
|046|[Tidal Placeholder](../src/parts/skeletons/tide-skeleton)|部分再設計|水面を下端に置き、上部の時刻と高さを独立|
|047|[Warm Card Skeleton](../src/parts/skeletons/warm-card-skeleton)|維持|手紙の見出しの下に旅先の風景を入れる|
|048|[Window Grid Skeleton](../src/parts/skeletons/window-grid-skeleton)|維持|四枚の窓を季節ごとの四つの色面につなぐ|
|049|[Wireframe Ghost](../src/parts/skeletons/wireframe-skeleton)|全面再設計|傾いた全体枠を、四隅と寸法線のある展示室の展開図へ変更|

## タイムライン

[50点の比較画像](flow-timelines.webp)

|番号|作品|判定|設計上の判断|
|---|---|---|---|
|050|[Activity Feed](../src/parts/timelines/activity-timeline)|維持|共同編集の出来事を優先し時刻は脇に残す|
|051|[Archive Spine Timeline](../src/parts/timelines/archive-spine-timeline)|維持|資料の背に沿った索引を写真の照合順として読む|
|052|[Basic Timeline](../src/parts/timelines/basic-timeline)|維持|配送の節目が明瞭な基本の縦線を維持|
|053|[Revision Lines](../src/parts/timelines/blueprint-history)|維持|設計図の方眼と実測から提出までの流れが合う|
|054|[Blueprint Route Timeline](../src/parts/timelines/blueprint-route-timeline)|維持|直角の経路線を配線工事の接続順に利用|
|055|[Book Ribbon Timeline](../src/parts/timelines/book-ribbon-timeline)|維持|日付の栞を読書の章と対応させる|
|056|[Card Timeline](../src/parts/timelines/card-timeline)|維持|撮影準備の各担当が一件ずつ読めるカードを残す|
|057|[Chapter Ribbon History](../src/parts/timelines/chapter-ribbon-history)|維持|小説の章題と日付を二つの軸に分ける|
|058|[Chronicle](../src/parts/timelines/chronicle-timeline)|維持|町の記憶を読むため日付の大きな活字を維持|
|059|[Clear Process Timeline](../src/parts/timelines/clear-process-timeline)|維持|申請の順番と受付日を併記できる構成を保持|
|060|[Compact Log Timeline](../src/parts/timelines/compact-log-timeline)|微調整|認証の短い時刻が折れないよう字幅を確認|
|061|[Compact Timeline](../src/parts/timelines/compact-timeline)|部分再設計|時間と字幕を整列し、展開した行の下に再生線を引く|
|062|[Console Log Timeline](../src/parts/timelines/console-log-timeline)|全面再設計|時刻を右端へ分離し、展開でカーソルが横線に変化|
|063|[Dialmark History](../src/parts/timelines/dialmark-history)|全面再設計|丸い日付札から月相に変更し、開くと月が満ちる|
|064|[Document Trail](../src/parts/timelines/document-timeline)|維持|紙の折り目を文書の回覧に活用|
|065|[Etched Ledger History](../src/parts/timelines/etched-ledger-history)|維持|修理記録の進行箇所を縦の刻線で読ませる|
|066|[Contact History](../src/parts/timelines/film-history)|全面再設計|縦長の履歴をフィルムの横送りに変更し、カット単位で詳細を読む|
|067|[Folded Memory Timeline](../src/parts/timelines/folded-memory-timeline)|維持|折り紙状の区切りを旅の記録の単位にする|
|068|[Folding Map History](../src/parts/timelines/folding-map-history)|維持|右端の折れを歩く順序の目印に残す|
|069|[Gallery Route History](../src/parts/timelines/gallery-route-history)|維持|展示室ごとの色面と項目の間を維持|
|070|[Hinged Record History](../src/parts/timelines/hinged-record-history)|維持|蝶番が開く表現を仮組みの工程に対応|
|071|[Index History](../src/parts/timelines/index-history)|維持|研究項目のタブを棚の見出しとして利用|
|072|[Index Tab Timeline](../src/parts/timelines/index-tab-timeline)|維持|日付のタブを議事録の索引に使う|
|073|[Ledger Event Timeline](../src/parts/timelines/ledger-event-timeline)|維持|伝票の欄に沿って入金の照合状況を読む|
|074|[Ledger Notes](../src/parts/timelines/ledger-timeline)|全面再設計|二重罫の帳面を組み、開いたときのみ通し番号を出す|
|075|[Letterpress History Timeline](../src/parts/timelines/letterpress-history-timeline)|維持|行頭の活字を印刷の作業区分に対応|
|076|[Lens Timeline](../src/parts/timelines/lgc-timelines-lens)|維持|丸い音響パネルと収録時刻の並びを保持|
|077|[Mist Timeline](../src/parts/timelines/lgc-timelines-mist)|維持|予約ごとの小さな角丸面を保持|
|078|[Loop History Timeline](../src/parts/timelines/loop-history-timeline)|維持|周回の経路に記録時刻を添える|
|079|[Margin Index History](../src/parts/timelines/margin-index-history)|微調整|番号と欄外の日付が校正順の手掛かりになる|
|080|[Margin Note Timeline](../src/parts/timelines/margin-note-timeline)|維持|余白の小さな記録を画材の試作メモに使う|
|081|[Marker Block History](../src/parts/timelines/marker-block-history)|維持|強調ブロックの位置で公開準備の現在地を追える|
|082|[Open Plinth Timeline](../src/parts/timelines/open-plinth-timeline)|維持|展示台を思わせる水平線で彫刻ごとの工程を分ける|
|083|[Orbital History](../src/parts/timelines/orbital-history)|維持|軌道上の点と受信の順序を対応|
|084|[Paper Timeline](../src/parts/timelines/paper-timeline)|部分再設計|日付と発送状態を封筒の両端へ配置|
|085|[Plain Activity Timeline](../src/parts/timelines/plain-activity-timeline)|維持|作業の更新を装飾の少ない行として読む|
|086|[Promenade History](../src/parts/timelines/promenade-history)|維持|散策地点を横に辿り、次のカードを一部見せる|
|087|[Pulse History](../src/parts/timelines/pulse-history)|維持|動く脈の位置で監視中の事象を識別|
|088|[Railway Log Timeline](../src/parts/timelines/railway-log-timeline)|全面再設計|駅名の左に時刻と二重の停車標を並べ、展開で標を拡大|
|089|[Recessed Record Timeline](../src/parts/timelines/recessed-record-timeline)|維持|凹んだ記録欄を修復工程の区分として維持|
|090|[Rising Date History](../src/parts/timelines/rising-date-history)|全面再設計|段差を登る経路に時刻を置き、開くと足場が伸びる|
|091|[Shelved History](../src/parts/timelines/shelved-history)|維持|書架のような区切りを本の移動に利用|
|092|[Shoreline History](../src/parts/timelines/shoreline-history)|維持|岸線の曲折を潮の満ち引きに対応|
|093|[Soft Story Timeline](../src/parts/timelines/soft-story-timeline)|部分再設計|日付の左右を交互に変え、写真集の見開きを表現|
|094|[Stitched History Timeline](../src/parts/timelines/stitched-history-timeline)|維持|綴じた縫い目が仕立ての工程をつなぐ|
|095|[Stone Milestone Timeline](../src/parts/timelines/stone-milestone-timeline)|維持|石材の刻印を工事日と対応|
|096|[Strata](../src/parts/timelines/strata-timeline)|維持|地層の重なりと調査順を対応|
|097|[Summary Row History](../src/parts/timelines/summary-row-history)|微調整|承認前の要点を一行で拾える密度を保持|
|098|[Switchyard](../src/parts/timelines/switchyard-timeline)|維持|分岐線を貨車の進行順と組み合わせる|
|099|[Warm Journal Timeline](../src/parts/timelines/warm-journal-timeline)|全面再設計|縦の余白線と本文の横罫で焙煎手帳を組む|

## 進捗表示

[50点の比較画像](flow-progress.webp)

|番号|作品|判定|設計上の判断|
|---|---|---|---|
|100|[Aperture Progress](../src/parts/progress/aperture-progress)|部分再設計|絞り羽根の形を主役にして、割合と状態を光軸の下にまとめる|
|101|[Aurora Progress](../src/parts/progress/aurora-progress)|部分再設計|光の流れと大きな割合を上下に合わせ、二重の線を整理|
|102|[Blueprint Progress](../src/parts/progress/blueprint-progress)|部分再設計|目盛りと数値を製図の枠内外に分ける|
|103|[Book Spine Progress](../src/parts/progress/book-spine-progress)|維持|ページの厚みが増す仕組みは製本の量を直感的に示せる|
|104|[Botanical Progress](../src/parts/progress/botanical-progress)|部分再設計|葉の枚数と値の間に余白を取り、活字を斜体に|
|105|[Caption Band Progress](../src/parts/progress/caption-band-progress)|維持|巻いた帯の中央は字幕の進行を読む位置として安定する|
|106|[Ceramic Progress](../src/parts/progress/ceramic-progress)|維持|釉薬の環が埋まる造形は温度の上昇と相性が良い|
|107|[Channel Fill Progress](../src/parts/progress/channel-fill-progress)|維持|管の断面と充填端が同じ視線上にあるため維持|
|108|[Clockface Progress](../src/parts/progress/clockface-progress)|維持|扇形を時計の経過として読み、残りの区間を確認する|
|109|[Compact Progress](../src/parts/progress/compact-progress)|全面再設計|大きな枠の中の細線を、一列の同期信号へ変更|
|110|[Compact Transfer Progress](../src/parts/progress/compact-transfer-progress)|部分再設計|転送の先端点と終点の位置をそろえる|
|111|[Contour Progress](../src/parts/progress/contour-progress)|部分再設計|等高線と数値を横に置き、輪郭を縦に圧縮しない|
|112|[Copper Progress](../src/parts/progress/copper-progress)|維持|銅の切断面が値の終点になるため維持|
|113|[Crescent Meter](../src/parts/progress/crescent-meter)|維持|不完全な円周が残りを示し、横の数値が補う|
|114|[Double Orbit Progress](../src/parts/progress/double-orbit-progress)|維持|往復の折り返しが一筆の軌道に対応する|
|115|[Essential Progress](../src/parts/progress/essential-progress)|部分再設計|送信量の横に完了時だけチェックが入る位置を確保|
|116|[Folding Ruler Progress](../src/parts/progress/folding-ruler-progress)|維持|折り尺が開く機構と生地の裁断を対応させる|
|117|[Folio Progress](../src/parts/progress/folio-progress)|維持|折ったページが順に立ち上がる固有の動きを維持|
|118|[Ladder Progress](../src/parts/progress/ladder-progress)|全面再設計|横棒を縦の足場に変え、山の重なりで高度を表現|
|119|[Meniscus Progress](../src/parts/progress/lgc-progress-lens)|維持|透明な細線の内側に取込量を収める|
|120|[Mist Progress](../src/parts/progress/lgc-progress-mist)|部分再設計|同じ細線を避け、曇りガラスに同期の短い刻みを並べる|
|121|[Linear Radar Progress](../src/parts/progress/linear-radar-progress)|維持|走査線の位置と方眼の対応が明快なため維持|
|122|[Mercury Progress](../src/parts/progress/mercury-progress)|維持|金属板が順に傾く構成で鋳造量を示す|
|123|[Nixie Progress](../src/parts/progress/nixie-progress)|部分再設計|発光する目盛りの下に等幅の数値をまとめる|
|124|[Obsidian Progress](../src/parts/progress/obsidian-progress)|部分再設計|黒い切子面の下で割合を先に読む配置へ|
|125|[Odometer Progress](../src/parts/progress/odometer-progress)|維持|走行距離の窓と補助目盛りが連動する構成を維持|
|126|[Orbital Mark Progress](../src/parts/progress/orbital-mark-progress)|維持|衛星のような終点で周回の残りを示す|
|127|[Outline Progress](../src/parts/progress/outline-progress)|全面再設計|丸い計器から段落の行を上から満たす読書表示へ変更|
|128|[Paired Scale Progress](../src/parts/progress/paired-scale-progress)|維持|並行する目盛りと基準線を精度の読み取りに残す|
|129|[Plain Task Progress](../src/parts/progress/plain-task-progress)|部分再設計|工程の上に原稿の確認率を右揃えで置く|
|130|[Prism Progress](../src/parts/progress/prism-progress)|部分再設計|結晶の稜線が主役になるよう、下部は短い縦線に限定|
|131|[Quadrant Progress](../src/parts/progress/quadrant-progress)|維持|四分円の区切りを期間の割合に対応|
|132|[Quiet Step Progress](../src/parts/progress/quiet-step-progress)|微調整|短い区切りを導入作業の目安に残す|
|133|[Relay Progress](../src/parts/progress/relay-progress)|維持|接点が順に切り替わる機構で接続率を読む|
|134|[Reservoir Progress](../src/parts/progress/reservoir-progress)|維持|液面と容器の空きが同時に見える長所を残す|
|135|[Ribbon End Progress](../src/parts/progress/ribbon-end-progress)|維持|終端の切れ込みは目標位置を示す目印に残す|
|136|[Segmented Ruler Progress](../src/parts/progress/segmented-ruler-progress)|維持|目盛りを畳む立体感を測定に対応|
|137|[Small Ring Progress](../src/parts/progress/small-ring-progress)|維持|小さな円を受講状況の短い行に添える|
|138|[Soft Goal Progress](../src/parts/progress/soft-goal-progress)|全面再設計|水平の一本線を七つの窓に分けて一週間の目標に対応|
|139|[Soft Progress](../src/parts/progress/soft-progress)|全面再設計|横長の箱を中央に割合を置く環に変更|
|140|[Split Summary Progress](../src/parts/progress/split-summary-progress)|維持|数値と線が一行で読める書き出し欄を維持|
|141|[Spool Dial Progress](../src/parts/progress/spool-dial-progress)|維持|巻き糸の長さを二重の円で見せる工夫を残す|
|142|[Stitched Meter Progress](../src/parts/progress/stitched-meter-progress)|維持|縫い目のつながりを実際の刺繍の進みに対応|
|143|[Tension Progress](../src/parts/progress/tension-progress)|部分再設計|二本の弦の上に調整量と連動する駒を置く|
|144|[Terraced Progress](../src/parts/progress/terraced-progress)|維持|段差をそのまま施工の進み具合に対応|
|145|[Tide Progress](../src/parts/progress/tide-progress)|部分再設計|水面を残して下の重複する線を除く|
|146|[Transit Progress](../src/parts/progress/transit-progress)|部分再設計|下部の目盛りを区間別に分割して通過位置を追う|
|147|[Velvet Progress](../src/parts/progress/velvet-progress)|維持|布が畝になる固有の動きで織りの進みを示す|
|148|[Vertical Survey Progress](../src/parts/progress/vertical-survey-progress)|維持|深さに対応する縦の測量軸の向きを維持|
|149|[Warm Reading Progress](../src/parts/progress/warm-reading-progress)|維持|章の読了率を本文に挟みやすい細線に保つ|
