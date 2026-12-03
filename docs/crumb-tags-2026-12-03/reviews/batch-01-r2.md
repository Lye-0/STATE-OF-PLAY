# Batch 01：再構成案の独立レビュー

初回案から、連続レール・索引の切欠き・蛇腹紙帯・欄外組版・切取り紙帯・糸で留めた短冊・栞という小さい構造へ進んだ。Aの個性を回復する方向として評価する。ただしこの版は以下の残件のため最終承認前。

独立証拠は `.test-output/crumb-tags-review/batch1b-images/`。360/280pxの通常/メニュー展開を撮影し、長い日本語祖先と改行のない英数字の現在地について全10件×LTR/RTLの20条件を実操作した。ページ横overflowなし、メニューがviewport内、Escape後の省略buttonへのfocus復帰を通過。forced-colorsはRail/Folded/Stitchedの代表3件で文字と現在地、装飾非表示を確認した。固定版のSHAは [batch-01-r2-sha.json](batch-01-r2-sha.json)。

残件:

- Railは長文で複数行になるとレールが最終行の下だけにあり、上段の接点が浮く。各行への接続/一列窓等のfallbackが必要。
- Stoneは狭幅で現在地だけが次行の独立した丸いピルとなり、タグ/フィルターに見える。石片を経路として接続する関係が必要。
- Folded/Stitchedは既定の短い四項目でも現在地だけが次行へ落ちる。装飾paddingを再配分し、短い経路が収まる余地を確認する。長文による自然な折返し自体は禁止しない。
- Open Markerは上下左右が閉じた通常の矩形barに近い。開いた始端/終端の実形状と、現在地を保持する関係へ深める。
- 省略buttonがRail40×36、Folded30×40、Ledger32×32、Console30×36、Stitched28×40、Open32×40、Bookmark28×40pxだった。作者提示の40px操作面に合わせる。

Archive/Ledger/Perforated/Console/Bookmarkは、初回の小装飾だけの構成から素材が経路を作る構成へ進んだ。上記のhitや折返し等を直した版で最終判定する。
