# Batch 01：最終独立レビュー

10件のデザインを承認する。巨大な縦面を廃し、小さい経路の中へ各素材の接続・保持・紙端を再構成した。Aを同じslash列へ揃える初回案は差戻し、以下の最終構造を受理した。

| 対象 | デザイン判断 |
| --- | --- |
| archive-route-trail | 祖先が浅い索引の連続した切欠きになり、現在地が同じ紙端の索引として読める。本文カードを廃した。 |
| rail-junction-trail | 実駅と省略分岐が二本の線路へ接続し、折返し時も各行の下に線路がある。現在地の小さい停留面を保つ。 |
| folded-index-trail | 蛇腹の紙帯が経路全体を作る。折りは項目の端にあり、文字面を強く二分しない。 |
| stone-path-trail | 小さい石片を方向接続が結び、フィルター列との差を作る。大きい縦の石段を廃した。 |
| ledger-margin-trail | 祖先の細字と現在地の活字が欄外基準線へ接続するコンパクトな二段組。大きい罫線帳票ではない。 |
| perforated-path-trail | 項目境界と下端の切取り形を一枚の紙帯へまとめ、経路と紙の連続を保つ。 |
| console-route-trail | 実キーが浅い共通の保持溝へ収まり、現在地の支持面を区別する。大きい縦の筐体列を廃した。 |
| stitched-route-trail | 短冊の穴を共通の糸が通り、実際の経路を結ぶ。破線を足しただけの表現から改善した。 |
| open-marker-trail | 閉じた入力barを廃し、始端の開きと現在地外側の短い保持端を分ける。 |
| bookmark-route-trail | 現在地の面と下の切欠きが一枚の栞になり、祖先の紙片列と対応する。 |

機能はデザインと分けて確認した。ChromiumとPlaywright WebKit 27.2（Linux）の独立fixtureで、360/280pxの通常・省略メニュー展開、全10件×長文×LTR/RTLを実行した（各engine20長文条件）。ページの横overflowなし、メニューがviewport内、Escape後の省略buttonへのfocus復帰を通過し、全省略buttonの40×40px以上を確認した。Folded/Stitched/Stoneの既定四項目は280px実幅でも一行になる。長文での自然な折返しは維持する。forced-colorsは代表3件等で文字・現在地と装飾非表示を確認した。

Railは最終追加の詳細度競合を差戻し、古いslashのcontent/positionをresetした版で再撮影した。通常・長文RTL・forced-colorsとも線路/文字/現在地を確認した。他9件は検査後のCSS不変をハッシュで照合し、無関係な再検査を増やしていない。

証拠は `.test-output/crumb-tags-review/batch1c-images/` と `batch1c-webkit-images/`、Railの最終版は `batch1d-images/` と `batch1d-webkit-images/`。寸法・操作結果は各 `*-checks.json`。最終CSS/説明のSHA-256と各件の理由は [batch-01.json](batch-01.json) に記録した。

Safari/iOS実機確認とは区別する。React/全配布と後続タグの共有runtime修正については主担当の検査・最終共有修正レビューを別に扱い、このCSSバッチのデザイン承認から推定しない。
