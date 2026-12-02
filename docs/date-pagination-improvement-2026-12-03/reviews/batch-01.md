# バッチ01 独立レビュー

検証日時: 2026-12-02T16:59:58.518Z。基準コミット: `18f5282754bbe55d3e5960cf150bec8b5ee9f098`。このコミットに未コミット修正を適用した実ファイルを検証した。

## 判定

**機能: 合格。デザイン: この6件のバッチとして差戻し不要。** 全96件の最終合格を意味しない。独立検査担当は実装修正をしていない。

| 部品ID | 機能 | デザインの根拠 | 残る任意の調整 |
|---|---|---|---|
| desk-blotter-calendar | 合格 | 当月の14px太字が木製ローラーより優先して読める。薄い紙面と台の厚みが一貫。 | 展開高約494pxは用途に応じて今後も確認。 |
| instrument-date | 合格 | 計器の月枠を縮め、日付14px太字で数字が格子に埋もれる状態を改善。 | レールが数字の背後に近い箇所の線強度は磨ける。 |
| spine-index-pages | 合格 | 縦の小口と上へ抜けた現在葉に選択の意味があり、単なるリボン列から前進。 | 4桁番号の内部余白を今後も維持。 |
| stone-step-pages | 合格 | 大きい縦積みを解消し、小型の連続段差と現在の濃い面を保つ。 | 高さの変化は階段というより凹凸。より一貫した石段の手触りは任意の改善。 |
| open-bracket-pages | 合格 | 前後操作そのものがC型保持具となり、中央railを挟む構造が成立。一列スクロールで番号の孤立した下段を解消。 | スクロール端の欠けた番号にフェード等の誘導を加える余地。 |
| margin-line-pages | 合格 | 現在の読み取りを欄外へ分ける情報関係が成立。4桁の分断・RTL旧背景・最終番号だけの2行目が解消。 | 狭幅時の横スクロールの発見性は磨ける。 |

## 実操作と表示条件

- Chromium `/usr/bin/chromium`、実際のVanilla init.ts・共有runtime・各styles.cssをViteで読み込んだ独立fixture。
- 320 / 390 / 768 × 800px、LTR / RTL。ページ送り4件は1000頁/999選択、999→1000と2→1、端点フォーカス、外部フォーカスのままsetData(500)、番号窓内のTabと現在項目の可視、既定4/12を確認。24ケース全て正常。
- 日時2件は同じ6表示条件で開閉、ArrowRight→Enter（9/23→9/24）、トグルへのフォーカス復帰、画面外scroll時の閉鎖・aria-expanded=false・scrollY=700維持を確認。12ケース全て正常。
- 日時2件の入れ子scroll領域で元部品を隠すと閉じることを確認。
- 実dialog.showModal()内でPopoverを開き、Escapeで閉じることを確認。さらに600ms後の静止画像で正常な不透明面を確認し、通常クリックで9/24を選択できた。開始アニメーション途中の透過画像を最終表示の不具合と混同していない。
- 全6件はforced-colors / reduced-motionでも表示。選択とフォーカスの意味が残る。日時の日付サイズとページ送りの一列性を目視確認。
- 最終検査40ケースでページエラー0、検査開始/終了時の対象ソースSHA一致。
- 共有navigation.tsのinline変更は別途実React19/ReactDOM + EssentialPages TSX + StrictMode controlledで連続Enter、props再描画、外部フォーカス維持を検証済み。リンクの通常Enter/修飾クリック・端点も独立実操作で確認済み。

## 証拠

- 実行スクリプト: `.test-output/independent-review/final-review.mjs`、結果: `.test-output/independent-review/batch01-final-results.json`。追加modal: `.test-output/independent-review/modal-review.mjs`。
- 画像は `../evidence/batch01-*.png`。最終通常状態、各幅/LTR/RTL、forced-colors、日時の閉/展開/モーダルを保存。

![spine](../evidence/batch01-spine-index-pages-default.png)
![stone](../evidence/batch01-stone-step-pages-default.png)
![bracket](../evidence/batch01-open-bracket-pages-default.png)
![margin](../evidence/batch01-margin-line-pages-default.png)
![desk](../evidence/batch01-desk-blotter-calendar-390-ltr-open.png)
![instrument](../evidence/batch01-instrument-date-390-ltr-open.png)

## ソースSHA-256

| 検証したファイル | SHA-256 |
|---|---|
| `src/parts/pagination/spine-index-pages/styles.css` | `770a00fcbdc9bf7e82113e822d7a5d5f1243fb38e9b74751792437212624fa36` |
| `src/parts/pagination/stone-step-pages/styles.css` | `c7c535c4dd8df2039dd107da9fca956e9e782ceb2bc5675d0da06de1bc62843c` |
| `src/parts/pagination/open-bracket-pages/styles.css` | `685f1e95b5f3441a299e4fe7aa38e404a01b6ee18c1382a15ca714b5167df8f5` |
| `src/parts/pagination/margin-line-pages/styles.css` | `d2cc949fd6d985af113dd7d8369e4f0a8189c5ef9faa896f9bb3595312231246` |
| `src/parts/datepickers/desk-blotter-calendar/styles.css` | `7360c71336ccd6f6591cc520d6321477e727e0ac3e509bccb4018cfae87f8ff0` |
| `src/parts/datepickers/instrument-date/styles.css` | `2f143eb02f5563862c9e992677a94a262c1c4f5720bb950c612937b083a19fe9` |
| `src/shared/foundation/navigation.ts` | `2e0934afbded3bd5fd4b37ff2d13a197223f72c72ad946015de5dbb2318aec94` |
| `src/shared/foundation/date-ui.ts` | `9b486e75c86798ec829eea70cbd09cc8d182f83c0e950151e37ec7d35a86d56c` |
| `src/shared/foundation/core.ts` | `519458276564fc4465ebf8ca6c35e873644fb263988953a62819354b0faa6ea9` |

CSSの先頭コメント・配布説明の更新後に再実行し、この表のSHAで安定を確認した。

## 検査の範囲

本レビューは6件のデザインと実runtimeの動作を判定する。全形式の生成コード・ZIP展開・ギャラリー詳細・配布ライセンスは主担当の配布検証が別途必要。実タッチ機器での慣性スクロール感やOS固有の表示は未検証。Liquid Glass各2件はデザイン検査から除外した。
