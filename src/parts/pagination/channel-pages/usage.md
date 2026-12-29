# Channel Pages

溝の中にキーを収め、下の再生位置をドラッグして試聴先を決める。 pageScrubber が有効な場合、つまみの操作中は番号をプレビューし、変更の確定時に通知します。リンクを使う場合はつまみを表示しません。

刻まれた連続溝の中で、現在の頁を金属の小窓として読む。hrefForPageを指定すると通常リンクになります。データの取得やルーターは利用先へ接続します。

## 組み込み

Reactは同梱のChannelPagesを読み込み、value（外部制御）またはdefaultValue（内部制御）を指定します。onValueChangeで値を受け取り、controllerRefから公開APIを呼べます。
通常HTMLはmarkup.htmlとstyles.cssを配置しinit(element, options)で初期化します。onDataChangeで値を受け取り、destroy()でイベントとオーバーレイを解除します。

## 運用

入力・選択はローカルの状態です。通信・永続化・処理中表示を実際のアプリに接続してください。デモの日付・ラベル・候補・ページ数は利用先で差し替えてください。React版は外側のdivをReactが、内側の要素をcontrollerが管理する分離構成です。内側へReactのchildrenを挿入せず、公開props/APIから更新します。

ページ番号のつまみはドラッグ中に移動先を表示し、離すと確定します。pageScrubber を false にすると非表示になります。hrefForPage の指定時はリンクで移動します。
