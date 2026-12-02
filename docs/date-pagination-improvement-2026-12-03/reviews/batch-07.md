# バッチ07 独立レビュー（最終）

最終検証: 2026-12-02T18:04:55.206Z。対象11件。

**機能: 合格。デザイン: この11件のバッチとして差戻し不要。**

| 部品ID | 実表示の根拠 |
|---|---|
| imprint-pages | 50×50pxの正円と印圧を維持。初回の孤立した次矢印・狭幅の楕円化は、44pxの両送りを固定し番号だけの窓で解消。 |
| cog-register-pages | 桁の上肩と現在キーの噛み合いを保ち、13px数字を優先。実ボタンは通常/選択/hoverともtransform:none。 |
| suspended-pages | 上の線から吊るす関係を保ち、傾きは背後の札に分離。実番号とhitは回転しない。 |
| split-level-pages | 実ボタンの旧偶数translateを明示reset。下/上の段差を背後面へ分離し、現在の番号とhitを安定させる。 |
| wide-touch-pages | Bとして44×44pxを保ちながら面の圧迫感を低減。初回の画面外へ消えた矢印を、固定した両送りと横番号窓で解消。 |
| track-stop-pages | 実際の送りを同じ軌道の両端へ置き、駅のような現在面と操作の関係を一体にする。 |
| ribbon-ticket-pages | 一列の券に切込みのある現在リボンを保持。番号13pxで読み順を明瞭にする。 |
| ledger-page-tabs | 帳簿の立つ索引を保持し、タブ54pxと小さい現在表示で高さを抑える。 |
| shuttle-key-pages | 同じ軸の両端に送りを置き、現在キーの切り欠きと移動の関係を保つ。 |
| slatted-pages | スラットの細線を抑え、64pxの板と現在面のコントラストで材質を維持。 |
| soft-reading-pages | Bとして大きい前後操作と小さい直接番号を分ける。重複する現在/総数は14pxの補助へ下げる。 |

## 確認内容

- 最終ソースで320/390/768×800px、LTR/RTL、1000頁999選択、999→1000/2→1、外部focusを保持した999更新、既定4/12を確認。forced-colors/reduced-motion/長い日本語ラベルも含め77条件通過。ページエラー0、CSS/共有ソースの開始/終了SHA一致。
- imprint/wideのVanilla initとReact TSXの両configにanchoredがあることを照合。固定の両送りと番号窓の分離が実表示でも成立。320px/RTLでimprintは既定・4桁とも50×50px、wideは44×44px、現在項目は窓内に可視。
- cog/suspended/splitの通常キー、選択キー、hoverで実要素のtransform:noneを3件とも計算済みStyleで確認。splitの旧[data-page]:nth-child(2n)優先で残った10px移動は、同じ[data-page]への明示reset後に解消。
- 造形は各素材の関係を残すことを評価した。先行する成功部品への見た目の統一を合格条件にしていない。狭幅の番号窓と必要なスクロールを維持しており、全overflowを隠して合格にしていない。

## 証拠

- `.test-output/independent-review/page-batch-review.mjs 07` / `batch07-results.json`（77条件）。
- `.test-output/independent-review/batch07-stability.mjs` / `batch07-stability-results.json`（実キーの変形停止）。
- 最終画像 `../evidence/batch07-*.png`。`preview`を含む画像は修正前の診断用。

![imprint](../evidence/batch07-imprint-pages-default.png)
![wide](../evidence/batch07-wide-touch-pages-default.png)
![split](../evidence/batch07-split-level-pages-default.png)
![track](../evidence/batch07-track-stop-pages-default.png)

## 最終ソース SHA-256

| ファイル | SHA-256 |
|---|---|
| `src/parts/pagination/imprint-pages/styles.css` | `5fd5d495b3da311c9d124b467090e588645a8f2cdeb8032ca2d67fc7a2aff80f` |
| `src/parts/pagination/cog-register-pages/styles.css` | `86a0a4d35cdb83f64e0925fc9340c4d5d61873cb96afd49763cc7bc52b9bd485` |
| `src/parts/pagination/suspended-pages/styles.css` | `4b95a532e5f78f54b2fad3513ac14e9c435f5e5bc8acfb1b3ab9dc83dc541074` |
| `src/parts/pagination/split-level-pages/styles.css` | `9c5c522d421ab676ad5394a20a933531a4332b005243eef485630c4269cf1ddc` |
| `src/parts/pagination/wide-touch-pages/styles.css` | `61d65a6dcf1c6fea16eedb0cbe463c389616b0c3fa9508f2ad5719470aa7a4de` |
| `src/parts/pagination/track-stop-pages/styles.css` | `d33e3a14e31c80ce6e73faf20b9139e203ae0013710e9af07705f3c87a4cd38b` |
| `src/parts/pagination/ribbon-ticket-pages/styles.css` | `89b0a6c80c775c99033346952f7d06edb54e817935228d77055d1f76bc50a5b2` |
| `src/parts/pagination/ledger-page-tabs/styles.css` | `6d1b1d0f805df9ccebd0ea370d84ca898887c7dfddc1b6db087d007a0b127c15` |
| `src/parts/pagination/shuttle-key-pages/styles.css` | `fb7828dd35e6ffa156b0a566e568e902e125d1b266c4e56584007202af8c1d16` |
| `src/parts/pagination/slatted-pages/styles.css` | `76b14ad1e68086aa3d73add8f969db4672faf169894a759028c79205f412a6c6` |
| `src/parts/pagination/soft-reading-pages/styles.css` | `ca37dcf62a9339664d11c46e220dd57cad6815a9d422e4e28855b98251ee2ea7` |
| `src/shared/foundation/navigation.ts` | `2e0934afbded3bd5fd4b37ff2d13a197223f72c72ad946015de5dbb2318aec94` |
| `src/shared/foundation/sequence/pagination.ts` | `c1cf9a8a4df4c5240429856e4d59d5d4b85de9ecb43755027605c5dbc110b5a4` |
| `src/shared/foundation/sequence/style.css` | `47a39184366d4dc133685a3a9b7ad0775e35449bcad9019e4044dc924e6f6583` |
| `src/shared/foundation/sequence/motion.ts` | `276040ead390170fc66582cdb315853c3708431a17e6bf590f292dee6a6ed0c0` |
| `src/parts/pagination/imprint-pages/vanilla/init.ts` | `eaae7268b7d983f263f8ee1b65925649db6e217ac5faf7e32f8f73ee2010b455` |
| `src/parts/pagination/imprint-pages/react/ImprintPages.tsx` | `bec136e17be4b4fb0aaa438db347ae04221331ff0dd25088634f7813041a54b7` |
| `src/parts/pagination/wide-touch-pages/vanilla/init.ts` | `bdfb4cd012ae85fde4f2e80fe4567c74794057aa0c4625c67e8b8cc51e161f11` |
| `src/parts/pagination/wide-touch-pages/react/WideTouchPages.tsx` | `ea3212c220f24175d17bd96c2218304cb2c5ff10761cc74b1d0a96e18b6f6d91` |

CSS/共有ファイルは検査開始/終了と記録作成時に一致。追加した4つのconfigファイルは最終内容の照合用SHA。全配布形式・ギャラリー192組は主担当の検証と区別する。
