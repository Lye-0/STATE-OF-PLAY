# B01 R2 独立レビュー

**8件受理・2件差戻し。** 機能と意匠は別に判定した。固定sourceと各ファイルSHAは同名JSONへ保存。

## 確認範囲

Native Chromium / Playwright WebKit 27.2（Linux）で160条件（10件×実幅360/280px×LTR/RTL×scale1/.75×2engine）。実行失敗・pageerror・ページ横はみ出し・検査対象boxのroot外脱出は0。

ウィザードは必須/emailの停止、Enter次段、次の入力へのfocus、長い4工程、完了callback1回、完了後disabled、reset、長いbeforeNextエラーとfocus復帰を確認。

通常/次/確認/エラーまたは検索展開/絞込/エラー、長文RTL狭幅、両engineのforced-colors/reduced-motion実像を比較。通常motionで操作本体のtransformはnone。React/非同期競合/配布物/実Safari/装飾motion全フレームはこのバッチ記録の範囲外。

## 可変工程の局所残件

短い2/4/7工程でfirst/last currentを両engine撮影（2件×3件数×2状態×2engine=24画像）。Channelの4工程current1は第一行の色面が実入力から離れ、Chamberの4工程current4は第二行へ下がり実入力室から離れる。長文だけの過負荷ではなく短い4項目で再現する。既定3の意匠を再び捨てる要求ではなく、折返し時の面の接続か適切な代替構成を求める。

証拠 `.test-output/ws-review/batch01r2-connections-{chromium|webkit}/control-sequence-wizard-4-0.png` と `open-plan-wizard-4-3.png`。

## 各部品

| ID | 意匠判定 | 根拠 |
|---|---|---|
| folio-chapter-wizard | 受理 | 赤と墨の組版軸、実章番号と入力下線が静かなAを構成。RTL/forced修正後も成立。 |
| station-route-wizard | 受理 | 短い信号経路と横の入力面の非対称が成立し、RTL現在点も母線へ接続。 |
| folded-step-wizard | 受理 | 実進捗dialから下へ通る読取り基準と右の実入力列で独自の計器構成。円を単に飾りとして加えた案から改善。 |
| stone-path-wizard | 受理 | 黒鉛の読み面・黄色の現在輪郭・細い本文端で軽い工業的構成が成立。操作本体のclipを避けfocusも保つ。 |
| ledger-procedure-wizard | 受理 | 右の実測定目次と左の入力列が成立し、RTL目盛も基準線へ接続。 |
| index-flap-wizard | 受理 | 短い実キーbankから現在キーだけが入力面の保持端へ差し込み、完了・未到達はbankに留まる。右側目次の小記号追加から構成の差へ改善。 |
| control-sequence-wizard | 局所差戻し | 既定3工程では現在区間が入力面へ連続しA意匠は改善。しかし短い4工程でも3+1へ折返し、現在1が入力面から切れた別の板になる。2/4/7工程の接続を保つか折返し時の適切な代替が必要。 |
| stitched-journey-wizard | 受理 | 実項目名と値を隣り合う象嵌面へ組み、フォーム自体で独自性が成立。長いラベルも高さを伸ばし入力値を保持。 |
| open-plan-wizard | 局所差戻し | 既定3工程では入力室と現在キーの開口が成立。短い4工程のcurrent4が第二行へ離れ、入力室から切断される。任意件数で面の関係を維持する局所修正が必要。 |
| bookend-stage-wizard | 受理 | 入力面→送り→実工程ドックの独自の上下関係。旧支持物を残さず、実手順がドックとして働く。 |

詳細SHA・実高・証拠は [batch-01-r2.json](batch-01-r2.json)。初期96件とR1履歴は上書きしていない。
