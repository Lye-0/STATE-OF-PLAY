# Batch 05：最終独立レビュー

10件のデザインを承認する。小型化だけを受理理由にせず、素材がラベルを保持する関係と選択状態の読みやすさを確認した。

| 対象 | デザイン判断 |
| --- | --- |
| embossed-label-tags | 浅い型の縁・活字の圧・選択時の沈みが同じ紙面上に成立する。単なる枠線ボタンという差戻しを解消。 |
| drafting-note-tags | 薄い製図の基準線と角がラベルを整理する。線の面積を抑え、読み取り面は連続する。 |
| ribbon-end-tags | 端の折りと短いリボン面を保ち、大きい帯にせず選択面を判別できる。 |
| recessed-chip-tags | 外のくぼみと内チップを分離し、左の抜きと内周の陰影で保持関係が読める。普通の丸ボタンからの再構成を受理。 |
| letterpress-tags | 活字の小片と組版の基準を残し、選択の押し面が小さい情報単位を保つ。 |
| prism-tags | 切子状の外形を維持し、移動反射を淡くして中央の文字を横切る光の優位を抑えた。 |
| copper-tags | 銅縁の厚みを保ち、補助文字・ラベルと選択状態を金属の反射より先に読める。 |
| aperture-tags | 小さい開口のモチーフを残し、選択ラベルの配置と密度を整えた。 |
| warm-category-tags | 温かい活字と下線を維持し、件数を同じ行へ戻してタグの情報単位を保つ。 |
| etched-level-trail | 共通40px化後の余白を再配分し、浅い彫りと現在地の溝を保つ。祖先・省略文字を明るくして最明部でも読める。 |

独立fixtureのChromium／Playwright WebKit 27.2（Linux）で通常360px・狭幅280pxを確認。20タグは選択・Space解除・削除・長い日本語/非改行英数字/8桁件数のLTR/RTL各engine40条件を通過。Etchedは最終通常/狭幅画像を独立確認、長文・RTL・menu等は作者の全96件両engine検査を補完根拠とする。Safari/iOS実機の検証ではない。

最終R2のRail／Stitched／Embossed／Recessedは、初回の共通ボタンに近い構成から、それぞれレール保持・布と糸・紙の型押し・くぼみと内チップへ再構成されている。選択文字をinkへ戻した6件の確認値は4.75〜6.70（文字が載る実面で算出）。全96件の包括的なコントラスト適合判定ではない。

証拠：`.test-output/crumb-tags-review/tags-r2-{images,webkit-images,records.json,checks.json}`、`selected-contrast-final.json`。最終SHAは [batch-05.json](batch-05.json)。説明同期後の表示宣言は不変。
