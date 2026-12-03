# B02 最終独立レビュー

**10件受理。** R1で差戻した七件は、巨大な支持物を撤去した後のB収束/既存A類似を、実入力と実結果に即した素材・面・形の再設計で解消した。Aの個性は全件別DOMグリッドだけでなく、成形面・LCD・記入紙・索引・照合盤という実操作面でも成立する。

## 検査と最終局所補正

Native Chromium / Playwright WebKit 27.2（Linux）、R2固定sourceで160条件（10件×実幅360/280px×LTR/RTL×scale1/.75×2engine）を再実行。実行失敗/pageerror/ページ横はみ出し/検査対象boxのroot外脱出0。ウィザードの必須停止→Enter次段とfocus→長い4工程→完了1回→reset→エラー、検索の無効候補skip→Enter選択1回→submit→filter→clear/focus→error→Escapeを確認した。

通常・次/確認/エラー、検索展開/絞込/エラー、長文RTL、forced/reducedの両engine実像を比較。最終の変更は作者CSS3件のみで、構成と処理は不変。Softbound本文の対比は外面5.39〜5.90:1、補助文の成形面最暗部4.66:1、送りgradient5.65〜7.65:1。Foldedはgutter38px、query/copy軸46pxとし、既定meta五件全てがRange1行。Keyframeはplaceholderだけでなく実値もCanvasTextとなり、両engineで同色/opacity1を確認し、入力済みの実像でも読める。

これは対比を全色網羅して認証する記録ではなく、指摘した局所roleの数値確認。React/非同期競合/配布物/実Safari/全animationフレームは範囲外。共有wizard error補正は別の全体共有レビューで扱う。

## 個別意匠

| ID | 判定 | 根拠 |
|---|---|---|
| clipped-page-wizard | 受理 | 実際の値と下の項目captionを一枚の索引カードへ組み、フォームそのものに材料と読み順の差が出る。小カウンタだけだったR1から改善。 |
| blueprint-stage-wizard | 受理 | 柔らかい成形面が実label/input/次送りへ連続し、浅い押し縁と色の階調が役割を持つ。R1の小矩形だけの違いから改善。本文/補助/nextの局所対比も補正済み。 |
| ribbon-stage-wizard | 受理 | 通常幅で章見出し/説明と実入力が並列になり、狭幅は自然に縦へ続く編集構成。 |
| ceramic-stage-wizard | 受理 | 短い工程キーと実入力のLCD読取り窓へ材料差を集中し、金属の押し面と実値が一体で働く。forced placeholderと実値をCanvasTextへ補正し、両engineで実表示を確認。 |
| letterpress-stage-wizard | 受理 | 実記入紙の浅い重なりと下の送り印で一体の書類操作を作り、小ノードと色替えだけのR1から改善。 |
| card-catalog-search | 受理 | meta索引と実候補copyを隣接させ、巨大引出しを使わず検索情報の照合で差を作る。 |
| radar-window-search | 受理 | 左の実フィルタと右の候補列の関係が明快で、小さい非対称構成が用途に対応。 |
| folded-query-search | 受理 | 入力と実候補copyの軸、実metaを保持するgutterが連続して機能し、暗い通常リストだけのR1から改善。gutter38pxで標準codeを一行保持し、query/copy軸を46pxへ揃えた。 |
| stone-desk-search | 受理 | 実対象キーと同じ結果盤へ候補・照合code・操作を置き、独立白カードBから用途に即した盤面へ改善。 |
| letterpress-query-search | 受理 | 実資料を紙片として2列で比較し、狭幅は1列へ切替。入力窓と資料見出し・metaの紙面が一貫し、既存Margin/Typesetterとは材料/配置とも区別。 |

最終source全ファイルのSHA256とlive sourceとの一致を [batch-02.json](batch-02.json) に保存。R1/R2は履歴として保持。
