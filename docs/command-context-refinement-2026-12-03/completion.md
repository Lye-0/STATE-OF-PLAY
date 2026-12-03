# コマンドパレット・右クリックメニュー 再修正記録

前回のae207313を基準に全96点を、配色・構図・質感・動き・操作性から再点検した。A74点を再設計・調整し、B22点の作者意匠を維持。Liquid Glass各2点は対象外とした。IDと比較番号は引き継いでいる。

[全96点の比較HTML](report.html) / [代表8点の動き](motion.html) / [個別対応](progress.json) / [独立レビュー](final-review.md) / [検証結果](verification.json)

## 変更

UI系skillsは主に配色の役割と読みやすさを参考にした。Aへ動きや構図の制約を一律に課さず、落ち着いたnavy・plum・charcoal・明色の面に、実候補の配置と自然な応答を組み合わせた。強い原色、厚い切角、金縁、巨大な架空の支持物を整理した。

Atlasの不均一な浮遊面、実候補を横に送るReel、選択した実説明を読むSelection Desk、実分類を切り替える棚とDrawer、実祖先を示すBranch Desk、左右に連なるThreads、縦組のReading Spines、操作名のType Constellationなど、読む関係と操作に構図の違いを持たせた。静かな端末・索引・リストも代表として残した。

初回比較で似すぎた構図を18点差し戻し、再構成した。狭幅の一字折返しや空セルの面色も修正。通常motionの幾何検査で見つかったOrbitの最下段との接近は、余白を確保して修正した。最悪位相の独立実測でも9pxの間隔がある。

浮遊や押下は滑らかに続き、再描画で未変更の項目が瞬間移動しないよう位相を維持する。操作の確定は即時。pause・reduced-motionに対応し、選択面は開いたままの画面幅変更にも追従する。検索入力、実分類、実階層、checked、async、focus復帰、解除後の処理も確認した。

## 確認結果

| 範囲 | 結果 |
| --- | --- |
| 全96点の機能 | Chromium/WebKit各192条件。通常幅・狭幅、検索、階層、keyboard、IME、controlled、checked、async false/error、長文RTL、viewport、disabled/reset/destroy |
| 分類・検索・祖先・位相 | 両engine各15条件。実データ、controlled group、入力focus、検索IME、再描画の位相、pause、画面幅変更 |
| 通常motionの配置 | 両engine各236条件。全96点×2幅、円環の実候補数3〜8、浮遊20位相でnative操作領域の非重複 |
| motion設定 | 両engine各96点。bounded hover、pause、reduced-motion、forced-colors。操作片の微かな移動を禁止する検査ではない |
| 実サイト | 96点×1440/390pxの192組で一覧と詳細の実操作 |
| 配布 | 4形式×2配置の768ソース群。source/text ZIP1536件、28416ファイルの内容とCRC照合。384ブラウザ例に加え、最終追補4点の16例と12 resize条件 |
| React | Strict Mode、親props変更、controlled open、disabled、開いたままのunmount、modal/focus/scrollの後片付け |
| その他 | 関連単体21件、既存workbenchブラウザ42チェック、app/React/tools型検査、production build（3861 modules） |
| Liquid Glass | 作者ソース不変。4点×2幅×閉/openの16画像をpixel照合し完全一致 |

比較HTML12ファイルは、両engine×JavaScript有効/無効の48条件で全記事・画像decode・10点区切り・検索・320px幅を確認。最終画像更新後の2ファイルも8条件で再確認した。動画HTMLでは、両engineで埋め込みMP4全8点をJavaScriptなしで再生した。WebKitでは比較HTMLと動画代表のローカルファイルも確認した。

全13HTMLがそれぞれ2MB未満で、画像・動画を内包する。通常幅の修正前後192画像はreport.htmlだけで確認できる。詳細版には狭幅・閉状態・検索・階層状態を収録。動画は読みやすいよう操作面の周辺を切り出し、初期表示用の実画像も埋め込んだ。

最終の作者960ファイルと共有14ファイルは、独立レビューのSHAと照合した。個別結果と検査の条件はJSONに保存している。

## 確認範囲

WebKitはLinux/WPE版であり、Apple端末の実機Safariでは未確認。全リポジトリのnpm run verifyは実行していない。独立した連続motion観察と録画は代表例を対象とし、全74点の動画審査とは区別する。色の数値は静的palette対のscreeningであり、透明合成を含む全状態のpixel対比ではない。

push後のActionsは追跡しない。

## 実装と回帰検査のコミット

```text
0c7e68f916 fix(ui): 実分類と階層表示・モーション位相の共有処理を整える
8dfa9cd72c fix(ui): コマンド10種を配色と候補の読み方から再設計
30d142ae5b fix(ui): コマンド10種を棚・選択説明・横送りの構成へ刷新
0405eeddee fix(ui): コマンド10種の実分類・階層・余白を再構成
1356f5646d fix(ui): 操作パーツ10種を活字・円環・浮遊面から再設計
65d8f745e6 fix(ui): メニュー10種の配色と状態の見せ方を磨く
42544897fb fix(ui): メニュー10種を実検索と操作の配置から再設計
a6a7425a28 fix(ui): 文書メニュー10種の階層と活字構成を刷新
639f70b84a fix(ui): 文書メニュー4種の実候補と読字を整える
52692982b1 test(ui): 全件操作と動く項目の配置の回帰検査を追加
```
