# Batch 04：最終独立レビュー

10件のデザインを承認する。小型化だけを受理理由にせず、素材がラベルを保持する関係と選択状態の読みやすさを確認した。

| 対象 | デザイン判断 |
| --- | --- |
| bookbinding-tags | 綴じ側の小さい孔と紙端がラベルを支える。巨大な表紙面をやめ、選択紙の押し面を区別した。 |
| rail-marker-tags | 外レール・留め具と内側のマーカー板の間に空隙があり、支持関係が読める。単なる左右線からの再構成を受理。 |
| foldback-tags | 折り返しを文字面の端に限定し、紙片の厚みと現在選択の面を小さい寸法で保つ。 |
| stone-chip-tags | 浅い石片の縁と沈みで素材を残し、数値とラベルを同じ小面で読む。 |
| receipt-tags | 短い切断端と紙端がレシートを示す。縦に長い帳票を小さい情報片へ再構成した。 |
| loop-label-tags | 端の小さい保持環がラベル片を留める。装飾を文字面へ拡大せず独自性を残す。 |
| instrument-tags | 小さい計器枠と件数窓で構成し、枠よりラベルと選択状態を優先する。 |
| stitched-label-tags | 布面と上下の連続糸・左右の往復糸を別の層で示す。破線の一般ボタンから布を留める構造へ戻した。 |
| bracket-tags | 読み面を開いた括弧端で保持し、閉じた共通カードにはしない。 |
| index-flag-tags | 紙端の索引片を外側に残し、ラベルと件数は一体の小面として読む。 |

独立fixtureのChromium／Playwright WebKit 27.2（Linux）で通常360px・狭幅280pxを確認。20タグは選択・Space解除・削除・長い日本語/非改行英数字/8桁件数のLTR/RTL各engine40条件を通過。Etchedは最終通常/狭幅画像を独立確認、長文・RTL・menu等は作者の全96件両engine検査を補完根拠とする。Safari/iOS実機の検証ではない。

最終R2のRail／Stitched／Embossed／Recessedは、初回の共通ボタンに近い構成から、それぞれレール保持・布と糸・紙の型押し・くぼみと内チップへ再構成されている。選択文字をinkへ戻した6件の確認値は4.75〜6.70（文字が載る実面で算出）。全96件の包括的なコントラスト適合判定ではない。

証拠：`.test-output/crumb-tags-review/tags-r2-{images,webkit-images,records.json,checks.json}`、`selected-contrast-final.json`。最終SHAは [batch-04.json](batch-04.json)。説明同期後の表示宣言は不変。
