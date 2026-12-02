# バッチ03 独立レビュー

検証日時: 2026-12-02T17:18:34.735Z。対象10件、独立検査担当は実装修正していない。

**機能: 合格。デザイン: この10件のバッチとして差戻し不要。** 初期の素材別の表現を保持し、数字・選択面・閉状態の読み取りを改善したことを実画像で確認した。全96件の完了を意味しない。

| 部品ID | デザインの根拠 |
|---|---|
| aurora-calendar | 薄い膜の見出しを残し、非対称の入力輪郭と日付14px太字で、読み取りと光の層を分ける。 |
| mercury-calendar | 閉状態の金属の側面と選択日の矩形金属面が対応。従来の細い数字を改善し、単に青灰へ配色替えしただけではない。 |
| nixie-calendar | 暖色の管と縦の線を数字の周辺で抑え、日付が発光装飾より先に読める。 |
| blueprint-calendar | 測量線・細格子を薄くし、範囲端点と中間帯が図面の上で明瞭。320pxでは入力を縦に分け全文を見せる。 |
| prism-calendar | 結晶の見出しを68pxへ抑え、暦の14px数字と時刻17pxの階層を整える。斜面の固有性を保持。 |
| copper-calendar | 銅管と閉状態の銅の側面・矩形の押し面が一貫。日付の太さにより茶色の面へ埋もれにくい。 |
| velvet-calendar | 日付の背後を無地へ分離し、ひだが読み取り面を横切る状態を改善。布のひだは見出しと外周に残る。 |
| obsidian-calendar | 黒い斜面の見出しと切れた入力面を保ち、範囲端点と中間の差を太い字で読める。 |
| tide-calendar | 流れの見出しと深い青緑の素材を保ちながら、暦と時刻の字の差を整える。 |
| aperture-calendar | 絞りの見出しは残し、日付14pxと40px月送りを優先。閉状態の片側の厚みと非対称の丸みで輪郭差を作る。 |

## 機能・状態の確認

- 320/390/768×800px、LTR/RTLの60ケース。文書横overflowなし、開パネルの左右・下端が画面内。全件の当月日付はcomputed14px/600、入力13px、月送り40px。320pxの日ボタンは約33×36px。
- 通常日付は日付変更、blueprint/obsidianは新しい開始日→終了日で範囲を確定、prism/tideは日付を変えた後13:37を選択して実値が一致することを確認。
- 時刻リスト内部のscrollでパネルが閉じないこと、元部品の画面外scrollで閉じること、aria-expanded=falseとscrollY=700を保持することを確認。
- forced-colors/reduced-motionを10件で表示。長い日本語見出し/補足を320pxで表示・展開し、横overflowやパネルの画面外はみ出しがないことを確認。通常60+追加10、計70ケース通過。ページエラー0。

## 評価の限界と任意の調整

- prism/tideの日時パネルは320pxで約743/747pxと画面高の多くを使用する。今回は暦と時刻の両方が読めて操作できることを確認したが、小型画面での密度には今後も調整余地がある。小さい数字へ戻して縮小しない。
- 閉状態の素材差と展開時の独自の見出しを合わせて評価した。全アニメーションを長時間連続観察した総合的な合格や、全配布形式の検証を意味しない。
- 40桁の厳密なページ件数対応は日付バッチの対象外。

## 証拠

- `.test-output/independent-review/date-batch-review.mjs 03` / `batch03-results.json`。
- `../evidence/batch03-*-closed.png`、`*-open.png`、`*-forcedcolors.png`、`*-longlabel.png`。旧初期画像と区別するためbatch03接頭辞を使用。

![mercury](../evidence/batch03-mercury-calendar-390-ltr-open.png)
![velvet](../evidence/batch03-velvet-calendar-390-ltr-open.png)
![blueprint](../evidence/batch03-blueprint-calendar-320-ltr-closed.png)
![prism](../evidence/batch03-prism-calendar-390-ltr-open.png)

## 最終ソース SHA-256

| ファイル | SHA-256 |
|---|---|
| `src/parts/datepickers/aurora-calendar/styles.css` | `6c9d27a274ad8e5658dbdc0e882a6384c4b5a9aa55f57a23cff6a8dba88f5b60` |
| `src/parts/datepickers/mercury-calendar/styles.css` | `e9273d4ec33ec53f209ad6ccc6b6ce22318d8b3516f3973b77320fd9426f956d` |
| `src/parts/datepickers/nixie-calendar/styles.css` | `e69071b6a1965a9b45651e7076cb41b8f84d59eed1dd2dd193017292973c7f8a` |
| `src/parts/datepickers/blueprint-calendar/styles.css` | `52891f53a71453073f508e6c96ea2ae512aeed8c12fb92132324fef917451682` |
| `src/parts/datepickers/prism-calendar/styles.css` | `7c4925fac33824da3cf6f2b93628103e901caaa23c532aa1cc0b1c855e53c4e7` |
| `src/parts/datepickers/copper-calendar/styles.css` | `f359c7006117eeb057ac9de859d76a4cec3fc4367f7180904d3175204576d4c7` |
| `src/parts/datepickers/velvet-calendar/styles.css` | `1e43720b5a9be68553973e8764ad68b21ecfa60408907f382ae0c0aad3eb7d03` |
| `src/parts/datepickers/obsidian-calendar/styles.css` | `f5878387ad9a3be814a3f4e97004d9cdd4c0e598c4a2e2ae6b1c7cd3a3e3ff90` |
| `src/parts/datepickers/tide-calendar/styles.css` | `71458fd1bfad6639483ac51411c9d2c09204bc748475676fc9990cc7cc430915` |
| `src/parts/datepickers/aperture-calendar/styles.css` | `a1f1f7645c62d729c88e87605f21630dec91f251c59f1cf5c05b527c1e302bc9` |

全対象CSSの開始/終了SHA一致と、記録作成時の実ファイル一致を確認。mercury/copperの選択面、velvet無地背景の追加後を検証した。
