# Viewfinder Profile

四隅のピント枠が顔に寄り、今撮影する人を示す。

四つの角が実肖像だけを焦点化するプロフィール。元のファインダーの主形を保持し、競合していた外面の矩形/下線/背景付き名前枠を廃止する。76pxの写真と外7pxの三太角を一つの階層へ揃え、16pxの本人名を12pxの距離で置く。選択の縮小を廃し、画像・角・native当たりは固定する。

## 内容と状態の接続
画像が読み込めないときはイニシャルを表示。氏名や在席状態を外部から渡し、存在しないオンライン状態を捏造しない。ユーザーの選択とプロフィール表示は別の機能です。

Reactのpropsは `react/ViewfinderProfile.tsx` がexportする `ViewfinderProfileProps`、通常DOMは `init(root, options)` の型を参照してください。
通常DOMの返り値は `getState()`、`update(options)`、`reset()`、`destroy()`、`setPaused(boolean)` を持ちます。
`value`、`current`、`expanded`を渡した場合は外部制御となります。要求値のcallbackを受けたら利用先の状態を更新してください。

## ReactとDOMの担当範囲
Reactは外側とchildrenを所有し、data-sg-owned内部はcontrollerが専有します。同じ入力DOMを両者が書き換える構成にはしません。SSRの初期表示にはエスケープ済みの実マークアップを使います。取り外し時はイベント・Observerを解除します。

## 実装の差し替え
マークアップ内のdata-sg-configは通常HTMLのサンプル値です。initのoptionsで上書きできます。デモの人物・履歴・成功表示を実データと混同しないでください。
