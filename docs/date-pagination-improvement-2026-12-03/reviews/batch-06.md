# バッチ06 独立レビュー（最終）

最終77条件検証: 2026-12-02T17:59:55.628Z。対象11件。

**機能: 合格。デザイン: この11件のバッチとして差戻し不要。** 原素材の形を保ちながら、操作番号と下部の重複表示の優先を改善した。

| 部品ID | 実表示の根拠 |
|---|---|
| aurora-pages | 選択膜の曲面を保持し、13pxの番号を大きい下部表示より優先。 |
| blueprint-pages | 細い図面罫と目盛りを抑え、実番号と選択枠を優先。 |
| prism-pages | 結晶面と斜面の構図を保持し、13px番号と22px送りで操作を明瞭にする。 |
| copper-pages | 銅の側面と押し面を維持し、数字の太さと下部の密度を調整。 |
| botanical-pages | 葉の選択面と葉脈を保持。葉脈が番号を妨げないよう優先度を下げる。 |
| velvet-pages | 布ひだを弱め、数字と現在の面が暗い背景に埋もれない。 |
| obsidian-pages | 切断面の入力と現在面を残し、読み取り帯を小さく整理。 |
| folio-spread-pages | 実キーのtranslateを止め、頁端の折りと押し面の陰影で素材の差を作る。 |
| ticket-roll-pages | 破線と現在券の切込みを保持し、実番号を13pxで読める。 |
| bead-track-pages | 軸に通した珠を保持し、現在珠の明面と支持を強めて差を明確にする。 |
| upper-deck-pages | 実キーを動かさず、背後の面の段差で二層の構造を保持する。 |

## 機能と回帰

- 最終CSS/共有実装で320/390/768×800px・LTR/RTL、1000頁999選択、999→1000/2→1、外部focusのまま999へ更新、既定4/12を検査。forced-colors/reduced-motion/長い日本語ラベルを追加し、77条件通過、エラー0、開始/終了SHA一致。
- 初回のSEQ7種は320px/初期999が番号窓外へ欠けた。初期/options/外部値のrevealで解消。窓だけをscrollByし、bodyのscrollや外部focusを奪わない。
- 共有影響のあるSEQ全10種（未変更mercury/nixie/folioも含む）でLTR/RTL・580→260→235px縮小・scale.75・窓内focus優先・外部999・scrollY170維持を検査。実Tabでページ1が欠けたfolioもfocusin処理後は可視。
- 実React19/ReactDOM + AuroraPages TSX + StrictModeの2配置で、controlled受理/拒否・外部999・外部focus保持を確認。再mount時の古いキーDOMを採用する修正後、Strict有/無とも番号6種・current1個、999→1000後のcurrentは1000だけ。
- 通常DOMの同期onDataChange→setData、番号リンクの同期hrefForPage prefix変更、実Reactの通常setV/flushSync、Enter/通常クリックで、値999とクリック元URL999が一致。元アンカーを保持して新DOMへ置換し、Reactのmicrotask commitまで起動中保護を残す最終版で検証。Ctrlクリックは値/通知を変更しない。
- callback内destroy後にfinallyが解除timerを新設した点はc.dead guardで解消。直後の同じclick bubbleでもpending timer0。React unmount後はpending RAF0、ページエラー0。

## 証拠

- `.test-output/independent-review/page-batch-review.mjs 06` / `batch06-results.json`（77条件、最終ソース）。
- `sequence-shared-review.mjs` / `sequence-tab-final.mjs`（SEQ10種の縮小/scale/focus/リンク）。
- `sequence-react-review.mjs` / `sequence-react-count-{before,after}.json`（StrictMode・controlled）。
- `sequence-react-links-review.mjs` / `sequence-react-links-results.json`（通常React/flushSync/修飾クリック/unmount）。
- `sequence-link-before.json` / `sequence-link-after.json`、`sequence-link-page-options-before.json` / `sequence-link-page-options-after.json`（ネイティブURL・DOM重複）。
- `final-edge-review.mjs` / `final-edge-results.json`（callback内destroyの解除）。
- 最終画像 `../evidence/batch06-*.png`。`preview`・`initial`・`beforefix`を含む画像は修正前の診断用で最終判定と混同しない。

![aurora](../evidence/batch06-aurora-pages-default.png)
![velvet](../evidence/batch06-velvet-pages-default.png)
![folio](../evidence/batch06-folio-spread-pages-default.png)
![bead](../evidence/batch06-bead-track-pages-default.png)

## 最終ソース SHA-256

| ファイル | SHA-256 |
|---|---|
| `src/parts/pagination/aurora-pages/styles.css` | `9631e6b1736656e4e590ffbe9798bab92c68318ef962d46fb632eecaaa759957` |
| `src/parts/pagination/blueprint-pages/styles.css` | `ca49fc31cd44fa610547a0f5d9d573d94ede1be4bc2f0ae89e8aa382a45fcd5f` |
| `src/parts/pagination/prism-pages/styles.css` | `b4b91d37a4b2c91e5e88263fa0e5e1ee380d89d0c216096ae689ecde7978de27` |
| `src/parts/pagination/copper-pages/styles.css` | `717a32ea38a699a47382acfeed0ef5a21d87e4e2e16929c9d82c792107910c82` |
| `src/parts/pagination/botanical-pages/styles.css` | `7e8c195fed824cb60b33e25a9e40c0f68752035cfbd5f9cce1732dac1835f8e1` |
| `src/parts/pagination/velvet-pages/styles.css` | `b224ef8497e465c9ed537f08aa2d083abedab859773691b441d4c7836eda7643` |
| `src/parts/pagination/obsidian-pages/styles.css` | `65a730f96a25c656179a7dff7edf88ef7222ef00e706559f01adeb71f5b21924` |
| `src/parts/pagination/folio-spread-pages/styles.css` | `03818071b9a3db45670862823e6881a8534dfd7ca3f38690f70847d793a0c119` |
| `src/parts/pagination/ticket-roll-pages/styles.css` | `20a1fe28f5636665dcbdd524b4f125a3a5cd716d56d171ab295c4158aff331aa` |
| `src/parts/pagination/bead-track-pages/styles.css` | `0a036010adc81c55d877ea412462fdd9bcafdf3e9bc99ff11e02d5d77802fa79` |
| `src/parts/pagination/upper-deck-pages/styles.css` | `81c519176d88fe6f9c817c1f888063a7991955f957327ffc3fdc46cda2e10ea3` |
| `src/shared/foundation/navigation.ts` | `2e0934afbded3bd5fd4b37ff2d13a197223f72c72ad946015de5dbb2318aec94` |
| `src/shared/foundation/sequence/pagination.ts` | `c1cf9a8a4df4c5240429856e4d59d5d4b85de9ecb43755027605c5dbc110b5a4` |
| `src/shared/foundation/sequence/style.css` | `47a39184366d4dc133685a3a9b7ad0775e35449bcad9019e4044dc924e6f6583` |
| `src/shared/foundation/sequence/motion.ts` | `276040ead390170fc66582cdb315853c3708431a17e6bf590f292dee6a6ed0c0` |

上表を記録作成時の実ファイルと再照合した。全配布形式の組立・ZIP・ギャラリー全件検査は主担当の検証と区別する。40桁の厳密整数はnumber APIの精度を超えるため本判定には含めない。
