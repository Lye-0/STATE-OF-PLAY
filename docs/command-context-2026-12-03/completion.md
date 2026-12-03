# コマンドパレット・右クリックメニュー 改善記録

> この記録は再修正前のものです。最新の[比較HTML](../command-context-refinement-2026-12-03/report.html)・[再修正記録](../command-context-refinement-2026-12-03/README.md)を参照してください。

登録100点のうちLiquid Glass各2点を除く96点を全件点検。Aの43点を全面再設計し、33点を調整、Bの20点は個別の造形を維持した。Aは実検索・候補・階層・状態を造形の主役とし、巨大な台紙や支持物から離れた。Bは密度と読み順を保った。

[全96点の画像付きHTML](report.html)は約1.91MB。JavaScriptを使わない初期本文に全記事を保存し、10点ごとのnative detailsで閲覧できる。通常幅の前後192画像を内包する。狭幅・閉状態・検索・階層はbatch-01〜08.htmlとmaintained-1〜2.htmlに収録し、各ファイルも画像を内包、2MB未満で単独閲覧できる。

## 主な変更

- Voltage Desk、Iris Command、Pressure Keys、Ultraviolet Slats、Gasket Splitなど、実キーや実状態の構成からAを再設計。材料の面・断面・光を動かし、文字とクリック位置は固定した。
- 円環や複数列は実候補数/順序/分類を使用する。長文・多項目・狭幅/短い画面では全文を読める配置へ切り替える。
- 実検索の入力位置をviewportに固定し、絞り込みによるキャレットの上下移動を解消。下部入力dockだけは下側を基準に固定した。
- 選択面と文字の反転を同時にし、途中で前景だけ薄くなる色補間を除いた。個別paletteに合わせ、説明・shortcut・danger・検索ヒントの対比を補正。
- native dialog/popover層は即時に出し、素材の背面が動く。明示pauseはCSS transitionにも反映し、reduced-motionとforced-colorsでも操作を保つ。
- RTLは継承された方向を読む。実ナビゲーションの矢印を反転し、アイコンや入力語の方向は保持する。

## 検証

- Chromium/WebKit各192の全96×通常/狭幅条件：検索、階層、keyboard、IME、controlled open、checkbox、async pending/false/error、focus復帰、長文RTL、viewport、disabled/reset/destroy。
- 最後に再構成した右クリック8点は、両engine各16条件を追加確認。
- Chromium/WebKit各96：通常motionで実hitの位置/寸法が変わらないこと、pause、reduced-motion、forced-colors。
- 一覧/詳細：96×1440/390px、192組。
- 配布：4形式×2配置の768ソース群。source/text ZIP1536件、27648ファイルの内容/CRC照合。JS portable・TS original・TSX portable・JSX originalの384実ブラウザ例。ReactはStrict Mode、親props更新、開いたままのunmountとmodal/scroll lockの後片付けも確認。
- 既存workbenchブラウザ42チェック、関連単体21テスト、app/React/tools型検査が通過。production buildも3861 modules、3分21秒で通過（従来のclassic vendor scriptと処理時間の通知あり）。
- 対象外Liquid Glass4点：作者ソース不変。通常幅/狭幅×閉/openの16画像をpixel単位で照合し完全一致。
- HTML11ファイルを両engine×JavaScript有効/無効で確認。全記事・画像decode・10点区切り・検索・320px幅を検査し、外部通信/欠損画像/ページerrorなし。WebKitではlocal fileも確認。

詳しい条件・結果・最終ソースSHAは[verification.json](verification.json)、独立レビューは[final-review.md](final-review.md)を参照。

## 確認範囲の限界

WebKitはLinux/WPE版で、Apple端末の実機Safariでは未確認。全リポジトリのnpm run verifyは実行していない。push後のActionsは追跡していない。

## コード変更コミット

```
97712e91 fix(ui): 大型コマンド10種を実操作と素材から全面再設計
08f81ea6 fix(ui): コマンド10種を実候補の立体構成と素材から刷新
40ef98a0 fix(ui): コマンドとメニュー10種を操作面の素材と実階層から再構成
aaa9799a fix(ui): 右クリックメニュー10種を実階層と状態の造形から刷新
96710496 fix(ui): 操作起点とコマンド10種の素材と読字を改善
5be9b5db fix(ui): コマンドとメニュー10種の狭幅と読取面を改善
99c643fc fix(ui): メニュー10種の保持面と状態を磨き共通操作を安定化
90e16879 fix(ui): 文書メニュー6種の起点と操作面を改善
```

ブランチはImprovement。コード8コミットをpush済み。報告書・検証記録は最後の統合コミットで同じブランチへ保存する。
