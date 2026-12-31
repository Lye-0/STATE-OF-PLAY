# バッジ、評価、カラーピッカーの再点検

[代表例の画像](proof-highlights.webp)

バッジはカタログ上の「タグ／チップ」に含まれる。50点を見比べ、数字や状態が使い道に合うものに絞って作例を設計した。選択や削除のために使うタグに無関係な数字を追加しない。評価では選ぶ前と選んだ後の点数の区別、色選択では色を使った結果の想像しやすさを重視した。

- バッジの数や状態は項目の `badge` に渡す。件数バーは最大件数を基準にする。値を差し替えても項目のフォーカスを保つ。
- 評価の確定値は出力欄に残し、ホバー時は候補を矢印で示す。連続目盛りの6作例は `scrub: true` を指定し、ドラッグして外で離したときに値を戻す。
- 色票の候補と確定色を重ねて比べる。活字やテーマの見本に示す比率は選択色と白・黒のうち高い側とのコントラスト。半透明の合成や照明の模擬画像に対する判定ではない。

## 見方

各行は左が変更前、右が変更後。Chromium の同一幅で各作品の標準データを使い、動きを抑えて撮影した。色、見出し、件数の値も用途に合わせた。番号は比較用。判定は個別デザインに対するもので、維持したものにも共通処理の修正は適用される。

## バッジ

[50点の比較画像](proof-badges.webp)

|番号|作品|判定|設計上の判断|
|---|---|---|---|
|000|[Aperture Tags](../src/parts/badges/aperture-tags)|維持|撮影設定の有無が主眼。件数を足さず絞りと解除を残す。|
|001|[Aurora Tags](../src/parts/badges/aurora-tags)|維持|波長の名前と発光に集中させる。|
|002|[Binding Tag](../src/parts/badges/binding-tag)|部分再設計|装丁材ごとの在庫を背の厚い見本札にまとめ、右端に冊数を刻む。|
|003|[Blueprint Tags](../src/parts/badges/blueprint-tags)|維持|レイヤー名の後ろに選択印の幅を確保する。|
|004|[Bookbinding Tags](../src/parts/badges/bookbinding-tags)|全面再設計|各章の開始ページを見出しの上に組み、索引紙をめくるように選ぶ。|
|005|[Botanical Tags](../src/parts/badges/botanical-tags)|維持|小さな葉と短い品種名の比率を優先。|
|006|[Bracket Tags](../src/parts/badges/bracket-tags)|部分再設計|検索語と一致した件数を括弧内に添える。|
|007|[Caption Band Tag](../src/parts/badges/caption-band-tag)|維持|誌面の書体の違いを見せるため数字を省く。|
|008|[Ceramic Tags](../src/parts/badges/ceramic-tags)|維持|釉薬見本には追加の数値を置かず面積を確保。|
|009|[Chamfered Tag](../src/parts/badges/chamfered-tag)|維持|加工条件の有効・無効は切り口と選択線で判別できる。|
|010|[Compact Metadata Tags](../src/parts/badges/compact-metadata-tags)|全面再設計|拡張子をタイル上段に、ファイル数を下段に大きく表示。|
|011|[Compact Tags](../src/parts/badges/compact-tags)|部分再設計|宛先名と人数を一体にした配信グループ。一人ずつの削除と混同しないよう、解除ボタンを離す。|
|012|[Contour Tags](../src/parts/badges/contour-tags)|維持|標高の数値と件数を混同させない。|
|013|[Copper Tags](../src/parts/badges/copper-tags)|維持|金属表面の違いを遮らない。|
|014|[Count Chip Tag](../src/parts/badges/count-chip-tag)|全面再設計|受付から完了まで、件数の差を右の数値と下辺の長さで把握する。|
|015|[Disc Tab Tag](../src/parts/badges/disc-tab-tag)|部分再設計|レコードの右端に収録数を刻んだジャンル別の選曲リスト。|
|016|[Drafting Note Tags](../src/parts/badges/drafting-note-tags)|維持|単位のみで意味が完結する。|
|017|[Embossed Label Tags](../src/parts/badges/embossed-label-tags)|維持|文字の刻印を生かして色面を小さく保つ。|
|018|[Essential Tags](../src/parts/badges/essential-tags)|部分再設計|項目名と人数の間に仕切りを置いた、複数選択の分類欄。|
|019|[Fold Line Tag](../src/parts/badges/fold-line-tag)|維持|折りの境目と選択表示を優先。|
|020|[Foldback Tags](../src/parts/badges/foldback-tags)|全面再設計|今日の件数を付箋の角で知らせる。折り返しの手前に数字を残す。|
|021|[Folio Tags](../src/parts/badges/folio-tags)|維持|抜粋した章を外す操作に絞る。|
|022|[Index Flag Tags](../src/parts/badges/index-flag-tags)|部分再設計|しおりの横に分類名と蔵書数を揃え、数値を右の背にまとめる。|
|023|[Instrument Tags](../src/parts/badges/instrument-tags)|全面再設計|音声の各系統をレベル表示と一緒に監視できるミキサー。|
|024|[Letterpress Tags](../src/parts/badges/letterpress-tags)|維持|文字そのものの比較に余計な印を加えない。|
|025|[Glass Tokens](../src/parts/badges/lgc-badges-lens)|維持|ガラス面越しに選択と個数を読み分ける構成を残す。|
|026|[Mist Chips](../src/parts/badges/lgc-badges-mist)|維持|静的な情報の読みやすさを保ち、選択操作を追加しない。|
|027|[Loop Label Tags](../src/parts/badges/loop-label-tags)|維持|短い語をつなぐ小さな環の直径を保つ。|
|028|[Mercury Tags](../src/parts/badges/mercury-tags)|維持|元素記号と物性の組み合わせを守る。|
|029|[Nixie Tags](../src/parts/badges/nixie-tags)|全面再設計|稼働値を発光数字で読む小さな監視装置。|
|030|[Obsidian Tags](../src/parts/badges/obsidian-tags)|維持|石の凹凸と解除ボタンを分離した配置を維持。|
|031|[Outline Filter Tags](../src/parts/badges/outline-filter-tags)|部分再設計|受信箱の未読数を先頭に据え、既読・保存・共有と比較する。|
|032|[Outline Tags](../src/parts/badges/outline-tags)|維持|公開範囲は人数が未確定でも選べるよう、範囲名を優先。|
|033|[Paper Tags](../src/parts/badges/paper-tags)|部分再設計|資料を外す前に添付ページ数を確認できる紙片。|
|034|[Plain Filter Tags](../src/parts/badges/plain-filter-tags)|維持|下線と名前だけで分類を切り替える。|
|035|[Prism Tags](../src/parts/badges/prism-tags)|維持|色と素材を見比べる領域を残す。|
|036|[Rail Marker Tags](../src/parts/badges/rail-marker-tags)|維持|駅番号と個数の混同を避ける。|
|037|[Receipt Tags](../src/parts/badges/receipt-tags)|部分再設計|購入明細の品目と数量を左右に揃え、点線の間隔で読み分ける。|
|038|[Recessed Chip Tags](../src/parts/badges/recessed-chip-tags)|維持|つまみの凹凸と反転で経路を読める。|
|039|[Relay Tags](../src/parts/badges/relay-tags)|全面再設計|接続状態のランプと記号を組み合わせ、通信の有無を文字でも示す。|
|040|[Ribbon End Tags](../src/parts/badges/ribbon-end-tags)|部分再設計|表彰リボンに受賞数を小さく添え、賞ごとの件数を見渡す。|
|041|[Riveted Tag](../src/parts/badges/riveted-tag)|維持|ねじの寸法と数量を混同させない。|
|042|[Soft Tags](../src/parts/badges/soft-tags)|全面再設計|言語コードと翻訳状況を一組にし、公開中・レビュー中・下書きを文字でも区別。|
|043|[Soft Topic Tags](../src/parts/badges/soft-topic-tags)|部分再設計|各話題の投稿数を右の円に収める。選択時は地と文字が入れ替わる。|
|044|[Stitched Label Tags](../src/parts/badges/stitched-label-tags)|維持|刺繍の外周と文字の間隔を守る。|
|045|[Stone Chip Tags](../src/parts/badges/stone-chip-tags)|維持|一文字の輪郭を石に見立てる構成を維持。|
|046|[Tide Tags](../src/parts/badges/tide-tags)|維持|潮位は名称で選び、余分な数値を省く。|
|047|[Transit Tags](../src/parts/badges/transit-tags)|部分再設計|改札の名前と発車時刻を左右に印刷した切符。|
|048|[Velvet Tags](../src/parts/badges/velvet-tags)|維持|布地の光沢を見せる幅を残す。|
|049|[Warm Category Tags](../src/parts/badges/warm-category-tags)|部分再設計|分類別の掲載記事数を見出しの肩に置いた雑誌の目次。|

## 評価

[50点の比較画像](proof-ratings.webp)

|番号|作品|判定|設計上の判断|
|---|---|---|---|
|050|[Bar Rating](../src/parts/ratings/bar-rating)|全面再設計|左から順にバーが伸び、選択した高さまで音量計のように満ちる。|
|051|[Blossom Rating](../src/parts/ratings/blossom-rating)|微調整|蕾から花への変化を残し、狭幅で花の間隔を調整。|
|052|[Blueprint Score Rating](../src/parts/ratings/blueprint-score-rating)|全面再設計|図面の交点に寸法線が寄り、照準を一つずつ合わせる。|
|053|[Ceramic Score Rating](../src/parts/ratings/ceramic-score-rating)|部分再設計|釉薬が小皿のくぼみに広がるように、中心から満たす。|
|054|[Chime Rating](../src/parts/ratings/chime-rating)|微調整|管ごとの長さと揺れを生かす。|
|055|[Coin Value Rating](../src/parts/ratings/coin-value-rating)|全面再設計|硬貨が縁から表へ回転し、額面が現れる。|
|056|[Compact Score Rating](../src/parts/ratings/compact-score-rating)|部分再設計|選択値を太字で確認する短い横並びの採点欄。|
|057|[Constellation Rating](../src/parts/ratings/constellation-rating)|微調整|評価の線をつないで星の位置を読む。|
|058|[Crescent Score Rating](../src/parts/ratings/crescent-score-rating)|微調整|月の満ち欠けのために一列の幅を確保。|
|059|[Crossbar Score Rating](../src/parts/ratings/crossbar-score-rating)|全面再設計|水平線をまたぐ縦線が、強度に応じて上下へ伸びる。|
|060|[Domino Rating](../src/parts/ratings/domino-rating)|微調整|サイコロの目の読める大きさを守る。|
|061|[Dot Rating](../src/parts/ratings/dot-rating)|微調整|点を増やさず、確定値を下段に明記。|
|062|[Ember Vote](../src/parts/ratings/ember-vote)|微調整|火が点く変化を辛さの目安に合わせる。|
|063|[Filament Rating](../src/parts/ratings/filament-rating)|微調整|管の中の数字を生かし、下の確認値を読みやすくする。|
|064|[Flag Score Rating](../src/parts/ratings/flag-score-rating)|全面再設計|旗竿を残したまま、通過地点にだけ三角旗が開く。|
|065|[Folded Score Rating](../src/parts/ratings/folded-score-rating)|全面再設計|交互に陰影を付けた蛇腹を、選んだ段まで開く。|
|066|[Gem Vote](../src/parts/ratings/gem-vote)|微調整|宝石のカットを維持し、小さな幅での間隔を整理。|
|067|[Heart Rating](../src/parts/ratings/heart-rating)|微調整|ハートと確定点を混同しないよう値の表示を強める。|
|068|[Inspection Score Rating](../src/parts/ratings/inspection-score-rating)|全面再設計|検査印を順に押し、確定位置の下に青い線を残す。|
|069|[Keycap Rating](../src/parts/ratings/keycap-rating)|微調整|キーの押し心地と数字を残す。|
|070|[Leaflet Rating](../src/parts/ratings/leaflet-rating)|微調整|葉が起き上がる動きを香りの強さに合わせる。|
|071|[Ledger Mark Rating](../src/parts/ratings/ledger-mark-rating)|全面再設計|採点欄に赤い筆跡を一本ずつ重ね、評価した行まで帳簿を埋める。|
|072|[Letterpress Score Rating](../src/parts/ratings/letterpress-score-rating)|全面再設計|活版の大きな数字が紙に沈み、濃いインクで残る。|
|073|[Prismatic Rating](../src/parts/ratings/lgc-ratings-lens)|維持|レンズ内の星と確定点の対比を生かす。|
|074|[Mist Rating](../src/parts/ratings/lgc-ratings-mist)|維持|控えめなガラスの発光を保つ。|
|075|[Notched Disc Rating](../src/parts/ratings/notched-disc-rating)|全面再設計|切り欠きの向きが一斉に揃う回転盤。|
|076|[Nova Rating](../src/parts/ratings/nova-rating)|微調整|光の強弱で熱気を示す。|
|077|[Number Choice Rating](../src/parts/ratings/number-choice-rating)|部分再設計|選んだ数字を丸で囲むアンケート用紙。|
|078|[Numeric Rating](../src/parts/ratings/numeric-rating)|部分再設計|数字の下を一続きの帯が走り、到達した段階を示す。|
|079|[Open Bracket Rating](../src/parts/ratings/open-bracket-rating)|全面再設計|左右の括弧で選択中の数字に焦点を合わせる。|
|080|[Orbital Rating](../src/parts/ratings/orbital-rating)|微調整|輪と惑星の重なりを残す。|
|081|[Outline Stars](../src/parts/ratings/outline-star-rating)|微調整|線の星の軽さと下段の可読性を両立。|
|082|[Paper Fan](../src/parts/ratings/paper-fan-rating)|微調整|扇の立ち上がりを風量として読む。|
|083|[Perforated Score Rating](../src/parts/ratings/perforated-score-rating)|全面再設計|半券のミシン目を残し、使用した切符を一枚ずつ切り下げる。|
|084|[Pinned Award Rating](../src/parts/ratings/pinned-award-rating)|微調整|メダルの縁と影を保つ。|
|085|[Plain Review Rating](../src/parts/ratings/plain-review-rating)|微調整|標準的なレビューには星の既知の意味を優先。|
|086|[Plume Score Rating](../src/parts/ratings/plume-score-rating)|部分再設計|筆先を傾けて、細い線を幅のある筆致に変える。|
|087|[Porcelain Rating](../src/parts/ratings/porcelain-rating)|微調整|釉薬の中心に視線を集める余白を保つ。|
|088|[Rail Signal Rating](../src/parts/ratings/rail-signal-rating)|全面再設計|信号の強さを段階ごとの発光する目盛りで読む。|
|089|[Resonant Rating](../src/parts/ratings/resonant-rating)|微調整|共鳴体の反射を音の印象と合わせる。|
|090|[Ribbon Score Rating](../src/parts/ratings/ribbon-score-rating)|全面再設計|上辺の綴じから、選択範囲のリボンが垂れる。|
|091|[Seal Score Rating](../src/parts/ratings/seal-score-rating)|部分再設計|朱印の外周と内側の番号を重ね、押印の順序を残す。|
|092|[Seedpod Rating](../src/parts/ratings/seedpod-rating)|微調整|芽の成長をそのまま評価の段階に使う。|
|093|[Segmented Seal Rating](../src/parts/ratings/segmented-seal-rating)|全面再設計|隙間のない帯の中で、選択した位置まで光が通る。|
|094|[Simple Stars](../src/parts/ratings/simple-star-rating)|微調整|基本形の星と確定点を素早く読み分ける。|
|095|[Soft Feedback Rating](../src/parts/ratings/soft-feedback-rating)|全面再設計|点数ごとに口元の違う顔で気分を選ぶ。|
|096|[Stitch Star Rating](../src/parts/ratings/stitch-star-rating)|部分再設計|縫い目に沿って星の輪郭が順に描かれる。|
|097|[Stone Pip Rating](../src/parts/ratings/stone-pip-rating)|部分再設計|積み石を横から起こし、不揃いな輪郭を見せる。|
|098|[Warm Reader Rating](../src/parts/ratings/warm-reader-rating)|部分再設計|ページの端に星を並べ、余白には直前の点数を残す。|
|099|[Wedge Scale Rating](../src/parts/ratings/wedge-scale-rating)|全面再設計|斜めの断面がつながり、ひと続きの楔になる。|

## カラーピッカー

[50点の比較画像](proof-colors.webp)

|番号|作品|判定|設計上の判断|
|---|---|---|---|
|100|[Archive Ink Color](../src/parts/colors/archive-ink-color)|全面再設計|インクの濃度を、紙に並べた色票と大きな活字で比較。黒または白の文字とのコントラスト比を示す。|
|101|[Ceramic Mixing Color](../src/parts/colors/ceramic-mixing-color)|微調整|小さな色相環に釉薬を想定した緑と土色を並べる。|
|102|[Chroma Scaffold](../src/parts/colors/chroma-scaffold)|部分再設計|製図用の細かな格子を照準から読み、値を下の目盛りで合わせる。|
|103|[Chromatic Orbit](../src/parts/colors/chromatic-orbit)|微調整|環の内側の色面を保ち、近い色を同系色で比較。|
|104|[Chromatic Windowpane](../src/parts/colors/chromatic-windowpane)|全面再設計|窓枠で光を分け、選んだ色の透過と影を一度に見る。|
|105|[Classic Color](../src/parts/colors/classic-color)|部分再設計|標準的な色面と色相バーを大きく取り、HEX入力のすぐ下に色候補を置く。|
|106|[Clear Channel Color](../src/parts/colors/clear-channel-color)|部分再設計|各チャンネルの強さを色付きの帯と数字で読み、入力中の色を右上で確認。|
|107|[Color Book Spread](../src/parts/colors/color-book-spread)|全面再設計|本の左右の紙面で、選択色と薄く刷った色の組み合わせを確かめる。|
|108|[Color Plate Trio](../src/parts/colors/color-plate-trio)|全面再設計|三つの版を重ねた印刷見本。版を動かす感覚でRGBを合わせる。|
|109|[Color Swatch Binder](../src/parts/colors/color-swatch-binder)|微調整|見本帳の綴じを生かし、落ち着いた紙に合う配色を選定。|
|110|[Compact Editor Color](../src/parts/colors/compact-editor-color)|部分再設計|狭い編集パネルに収まる短い色面と数値入力。候補色を上から選ぶ。|
|111|[Compact Split Color](../src/parts/colors/compact-split-color)|微調整|狭い二分割の面で水色と緑の差を確かめる。|
|112|[Darkroom Color](../src/parts/colors/darkroom-color)|全面再設計|暗室の印画紙のように、暗い側と明るい側の発色を連続的に比較する。|
|113|[Folded Swatch](../src/parts/colors/folded-swatch)|全面再設計|紙の裏面を三角に折り返し、選択した色に白を混ぜたときの変化を見る。|
|114|[Folded Swatch Color](../src/parts/colors/folded-swatch-color)|微調整|右の折り返しに同系統の候補を置く。|
|115|[Glass Mixer](../src/parts/colors/glass-rgb-mixer)|微調整|ガラスに映る混色が読めるよう鮮やかな色を選定。|
|116|[Gradient Desk](../src/parts/colors/gradient-desk)|全面再設計|夕景を模した階調のなかで、光源の中心色を選ぶ。|
|117|[Inkwell Mixer](../src/parts/colors/inkwell-mixer)|全面再設計|中央のインク溜まりと細い縁で、濃色と明色の差を確かめる。|
|118|[Inline Color](../src/parts/colors/inline-color)|微調整|行内で扱える省スペースな色相調整を維持。|
|119|[Letterpress Ink Color](../src/parts/colors/letterpress-ink-color)|全面再設計|印刷前に見出しの太さと地色の関係を確認する。白黒のうち読みやすい方との比率を併記。|
|120|[Spectrum Glass](../src/parts/colors/lgc-colors-lens)|微調整|レンズを通した光と寒色の組み合わせを調整。|
|121|[Frost Palette](../src/parts/colors/lgc-colors-mist)|微調整|透明面に対して明るい緑を比較できるようにする。|
|122|[Linear Lab Color](../src/parts/colors/linear-lab-color)|部分再設計|混色値を横長の帯で測り、目盛りの下に色票をそろえる。|
|123|[Native Color Field](../src/parts/colors/native-color-field)|微調整|標準の色入力が主役。小さな面で見分けやすい朱色を採用。|
|124|[Open Palette Color](../src/parts/colors/open-palette-color)|全面再設計|パッケージの正面と側面に同じ色を置き、角をまたぐ陰影を見る。|
|125|[Optical Color Desk](../src/parts/colors/optical-color-desk)|微調整|色相と彩度を左右で選び、値と色票に間隔を確保。|
|126|[Orbital Pigment](../src/parts/colors/orbital-pigment)|微調整|円内での色調整に紫系の候補を置く。|
|127|[Palette Color](../src/parts/colors/palette-color)|部分再設計|余計な操作を省き、六つの大きな色面から直接選ぶ。|
|128|[Pigment Cabinet](../src/parts/colors/pigment-cabinet)|全面再設計|引き出しに顔料を並べ、選択色の引き出しだけ取っ手が手前に出る。|
|129|[Pigment Pipes](../src/parts/colors/pigment-pipes)|微調整|縦管の強弱に合わせて高彩度の候補を選定。|
|130|[Pigment Reservoir](../src/parts/colors/pigment-reservoir)|全面再設計|円形の容器に満ちる色を見ながら調整。明度で液面の位置が上下する。|
|131|[Plain Palette Color](../src/parts/colors/plain-palette-color)|部分再設計|候補色の下にHEXを置き、同じ色をコードでも選べる。|
|132|[Printer Proof Color](../src/parts/colors/printer-proof-color)|全面再設計|校正用の十字と色票番号を同じ刷り面に配置。選んだ色とそのコードを照合できる。|
|133|[Prism Laboratory](../src/parts/colors/prism-laboratory)|微調整|プリズムのエッジで明るい暖色を確認。|
|134|[RGB Color](../src/parts/colors/rgb-color)|部分再設計|RGBと合成色を短い一列ずつに整理。合成結果は横長の色帯で確認。|
|135|[Rgb Control Board](../src/parts/colors/rgb-control-board)|部分再設計|三原色を調整しながら、操作盤の上端全体で混色結果を見る。|
|136|[Rgb Pipe Studio](../src/parts/colors/rgb-pipe-studio)|微調整|RGBの管と発光が見える橙を選定。|
|137|[Ribbon Swatch Color](../src/parts/colors/ribbon-swatch-color)|全面再設計|長い帯の折り返しに同じ色のハイライトと影を置く。|
|138|[Saturation Slit](../src/parts/colors/saturation-slit)|部分再設計|横に長いスリットで彩度を比較。色面とスライダーで微調整する。|
|139|[Soft Theme Color](../src/parts/colors/soft-theme-color)|全面再設計|テーマカラーをボタンの背景に適用し、白黒で高い方のコントラスト比を示す。|
|140|[Spectral Register](../src/parts/colors/spectral-register)|全面再設計|色票を縦に並べ、コードから直接選択できる台帳。|
|141|[Spectral Wave](../src/parts/colors/spectral-wave)|微調整|波形と青系の濃淡を対応させる。|
|142|[Spectrum Fan](../src/parts/colors/spectrum-fan)|微調整|扇を開いたときの色差を赤と青で確認。|
|143|[Stacked Swatch Color](../src/parts/colors/stacked-swatch-color)|部分再設計|紙見本を段状に重ね、手を近づけた一枚だけ端を持ち上げる。|
|144|[Stone Pigment Color](../src/parts/colors/stone-pigment-color)|微調整|石のような中間調を並べて比べる。|
|145|[Survey Color Console](../src/parts/colors/survey-color-console)|微調整|細い罫線の上で明度差を読める配色にする。|
|146|[Swatch Desk](../src/parts/colors/swatch-desk)|微調整|印刷用紙に合わせた低彩度の緑と赤を見比べる。|
|147|[Textile Dye Color](../src/parts/colors/textile-dye-color)|全面再設計|縦糸と横糸を重ねた布地で染め上がりを試す。|
|148|[Tint Contact Sheet](../src/parts/colors/tint-contact-sheet)|全面再設計|選んだ色に白と黒を混ぜ、五段階の明暗を同時に比較。|
|149|[Warm Studio Color](../src/parts/colors/warm-studio-color)|全面再設計|照明の色を変え、壁に落ちる光の広がりを試す。|

## 検証範囲

- `npm run test:badge-rating-color` は Chromium で3カテゴリ各50点を幅720px・320pxで検査する。件数の更新とフォーカス保持、評価の選び直し・取消・最大10段階、色候補のプレビュー・不正なHEX入力と復帰・リセットを含む。狭幅では動作中のアニメーションの再生速度を0.25倍にして途中の寸法を確認した。
- 連続目盛り6点はドラッグでの確定、領域外での取り消しとタップを追加検査した。バッジの数字のタップ、評価のHomeキー、色票のタップと白黒のコントラスト比は代表例で確認した。
- カラーピッカーはガラス2点を除く48点を幅440px・320pxでも実操作し、色票のホバー、方向キー、色面のクリック、読み取り専用・無効状態、長い見出しと右から左への表示を、各作品が備える機能に応じて検査した。
- 配布物は150点のTS・TSX・JS・JSX各2構成で、マークアップと依存関係を展開したCSSを照合した。TS・TSXのoriginalとJS・JSXのportableでブラウザ起動と操作を確認し、ドラッグを追加した6点は再出力後も確認した。
- 静止画での全点比較と、操作時の状態・寸法の自動検査を行った。全作品の全遷移をスロー映像で目視したわけではない。タッチはエミュレーションで、スマートフォン実機や他のブラウザエンジンの検証は含まない。
