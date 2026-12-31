# Periscope Toggle

Type A / CSS + Events。覗き窓を上げると水平線と朝日が現れる。真鍮のつまみがシャッターと一緒に移動する。

基準サイズ: 164×96px。展示ページの倍率ではなく、実際の部品サイズです。フォームに接続する場合はchecked/onCheckedChangeをアプリの状態へ渡します。button型switchはフォーム値を自動送信しないため、必要ならhidden inputへ反映してください。

React: checked/onCheckedChangeによる外部制御、またはdefaultCheckedで内部制御します。aria-labelを実際の機能名に変更してください。
Vanilla: 対象buttonをinitへ渡し、取り外すときはdestroy()を呼びます。同じページへ何個でも独立配置できます。
無効状態、キーボード、縮小モーションを確認してください。軽量版はイベントのみで、Canvasや毎フレームの描画処理を含みません。
上へドラッグまたは ↑ で開き、下へドラッグまたは ↓ で閉じます。Esc でドラッグを取り消せます。
