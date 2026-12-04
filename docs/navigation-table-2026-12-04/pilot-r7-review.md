# 先行更新 r7 — Stone受理 / Relay局所保留

Stoneは審美方向を受理。320連続bandの最後summaryが丸底で切れる問題は新原寸で解消し、desktopの明面へ白文字が遅れる問題も0.5–0.7秒の標本では見られない。Book/Caliperの前回の審美方向受理を保持する。

Relayは文字をclipで消す機構を撤回し、実sort列のheader＋値セル群を比較bayへ移す方向へ改善。ただし **落着き後も本文先頭が約42px右へずれ、隣列が隠れる実不具合** が残るため受理保留。`pilot-r7-chromium/folded-register-table-1040-selected.png` と動画0.8–1.5秒で継続を確認した。

原因は作者 `td{position:relative}` と共有 `[data-first-column]{inset-inline-start:42px}` の競合。stickyではなくrelativeのオフセットになり、本文列だけが本来の位置から動く。比較bayのposition/insetを明示してheaderと実値を揃え、値を遮らず列を渡す連続像を再確認したい。

新option `comparisonFirst` は同じviewColumnsでcolgroup/thead/tbodyを描画し、元schema/widths IDは保持するソースを確認した。controlled/manualの実運用・RTL・狭幅スクロール復帰は独立browser検査しておらず、この読取りで全機能受理とはしない。

記録：[pilot-r7-review.json](pilot-r7-review.json)。Stone/Relayの原録画最初1.6秒を10fpsで再読、全動画の実時間再生ではない。収録前後と独立10ファイルsnapshotのSHA一致。作者source変更なし。
