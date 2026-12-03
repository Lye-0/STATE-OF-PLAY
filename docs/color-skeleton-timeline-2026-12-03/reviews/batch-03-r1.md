# B03 初回独立レビュー

5件受理、4件構成差戻し、List Columnの完成作例1件調整。機能成功とデザイン判定を分ける。

| ID | 判定 | 根拠 |
| --- | --- | --- |
| photo-caption-skeleton | 受理 | 写真とcaptionの予定領域を主役にし、巨大な額と空き面を整理した。完成作例も写真と短い本文の同じ順序で収まる。 |
| control-console-skeleton | 構成差戻し | B02 Blueprint Wireと同じ左上大面＋右3片＋下profile/本文に見える。色や光の差だけでなく、状態・読取り・コマンドの予定領域を個別構成に結びたい。 |
| stitched-page-skeleton | 構成差戻し | 共通hero/profile/linesに左の点列だけが添わり、糸が予定内容を留める関係が読めない。巨大な背を戻さず、紙の外縁を留める構造を深めたい。 |
| open-grid-skeleton | 受理 | 図版と見出し/本文を開いたグリッドとして構成し、下に別の三領域を示す。支持物ではなく予定内容の配置が主役。 |
| book-jacket-skeleton | 構成差戻し | B02 Folded Coverと同じ左縦図版＋右見出し/本文＋下3片に寄る。実ジャケットの表紙・背・返しを予定領域へ関係付けたい。 |
| list-column-skeleton | 読み込み造形受理／完成作例調整 | 読み込みは小さい左片＋右行の4項目で実リストを示すが、完成作例は一枚図版＋4段落へ変わる。同梱slotを実リストの単位に合わせたい。 |
| window-grid-skeleton | 構成差戻し | Console/Wireと同じ大面と右小枠で、窓数の差だけへ寄る。窓を実際の複数媒体の予定配置として組み直したい。 |
| ribbon-heading-skeleton | 受理 | 実見出し予定を短いリボンに載せ、図版と本文はその下に独立して置く。巨大な空きリボン面を除いて意味を保つ。 |
| ceramic-card-skeleton | 受理 | 小さい陶器のpreview面とprofile、下の本文を整理し、円形の重複と大きい支持面を除いた。完成内容も同じ位置へ収まる。 |
| letterpress-layout-skeleton | 受理 | 見出し・図版・行・三つの補助片を活字の字面として組み、黒い継ぎ目の反復を除いた。完成状態の活字も同じ組版で読める。 |

独立Chromium/Playwright WebKit 27.2（Linux）。rows2/8×LTR/RTL各engine40条件、loading/slot/inert/focus往復/paused/destroy通過。通常motion2時点とreduced/forced、同梱loaded作例を確認。

固定証拠：`.test-output/cst-review/batch03-source/`、`batch03-images/`、`batch03-{chromium,webkit}-skeletons/`。loaded-default-ltr画像は同梱完成例、loaded画像中の追加buttonはfocus検査用。最終SHAは [batch-03-r1.json](batch-03-r1.json)。
