# B01 R1 指摘の局所再確認

**RTL2件・強制配色15件の指摘は解消。** R1の履歴は上書きせず、この記録を追加する。意匠差戻し5件のR2受理とは区別する。

固定snapshot `.test-output/ws-review/batch01-corrected-source` を用い、Native Chromium / Playwright WebKit 27.2（Linux）で15件×2幅×2engineの強制配色60条件を再撮影。全15件の「次へ」と現在01が読めることを実画像で確認した。system colorsを保ち、compound control内部に限ってforced-color-adjust:noneと子の透明背景/継承文字色を使う方針は妥当。WebKitとChromiumの強制配色の実描画は同一ではないため、同一像や実Safariの保証とはしない。

Signal SetupとSplit Measureは長い実工程名を使い、2幅×2件×2engineのRTL8条件を再撮影。現在点/朱目盛がそれぞれ実目次の母線へ接続し、本文見出しへの重なりが消えた。両engineともpageerror 0。

R1で造形受理可能としたProof Steps / Contour Steps / Stage Dockに加え、Signal Setup / Split Measureの局所残件は解消した。Offset / Focus Tabs / Progress Track / Tile Route / Wide Margin Stepsの意匠差戻しは継続する。後続5件の強制配色確認は、後続バッチ全体のデザイン/操作受理を意味しない。

各CSS SHAと証拠pathは [batch-01-r1-corrections.json](batch-01-r1-corrections.json)。R1の160機能条件は前記録に残し、今回は無関係な全機能再実行を追加していない。
