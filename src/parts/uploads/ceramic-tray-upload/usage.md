# Ceramic Tray Upload

乳白色の皿を傾け、中央に置いた小さなプリントを持ち上げる。

一覧に複数のファイルがあるときは、行にポインターを合わせるか、フォーカスを移すと表示が切り替わります。サムネイルを押すとプレビューを固定でき、もう一度押すと解除できます。選択順や送信内容は変わりません。

磁器の皿にファイルを置き、個別の小皿で受領を見せる。送信先・送信処理は利用先で実装してください。accept・サイズ確認はクライアント側の補助で、サーバー側検証の代わりではありません。

## 組み込み

Reactは同梱のCeramicTrayUploadを読み込み、value（外部制御）またはdefaultValue（内部制御）を指定します。onValueChangeで値を受け取り、controllerRefから公開APIを呼べます。
通常HTMLはmarkup.htmlとstyles.cssを配置しinit(element, options)で初期化します。onDataChangeで値を受け取り、destroy()でイベントとオーバーレイを解除します。

## 運用

入力・選択はローカルの状態です。通信・永続化・処理中表示を実際のアプリに接続してください。デモの日付・ラベル・候補・ページ数は利用先で差し替えてください。React版は外側のdivをReactが、内側の要素をcontrollerが管理する分離構成です。内側へReactのchildrenを挿入せず、公開props/APIから更新します。
