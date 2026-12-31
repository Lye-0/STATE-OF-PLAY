# Vertical Sleeve Toggle

縦溝に沿って上下に引くスイッチ。ノブの刻みと端のランプが位置を示す。

Type B / CSS + Events。

基準サイズ: 48×84px。展示ページの倍率ではなく、実際の部品サイズです。フォームに接続する場合はchecked/onCheckedChangeをアプリの状態へ渡します。button型switchはフォーム値を自動送信しないため、必要ならhidden inputへ反映してください。

React: checked/onCheckedChangeによる外部制御、またはdefaultCheckedで内部制御します。aria-labelを実際の機能名に変更してください。
Vanilla: 対象buttonをinitへ渡し、取り外すときはdestroy()を呼びます。同じページへ何個でも独立配置できます。
無効状態、キーボード、縮小モーションを確認してください。軽量版はイベントのみで、Canvasや毎フレームの描画処理を含みません。

下へドラッグまたは ↓ でオン、上へドラッグまたは ↑ でオフ。操作中の Esc は変更を取り消します。
