# 共有操作域・強制配色 guard 最終レビュー

受理。48 wizard＋新検索15をChromiumとPlaywright WebKit 27.2（Linux）で126描画条件、全実画像を再読した。実入力文字Review2026/Designと候補strong/small/metaを含めsystem色の文字と面が組になることを確認。作者の背景を残した文字だけの補正にはしない。

Contour next backingのHighlightがCanvasTextと衝突する1件は差戻し後、forcedだけpseudo非表示へ変更。両engine追加2条件で読み面/文字の対を画像確認し解消。通常造形は維持。

全48 wizardの通常小幅footerは実測44×44px以上・transform none。B01 Channel/Chamberの4/7工程は最終shared graphで両方向・2幅・scale1/.75の64条件を追加し、全工程のnative入力/完了一度/hiddenfocusなし/minHit44以上を確認。Legacy7修正は112条件、Notched errorは8条件を追加し通過。

共有変更はCSSのみ。wizard.ts / workbench/search.tsのbaseline差分なし。LGC root classを明示除外し、LGCの新規forced実査は今回行っていない。作者の[除外画像照合](../glass-exclusion.json)とは区別する。

SHA-256と検査の制限は隣のJSON。forced画像はLTR/320/reduceでのtyping・読取り確認であり、全workflow・全OSテーマの網羅保証ではない。実Safariは未検証。
