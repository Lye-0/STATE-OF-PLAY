# スクロールバー・ボタン・リンクの見直し

## 実寸での判断

スクロールバーでは、以前の小さな飾りが本文から離れて見えた。レールを目盛り、光の通り道、紙の断面などに見立て、つまみまで一続きに見えるかを重視した。数値を入れたものは読む位置を0〜100で示す。目盛りを増やす場合はつまみの近くでだけ濃くし、本文のそばに強い縞が並び続けるのを避けた。

ボタンでは、同じ保存操作に厚い金具を足していた例を見直した。本を収める、波形を変える、印を押すなど、動作が読み取れるものにした。業務用のボタンでは文字が先に目に入るよう、特に余白とコントラストを調整した。処理中は再操作を止める。処理結果の通知や再試行の判断は利用側が行う。

リンクでは、行き先が読み取れることと、矢印の周囲に動ける空間があることを軸にした。文字の横に小さな風景を置くものと、罫線一本で移動方向を示すものの両方を残した。ラベルは使用例。移動には引き続き通常のアンカーを使う。

### 画像を比較する

- [スクロールバー全50点](folio-scrollbars.webp) は同じ本文を約41%までスクロールし、右端を抜き出した。01〜25、26〜50の順に、各組の上が修正前、下が修正後。
- ボタンは [修正前](folio-buttons-before.webp) ／ [修正後](folio-buttons-after.webp) ／ [ホバー時の構図](folio-buttons-focus.webp)。
- リンクは [修正前](folio-links-before.webp) ／ [修正後](folio-links-after.webp) ／ [ホバー時の構図](folio-links-focus.webp)。

同じ幅で比較した。ボタンとリンクは用途に合わせて変更した例文を含む。ホバー一覧は比較用に全件のスタイルを同時に適用した静止画。実際のポインター操作は別途行った。

## 機能検査の範囲

- Chromium で150点を幅320pxで操作。ボタンとリンクはホバー、押したまま離脱、連続クリック、Enter、長い日本語を確認。スクロールバーはドラッグ中の反転、縦横切替、末尾への移動を確認した。通常速度と、操作時に実行中のブラウザーアニメーションの再生速度を0.25倍にした条件で検査。Canvasや後から始まる遷移を含む全フレームのスロー再生ではない。
- 各パーツの TS、JS、TSX、JSX について、original と portable の書き出しを読み込んだ。ボタンとリンクはクリックの発火、リンク先の有無、スクロールバーは位置の反映を確認。静止画での評価と機能検査は別に扱う。
- 常設の回帰検査は [form-surfaces.browser.ts](../tests/form-surfaces.browser.ts)。タッチはエミュレーション。実機やブラウザー間の比較、通信の成功・失敗、全組み合わせの目視検査は含まない。

## スクロールバー

| 番号 | パーツ | 判断 | 残したい点・見直した点 |
|---|---|---|---|
| 01 | [aurora-thread](../src/parts/scrollbars/aurora-thread) | 全面再設計 | 二色の光が交差するガラスの帯を引くと極光の色の境目が移る |
| 02 | [beaded-wire-scroll](../src/parts/scrollbars/beaded-wire-scroll) | 全面再設計 | ワイヤーの一点で真珠の列が大きく膨らむ |
| 03 | [burn-trail](../src/parts/scrollbars/burn-trail) | 部分再設計 | 炎の尾を細く残し、速度が上がると火種の縁が赤く光る |
| 04 | [cable](../src/parts/scrollbars/cable) | 全面再設計 | 二本の張線をまたぐアルミの滑車が移動量に応じて回転する |
| 05 | [capillary](../src/parts/scrollbars/capillary) | 全面再設計 | ペトロール色の管にミント色の水位が追いつき、水面に一筋の光が残る |
| 06 | [ceramic-inlay-scroll](../src/parts/scrollbars/ceramic-inlay-scroll) | 全面再設計 | 深い藍の象嵌を白磁で挟み、中央の小さな金の印をつまむ |
| 07 | [clear-gutter-scroll](../src/parts/scrollbars/clear-gutter-scroll) | 微調整 | 淡い青灰色の細い軸をフォーカス時だけ太くする |
| 08 | [depth-tunnel](../src/parts/scrollbars/depth-tunnel) | 部分再設計 | トンネルの奥行きに合わせて小さな窓を二重の紫の枠で囲う |
| 09 | [ember-rail](../src/parts/scrollbars/ember-rail) | 全面再設計 | 橙の残光を引く彗星が夜の点列を渡る |
| 10 | [enamel-needle-scroll](../src/parts/scrollbars/enamel-needle-scroll) | 全面再設計 | 方位磁針の赤と白の針がスクロールに合わせ半回転する |
| 11 | [fiber-optic](../src/parts/scrollbars/fiber-optic) | 部分再設計 | 光ファイバーの束を青い光の芯へ絞る |
| 12 | [fine-progress-scroll](../src/parts/scrollbars/fine-progress-scroll) | 微調整 | 読み進めた細線からつまみへ明るさを一段上げる |
| 13 | [flush-edge-scroll](../src/parts/scrollbars/flush-edge-scroll) | 微調整 | 端に沿う平らな面と掴む側の曲面を保つ |
| 14 | [folded-welt-scroll](../src/parts/scrollbars/folded-welt-scroll) | 全面再設計 | 表裏で光の違う藤色の布が一折りされ、折り目をつまんで移動する |
| 15 | [graphite-scroll](../src/parts/scrollbars/graphite-scroll) | 微調整 | 黒鉛の軸に明度差をつけて暗い本文でも見失いにくくする |
| 16 | [ink-scroll](../src/parts/scrollbars/ink-scroll) | 微調整 | 白い余白とインク色の境界をはっきり保つ |
| 17 | [lacquer-scroll](../src/parts/scrollbars/lacquer-scroll) | 全面再設計 | 墨色の溝に漆塗りの印が滑り、細い金の一文字で読む位置を指す |
| 18 | [led-rail](../src/parts/scrollbars/led-rail) | 全面再設計 | 信号の目盛りが一段ずつ点き、黒い液晶に位置を表示する |
| 19 | [lgc-scrollbars-lens](../src/parts/scrollbars/lgc-scrollbars-lens) | 維持 | 光を屈折させる透明なレンズは本文を遮らずに位置を示せる |
| 20 | [lgc-scrollbars-mist](../src/parts/scrollbars/lgc-scrollbars-mist) | 維持 | 半透明の霧の境界が明るい背景でも読みやすい |
| 21 | [light-leak](../src/parts/scrollbars/light-leak) | 全面再設計 | 夕焼け色の光の筋が白いスリットで二つに分かれる |
| 22 | [liquid-channel](../src/parts/scrollbars/liquid-channel) | 部分再設計 | 水路の反射を絞り、流線の向きに沿って薄緑の滴を引く |
| 23 | [living-rail](../src/parts/scrollbars/living-rail) | 部分再設計 | 葉脈の中央に若草色の葉を一枚だけ重ねる |
| 24 | [magnetic-field-rail](../src/parts/scrollbars/magnetic-field-rail) | 部分再設計 | 二極の磁石が作る場に合わせ端面を珊瑚色に揃える |
| 25 | [magnetic-scroll](../src/parts/scrollbars/magnetic-scroll) | 維持 | 磁力でレールが弧を描くので持ち手を大きく見せる必要がない |
| 26 | [mechanical-shutter](../src/parts/scrollbars/mechanical-shutter) | 部分再設計 | シャッターの羽根に合わせて短い横縞を刻んだ金属板を引く |
| 27 | [mercury-rail](../src/parts/scrollbars/mercury-rail) | 部分再設計 | 鏡面の反射を細くし水銀の輪郭を際立たせる |
| 28 | [minimal-scroll](../src/parts/scrollbars/minimal-scroll) | 微調整 | 余計な境界を置かず指先の接近で幅を広げる |
| 29 | [moire-rail](../src/parts/scrollbars/moire-rail) | 全面再設計 | 二層の細密な斜線が重なる箇所だけ波打つように明暗が動く |
| 30 | [orbital-track](../src/parts/scrollbars/orbital-track) | 全面再設計 | 月の明るい面がスクロールに合わせて欠け、細い星図の上を進む |
| 31 | [outline-scroll](../src/parts/scrollbars/outline-scroll) | 微調整 | 輪郭の中心を空けて背後の線を読めるようにする |
| 32 | [paper-ribbon](../src/parts/scrollbars/paper-ribbon) | 全面再設計 | 紙の断面から栞を引き出すと赤い折り返しの上にページ位置が残る |
| 33 | [paper-tear](../src/parts/scrollbars/paper-tear) | 部分再設計 | 破れ目の両側から紙色を拾い折り返しだけを明るく残す |
| 34 | [parallel-pencil-scroll](../src/parts/scrollbars/parallel-pencil-scroll) | 維持 | 鉛筆の先が線の終端を直接指す構図が明快 |
| 35 | [perforation](../src/parts/scrollbars/perforation) | 全面再設計 | フィルムの送り穴が通過した箇所だけ琥珀に変わり、コマの中に再生位置が残る |
| 36 | [phosphor](../src/parts/scrollbars/phosphor) | 全面再設計 | オシロスコープの方眼を薄緑の走査線が横切る |
| 37 | [prism-rail](../src/parts/scrollbars/prism-rail) | 全面再設計 | 分光した色の帯から透明な三角形が現在の色を拾う |
| 38 | [punctuated-path-scroll](../src/parts/scrollbars/punctuated-path-scroll) | 全面再設計 | 句読点のように大きな点が小さな点の列を染めて進む |
| 39 | [reed-clasp-scroll](../src/parts/scrollbars/reed-clasp-scroll) | 維持 | 細身の葦の留め具が静かな罫線と釣り合う |
| 40 | [sightline-scroll](../src/parts/scrollbars/sightline-scroll) | 全面再設計 | 細い照準線の交点から左右に目印が開く |
| 41 | [soft-grip-scroll](../src/parts/scrollbars/soft-grip-scroll) | 微調整 | 柔らかい青の持ち手が押下時にわずかに締まる |
| 42 | [soft-scroll](../src/parts/scrollbars/soft-scroll) | 微調整 | 本文に沿う藤色のつまみに柔らかな膨らみをつける |
| 43 | [spectral-wake](../src/parts/scrollbars/spectral-wake) | 部分再設計 | 光跡の先で紫から桃色へ光る小さなカプセルを動かす |
| 44 | [spindle-guide-scroll](../src/parts/scrollbars/spindle-guide-scroll) | 全面再設計 | 旋盤の軸に沿って刻み入りのシルバーの筒が回る |
| 45 | [spline-seat-scroll](../src/parts/scrollbars/spline-seat-scroll) | 維持 | 接線に沿って曲がる座面だけで現在位置が分かる |
| 46 | [split-rail](../src/parts/scrollbars/split-rail) | 部分再設計 | 分岐する二本の線を薄紫の平行な二枚の板で受ける |
| 47 | [tideglass](../src/parts/scrollbars/tideglass) | 全面再設計 | 上下の砂が読み進めた量に合わせて入れ替わる真鍮の砂時計 |
| 48 | [vernier](../src/parts/scrollbars/vernier) | 全面再設計 | 細かな副尺を横切る朱色の指標に現在の百分率を刻む |
| 49 | [wave-rail](../src/parts/scrollbars/wave-rail) | 部分再設計 | 波の山に沿う一枚の青い曲面を軽く光らせる |
| 50 | [zip-seam-scroll](../src/parts/scrollbars/zip-seam-scroll) | 維持 | 閉じた縫い目と開いた歯の境界が読む位置を示す |

## ボタン

| 番号 | パーツ | 判断 | 残したい点・見直した点 |
|---|---|---|---|
| 01 | [arrowhead-button](../src/parts/buttons/arrowhead-button) | 全面再設計 | 硫黄色の矢印の後ろで二つの山形が前に送り出される |
| 02 | [aurora-button](../src/parts/buttons/aurora-button) | 維持 | 重なる極光の奥行きが文字の静けさを引き立てる |
| 03 | [balanced-primary-button](../src/parts/buttons/balanced-primary-button) | 微調整 | 青の主操作に締まった下端と明るい文字を置く |
| 04 | [bellows-button](../src/parts/buttons/bellows-button) | 全面再設計 | 休符のような六本の線が音量に合わせて波形を作る |
| 05 | [blueprint-button](../src/parts/buttons/blueprint-button) | 維持 | 青図の細いグリッドが技術的な語感と合う |
| 06 | [bookend-button](../src/parts/buttons/bookend-button) | 全面再設計 | 本棚の端で傾いていた一冊がほかの背表紙の隣に収まる |
| 07 | [braille-edge-button](../src/parts/buttons/braille-edge-button) | 全面再設計 | 点字のような小さな光が左から順に浮かび上がる |
| 08 | [calm-outline-button](../src/parts/buttons/calm-outline-button) | 微調整 | 淡い面と輪郭を青灰色で分けて副操作を明示する |
| 09 | [capsule-button](../src/parts/buttons/capsule-button) | 維持 | 丸い矢印の押し出しと硬いカプセルの対比が明瞭 |
| 10 | [closure-tab-button](../src/parts/buttons/closure-tab-button) | 全面再設計 | 封蝋のような円い留め具が回り、封筒の上蓋が開く |
| 11 | [compact-toolbar-button](../src/parts/buttons/compact-toolbar-button) | 微調整 | 小さなツールバーで余白を横に取りすぎない |
| 12 | [copper-button](../src/parts/buttons/copper-button) | 維持 | 銅板のビスと反射の精度が高く、文字を妨げない |
| 13 | [danger-button](../src/parts/buttons/danger-button) | 微調整 | 危険操作の赤を深くしてゴミ箱の輪郭を際立たせる |
| 14 | [flat-command-button](../src/parts/buttons/flat-command-button) | 微調整 | 端正な平面を保ちながら短い命令の余白を絞る |
| 15 | [folded-fin-button](../src/parts/buttons/folded-fin-button) | 全面再設計 | 二枚の紙の翼が開いて矢印と同じ方向へ向かう |
| 16 | [guilloche-button](../src/parts/buttons/guilloche-button) | 全面再設計 | 細く編んだ金のロゼットが回って招待状に箔を押す |
| 17 | [helios-button](../src/parts/buttons/helios-button) | 維持 | 太陽の円盤と蜂蜜色の面が自然につながる |
| 18 | [hinged-escutcheon-button](../src/parts/buttons/hinged-escutcheon-button) | 全面再設計 | 鍵穴の周囲で青い二枚の扉が開き、奥から白い光が届く |
| 19 | [inverted-ridge-button](../src/parts/buttons/inverted-ridge-button) | 全面再設計 | 折れ目が中央から沈み、受け皿に矢印が降りる |
| 20 | [ivory-gasket-button](../src/parts/buttons/ivory-gasket-button) | 全面再設計 | 象牙色のキーの下から罫線の入った一枚の紙が出る |
| 21 | [kinetic-button](../src/parts/buttons/kinetic-button) | 維持 | 矢印とずれるプレートで動きの方向を表現できている |
| 22 | [lg-frost-button](../src/parts/buttons/lg-frost-button) | 維持 | 小さなすりガラスの中に文字の輪郭が残る |
| 23 | [lg-pressure-button](../src/parts/buttons/lg-pressure-button) | 維持 | 圧力に応じたガラスの屈折を活かす |
| 24 | [liquid-button](../src/parts/buttons/liquid-button) | 維持 | 水面の光の流れがラベルの外側に収まる |
| 25 | [mercury-button](../src/parts/buttons/mercury-button) | 維持 | 鏡面の強い反射に黒い文字が映える |
| 26 | [mono-button](../src/parts/buttons/mono-button) | 微調整 | 等幅のコマンドにキーキャップの浅い縁を残す |
| 27 | [nixie-button](../src/parts/buttons/nixie-button) | 維持 | 暗い発光管と橙の文字が揃っている |
| 28 | [obsidian-button](../src/parts/buttons/obsidian-button) | 微調整 | 黒曜石の面で白い文字と斜めの反射を分離する |
| 29 | [offset-porcelain-button](../src/parts/buttons/offset-porcelain-button) | 全面再設計 | 斜めにずれた二枚の青い版が印刷位置へ吸い付く |
| 30 | [orbit-button](../src/parts/buttons/orbit-button) | 維持 | 軌道が文字より小さく、周回が視界を占有しない |
| 31 | [origami-button](../src/parts/buttons/origami-button) | 維持 | 折り紙の角に影が落ちる方向が自然 |
| 32 | [outline-button](../src/parts/buttons/outline-button) | 微調整 | 細い枠を明るくして暗い背景に埋もれにくくする |
| 33 | [pill-button](../src/parts/buttons/pill-button) | 微調整 | 丸い面と矢印の前後の空きを揃える |
| 34 | [porcelain-key-button](../src/parts/buttons/porcelain-key-button) | 全面再設計 | 白磁の深いキーが押し込まれて内側の影に切り替わる |
| 35 | [prismatic-cut-button](../src/parts/buttons/prismatic-cut-button) | 全面再設計 | 斜めの分光面が右から入り、青と桃色の境界が動く |
| 36 | [quiet-button](../src/parts/buttons/quiet-button) | 微調整 | 短い保存操作を軽い余白でまとめる |
| 37 | [quiet-confirm-button](../src/parts/buttons/quiet-confirm-button) | 微調整 | 確定操作を深緑の文字と淡い面に分ける |
| 38 | [ratchet-face-button](../src/parts/buttons/ratchet-face-button) | 全面再設計 | 回転目盛りが一段進み、朱の指針が角度を示す |
| 39 | [reframed-key-button](../src/parts/buttons/reframed-key-button) | 全面再設計 | 四隅のファインダーが文字の周りにピントを合わせる |
| 40 | [satin-runner-button](../src/parts/buttons/satin-runner-button) | 全面再設計 | サテンのハイライトが押す位置まで流れて小さな結び目になる |
| 41 | [shortcut-button](../src/parts/buttons/shortcut-button) | 微調整 | チェックのキーに届く手前の余白を詰める |
| 42 | [signal-button](../src/parts/buttons/signal-button) | 維持 | 点灯する小さな信号のリズムを保つ |
| 43 | [sliding-signet-button](../src/parts/buttons/sliding-signet-button) | 全面再設計 | 金色の印章が溝の端へ滑り込みチェックに重なる |
| 44 | [solid-button](../src/parts/buttons/solid-button) | 微調整 | 白文字と青のコントラストを高め主操作を強調する |
| 45 | [spinneret-button](../src/parts/buttons/spinneret-button) | 全面再設計 | 点を結ぶ細い楕円が開いてひとつの花になる |
| 46 | [stamp-button](../src/parts/buttons/stamp-button) | 維持 | 朱肉を思わせる輪郭と押し跡が明瞭 |
| 47 | [stitched-loop-button](../src/parts/buttons/stitched-loop-button) | 全面再設計 | 赤い糸で留めた栞が紙の上に下りてくる |
| 48 | [suture-button](../src/parts/buttons/suture-button) | 全面再設計 | 縫い目のステッチが左から右へ継ぎ目を閉じる |
| 49 | [tessera-button](../src/parts/buttons/tessera-button) | 全面再設計 | 散らばった四枚のタイルが正方形に揃う |
| 50 | [velvet-button](../src/parts/buttons/velvet-button) | 微調整 | 長い欧文を一行で組める幅を使い狭い時だけ均等に折り返す |

## リンク

| 番号 | パーツ | 判断 | 残したい点・見直した点 |
|---|---|---|---|
| 01 | [angle-bracket-link](../src/parts/links/angle-bracket-link) | 全面再設計 | 細い橙の括弧が行き先を捉え、右上へ矢印を送り出す |
| 02 | [archway-link](../src/parts/links/archway-link) | 全面再設計 | アーチの奥から朝日が昇り、光の道が手前へ伸びる |
| 03 | [atlas-spur-link](../src/parts/links/atlas-spur-link) | 全面再設計 | 地図上の二点を折れ線でつなぐと目的地のピンが点灯する |
| 04 | [back-link](../src/parts/links/back-link) | 維持 | 左向きの矢印を先に置く順序が戻る動作に合う |
| 05 | [blueprint-link](../src/parts/links/blueprint-link) | 維持 | 青図の目盛りを文字から離した構成が読みやすい |
| 06 | [cantilever-arrow-link](../src/parts/links/cantilever-arrow-link) | 全面再設計 | 細い梁が文字の下から伸びて先端の矢印を持ち上げる |
| 07 | [clear-destination-link](../src/parts/links/clear-destination-link) | 微調整 | 明るい背景と短い行き先の間に余白を確保する |
| 08 | [compact-route-link](../src/parts/links/compact-route-link) | 微調整 | 短い経路を濃い藤色と明るい文字で見せる |
| 09 | [compass-link](../src/parts/links/compass-link) | 維持 | 斜めに落ちる矢印が方位磁針の役割を果たす |
| 10 | [copper-wire-link](../src/parts/links/copper-wire-link) | 全面再設計 | 波形の振幅が順に反転し、銅色の再生位置が右に流れる |
| 11 | [corded-pass-link](../src/parts/links/corded-pass-link) | 全面再設計 | 留め紐から吊るした半券を起こすとバーコードが広がる |
| 12 | [corner-flight-link](../src/parts/links/corner-flight-link) | 全面再設計 | 切り離された飛行機雲の上を矢印が離陸する |
| 13 | [corner-turn-link](../src/parts/links/corner-turn-link) | 維持 | 右下の細い折れ線が余白の方向を示す |
| 14 | [cutline-link](../src/parts/links/cutline-link) | 全面再設計 | 切り込みの角度に合わせて二色の紙がずれる |
| 15 | [destination-link](../src/parts/links/destination-link) | 微調整 | 行き先と矢印の間を自然に広げる |
| 16 | [dipped-label-link](../src/parts/links/dipped-label-link) | 全面再設計 | 墨に浸したような藍の境目がゆるい曲線で文字の下まで上がる |
| 17 | [editorial-inline-link](../src/parts/links/editorial-inline-link) | 微調整 | 文章内で下線が文字に触れないようにする |
| 18 | [editorial-link](../src/parts/links/editorial-link) | 維持 | 斜体の見出しと淡い下線の組み合わせが美しい |
| 19 | [envelope-mouth-link](../src/parts/links/envelope-mouth-link) | 全面再設計 | 小さな封筒から罫線の入った手紙が起き上がる |
| 20 | [external-link](../src/parts/links/external-link) | 微調整 | 新規タブの印を文字に近づけて関係を明確にする |
| 21 | [icon-rail-link](../src/parts/links/icon-rail-link) | 微調整 | 先頭の矢印と縦罫を短いラベルに寄せる |
| 22 | [index-link](../src/parts/links/index-link) | 維持 | 余白と縦線の非対称な組み合わせを活かす |
| 23 | [index-spine-link](../src/parts/links/index-spine-link) | 全面再設計 | 色の異なる本の背から一冊が抜け出す |
| 24 | [inline-link](../src/parts/links/inline-link) | 微調整 | 本文から青と下線の二つで区別する |
| 25 | [lgc-links-lens](../src/parts/links/lgc-links-lens) | 維持 | 透明なレンズが誘導の目印になっている |
| 26 | [lgc-links-mist](../src/parts/links/lgc-links-mist) | 維持 | 小さなすりガラスの矢印が文字の邪魔をしない |
| 27 | [louver-link](../src/parts/links/louver-link) | 全面再設計 | ブラインドが開いて夕景のグラデーションが見える |
| 28 | [muted-reference-link](../src/parts/links/muted-reference-link) | 微調整 | 参照先の暗い地と文字の差を高める |
| 29 | [narrow-gate-link](../src/parts/links/narrow-gate-link) | 全面再設計 | 細い門の隙間が広がって光の通り道が現れる |
| 30 | [notch-route-link](../src/parts/links/notch-route-link) | 全面再設計 | 半券のくびれを残して矢印側だけそっと引き出す |
| 31 | [offset-title-link](../src/parts/links/offset-title-link) | 全面再設計 | 大きな明朝の下にずらした色版が原版に重なる |
| 32 | [orbital-link](../src/parts/links/orbital-link) | 維持 | 左側の大きな軌道が短いラベルに釣り合う |
| 33 | [portal-link](../src/parts/links/portal-link) | 維持 | 淡い丸い入口から行き先へ視線を誘導できる |
| 34 | [prismatic-link](../src/parts/links/prismatic-link) | 維持 | 細い分光の下線が文字と干渉しない |
| 35 | [quiet-resource-link](../src/parts/links/quiet-resource-link) | 微調整 | 資料名の余白と行間を整える |
| 36 | [rail-platform-link](../src/parts/links/rail-platform-link) | 全面再設計 | 路線図の駅を右にたどって終点を光らせる |
| 37 | [reading-next-link](../src/parts/links/reading-next-link) | 微調整 | 次の記事の前に細い見出し罫を残す |
| 38 | [retracting-link](../src/parts/links/retracting-link) | 全面再設計 | 矢印から引いた細い線が右へ巻き取られる |
| 39 | [ribbon-link](../src/parts/links/ribbon-link) | 維持 | 折り返した紙片とイタリックの組み合わせを残す |
| 40 | [rivet-bridge-link](../src/parts/links/rivet-bridge-link) | 全面再設計 | 二つの支点の間に青い橋のアーチを架ける |
| 41 | [runway-link](../src/parts/links/runway-link) | 維持 | 走路に沿って伸びる線の動きに無駄がない |
| 42 | [scored-edge-link](../src/parts/links/scored-edge-link) | 全面再設計 | 開いた紙の右下が折れて裏面の蛍光色を見せる |
| 43 | [signal-arm-link](../src/parts/links/signal-arm-link) | 全面再設計 | 信号機の腕が水平から斜めに上がり進路を示す |
| 44 | [slide-rule-link](../src/parts/links/slide-rule-link) | 全面再設計 | 横尺の朱色の指針が終端の目盛りに滑る |
| 45 | [swing-tag-link](../src/parts/links/swing-tag-link) | 全面再設計 | オレンジの値札が留め穴を軸に小さく振れて戻る |
| 46 | [tailored-edge-link](../src/parts/links/tailored-edge-link) | 全面再設計 | 点線の縫い目の先を金色の針が滑る |
| 47 | [text-arrow-link](../src/parts/links/text-arrow-link) | 微調整 | 線の細い矢印を文字とひとまとまりにする |
| 48 | [ticket-link](../src/parts/links/ticket-link) | 維持 | ミシン目と等幅書体で半券と分かる |
| 49 | [underline-link](../src/parts/links/underline-link) | 微調整 | 下線と次の行先の距離を短くする |
| 50 | [wayfinding-link](../src/parts/links/wayfinding-link) | 全面再設計 | 道標の太い矢印だけが右に向き、端から白い道が伸びる |
