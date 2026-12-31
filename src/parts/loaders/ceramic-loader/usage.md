# Ceramic Loader

釉薬のかかった二枚の角皿が、向かい合う角を入れ替える。pausedと縮小モーションに対応。通信やバックグラウンド処理は行いません。

## 組み込み

Reactは同梱のCeramicLoaderを読み込み、value（外部制御）またはdefaultValue（内部制御）を指定します。onValueChangeで値を受け取り、controllerRefから公開APIを呼べます。
通常HTMLはmarkup.htmlとstyles.cssを配置しinit(element, options)で初期化します。onDataChangeで値を受け取り、destroy()でイベントとオーバーレイを解除します。

## 運用

入力・選択はローカルの状態です。通信・永続化・処理中表示を実際のアプリに接続してください。デモの日付・ラベル・候補・ページ数は利用先で差し替えてください。React版は外側のdivをReactが、内側の要素をcontrollerが管理する分離構成です。内側へReactのchildrenを挿入せず、公開props/APIから更新します。

## 回転の確認
2番目の正方形は45度を起点に一周して同じ向きへ戻ります。停止・縮小モーションのときも、停止を処理完了として示さず、装飾だけを止めてください。
