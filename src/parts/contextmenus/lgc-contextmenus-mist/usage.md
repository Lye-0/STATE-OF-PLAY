# Mist Context / Liquid Glass

霧ガラスを上下に区切り、よく使う操作を二列に、設定を横長の行にまとめる。

7件の短い操作名をグループ見出しなしで並べると、画面幅360px以上で専用の配置になります。件数が異なる場合や長い文言では一覧形式に戻ります。

## ガラスの配置
通常の同カテゴリと同じ入口・値・イベントを使います。半透明面の背後には、利用先の背景が必要です。これはCSSの背景ぼかしとハイライトによる表現で、Appleのネイティブ描画や物理的屈折の完全再現ではありません。
- 背景に応じて、ルートに `data-lg-appearance="light"` または `"dark"` を指定できます。
- 透過を抑える場合は `data-lg-material="solid"`。CSS変数 `--lgc-fill`、`--lgc-panel`、`--lgc-ink` でも調整できます。
- Reactではクラスにより素材が成立します。必要なdata属性は既存コンポーネントのHTML属性APIの範囲で渡すか、外部CSSでルートの変数を調整してください。
- `prefers-reduced-motion`、`prefers-reduced-transparency`、強制配色にフォールバックを用意しています。
- 専用GLASS LABや展示背景はアプリへ持ち込む必要はありません。

## 基礎コンポーネントの使い方
# Mist Context

濃い霧ガラスのパネルと控えめな反射で、選択行の文字も読める操作メニュー。

## 組み込み
本体フォルダーを既存のコンポーネント置き場へ配置してください。Reactは`LgcContextmenusMist`、通常サイトは`init(root, options)`を使用します。CSSとinternalの必要ファイルを一緒に配置してください。デモ文言やデータは変更できます。examplesとpreviewは実行時に不要です。

## 動作
右クリックは明示した対象だけに適用する。通常ページのメニューやタッチ長押しは奪わない。表示ボタンとShift+F10でも開く。↑↓/Home/End/文字キー、→で子階層、←で親へ。非同期アクションの重複を防ぐ。

## 状態とライフサイクル
変更コールバックは要求値を通知します。controlled値を渡した場合は親から新しい値を返してください。通常版は`update()`、`getState()`、`reset()`、`destroy()`を返します。React版はapiRefでも取得できます。取り外すときはイベント・Observer・未完了リクエストを解放します。

## 制約
このパーツはUIで、データの保存・削除・ネットワーク処理は行いません。フォーム、ルーター、実コマンドなどは利用先の実装へ接続してください。

## API
- `items` (ContextAction[]): 操作、子階層、区切り、チェック、無効状態を指定。
- `onAction` ((item, signal) => void | false | Promise): 実行先の接続。勝手な保存や削除はしません。
- `checked / onCheckedChange` (Record<string, boolean> / callback): メニュー内チェック項目の状態を制御。
- `targetLabel / targetDescription` (string): 操作対象の見出しと説明。
- `disabled` (boolean): コンポーネントの操作を無効にする。

## 既存要素への接続
`targetElement` に既存の行・カード等のHTMLElementを渡すと、展示用の対象枠を隠してその要素へ接続します。内部コンテンツは変更しません。対象はキーボードからも到達できるようにし、タッチ用のボタンからはAPIの`open()`を使ってください。`update({targetElement: null})`で標準表示へ戻せます。
