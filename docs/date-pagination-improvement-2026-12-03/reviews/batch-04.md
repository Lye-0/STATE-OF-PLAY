# バッチ04 独立レビュー（最終再検査済み）

signal-box再検証: 2026-12-02T17:25:29.434Z。他9件は下記初回検査後にCSS不変であることをSHAで照合。

**最終判定: 機能合格、デザイン10件ともこのバッチとして差戻し不要。**

signal-boxの暦と時刻が、それぞれ太い母線を持つ大きい稼働ベイに分かれた。現在日と選択時刻は片側の明面/支持面で母線に対応し、42個の小枠を戻さずに信号箱の区画と現在状態を読める。日付の角の小点は実選択日だけに出る。appointment-cardの単なる色違いに近づいた前版から構造差を確認した。

再検査は320/390/768×800px・LTR/RTLの6条件、forced-colors/reduced-motion/長ラベルの追加1条件。日付+時刻変更、内部scroll、画面外閉鎖、aria-expanded=false、横overflowなしを確認。320pxの日ボタンは約26.4×35px、パネル262×707pxで画面内。全7条件通過、エラー0、対象SHA安定。

証拠: `.test-output/independent-review/date-batch-review.mjs 04r` / `batch04r-results.json`。画像は `../evidence/batch04r-signal-box-calendar-*.png`。他9件の実画像・回転4条件・初回70条件は下の履歴に保持。

![signal final](../evidence/batch04r-signal-box-calendar-390-ltr-open.png)
![signal RTL](../evidence/batch04r-signal-box-calendar-320-rtl-open.png)

## 最終ソース SHA-256

| ファイル | SHA-256 |
|---|---|
| `src/parts/datepickers/calendar-placket/styles.css` | `04413206e38d0494609d482b03d245aec02782279b57a98645ea2e870d3bd874` |
| `src/parts/datepickers/two-leaf-calendar/styles.css` | `371e823873f26784e15e64904ffbe4e0c0be5c5240e83054b67c6657bb039329` |
| `src/parts/datepickers/lunette-calendar/styles.css` | `7efd2ec0f39d80d1c8bd5c5574193f5e3ca7c93635e9abffe8135af2bcb8f799` |
| `src/parts/datepickers/appointment-card-calendar/styles.css` | `46032717df51c5742e08e4ce34a7f9dfed4c796af9a817e471c3b2a981d865b3` |
| `src/parts/datepickers/slotted-time-calendar/styles.css` | `adb286a04bace59d8c67dbd50551ea0ed83cd00bed53917cd95379162de52b8a` |
| `src/parts/datepickers/stamp-grid-calendar/styles.css` | `0333e3b1bdc9061f3404fecf2a7975e001f7507a0997a8971cdf0090cd01f46f` |
| `src/parts/datepickers/signal-box-calendar/styles.css` | `ad788d46d633ca514006585914fedf09f722550dcd2deb4d2f868d40bcae2c1c` |
| `src/parts/datepickers/dial-caption-calendar/styles.css` | `ff78807cd3509015366a6695cb9908579480cab1d27217d849f19e64d5759b07` |
| `src/parts/datepickers/folded-month-calendar/styles.css` | `1fce59a9d725eb8456d2739f496ce2cbb2e9dd971107ea0520d6497d498fe173` |
| `src/parts/datepickers/stone-grid-calendar/styles.css` | `806beffa7f16cdfde0afb9fbe353cb67979a1b879fcc6143158e3a0cb5c5044d` |

---

## 初回レビュー履歴（最終判定ではない）

# バッチ04 独立レビュー（初回・signal-box差戻し）

検証日時: 2026-12-02T17:21:09.928Z。対象10件。

**機能: 70条件＋回転4条件で合格。デザイン: 9件は差戻し不要、signal-box-calendarは未承認。**

| 部品ID | デザイン判定 | 実表示の根拠 |
|---|---|---|
| calendar-placket | 差戻し不要 | 前立ての厚い左辺を保持し、横罫を薄くして14px太字の日付を優先。 |
| two-leaf-calendar | 差戻し不要 | 2枚の範囲入力を保持。週ごとの大きい段差を抑え、範囲端点と中間帯を第一の面として読める。 |
| lunette-calendar | 差戻し不要 | 通常日ごとの丸面を除き、選択された半月だけが光る構造に整理。アーチ形の入力とパネルは保持。 |
| appointment-card-calendar | 差戻し不要 | 罫線を抑え、14px太字と月40px操作を優先。日付の実ボタン回転を停止。 |
| slotted-time-calendar | 差戻し不要 | 二つの溝と選択時刻の面は保持し、強い溝の影を抑えて時刻を明瞭にする。 |
| stamp-grid-calendar | 差戻し不要 | 42日全ての細かい破線を弱め、選択日の切手縁を主役にした。実ボタン回転も停止。 |
| signal-box-calendar | 再調整/再設計が必要 | 密な42枠は除けたが、紫の平面暦+普通の時刻二列+細枠の月見出しになり、信号箱の区画/稼働の形が失われた。appointment-cardと色以外の構図差が弱い。 |
| dial-caption-calendar | 差戻し不要 | 閉状態の丸い盤は保持し、展開後は平面の時刻見出しへ変わる。大円の重複を解消。 |
| folded-month-calendar | 差戻し不要 | 各週の折り目を薄くし、紙の積層を残して14px太字と選択面を優先。 |
| stone-grid-calendar | 差戻し不要 | 石の壁と床を保持し、太い日付文字を優先。壁は金曜/土曜の間にあり、数字自体を横切らない。 |

## signal-boxの差戻し

全42日を再び囲う必要はない。信号箱の区画のうち、何が稼働/選択中かを、年月・暦・時刻といった大きい情報群や現在位置の造形へ結びつける余地が必要。単に紫の枠を太くする、装飾記号を足す方法では改善しない。

## 検査

- 320/390/768×800px、LTR/RTL。範囲型、日時型、時刻型を別の実値で確認。範囲の確定、日付＋時刻の変更、時/分の変更が正常。
- 時刻内部scrollでは閉じず、元部品が画面外へ出るscrollでは閉じaria-expanded=false、scrollY=700を維持。開パネルの左右・下端、文書横overflow、長い日本語見出し/説明も確認。
- forced-colors/reduced-motionの各10件を表示。通常60+追加10の70条件、エラー0、ソースの開始/終了SHA一致。
- appointment/stampの選択済み日ボタンはLTR/RTL・hover前後ともtransform:none、同一DOM矩形を4条件で確認。数字やhitを回転していない。
- dial/slottedは時刻型なので非表示のカレンダー日ボタンの寸法を可読性の根拠に使用していない。

## 証拠

- `.test-output/independent-review/date-batch-review.mjs 04` / `batch04-results.json`。
- `.test-output/independent-review/batch04-detail.mjs` / `batch04-detail.json`（実ボタン回転）。
- `../evidence/batch04-*.png`。

![signal](../evidence/batch04-signal-box-calendar-390-ltr-open.png)
![dial](../evidence/batch04-dial-caption-calendar-390-ltr-open.png)
![stone](../evidence/batch04-stone-grid-calendar-390-ltr-open.png)

## 検証ソース SHA-256

| ファイル | SHA-256 |
|---|---|
| `src/parts/datepickers/calendar-placket/styles.css` | `04413206e38d0494609d482b03d245aec02782279b57a98645ea2e870d3bd874` |
| `src/parts/datepickers/two-leaf-calendar/styles.css` | `371e823873f26784e15e64904ffbe4e0c0be5c5240e83054b67c6657bb039329` |
| `src/parts/datepickers/lunette-calendar/styles.css` | `7efd2ec0f39d80d1c8bd5c5574193f5e3ca7c93635e9abffe8135af2bcb8f799` |
| `src/parts/datepickers/appointment-card-calendar/styles.css` | `46032717df51c5742e08e4ce34a7f9dfed4c796af9a817e471c3b2a981d865b3` |
| `src/parts/datepickers/slotted-time-calendar/styles.css` | `adb286a04bace59d8c67dbd50551ea0ed83cd00bed53917cd95379162de52b8a` |
| `src/parts/datepickers/stamp-grid-calendar/styles.css` | `0333e3b1bdc9061f3404fecf2a7975e001f7507a0997a8971cdf0090cd01f46f` |
| `src/parts/datepickers/signal-box-calendar/styles.css` | `e4270130b26b5dfab6569ab138bf3b49bd3a551b20aaeb39412f05bdd0c2076e` |
| `src/parts/datepickers/dial-caption-calendar/styles.css` | `ff78807cd3509015366a6695cb9908579480cab1d27217d849f19e64d5759b07` |
| `src/parts/datepickers/folded-month-calendar/styles.css` | `1fce59a9d725eb8456d2739f496ce2cbb2e9dd971107ea0520d6497d498fe173` |
| `src/parts/datepickers/stone-grid-calendar/styles.css` | `806beffa7f16cdfde0afb9fbe353cb67979a1b879fcc6143158e3a0cb5c5044d` |
