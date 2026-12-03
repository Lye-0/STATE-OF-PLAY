# B03 最終独立レビュー

10件をデザイン受理する。初回4件の構成差戻しと、List Columnの完成作例の不一致を修正後に確認した。初回snapshotは [batch-03-r1.md](batch-03-r1.md) に保存する。

| ID | 最終受理理由 |
| --- | --- |
| photo-caption-skeleton | 写真とcaptionの予定領域を主役にし、巨大な額と空き面を整理した。完成作例も写真と短い本文の同じ順序で収まる。 |
| control-console-skeleton | 広い共通previewを廃し、上の状態帯、左の読取り行、右のコマンド枠を分ける。完成作例も同期状態と実記録・コマンドの同じ構成へ合わせ、Blueprint Wireとの差を作った。 |
| stitched-page-skeleton | 紙端の外を連続糸が通り、実図版と本文予定をまたいで端を留める。点列だけの装飾から小さい綴じ構造へ深めた。 |
| open-grid-skeleton | 図版と見出し/本文を開いたグリッドとして構成し、下に別の三領域を示す。支持物ではなく予定内容の配置が主役。 |
| book-jacket-skeleton | 左右の表紙と狭い背が一つのジャケット予定面として連なる。Folded Coverの左縦図版型と異なる構成となり、巨大な別体台紙へ戻っていない。 |
| list-column-skeleton | 小さい先頭枠と行罫で実リストの4単位を予告し、完成作例も4つの実項目へ合わせた。突然大きい画像へ変わる状態不一致を解消。 |
| window-grid-skeleton | 実図版を2×2の窓で予告し、完成作例も四つのSVG窓へ対応させる。小窓数だけ違う大面型から離れた。 |
| ribbon-heading-skeleton | 実見出し予定を短いリボンに載せ、図版と本文はその下に独立して置く。巨大な空きリボン面を除いて意味を保つ。 |
| ceramic-card-skeleton | 小さい陶器のpreview面とprofile、下の本文を整理し、円形の重複と大きい支持面を除いた。完成内容も同じ位置へ収まる。 |
| letterpress-layout-skeleton | 見出し・図版・行・三つの補助片を活字の字面として組み、黒い継ぎ目の反復を除いた。完成状態の活字も同じ組版で読める。 |

全10の初回rows2/8×LTR/RTL各engine40条件に加え、変更5件を固定R2で各engine20条件再検査。loading/slot/inert/focus往復/paused/destroy、通常motion2時点・reduced/forced、同梱完成作例を確認。変更なし5件の全ソース同一性をsnapshot間で照合。

Consoleの同梱完成作例は同期状態/読取り行/コマンド、Windowは四つの図版、Listは四つの実項目に対応する。検査用に追加したfocus buttonはデザインの一部ではない。

CSSコメントを除いた表示宣言が独立R2 snapshotと最終説明同期後sourceで一致。共通操作安定化は別レビュー。Safari/iOS実機、配布/Reactの総合検証は本判定に含めない。

固定証拠：`.test-output/cst-review/batch03r2-source/`、`batch03r2-images/`、`batch03r2-{chromium,webkit}-skeletons/`。最終SHAと撮影snapshotのCSS SHAは [batch-03.json](batch-03.json)。
