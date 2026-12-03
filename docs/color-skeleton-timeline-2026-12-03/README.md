# カラーピッカー・スケルトン・タイムラインの点検と修正

基準コミット：`89e5eb4789b49f59cea746530c32902a5e502e95`。作業ブランチ：`Improvement`。

3カテゴリ各50点からLiquid Glass各2点を除いた144点を、造形・余白・配色・文字・素材構造・状態変化・実操作の両面で点検した。画像例のように巨大な台紙や支持模型が主役になっていたものは、実際の色編集・予定コンテンツ・履歴へ合わせて再設計した。Aは素材と構成の独自性、Bは落ち着いた密度と読みやすさを維持した。

| カテゴリ | 点検 | 個別のデザイン改善 | 基本造形維持 | 対象外 |
| --- | ---: | ---: | ---: | ---: |
| カラーピッカー | 48 | 28 | 20 | 2 |
| スケルトン | 48 | 22 | 26 | 2 |
| タイムライン | 48 | 26 | 22 | 2 |
| 合計 | 144 | 76 | 68 | 6 |

## 比較資料

[画像を埋め込んだ単体HTML](index.html) は固定番号・ID検索・10件ずつのページ送りで全144点を比較できる。外部画像・フォント・スクリプト・開発サーバーに依存しない。通常表示の前後に加え、折りたたみ欄でスケルトンの完成状態、タイムラインの開閉状態を確認できる。viewportは440/320px、通常の内側表示幅は400/296px。独立レビューでは別fixtureの内側360/280pxも使用した。画像はChromiumのreduced-motionで撮影している。

約10点ずつの [バッチ一覧](batches.json)、[進捗・コミット](progress.json)、[各点の変更内容](change-notes.json)、[初回レビュー](initial-review.md)、[最終レビュー](reviews/final-review.md) を同じディレクトリへ保存した。

## 共通の操作安定化

色票buttonのホバー・選択時の移動を停止した。Swatch DeskとColor Swatch Binderは元の交互の紙角度をrest変数として保存し、その角度を操作中も変えない。2点は基本造形維持群の安定化アダプターであり、個別デザイン改善76点とは分けている。個別CSSが変わったディレクトリ数は78。

履歴の本文は開いた直後から静止した字面で表示する。背後の素材・装飾・chevronの状態変化は保持する。横に歩くPromenade HistoryはTabで部分可視の記録へ入った際、表示窓の内部だけをスクロールして対象全体を見せる。LTR/RTL、縮小・拡大された埋め込み先へ座標を補正し、focus中はsnapの引き戻しを止める。listenerはAbortSignalで解除する。

共有処理はカテゴリとclassでLiquid Glassを除外した。対象外6点の個別ファイルは変更なし。Chromiumの通常/狭幅12組の前後画像はpixel一致。[除外検証](liquid-glass-exclusion.json) を参照。

## 検証

最終結果は [verification.json](verification.json)、[配布検証](export-results.json)、[ギャラリー検証](gallery-results.json)、[HTML読み返し](report-check.json) に保存する。

- 全144点の独立ソースをChromium/WebKit、viewport440/320pxで操作。色のHEX・不正値/Escape・実軸・SV・色票・制御値・readOnly/disabled、スケルトンのrows2/8・実slot/入力保持・focus復帰・paused、履歴のEnter/Space/click・制御展開・長日時/長文・RTLを確認。
- 通常motion、forced-colors、reduced-motionを両engineで確認。共有の操作安定化は全48色・全48履歴・対象外6点を独立レビューでも確認。Promenadeの実Tab/ShiftTabは通常/.75/1.25、LTR/RTL、狭幅とdestroyを追加確認。
- 実ギャラリーと詳細を全144点、viewport1440/390pxの288組で操作・表示幅を確認。
- 全8形式（JS/TS/JSX/TSX × portable/original）の1,152ソース集合、source/textの2,304 ZIP、43,392ファイルのCRCと内容を照合。
- 配布ファイルの実ブラウザ検査はJS portable・TS original・TSX portable・JSX originalの4組×144点＝576件。React StrictMode、読み込み切替後の実入力保持、展開/入力と解除を確認した。8形式すべてをブラウザ実行したという意味ではない。
- 対象のunit tests、Signatureの既存browser suite、typecheck、production buildを実施。全リポジトリの `npm test` / `npm run verify` を通したという意味ではない。

再実行は `npm run test:color-skeleton-timeline`。このCloudでは `CHROMIUM_PATH=/usr/bin/chromium` を指定する。WebKitは `SOP_BROWSER=webkit` と既存のブラウザキャッシュ設定を使用する。unitは `node --experimental-strip-types --test tests/color-skeleton-timeline.test.ts`。

実機Safari/iOS、タッチ実機、Firefox、OSのnative色選択ダイアログは未検証。WebKitの検査はLinux WPEであり、実機Safariの確認を意味しない。push後のActionsはユーザー指示に従い追跡しない。

## 正本と整合

修正はsrc/partsの正本へ適用し、ギャラリーだけの補正にはしていない。共有変更はSignatureのcolor.css、timeline.css、timeline.ts。同梱作例のConsole/Windowはmarkup・Vanilla index・React Exampleも同期した。最終説明はmeta・prompt・usage・CSS先頭・React JSDocへ同期し、React実行部が説明変更で変わっていないことを確認した。[デザイン修正76点のSHA](source-audit.json)、[全144点と共有ファイルのSHA](source-manifest.json) を記録している。
