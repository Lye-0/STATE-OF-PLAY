# セグメント内の不要なスクロールバー

ブランチ：`Improvement`。開始時：`a27cd353`。

## 修正前の確認

セグメント50種類を実Vite HTTPのギャラリーで、1440 / 768 / 390 / 320px幅・3通りの選択切り替えで操作。各操作の途中30フレームについて、CSSのスクロール設定と実際のスクロール領域を計測した。

| 番号 | 部品ID | 名称 | 確認した問題 |
| --- | --- | --- | --- |
| 1 | origami-segments | Origami Selector | 紙の回転中に最大3pxの縦方向のはみ出しがスクロール対象になる |
| 2 | paddle-segments | Paddle Segments | 傾いたパドル面が最大3px横にはみ出し、横スクロール対象になる |
| 3 | ticket-segments | Ticket Selector | 切り替え中に最大3pxの縦方向のはみ出しがスクロール対象になる |
| 4 | detent-crown-segments | Detent Crown Segments | 下側の歯の装飾が3pxの縦スクロールを作る |

実測した幅と軸は `segments-before.json` に保存。症状は画面幅や読み込まれたCSSの順序、アニメーションの時点によって変わる。停止状態の画像だけでは判定しない。

## 実装

共通の `src/shared/selection-base.css` を修正。タブ用に使われる横スクロール設定を、折り返し可能な横配置セグメントへ引き継がないようにした。

- 横方向は `clip`、縦方向は `visible` とし、スクロールコンテナを作らない。
- 紙の折り目、パドル下のピン、歯の装飾、フォーカス表示のための縦方向の余地を残す。
- セグメントに限定したセレクターの詳細度により、遅延読み込みされる共通CSSに戻されることを防ぐ。
- 縦配置とタブのスクロール仕様には適用しない。

追加の長文・7項目検査では `rail-switch-segments` が各項目を極端に細くする問題も検出。文字を切り捨てず折り返せるよう、項目の基準幅と最小幅を調整した。

## 回帰検査

`npm run test:segments-scrollbar` を追加し、`npm run verify` とGitHub Actionsのfeaturesジョブへ組み込む。

- 全50種類の遅延初期化直後と、4つの表示幅での選択切り替え・途中フレーム。
- 全50種類の詳細画面、7個の長い日本語ラベル、768 / 390 / 320px幅、縦配置。
- 画像の部品と追加検出部品のHome / End操作、ネイティブradioの選択状態。
- 全50種類×4形式×2構成で、配布CSSが現在の共通ソースと一致すること。
- ギャラリーから独立した配布物の実行：Vanilla JS portableとReact TSX original。4つの幅、LTR / RTL、切り替え中のフレーム。

## 検証結果

実行環境：Linux / Debian Chromium 156.0.8078.79（`CHROMIUM_PATH=/usr/bin/chromium`）。

- `npm run typecheck`：app / React / toolsすべて成功。検査コードの最終変更後、toolsも再確認。
- `node --experimental-strip-types --test tests/selection.test.ts`：9件成功。
- `node --experimental-strip-types --test tests/vite-url.test.ts`：8件成功。verifyスクリプトとCIの検査割り当てを含む。
- `npm run test:tab-strip`：全48種類のタブ、384配布構成、46個の横タブの縮小時の選択可視性、1440 / 390pxでの切り替え・詳細・コード・プロンプトが成功。
- 画像埋め込みHTML：実際に保存したファイルをローカルHTTPで描画し、6画像のdecode、依存するリクエストがないこと、390pxで横にはみ出さないことを確認。環境のブラウザポリシーでfile URLは拒否されるため、この環境内ではHTTP経由で検証した。

- `npm run test:segments-scrollbar`：成功。全50種類の遅延初期化直後・4幅・切り替え中、全詳細画面の長い日本語7項目・3幅・縦配置、4種類のHome / End操作、400通りの配布CSS一致、Vanilla JS portable / React TSX original各50種類の4幅・LTR / RTL・切り替え中を確認。

- `npm run build`：成功（3861 modules、4分40秒）。

## 未確認範囲

Windows / macOS、Firefox / WebKitでの実行、全体の `npm run verify` は未実施。全形式・構成のソース一致検査を、全組み合わせの実ブラウザ実行と混同しない。push後のActions完了は追跡しない。

## 成果物とGit管理

画像付き結果は [segments.html](segments.html)。6画像を埋め込んだ約181KBの単体HTMLで、外部画像・スクリプト・相対ファイルへの依存はない。

実装、回帰検査、検査記録とHTMLを同じコミットにまとめ、`Improvement`へpushする。コミットIDはこのファイルのGit履歴および完了報告を参照。push後のActions結果追跡は行わない。
