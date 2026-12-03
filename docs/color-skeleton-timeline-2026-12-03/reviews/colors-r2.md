# 新15色ピッカー：R2独立レビュー

13件受理、Linear Lab／Stone Pigmentの2件差戻し。配置から変更したことで、共通の一枚盤への収束は大半で解消した。初回snapshotは [colors-r1.md](colors-r1.md) に保存する。

| ID | 判定 | 根拠 |
| --- | --- | --- |
| pigment-cabinet | 受理 | 縦の小さい引き出し色票と、その横のSV/下の軸が編集トレーを作る。色票の収納順と実編集の関係が共通盤から離れた。 |
| survey-color-console | 受理 | 全幅の測定面の下へ三軸を横に並べ、各ラベル・値・軸の独立した測定セルを構成する。小さい測色盤として役割が読める。 |
| folded-swatch-color | 受理 | 実SV紙の横の返しから縦の色札へ連続する。中央の読み面を強く切らず、折紙と色選択が保持関係を持つ。 |
| ceramic-mixing-color | 受理 | 実色相環とSVを小さい釉薬皿に収める。欠落していた変数を定義し、見出し・軸・数値・HEXが読めるinkへ戻った。 |
| printer-proof-color | 受理 | 左の校正色票を縦に置き、SVとRGBを同じ校正紙へ載せる。小さい基準端を保ち、色面と比較する役割を揃えた。 |
| color-book-spread | 受理 | 左の縦色面と右のRGB/比較色票を二つの編集領域へ分ける。太い中央背は戻さず、連続紙面の比較という構成を残す。 |
| optical-color-desk | 受理 | 実色相環とSVを横の光路で結び、三軸を下の横並びへ移す。皿型と異なる光学調整の配置が成立する。 |
| textile-dye-color | 受理 | 全幅の染色面の下で左の実三軸と右の布色票を比較する。外の小さい縫い/布端が内容の外へ収まり、操作の対比が読める。 |
| open-palette-color | 受理 | SVの実色面を開いた小さいパレット形へ載せ、左に色を並べる。支持物を巨大化せず、色を載せ選ぶ場所の形が残る。 |
| letterpress-ink-color | 受理 | 背の高い実色の活字片を右の小さい棚へ納め、左のSV/RGBと比較する。実パレットが組版材として働く。 |
| stacked-swatch-color | 受理 | 実HEXを持つ六枚の小さい紙札を浅い層端で支える。巨大な縦積みを除き、色票が選択・比較の単位としてまとまる。 |
| linear-lab-color | 差戻し | SV全幅→HSV三行→パレット→HEXが既存Classic Bの基本構成に近く、計測の固有関係が薄い。薄い罫と数値窓以外に、実軸と基準面の配列を深めたい。 |
| ribbon-swatch-color | 受理 | 短い色リボンに実HEXを載せ、色と名前を同じ選択単位として保持する。LIGHT一行化を確認し、大きい支持帯を戻していない。 |
| stone-pigment-color | 差戻し | R1とほぼ同じ小色相環＋SV＋右軸で、石の保持面が背景色と角形へ弱い。石と実色選択の支持・比較の関係を配置から深めたい。 |
| archive-ink-color | 受理 | 上の小瓶色票が同じ棚に乗り、下の編集面へ対象色を渡す。瓶の形が実選択の単位となり、巨大なインク庫を戻していない。 |

両engineの操作と長文label LTR/RTL各30条件を通過。LIGHTは一行（実高14px）、Ceramicの見出し・軸・数値・HEXは定義済みinkへ戻る。SV pointer後validも確認したが、全座標・drag/captureの包括検査ではない。

証拠：`.test-output/cst-review/colorsr2-source/`、`colorsr2-images/`、`colorsr2-{chromium,webkit}-checks/`。通常360/狭幅280pxを個別に実視し、SHAは [colors-r2.json](colors-r2.json)。Safari実機・配布/React総合を機能passへ含めない。
