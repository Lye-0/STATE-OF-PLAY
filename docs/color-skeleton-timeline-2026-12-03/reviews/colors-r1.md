# 新15色ピッカー：初回独立レビュー

15件とも最終受理は保留する。12件は構成から再設計、3件は現在の小さい素材関係を保ちながら調整が必要。巨大な支持物は解消したが、多数が「左SV・右3軸・下パレット・最下HEX」の同じ一枚盤へ収束している。実操作が共通でも、Aの表現を配色と小さい耳・罫だけへ揃えることは受理しない。

| ID | 判定 | 具体的根拠 |
| --- | --- | --- |
| pigment-cabinet | 構成再設計・差戻し | 引き出しの操作構造が消え、SV横の細い桟と色票の短い線だけが残る。他と同じ一枚盤の配置で、収納と編集の関係が読めない。 |
| survey-color-console | 構成再設計・差戻し | 数値の小さい背景と行罫以外は共通配置。測色器の読み値・測定面・調整軸が支え合う構成を深めたい。 |
| folded-swatch-color | 構成再設計・差戻し | 折りが主に色票の小さい角へ縮まり、色選択面と紙を折って保持する関係がない。ピンクの共通盤から構成を再考する。 |
| ceramic-mixing-color | 調整・未受理 | 小さい釉薬皿に色相環/SVを収める関係は残る。ただし配色変数欠落で文字が淡く消える。LIGHT折返しも含め可読性の調整が必要。 |
| printer-proof-color | 構成再設計・差戻し | SV左/RGB右/色票下へ揃い、校正の紙・版・比較基準という関係が細い罫だけへ弱まった。実RGBと色面の比較を固有構成へ結びたい。 |
| color-book-spread | 構成再設計・差戻し | 太い中央継ぎ目は解消したが、見開きの比較領域も失われ、Printer/Letterpressと同じRGB盤へ収束した。連続面上の見開きという保持・比較構造を再考する。 |
| optical-color-desk | 構成再設計・差戻し | 色相環とSVの配置がCeramicおよび既存Orbitに近い。円の縁と配色以外に光学の測定・調整との関係が弱く、配置から独自性を深めたい。 |
| textile-dye-color | 構成再設計・差戻し | SV端の二本線と色票の破線だけが染色素材を示し、構成は共通HSV盤。染料の面と実軸/色票がどのように染め・比較を担うかを再考したい。 |
| open-palette-color | 構成再設計・差戻し | 画家パレットの保持形はSVの角丸へ弱まり、全体は他と同じ盤になる。色を載せ・選ぶ配置そのものへ独自の関係を戻したい。 |
| letterpress-ink-color | 構成再設計・差戻し | 細い柱罫・セリフ字とRGBの共通盤だけが残り、インクと活字の圧・組版の関係が薄い。実色の比較と軸を組版として組み直したい。 |
| stacked-swatch-color | 構成再設計・差戻し | 巨大な縦札は解消したが、六枚が平らな二段のラベル付き色票となり、積層の保持関係がなくなった。見本を選ぶ構成へ小さい重なりと順序を結び直したい。 |
| linear-lab-color | 構成再設計・差戻し | 数字窓・行罫以外は同じHSV配置で、実軸と測定基準の固有構造が弱い。線の装飾を足すのではなく測定と編集の配列を再考したい。 |
| ribbon-swatch-color | 調整・未受理 | 短い色リボンに実HEXを載せ、色票が選択単位として成立する。ただし共通盤との一体性とLIGHT折返しを整理し、リボンの保持関係は次案でも維持したい。 |
| stone-pigment-color | 構成再設計・差戻し | 小さい色相環をSV脇に加えたが石の台と色の関係がほぼ消えた。石を背景色や角丸だけにせず、色の選択面を支える構成へ再考したい。 |
| archive-ink-color | 調整・未受理 | 小さい瓶形の色票と棚線が実パレットを構成し、インクを選ぶ意味は残る。ただし上の共通HSV盤との接続とLIGHT折返しを整えたい。 |

機能と美観は別判定。独立Chromium／Playwright WebKit 27.2（Linux）で15件のHEX/invalid/Escape、見本選択/Enter/focus、可視rangeの矢印キー、disabled/readOnly/controlledを通過。長い日本語・非改行英数字labelのLTR/RTLは各engine30条件、pageerror・横overflow・input/button/outputの外れなし。SV pointer後validも確認したが、全座標の色精度やdrag captureの包括検査ではない。

LIGHTはHSV12件で二行。25px列へ10px monospaceの5文字が入り、実高28px（line-height14px）となる。文字サイズをさらに下げて収めるより、ラベル/軸/値の列配分を直したい。Ceramicは--ink/--muted/--edgeが未定義でrgb(238,238,238)を継承し、明るい面に文字が消える。独立配布で親から変数が与えられない場合の問題である。

通常360/狭幅280pxの実画像を全15件確認。forced-colors・reduced-motion画像は取得済みだが、今回の未受理判定は通常状態の造形・可読性が主根拠。OS native dialogの内部、Safari/iOS実機、配布/React/drag全経路は未検証。

固定証拠：`.test-output/cst-review/colors-source/`、`colors-images/`、`colors-{chromium,webkit}-checks/`。全ファイルSHAと実測は [colors-r1.json](colors-r1.json)。この初回snapshotを固定し、後続作者案とは分ける。
