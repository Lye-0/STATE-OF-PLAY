# 配色以外で選べるか

前回の `18b6dcfa7` では小型化に使った三列キー、二列の行、左表紙と右目次が繰り返されていた。並べると、説明文で違いを述べても操作の順番と構図が同じだった。そこで今回は同じ操作を持つ例同士を白黒で比較した。

| 対象 | 全件の白黒比較 | 変更した作品の左が旧版、右が新版 |
|---|---|---|
|ナビゲーション|[50点](mono-navigation.webp)|[25点](routes-revision.webp)|
|アクションメニュー|[51点](mono-actions.webp)|[40点](actions-revision.webp) ・ [新版の起動面](action-triggers.webp)|

比較画像は Chromium、親幅476px、縮小モーションで取得。番号は前回の比較資料と共通。寸法を揃えるため各画像は枠に収まるよう縮小している。旧版側は旧CSSを同じ検査環境に読み込んだもの。操作面の比較用に旧版側には元の文書名を使用。新版の40点は文書名と説明も用途別に変更した。展示の配色を変えても残る特徴を探すための資料。

## 使い分けと制約

- 004 は見開き、008 は上に章を示す二段の目次、017 は横に通した段組み、048 は縦の背と番号の列に分けた。
- 102 の工具列に対して、105 は押し込む二つのキー、109 は指した操作を読む大見出し、119 は記号を拡大する窓、147 は状態が残る二つのスイッチを中心にした。
- 専用の領域に七つの操作を割り当てる作品では、長い文言、狭い画面、階層移動、項目数の変更で通常の一覧に戻す。操作数や表示幅によっては一覧同士が近く見える。標準のリストやハンバーガー型の入口にも意図的に共通点を残した。

## 確認範囲

Chromium で全101点を起動。幅850・320pxで選択、長い日本語の対象名やブランド名、途中での再操作を確認した。タッチのエミュレーション、押下中の離脱、非同期失敗・キャンセルと再試行は別に検査した。通常速度と一部の低速再生を使用。静止画の比較と自動検査を組み合わせており、全点の全フレームを目視したものではない。

出力は Vanilla TS / JS、React TSX / JSX の original・portable を幅320pxで起動し基本操作を検査。その後、変更したメニュー40点は幅850pxで8形式を検査。103 はアニメーションのため一文字ずつ span で囲むので、矩形の個数による検出を実際の文字の高さと位置で再確認した。ナビゲーションの子メニューは 008、017、025、034、038、048 の6点を幅1040・390pxで重点検査した。実機と他のブラウザは未確認。


## ナビゲーション

|番号|パーツ|判断|見せ方・選ぶ理由|
|---|---|---|---|
|000|[arc-dock](../src/parts/navigation/arc-dock/)|維持|曲線上の距離と浮き上がりで現在地を示すため、円い台座を等間隔に置く Product Dock と区別できる。|
|001|[arched-route-navigation](../src/parts/navigation/arched-route-navigation/)|維持|扉のような縦長アーチと番号で行き先を読む構図を残した。|
|002|[axis-rail-nav](../src/parts/navigation/axis-rail-nav/)|維持|一本の縦軸を共有し、選択した階層だけが横へ伸びる。|
|003|[blueprint-dock-navigation](../src/parts/navigation/blueprint-dock-navigation/)|構成変更|方眼の設計図に行き先を刻む。各座標に重ねた照準の角が、選ぶと一つの枠に閉じる。|
|004|[book-jacket-navigation](../src/parts/navigation/book-jacket-navigation/)|維持|章番号の入った表紙と目次を並べる原型をこの作品に残した。|
|005|[cantoned-navigation](../src/parts/navigation/cantoned-navigation/)|維持|角を合わせる細い罫線で、四つの行き先を面で塗らずに区切れる。|
|006|[caption-rail-navigation](../src/parts/navigation/caption-rail-navigation/)|維持|見出しと脚注を別の高さで読める整列を優先した。|
|007|[ceramic-dock-navigation](../src/parts/navigation/ceramic-dock-navigation/)|部分変更|陶器の楕円のくぼみに行き先を一つずつ収める。選択すると釉薬の内側に光がたまる。|
|008|[chapter-spine-navigation](../src/parts/navigation/chapter-spine-navigation/)|構成変更|章名と番号を黒い背表紙にまとめる。行き先はその下で左右二列に開き、現在の章の端だけが明るくなる。|
|009|[clear-line-navigation](../src/parts/navigation/clear-line-navigation/)|維持|罫線に沿って行を選ぶ一覧として、番号を優先する索引と用途を分けた。|
|010|[compact-navigation](../src/parts/navigation/compact-navigation/)|部分変更|小さなワークスペース用の文字ナビ。現在地の下に短い印を付け、横一列で素早く行き来できる。|
|011|[compact-tool-navigation](../src/parts/navigation/compact-tool-navigation/)|構成変更|一枚のツール板に四つのアイコンを立てる。各アイコンの下に操作名を揃える。|
|012|[compartment-navigation](../src/parts/navigation/compartment-navigation/)|構成変更|細い格子の中を蛍光色の小窓が移動する。現在の区画番号を左の小さな計器に映す。|
|013|[contour-navigation](../src/parts/navigation/contour-navigation/)|部分変更|左側の軌道をたどる小さな輪。項目を階段状にずらし、左端のカーブで視線を導く。|
|014|[corner-flag-navigation](../src/parts/navigation/corner-flag-navigation/)|維持|小さな旗により各区画の始点を見つけられる。|
|015|[essential-header](../src/parts/navigation/essential-header/)|構成変更|左にワークスペース名をまとめ、右に二段の行き先を置く。現在地は名前の下で読める。|
|016|[folded-index-navigation](../src/parts/navigation/folded-index-navigation/)|部分変更|折り目を背に上下へ開いた目次。片側に番号を残し、項目名を中央の折り目に寄せる。|
|017|[folio-column-navigation](../src/parts/navigation/folio-column-navigation/)|構成変更|新聞の段組みを四列の目次に。選択した見出しを欄外に大きく再掲し、同じ段に細い二重罫を残す。|
|018|[glass-horizon-nav](../src/parts/navigation/glass-horizon-nav/)|部分変更|水平線の上に現在地が浮かぶ。光の水平線は押した先の幅だけ明るくなる。|
|019|[ledger-index-navigation](../src/parts/navigation/ledger-index-navigation/)|維持|左右にずらした活字の二段組みを残し、近かった Route Cadence を縦一列に移した。|
|020|[letterhead-navigation](../src/parts/navigation/letterhead-navigation/)|維持|現在地を一番大きな見出しにするレターヘッドを残した。|
|021|[lgc-navigation-lens](../src/parts/navigation/lgc-navigation-lens/)|維持|一列を走るレンズの距離を確保。Mist は二列に変更した。|
|022|[lgc-navigation-mist](../src/parts/navigation/lgc-navigation-mist/)|構成変更|ガラスの下端に現在地を残し、二列の行き先を指で選べる広さに分ける。|
|023|[light-sidebar](../src/parts/navigation/light-sidebar/)|部分変更|チームの現在地を上部に掲げ、右揃えの小さな件数と説明を縦に追えるサイドバー。|
|024|[mobile-navigation](../src/parts/navigation/mobile-navigation/)|維持|狭い画面でタイトルと開閉だけに集中できる小さな入口を維持。|
|025|[mosaic-navigation](../src/parts/navigation/mosaic-navigation/)|構成変更|大小のタイルを一つのモザイクに組む。左に主経路を据え、右の短い経路が縦に並ぶ。|
|026|[open-bracket-navigation](../src/parts/navigation/open-bracket-navigation/)|維持|文字を囲む括弧の開き具合で選択の前後を区別できる。|
|027|[orbital-dock](../src/parts/navigation/orbital-dock/)|維持|中心を空けた軌道と四方の操作位置が他と重複しない。|
|028|[paper-index-nav](../src/parts/navigation/paper-index-nav/)|部分変更|紙の索引に大きな題字と引き出し番号を付ける。選んだ行の番号だけが濃い活字に切り替わる。|
|029|[pill-navigation](../src/parts/navigation/pill-navigation/)|維持|独立した丸いラベルが外枠なしで使える。|
|030|[plain-workspace-navigation](../src/parts/navigation/plain-workspace-navigation/)|部分変更|文書タブのように作業先を並べ、現在のタブだけを下の作業面と一続きにする。|
|031|[portal-header](../src/parts/navigation/portal-header/)|維持|大きな題字と丸い入口に絞った扉の構図を残した。|
|032|[product-dock](../src/parts/navigation/product-dock/)|部分変更|中央にブランドを据え、行き先のアイコンを円い台座に置く。選んだ台座だけが高く浮く。|
|033|[rail-dock-navigation](../src/parts/navigation/rail-dock-navigation/)|維持|左端の経路と停留点の連続性が各行の関係を示す。|
|034|[receipt-index-navigation](../src/parts/navigation/receipt-index-navigation/)|構成変更|縦に並ぶ番号に合わせて視線を下ろす。選択中の番号がレシートの切り取り線から反転して浮く。|
|035|[ribbon-header](../src/parts/navigation/ribbon-header/)|部分変更|折り重なる帯で行き先を順に結ぶ。行き先に触れると次の折り目まで光が広がる。|
|036|[ribbon-top-navigation](../src/parts/navigation/ribbon-top-navigation/)|部分変更|旗のように切れ込んだ帯で現在地を示す。行き先の下に伸びる線と帯の端が同じ側を向く。|
|037|[scored-route-navigation](../src/parts/navigation/scored-route-navigation/)|維持|高さの違う面と陰影で移動先を示す。番号や罫線に頼らない。|
|038|[sill-dock-navigation](../src/parts/navigation/sill-dock-navigation/)|構成変更|凹んだ溝の中で一つのキーが浮き上がる。左に小さなシンボル、右に行き先を添える。|
|039|[simple-sidebar](../src/parts/navigation/simple-sidebar/)|部分変更|細幅の道具棚。アイコンと一行の行き先だけを並べ、余分な説明を省く。|
|040|[soft-section-navigation](../src/parts/navigation/soft-section-navigation/)|維持|細い境界を持つ独立した短いセクションを並べられる。|
|041|[split-gate-nav](../src/parts/navigation/split-gate-nav/)|維持|左右に開く入口の機構を維持。閉じた状態は Mobile と近い。|
|042|[station-board-navigation](../src/parts/navigation/station-board-navigation/)|維持|番線のような番号と行き先が同じ行に収まる。|
|043|[stitched-map-navigation](../src/parts/navigation/stitched-map-navigation/)|維持|中央で二方向に分かれてから合流する経路は単列の索引と役割が異なる。|
|044|[stone-terrace-navigation](../src/parts/navigation/stone-terrace-navigation/)|部分変更|行き先を階段状の四つの石に刻む。選んだ石の底だけに光の層が現れる。|
|045|[switchplate-navigation](../src/parts/navigation/switchplate-navigation/)|部分変更|横一列の接点を一本の配線で結ぶ。押した接点の周囲にリングが広がり、次の接点へ通電する。|
|046|[terminal-routes](../src/parts/navigation/terminal-routes/)|維持|端末の入力位置を示すプロンプトで現在地が分かる。|
|047|[underline-navigation](../src/parts/navigation/underline-navigation/)|維持|最小限の下線でリンクの位置を残せる。|
|048|[vertical-register-navigation](../src/parts/navigation/vertical-register-navigation/)|構成変更|縦書きの背にブランドを通し、通し番号と行き先を一行ずつ揃える。現在の番号に黒い活字の印を置く。|
|049|[warm-editorial-navigation](../src/parts/navigation/warm-editorial-navigation/)|維持|順序付きの二列の見出しを、説明を伴う段組みから区別した。|

## アクションメニュー

|番号|パーツ|判断|見せ方・選ぶ理由|
|---|---|---|---|
|100|[arc-bloom-context](../src/parts/contextmenus/arc-bloom-context/)|維持|押した点の周囲に扇状に広がり、画面端で向きを変える。|
|101|[arc-label-context](../src/parts/contextmenus/arc-label-context/)|部分変更|指先に沿う弓形の索引。中央に向かって字下げが深くなり、選ぶと小さな印が手前に戻る。|
|102|[blueprint-file-context](../src/parts/contextmenus/blueprint-file-context/)|維持|三つの工具と二つの設定を上下で読む構成をこの作品に残した。|
|103|[bookplate-tools-context](../src/parts/contextmenus/bookplate-tools-context/)|構成変更|蔵書票のように主操作を左の大きな扉に置く。隣の小さな索引に複製と移動を並べる。|
|104|[ceramic-file-context](../src/parts/contextmenus/ceramic-file-context/)|維持|同じ重みの操作を二列で追い、最後の長い説明だけを横に通す。|
|105|[chamfer-tool-context](../src/parts/contextmenus/chamfer-tool-context/)|構成変更|面取りした二つのキーを上段に据え、移動先は横長のバーで開く。押し込むとキーの厚みが消える。|
|106|[clear-action-context](../src/parts/contextmenus/clear-action-context/)|構成変更|よく使う二つの操作を上段にまとめ、設定のチェックを右端で読み揃える。|
|107|[compact-context](../src/parts/contextmenus/compact-context/)|維持|説明や見出しを増やさず、最小幅のリストとして使える。|
|108|[compact-row-context](../src/parts/contextmenus/compact-row-context/)|構成変更|操作名を先頭に揃え、キーと状態だけを右に残した短い二列の文書ツール。|
|109|[crosshair-action-context](../src/parts/contextmenus/crosshair-action-context/)|構成変更|指している操作名を大きな活字で先読みする。上下キーでも照準と見出しが切り替わる。|
|110|[cut-corner-context](../src/parts/contextmenus/cut-corner-context/)|構成変更|角を切った表札に文書名を掲げる。小さな操作キー三つを左に積み、設定を右側で読む。|
|111|[double-sill-context](../src/parts/contextmenus/double-sill-context/)|構成変更|左右の扉を二段の取っ手で開く。下の切り替えは横長の独立した行で状態を読む。|
|112|[essential-context](../src/parts/contextmenus/essential-context/)|維持|キーとアイコンを揃えた標準の一列を維持。|
|113|[explained-action-context](../src/parts/contextmenus/explained-action-context/)|構成変更|説明付きの項目に余白を譲り、上の欄で実行直前の操作を確認する。|
|114|[facet-context](../src/parts/contextmenus/facet-context/)|構成変更|小さなレンズを四隅に配置し、移動操作を右側の縦長の面に通す。焦点の合った面の内縁が光る。|
|115|[file-jacket-context](../src/parts/contextmenus/file-jacket-context/)|構成変更|ファイルの見出しを上端のタブに収める。紙の小口に沿って下の二つの設定を開く。|
|116|[fold-context](../src/parts/contextmenus/fold-context/)|構成変更|封筒のように折った紙面を三段に重ねる。開くと複製を上端の二つの角に置く。|
|117|[folded-label-context](../src/parts/contextmenus/folded-label-context/)|構成変更|二枚の値札を中央の切り替え面でつなぐ。右端の折り返しが選択に応じてめくれる。|
|118|[folding-dossier-context](../src/parts/contextmenus/folding-dossier-context/)|構成変更|書類の見開きを開く。左の長い背に主操作、右に四つの指示、下端に管理操作を集める。|
|119|[groove-action-context](../src/parts/contextmenus/groove-action-context/)|構成変更|横一列のキーを小さな操作盤に収めた。カーソルのあるキーの記号を計器窓へ拡大する。|
|120|[hanger-action-context](../src/parts/contextmenus/hanger-action-context/)|構成変更|長短の違う三枚の札を吊るす。移動先の札を右に残し、二つの状態を下に揃える。|
|121|[hinge-context](../src/parts/contextmenus/hinge-context/)|構成変更|上下二枚の金属板を中央でつなぎ、左下の留め具でピンを切り替える。|
|122|[index-pocket-context](../src/parts/contextmenus/index-pocket-context/)|構成変更|ポケットの口から操作名を一つずつ引き出す。上の細い窓にフォーカスした操作とキーを並べる。|
|123|[ink-context](../src/parts/contextmenus/ink-context/)|部分変更|墨の濃淡と文字の大小でたどる縦の索引。現在の操作の横に余白が開く。|
|124|[inspection-card-context](../src/parts/contextmenus/inspection-card-context/)|維持|カードを横に送って操作を比較できる。縦のリストと動かす方向が異なる。|
|125|[ledger-spur-context](../src/parts/contextmenus/ledger-spur-context/)|維持|絞り込みで分割面から一覧へ移るため、検索を中心に使える。|
|126|[ledger-tools-context](../src/parts/contextmenus/ledger-tools-context/)|部分変更|操作の通し番号を台帳の左欄に置く。選択行の番号を反転し、右欄のキーと対応させる。|
|127|[lgc-contextmenus-lens](../src/parts/contextmenus/lgc-contextmenus-lens/)|維持|一枚のレンズが行を移る。Mist は上段に二つのキーを並べる構成に変更。|
|128|[lgc-contextmenus-mist](../src/parts/contextmenus/lgc-contextmenus-mist/)|構成変更|霧ガラスを上下に区切り、よく使う操作を二列に、設定を横長の行にまとめる。|
|129|[open-corner-context](../src/parts/contextmenus/open-corner-context/)|構成変更|四隅に小さな道具を置き、中央の細い光の枠で移動先を捉える。|
|130|[orbit-context](../src/parts/contextmenus/orbit-context/)|維持|中心の対象を動かさず周囲の操作を直接選べる。|
|131|[outline-context](../src/parts/contextmenus/outline-context/)|構成変更|一つの枠で設定を囲む。操作名の左側にあるチェック欄をまとめて見渡せる。|
|132|[paper-context](../src/parts/contextmenus/paper-context/)|構成変更|紙のページのように操作を二列に割り付け、管理者向けの説明だけは両列に通す。|
|133|[petal-context](../src/parts/contextmenus/petal-context/)|構成変更|上に二枚、下に三枚の花弁を合わせる。上の二枚は内側に、下の三枚は外側に丸く開く。|
|134|[petrol-label-context](../src/parts/contextmenus/petrol-label-context/)|構成変更|左側の主キーから右の補助キーに視線を送る。下の細い信号帯でオンとオフを見分ける。|
|135|[plain-document-context](../src/parts/contextmenus/plain-document-context/)|維持|文書向けの白い一列。Essential と近いが、装飾を控えた標準の組み込み例として残した。|
|136|[rail-brace-context](../src/parts/contextmenus/rail-brace-context/)|構成変更|スコープの左端に短い括弧を立て、右側の縦長の案内窓へ移動先の操作を集める。|
|137|[rail-clamp-context](../src/parts/contextmenus/rail-clamp-context/)|構成変更|締め具の両端に主操作と削除を分けた。指を移すと対象の行の両端が同時に締まる。|
|138|[rail-context](../src/parts/contextmenus/rail-context/)|維持|ダイヤルを回して順に選ぶ。Orbit の直接選択とは操作が異なる。|
|139|[receipt-file-context](../src/parts/contextmenus/receipt-file-context/)|部分変更|細いレシートに対象名を中央揃えで印字し、管理操作をミシン目の下に分ける。|
|140|[ribbon-file-context](../src/parts/contextmenus/ribbon-file-context/)|構成変更|リボン状の長い主操作を上下から短い二組で挟む。右へ進む操作だけ端に切り込みを入れた。|
|141|[shortcut-rail-context](../src/parts/contextmenus/shortcut-rail-context/)|部分変更|ショートカットを左のキー列に固定する。実行する前にキーと操作名を一組で覚えられる。|
|142|[slip-context](../src/parts/contextmenus/slip-context/)|部分変更|伝票の縦帯に対象名を残し、右側で操作を選ぶ。注目した行に短い見出し線が入る。|
|143|[slipcase-context](../src/parts/contextmenus/slipcase-context/)|構成変更|一枚の表紙から二つの操作がのぞく。上端の窓で選択中の操作を読み、下の管理操作と区別する。|
|144|[soft-resource-context](../src/parts/contextmenus/soft-resource-context/)|構成変更|状態を上下の独立した行で確認し、よく使う三つの操作は親指で届くタイルにまとめる。|
|145|[stepped-document-context](../src/parts/contextmenus/stepped-document-context/)|部分変更|上から下へ項目を字下げして段差を作る。管理操作で左端に戻り操作の境界を示す。|
|146|[stitched-file-context](../src/parts/contextmenus/stitched-file-context/)|構成変更|左右の紙を綴じる段違いの見開き。左の操作群の下に注意が必要な操作をまとめた。|
|147|[switch-context](../src/parts/contextmenus/switch-context/)|構成変更|右端の縦長の二つのスイッチで設定を確認する。操作列から独立したつまみが左右に動く。|
|148|[thin-step-context](../src/parts/contextmenus/thin-step-context/)|構成変更|長さの異なる水平の段を下りる。キーボードで移ると段の下端から光が現れる。|
|149|[ticket-context](../src/parts/contextmenus/ticket-context/)|構成変更|切符を左右に分け、右の半券に移動操作を配置する。下半分は状態の確認に使う。|
|150|[warm-project-context](../src/parts/contextmenus/warm-project-context/)|構成変更|プロジェクト名を見出しに据え、状態の変更を二枚のカードにまとめた。|
