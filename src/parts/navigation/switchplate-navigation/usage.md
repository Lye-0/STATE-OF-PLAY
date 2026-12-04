# Contact Routes

現在の実セクションが一つの接触面へ沈み、子リンクの開きへつながる。


切替板を均等な二列に収め、現在地を沈み込む淡色の板で示す。枠と現在地欄の重複を減らす。

## 組み込み
本体フォルダーを既存のコンポーネント置き場へ配置してください。Reactは`SwitchplateNavigation`、通常サイトは`init(root, options)`を使用します。CSSとinternalの必要ファイルを一緒に配置してください。デモ文言やデータは変更できます。examplesとpreviewは実行時に不要です。

## 動作
リンクは実際のhrefを保ち、中クリック・Ctrl/Cmdクリックを妨げない。一般のナビゲーションにはrole=menuを付けない。階層はdisclosure。モバイルはdialogで開き、Escape・閉じる・フォーカス復帰を支援する。

## 状態とライフサイクル
変更コールバックは要求値を通知します。controlled値を渡した場合は親から新しい値を返してください。通常版は`update()`、`getState()`、`reset()`、`destroy()`を返します。React版はapiRefでも取得できます。取り外すときはイベント・Observer・未完了リクエストを解放します。

## 制約
このパーツはUIで、データの保存・削除・ネットワーク処理は行いません。フォーム、ルーター、実コマンドなどは利用先の実装へ接続してください。

## API
- `items` (NavigationItem[]): ラベル・href・子リンク・アイコン・バッジ。
- `layout` (header | sidebar | dock | mobile): 置き場所に合うレイアウトを指定。
- `active / onActiveChange` (string / callback): 現在地のID。リンクを移動して外部状態から反映可能。
- `onNavigate` ((item, event) => void | false): 通常はネイティブリンク。falseで既定移動を止めルーターへ接続。
- `open / onOpenChange` (boolean / callback): モバイルナビゲーションの表示を制御。

## 子階層の選択と展開（v4.12.5）

「もっと見る」の子リンクを選ぶと、非制御時は現在地の名前・`aria-current`・親の展開ボタンの選択状態が更新されます。`active` を指定して制御する場合は、`onActiveChange` を受けて親から新しい値を渡してください。子一覧の内部だけをスクロールしている間は開いたままです。ページや周囲の領域をスクロールすると閉じます。リンク先URLと中クリック・修飾キー操作は導入先の通常のリンクとして維持します。

## 現在地
既定は`currentPresentation="footer"`で、実リンク自身の現在地表示を使います。追加の現在地要約が必要な場合は、既存の`inline`や`window`などを明示指定できます。
