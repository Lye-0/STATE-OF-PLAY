# Embossed Label Tags

浅い紙の型と文字の圧で情報を示し、選択時は面が静かに沈む型押しタグ。

ラベルと件数を一つの情報として表示します。selectableで複数選択、removableで独立した削除ボタンを有効にできます。

## 組み込み

Reactは同梱のEmbossedLabelTagsを読み込み、value（外部制御）またはdefaultValue（内部制御）を指定します。onValueChangeで値を受け取り、controllerRefから公開APIを呼べます。
通常HTMLはmarkup.htmlとstyles.cssを配置しinit(element, options)で初期化します。onDataChangeで値を受け取り、destroy()でイベントとオーバーレイを解除します。

## 運用

入力・選択はローカルの状態です。通信・永続化・処理中表示を実際のアプリに接続してください。デモの日付・ラベル・候補・ページ数は利用先で差し替えてください。React版は外側のdivをReactが、内側の要素をcontrollerが管理する分離構成です。内側へReactのchildrenを挿入せず、公開props/APIから更新します。
