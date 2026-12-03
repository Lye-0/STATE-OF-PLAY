# Category Shelf

実分類を切り替える小さな棚を持つコマンド。実際の候補群を絞り込み、広い読取面と滑らかな選択で検索から実行へつなぐ。


操作の札を独立した小棚に載せ、現在の操作だけを前へ選ぶ。

## 組み込み
本体フォルダーを既存のコンポーネント置き場へ配置してください。Reactは`ShelfCommand`、通常サイトは`init(root, options)`を使用します。CSSとinternalの必要ファイルを一緒に配置してください。デモ文言やデータは変更できます。examplesとpreviewは実行時に不要です。

## 動作
native dialogを使う。open時に検索入力へ、Escapeで閉じて開いた要素へ戻る。矢印で候補、Enterで実行、Backspaceで上の階層へ。hotkeyのグローバル登録は明示指定のみ。非同期処理と取り外しの競合を保護する。

## 状態とライフサイクル
変更コールバックは要求値を通知します。controlled値を渡した場合は親から新しい値を返してください。通常版は`update()`、`getState()`、`reset()`、`destroy()`を返します。React版はapiRefでも取得できます。取り外すときはイベント・Observer・未完了リクエストを解放します。

## 制約
このパーツはUIで、データの保存・削除・ネットワーク処理は行いません。フォーム、ルーター、実コマンドなどは利用先の実装へ接続してください。

## API
- `items` (CommandItem[]): コマンド、グループ、ショートカット、子階層を指定。
- `open / onOpenChange` (boolean / callback): 表示を外部制御。
- `onExecute` ((item, signal) => void | false | Promise): 処理中の重複を抑止。falseなら開いたまま。例外はエラー表示。
- `hotkey` (boolean): trueでCtrl/Cmd+Kを登録。ギャラリーではfalse。
- `apiRef` (Ref<WorkbenchAPI>): Reactからopen()/close()を呼べる参照。


## この意匠の追加操作

`groupNavigation="tabs"` を既定にし、実分類のbuttonから候補を絞り込めます。`group` と `onGroupChange` でcontrolledな分類も扱えます。検索文字は現在の分類へ適用され、リセット/再表示で通常の状態へ戻ります。
