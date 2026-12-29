# アクションメニューの見直し

起動面が違っても、開いたあと同じ七項目が同じ順番で並ぶと、それを選ぶ理由が弱い。組版では操作名そのものを見本にし、更新ログでは閉じたまま設定を読めるようにした。サンプルの文言・項目数は利用例。利用側が渡す項目を固定しない。

[代表例](action-edition.webp) · [起動面の比較](action-edition-covers.webp) · [展開後の比較](action-edition-menus.webp)

比較画像は各組の左が変更前（d69e45ec2）、右が変更後。Chromium の 850 × 1000 px、タッチ有効、動きを抑えた状態で各要素の矩形を切り出した。矩形外の影や周囲との位置関係は含まない。独自の画面全体に展開する Arc Bloom は比較シート外。

|名称|判断|用途と構成|
|---|---|---|
|[Arc Bloom](../src/parts/contextmenus/arc-bloom-context)|維持|三点から四つの選択肢が扇状に開き、端では弧の向きが変わる。少数操作に特化した構造を維持。|
|[Arc Strips](../src/parts/contextmenus/arc-label-context)|再設計|九本の弧が重なる曲線集。行を上下すると表題のアーチが傾き、操作名は内側へ滑る。|
|[Action Schematic](../src/parts/contextmenus/blueprint-file-context)|再設計|立体図の座標に合わせて工具を配置。青い工具面の下に図面の表示設定を置く。|
|[Word Rose](../src/parts/contextmenus/bookplate-tools-context)|再設計|中心から開く蔵書印を朱で押した装丁。扉の形の主操作と、小さな二段の目次を組み合わせる。|
|[Glazed Balance](../src/parts/contextmenus/ceramic-file-context)|再設計|四枚の陶片がかみ合う窯出しの記録。角の向きが違う釉薬の面を押すと内側に光が差す。|
|[Tactile Tools](../src/parts/contextmenus/chamfer-tool-context)|再設計|二つの大型キーを持つ小さな操作卓。押すとキーの厚みが減り、切り替えの状態は上端の光で読める。|
|[Clear Action Context](../src/parts/contextmenus/clear-action-context)|使用例を変更|二つの主操作を先頭に置き、レポートの固定と通知は右端で読む。|
|[Compact Menu](../src/parts/contextmenus/compact-context)|使用例を変更|短い縦列をタスクの担当・優先度の変更に割り当てた。|
|[Compact Row Context](../src/parts/contextmenus/compact-row-context)|使用例を変更|経費明細に絞り、精算状態と通知設定を並べた。|
|[Kinetic Wordfield](../src/parts/contextmenus/crosshair-action-context)|再設計|活字を主役にした組版見本。フォーカスを送ると大きな動詞が入れ替わり、放射状の印が回る。|
|[Open Edge](../src/parts/contextmenus/cut-corner-context)|再設計|切削した開口部をかたどった加工図。縦に積んだ工具の先へ細い光が走る。|
|[Counterbalanced Leaves](../src/parts/contextmenus/double-sill-context)|再設計|左右一対の展示計画。二枚の扉を左右に分け、対にした項目の内縁を照らす。|
|[Essential Menu](../src/parts/contextmenus/essential-context)|再設計|メモの行頭に編集の目印を置き、固定と削除を本文操作から離す。|
|[Explained Action Context](../src/parts/contextmenus/explained-action-context)|再設計|公開ガイドの編集メニュー。上部の帯で選んだ操作を読み直せる。公開に影響する項目だけ補足を添える。|
|[Lens Field](../src/parts/contextmenus/facet-context)|再設計|絞り羽根を回す光学ダイヤル。三つのレンズに触れると光点が縁を沿い、選択位置に絞りが合う。|
|[Open Jacket](../src/parts/contextmenus/file-jacket-context)|再設計|フォルダーのタブを誌名に見立てる。上端を残した紙面から編集操作を選ぶ。|
|[Turning Folio](../src/parts/contextmenus/fold-context)|再設計|見開きの案内状。一番上の二枚を開くとき、内側の綴じ目から色が広がる。|
|[Folded Labels](../src/parts/contextmenus/folded-label-context)|再設計|作品の値札を斜めに切り抜いた入稿用紙。選ぶ行の角がめくれて下地が現れる。|
|[Dossier Wings](../src/parts/contextmenus/folding-dossier-context)|再設計|資料をまとめる綴じ具と背表紙。主操作を左の大きな面に据え、出典と状態を右で読む。|
|[Shortcut Keymatrix](../src/parts/contextmenus/groove-action-context)|再設計|音の波形を刻んだキー配列。上端の表示窓にカーソル位置の記号を映し、押し込みで確定する。|
|[Suspended Slips](../src/parts/contextmenus/hanger-action-context)|再設計|三枚の生地見本を下げる。色見本を広げるときと同じように、見本の端から操作を選ぶ。|
|[Hinge Workbench](../src/parts/contextmenus/hinge-context)|再設計|金具を軸に二つの面を開く。左に図面の入口、右に複写と移動、下に状態をまとめた。|
|[Pocket Assembly](../src/parts/contextmenus/index-pocket-context)|再設計|折り畳んだ地図から行き先を引き出す。地図の見出しに選んだ操作とキーが浮かぶ。|
|[Ink Menu](../src/parts/contextmenus/ink-context)|再設計|一冊の随筆を縦罫と明朝体で組む。動詞の横に短い朱線を引き、次の行では先端から描き直す。|
|[Sliding Inspection](../src/parts/contextmenus/inspection-card-context)|維持|横に送りながら説明と操作を照合できるため、一覧に戻さず維持。|
|[Search Folios](../src/parts/contextmenus/ledger-spur-context)|維持|検索と二列の索引を行き来する独自の使い方がある。|
|[State Ledger](../src/parts/contextmenus/ledger-tools-context)|再設計|帳簿の行番号を左の細い列に揃える。操作を移ると番号が黒い活字の印に変わる。|
|[Lens Context](../src/parts/contextmenus/lgc-contextmenus-lens)|維持|背景を透かし、反射で一行ずつ追うタイプ。ガラス専用の描画を維持。|
|[Mist Context](../src/parts/contextmenus/lgc-contextmenus-mist)|維持|上段を二分した霧ガラス。頻用操作に面積を配分する構成を維持。|
|[Open Coordinates](../src/parts/contextmenus/open-corner-context)|再設計|ファインダーの四隅が開閉する。縦の操作一覧から照準を合わせると対象の行だけに枠が現れる。|
|[Satellite Context](../src/parts/contextmenus/orbit-context)|維持|対象の周りに項目を配置し、親の位置から枝を開ける。|
|[Outline Menu](../src/parts/contextmenus/outline-context)|再設計|施設の修繕依頼。優先度と連絡を横に並べ、次の担当者へ渡す操作を独立した行にする。|
|[Paper Menu](../src/parts/contextmenus/paper-context)|使用例を変更|原稿を二列で扱い、最終行は入稿に確保。|
|[Petal Assembly](../src/parts/contextmenus/petal-context)|再設計|花弁の重なりをかたどった操作面。開く前は一輪、選ぶと小さな花が次の角度へ回る。|
|[Signal Toolbar](../src/parts/contextmenus/petrol-label-context)|再設計|スタジオの波形を音声キーの上に置く。音量のバーは操作位置に合わせて伸縮する。|
|[Plain Document Context](../src/parts/contextmenus/plain-document-context)|再設計|回覧する書類を一枚の用紙にまとめ、閲覧と控えの作成を最上段で対にする。|
|[Branched Brace](../src/parts/contextmenus/rail-brace-context)|再設計|分岐するサイトマップ。階層を開くキーを縦長の枝にして、移動先を右へ示す。|
|[Clamped Coordinates](../src/parts/contextmenus/rail-clamp-context)|再設計|治具で挟む二つの操作軸。長押しを必要とせず、押すと内側の二辺が狭まる。|
|[Rotary Context](../src/parts/contextmenus/rail-context)|維持|ノブとキーボードで同じ選択を回せるため、円盤を維持。|
|[Feed and Select](../src/parts/contextmenus/receipt-file-context)|再設計|明細だけを残した短いレシート。伝票番号とバーコードを上に置き、選んだ行の下に印字位置を示す。|
|[Unrolling Actions](../src/parts/contextmenus/ribbon-file-context)|再設計|織り糸が交差するリボン。押した帯だけに光沢が渡り、左右の操作をつなぐ。|
|[Shortcut Rail Context](../src/parts/contextmenus/shortcut-rail-context)|使用例を変更|見積書の確認と控え作成に左のキー列を使う。|
|[Sliding Slips](../src/parts/contextmenus/slip-context)|再設計|配送先を転記する伝票。対象の名前は左の背に残し、右の行だけで処理を選ぶ。|
|[Focal Slipcase](../src/parts/contextmenus/slipcase-context)|再設計|作品の表紙から見出しを取り出す。選択された動詞を上端に組み、ページを開く操作を一番大きく扱う。|
|[Soft Resource Context](../src/parts/contextmenus/soft-resource-context)|使用例を変更|素材の閲覧・複製・分類の三択に続き、共有時の設定へ。|
|[Cascading Type](../src/parts/contextmenus/stepped-document-context)|再設計|文字の級数を一段ずつ下げていく書体見本。選ぶ行にだけ活字の下線を引く。|
|[Stitched Spine](../src/parts/contextmenus/stitched-file-context)|再設計|中綴じの製本ノート。操作を左、用紙と状態の設定を右に綴じる。|
|[State Bridge](../src/parts/contextmenus/switch-context)|再設計|右手で切り替える更新ログ。二つのスイッチの状態を、閉じた後にもつまみの位置で確認できる。|
|[Stepped Leaves](../src/parts/contextmenus/thin-step-context)|再設計|立面図のレイヤーを三層で表現。横幅の違う操作を段状に重ねて輪郭を際立たせる。|
|[Ticket Menu](../src/parts/contextmenus/ticket-context)|再設計|半券の端にバーコードを残した入場券。入場時に最初に使う操作を大きな一枚の券にする。|
|[Warm Project Context](../src/parts/contextmenus/warm-project-context)|使用例を変更|制作進行表の週単位の操作と休日表示に変更。|
