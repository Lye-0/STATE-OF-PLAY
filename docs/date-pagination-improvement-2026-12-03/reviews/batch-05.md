# バッチ05 独立レビュー

検証日時: 2026-12-02T17:24:29.729Z。対象9件。

**機能: 合格。デザイン: この9件のバッチとして差戻し不要。**

| 部品ID | 実表示の根拠 |
|---|---|
| inset-calendar | Bとして簡潔な暗色面を保持し、暦と時刻の読み取りを強めた。 |
| folio-date-calendar | 綴じ目の段と紙面を残し、綴じより数字と現在面が優先する。 |
| orbit-date-calendar | 月見出し周囲の軌道を軽くし、選択日の輪と月送りの読み取りを保つ。 |
| stitched-planner | 週帯の影と左の縫い線を弱め、14px太字と選択日を明瞭にする。 |
| open-week-calendar | 選択を含む週だけ浅い面で強調し、全週が選択に見える旧状態を解消。 |
| rail-date-calendar | 月送りを載せるレールを薄くし、数字の太さと現在面を優先。 |
| petal-month-calendar | 月見出しの花弁を小さくし、日付側の花弁と文字の面積関係を整える。 |
| recessed-date-calendar | くぼんだ外周を保持しながら線・影を抑え、選択日の内部の影で意味を結ぶ。 |
| receipt-date-calendar | 切断部を細くして月見出しと日付を読みやすくする。紙の鋸歯と切断ローラーは保持。 |

## 確認内容

- 320/390/768×800px、LTR/RTLの54条件とforced-colors/reduced-motion/長い日本語ラベルの追加9条件、計63条件を通過。
- insetの日時型は日付と時刻13:37を確定、他の日付型は翌日へ変更。内部時刻scroll、画面外scroll閉鎖、aria-expanded=falseとscrollY維持、パネルが画面内に収まること、文書横overflowなしを確認。
- open-weekは追加実操作で9/23の第4行→9/1の第1行へ選択週の背景が移動すること、次の10月を表示すると選択週なし/全行同じ背景へ戻ることを確認。静的な全週強調ではない。
- 物理キーボード・通常クリックの検査であり、実タッチ機器の慣性や全配布形式の合格を意味しない。細部の余白・色の任意の磨き込みを残しても、このバッチを差戻す問題は見つかっていない。

## 証拠

- `.test-output/independent-review/date-batch-review.mjs 05` / `batch05-results.json`。
- `.test-output/independent-review/batch05-week.mjs` / `batch05-week-results.json`（選択週の移動）。
- `../evidence/batch05-*.png`。

![week](../evidence/batch05-open-week-calendar-390-ltr-open.png)
![petal](../evidence/batch05-petal-month-calendar-390-ltr-open.png)
![receipt](../evidence/batch05-receipt-date-calendar-390-ltr-open.png)

## 最終ソース SHA-256

| ファイル | SHA-256 |
|---|---|
| `src/parts/datepickers/inset-calendar/styles.css` | `4546230b9aa40d46f360d304ef4dbff1f8c386d270412ae13b4404c358ee3be0` |
| `src/parts/datepickers/folio-date-calendar/styles.css` | `0c3418475090d03b59a1e3081bcf031bbc1e8341618d53615f0e316604f30565` |
| `src/parts/datepickers/orbit-date-calendar/styles.css` | `4719cdafdb6debf1121fe7821bf7c481695da6a4b7ad4665e6ee8432b15c1a7c` |
| `src/parts/datepickers/stitched-planner/styles.css` | `cd35a6bfd17577ee5abc5c0dc5f9be2dc7a38f84da1ae333d8d9242dda36ee52` |
| `src/parts/datepickers/open-week-calendar/styles.css` | `3b84af5462de8a2a0e5465cbfb20d9a41d758dd305b87cace3950bc4db640f48` |
| `src/parts/datepickers/rail-date-calendar/styles.css` | `a2dc815640a22b7fb03ebe1bd3358e71ad3aa1e6e49b7bbc5890ad9cf31eef61` |
| `src/parts/datepickers/petal-month-calendar/styles.css` | `90f8a747ad696f84772dc42c1d23bec368e830569e90b160c835d61c306385a3` |
| `src/parts/datepickers/recessed-date-calendar/styles.css` | `9d66b7875fd692fd42ab03991f49b5c484ab5667318ecb7e2cfe1ae6ea49589d` |
| `src/parts/datepickers/receipt-date-calendar/styles.css` | `9829c072eac58d2ebb99e6f71c30f2774c62b4034d54396cdf846863fb2af947` |

開始/終了と記録作成時の実ファイルSHA一致を確認。
