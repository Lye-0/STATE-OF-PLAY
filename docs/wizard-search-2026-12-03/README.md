# ステップ／ウィザード・検索バーの点検と修正

基準コミット：`d83cc3f3874ee3681b874f6cdaabebc71a3618c0`。作業ブランチ：`Improvement`。

各カテゴリ50点を確認対象として整理し、指定どおりLiquid Glass各2点を除く96点を点検した。最終判定は**全面再設計30点、調整28点、基本造形維持38点**。独立レビューも全96点を受理し、既知の残件はない。

## 画像付き報告

[report.html](report.html) が主報告（約1.7MB）。全96点の通常幅の修正前後を画像埋め込みで収録し、10点ずつ閲覧できる。JavaScriptが無効でも、最初の10点と以降の見出しを開いて読める静的HTML。外部フォント・画像・ライブラリは不要。`index.html` は同じ内容の互換入口。

狭幅と工程遷移・検索状態は以下の単体HTMLに収録。各ファイルも2MB未満。

- ウィザード：[前半](wizards-details-1.html) / [後半](wizards-details-2.html)
- 検索バー：[前半](searchbars-details-1.html) / [後半](searchbars-details-2.html)
- 作業単位：[B01](batch-01.html) / [B02](batch-02.html) / [B03](batch-03.html) / [B04](batch-04.html) / [B05](batch-05.html) / [B06](batch-06.html)

## 変更の内容

巨大なウィザード15点・検索バー15点は、旧素材を縮小する方法を採らず、配色・素材・構成から再設計した。架空の巨大な支持物を取り除き、実際の工程、入力、分類、候補本文を意匠の中心にした。各部品の説明・使い方・プロンプト・Reactの説明も更新している。

既存28点は、余白・二重枠・フォーカス・読取り色を必要な範囲で調整した。4点の細い工程列には狭幅・多工程時の横書き行への切替を追加。3点の動きや傾きは背景へ移し、実ボタンと文字を固定した。

共通のウィザード修正では、非Liquid Glassだけに44px以上の戻る／次へ、安定した操作位置、面に合うエラー表示、強制配色時の読取り面と文字色を適用した。基本造形維持38点のうちウィザード15点にも、この共通補正は届く。「維持」は作者ファイルの造形を維持した判定であり、共有CSSの補正まで無変更という意味ではない。状態管理の `wizard.ts` / `search.ts` は変更していない。

Aの判断では `creative-ui-design`、意味・操作の確認では `ui-design` を参照し、既存カテゴリの成功例や汎用のカード構成へ一律に寄せない方針でレビューした。資料はリポジトリ外の `/workspace/skills` にある。

## 検証

- Chromium／Linux WebKit：全96点×通常幅・狭幅＝各192条件。必須入力、入力保持、前後移動、完了、非同期検証、無効化、検索・絞り込み・クリア・候補キー選択、IME、非同期中断・古い応答・失敗再試行、長文・RTLを実操作で確認。最終9点は両engineで追試した。
- 独立レビュー：全96点の意匠・状態画像を確認。共有補正は全ウィザード48点＋新検索15点を両engineで強制配色・実入力して確認。Contourの装飾面の最終補正も両engineで追試した。送り／戻りは全48点で44×44px以上。
- ギャラリー／詳細：全96点×1440／390px＝192組。最終9点は18組を再確認。
- 配布：96点×4言語×2配置＝768セット、ソース／テキストZIP 1,536件、内容28,416ファイルの一致。最後の強制配色専用差分は当該8セットを再照合。配布物のブラウザ操作はJS portable／TS original／TSX portable／JSX originalの384件、最終9点の36件を追試。
- 単体テスト37件、app／React／toolsの全型検査、production buildが成功。
- 報告HTML全12ファイル：Chromium／WebKit・JavaScript有効／無効で表示・全画像の復号・ページ移動／見出し展開・狭幅を確認。WebKitではローカルファイルの直接表示も確認した。
- 対象外Liquid Glass4点：作者ソース差分なし、通常幅・狭幅の8画像が基準とpixel一致。

WebKitはLinuxの検証環境であり、Safari実機の検証ではない。強制配色の全OSテーマを網羅したという判定ではない。push後のActionsは指定どおり追跡しない。

## 記録

- [最終独立レビュー](final-review.md)、[全96点の判定とSHA](audit.json)、[共有補正のレビュー](reviews/shared-guards.md)
- [進捗・番号／ID対応](progress.json)、[初回レビュー](initial-review.md)
- `functional-check.json` / `gallery-check.json` / `export-check.json` / `glass-exclusion.json`
- `report-open-check-chromium.json` / `report-open-check-webkit.json` / `source-manifest.json`

再実行する基本の操作検査は `npm run test:wizard-search`。`SOP_BROWSER=webkit` でWebKitへ切替できる。共有CSSを含む最終ソースは `source-manifest.json` のSHAで固定した。

修正は約10点単位の日本語Conventional Commitsでpushした。作業コミットは `4ee98b71`（B01）、`f6d6c496`（B02）、`92041c07`（B03）、`79c03329`（B04）、`f920fbe8`（B05）、`0297551f`（B06）。最終の共有補正・検証記録は、これらに続く統合コミットにまとめる。

このディレクトリだけで今回の報告資料を一括削除できる。
