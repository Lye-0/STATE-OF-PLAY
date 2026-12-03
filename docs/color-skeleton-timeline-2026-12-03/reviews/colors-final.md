# 新15色ピッカー：最終独立レビュー

15件をデザイン受理する。巨大な支持構造を除いた後に見つかった共通盤への収束を、実色面・軸・色票の配置から再構成した。初回/中間案は [colors-r1.md](colors-r1.md)／[colors-r2.md](colors-r2.md) に保持する。

| ID | 最終受理理由 |
| --- | --- |
| pigment-cabinet | 縦の小さい引き出し色票と、その横のSV/下の軸が編集トレーを作る。色票の収納順と実編集の関係が共通盤から離れた。 |
| survey-color-console | 全幅の測定面の下へ三軸を横に並べ、各ラベル・値・軸の独立した測定セルを構成する。小さい測色盤として役割が読める。 |
| folded-swatch-color | 実SV紙の横の返しから縦の色札へ連続する。中央の読み面を強く切らず、折紙と色選択が保持関係を持つ。 |
| ceramic-mixing-color | 実色相環とSVを小さい釉薬皿に収める。欠落していた変数を定義し、見出し・軸・数値・HEXが読めるinkへ戻った。 |
| printer-proof-color | 左の校正色票を縦に置き、SVとRGBを同じ校正紙へ載せる。小さい基準端を保ち、色面と比較する役割を揃えた。 |
| color-book-spread | 左の縦色面と右のRGB/比較色票を二つの編集領域へ分ける。太い中央背は戻さず、連続紙面の比較という構成を残す。 |
| optical-color-desk | 実色相環とSVを横の光路で結び、三軸を下の横並びへ移す。皿型と異なる光学調整の配置が成立する。 |
| textile-dye-color | 全幅の染色面の下で左の実三軸と右の布色票を比較する。外の小さい縫い/布端が内容の外へ収まり、操作の対比が読める。 |
| open-palette-color | SVの実色面を開いた小さいパレット形へ載せ、左に色を並べる。支持物を巨大化せず、色を載せ選ぶ場所の形が残る。 |
| letterpress-ink-color | 背の高い実色の活字片を右の小さい棚へ納め、左のSV/RGBと比較する。実パレットが組版材として働く。 |
| stacked-swatch-color | 実HEXを持つ六枚の小さい紙札を浅い層端で支える。巨大な縦積みを除き、色票が選択・比較の単位としてまとまる。 |
| linear-lab-color | 縦の実SV欄へ、各調整軸のラベル・数値・目盛を持つ読取り表を結ぶ。SV全幅の基本B構成から離れ、色の測定と編集の関係を具体化した。 |
| ribbon-swatch-color | 短い色リボンに実HEXを載せ、色と名前を同じ選択単位として保持する。LIGHT一行化を確認し、大きい支持帯を戻していない。 |
| stone-pigment-color | 小さい鉱物受け皿の実SVと六つの実顔料片を左へまとめ、右に三本の実調整軸を立てる。石の保持面と色を選ぶ構成が結び付き、必須ラベル10pxと右列幅を確保した。 |
| archive-ink-color | 上の小瓶色票が同じ棚に乗り、下の編集面へ対象色を渡す。瓶の形が実選択の単位となり、巨大なインク庫を戻していない。 |

13件はR2から表示宣言/実装が不変。R3変更2件を両engineのHEX/invalid/Escape、見本選択/focus、range矢印、disabled/readOnly/controlled、長文label LTR/RTL各4条件で再検査。Stone10pxの最終版も両engineで再確認。共有palette target安定化は別記。

R2全15の両engine各30長文条件・操作を基礎に、変更2件を再検査した。LIGHT一行とCeramic ink復帰を確認し、Stoneは必須軸ラベルを8pxから10pxへ戻し右の三軸領域を確保した。縦軸のkeyboard操作も通過。SV pointer後validは確認したが、全座標の色精度・長いdrag/capture・OS native dialog内部の包括検査ではない。

固定証拠：`.test-output/cst-review/colorsr2-source/`／`colorsr3-source/`／`finalshared-source/`（最終Stone）、各images/checks。最終SHAと撮影snapshotのCSS SHAは [colors-final.json](colors-final.json)。最終説明コメントを除去したCSSが、表示を検証したsnapshotと一致することを照合した。Safari/iOS実機・実配布/React総合は別範囲。
