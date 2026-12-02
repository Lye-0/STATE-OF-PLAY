# バッチ02 独立レビュー（最終再検査済み）

最終検証: 2026-12-02T17:14:35.227Z。検証時HEAD: `56f5dd12302183aebd17164056d72b43e7b8ab09`。未コミット修正を含む実ファイルのSHAは下表。

**最終判定: 機能合格、デザインは8件ともこのバッチとして差戻し不要。** 全96件の最終合格を意味しない。初回の差戻し記録は後半に保持。

## 個別の最終判定

| 部品ID | デザイン | 実表示の根拠 | 評価範囲・任意の調整 |
|---|---|---|---|
| pinwheel-pages | 合格 | 背景頁片だけが整列し、数字とhitは固定。番号13pxへ改善され、40〜48px級の頁片から現在の整列した面を読める。 | 320px/大件数では折返しがある。旋回軸のある風車を再現する意匠ではなく、背後の頁片を整列させる意匠として評価。 |
| channel-pages | 合格 | 金属の連続溝と現在キーの持上げに意味があり、番号13pxで読み取りが改善。 | 既定幅の実用密度を維持。 |
| bracket-pages | 合格 | 現在の大きい読み取り窓を対角の留め具で保持。番号13pxで大きいキーとの字寸法差が改善。 | 一般的なタブへ薄めず、対角の支持関係を維持。 |
| console-pages | 合格 | 番号窓を実際の左右レバーで挟む小型の立体コンソールが成立。 | 横スクロール端で欠ける番号の誘導は任意の改善。 |
| stitched-index-pages | 合格 | 各番号札の上に孔2個と糸があり、同じ布背へ留まる接続を読める。数字より上へ装飾を分け、選択札は濃い紙面で明瞭。 | 孔と糸をさらに密に反復しない。 |
| folded-tab-pages | 合格 | 大きい折り紙額縁を除き、一列の折れた紙タブと背の高い現在葉へ整理。RTLは旧余白を解消。 | 実測高さ235.8px、窓padding8pxでLTR/RTL一致。 |
| index-month-calendar | 合格 | 実年月が上へ出る紙索引となり、下の紙面へ連続。月送りで索引の実年月が変わり、曜日は中立。旧版の曜日擬似選択を復活させていない。 | 閉状態は単純な明色帯なので、独自性は展開時を含めた判断。 |
| perpetual-desk-calendar | 合格 | 背板が実紙面を支え、左右の持ち手と月見出しが紙の上端につながる。紙の積層と横長の足が支持の構造を作る。 | 旧34px幅が残り足が左の小台形だけになった点はwidth:autoで解消。底部は大きいが、今回は支持を示す形として成立。 |

## 機能検査と対象範囲

- 最終ソースで52ケース通過、ページエラー0、開始/終了のSHA一致。320/390/768×800px、LTR/RTL、ページ送り1000頁/999選択と既定4/12。端点値・端点focus・外部focus保持・Tab時の項目可視・文書横overflowを確認。
- 日時はArrowRight→Enterによる23→24選択、トグルfocus復帰、画面外scroll閉鎖/aria-expanded=false/scrollY維持、入れ子scroll閉鎖、実dialog内PopoverとEscapeを確認。600ms後のモーダル最終表示と通常クリックによる9/24選択も追加確認。
- forced-colors / reduced-motionを表示し、操作と現在選択の意味が残ることを目視。
- pinwheel/channel/bracketのcomputed font-sizeは13px。hover前後で現在番号のDOM矩形は不変。foldedのLTR/RTLは高さ235.8px・padding8pxで一致。
- 320pxで40文字の日本語見出し+長い説明を8件×LTR/RTLの16ケースで確認。文字と操作の重なり・文書横overflowなし、日時パネルは画面内。月送りで2026/09→10へ変わり、日付の選択値は9/23のままであることも確認。
- **40桁の厳密なページ番号は検査合格の対象外。** 公開型のtotalPages/valueはJavaScriptのnumberであり40桁整数を正確に表せない。1000頁での可読性通過や日本語40文字での表示通過を40桁整数対応と混同しない。40桁の厳密な値を要する場合は別途API設計が必要。
- 配布全形式、ZIP、ギャラリー詳細、実タッチ機器の慣性スクロール感は本独立レビューの対象外。

## 最終証拠

- `.test-output/independent-review/batch02-final-review.mjs` / `batch02-final-final-results.json`（52ケース）。
- `.test-output/independent-review/batch02-final-detail.mjs` / `batch02-final-detail.json`（字寸法・hover・RTL実寸）。
- `.test-output/independent-review/batch02-extended.mjs` / `batch02-extended-results.json`（40文字の長ラベル16ケース）。
- `.test-output/independent-review/batch02-final-modal.mjs`（実モーダルの600ms後表示と通常クリック）。
- 最終画像は `../evidence/batch02-final-*.png`。旧 `batch02-*` は初回画像なので混同しない。

![stitched](../evidence/batch02-final-stitched-index-pages-default.png)
![index](../evidence/batch02-final-index-month-calendar-390-ltr-open.png)
![perpetual](../evidence/batch02-final-perpetual-desk-calendar-390-ltr-open.png)
![folded RTL](../evidence/batch02-final-folded-tab-pages-hover-rtl.png)

## 最終ソース SHA-256

| ファイル | SHA-256 |
|---|---|
| `src/parts/pagination/pinwheel-pages/styles.css` | `523f2b53f1b6c3cf0408e7c0510b8417f520dd0b1e0913337dc415233d66e95c` |
| `src/parts/pagination/channel-pages/styles.css` | `da935668fe1e657577cb94d7225955cfa31596db9a857b180e7c9670cd1df769` |
| `src/parts/pagination/bracket-pages/styles.css` | `86bc36942dd85a5feb5706af9caf054fef628f2f122e99c9badb31bdffe92701` |
| `src/parts/pagination/console-pages/styles.css` | `d542ccf971cf2999eef2c1d0b8014f61d13ff62b076c7729fb820f90d46b1cec` |
| `src/parts/pagination/stitched-index-pages/styles.css` | `ecd8ad8589df9f1aba230dfa4e6e88a4e771f108edc887f68999082b52d3920c` |
| `src/parts/pagination/folded-tab-pages/styles.css` | `3728868924a1d7dfc6c2a9872cf4a0d62def2d1c50f750dc5307dedde10322f7` |
| `src/parts/datepickers/index-month-calendar/styles.css` | `b5f69b94df5f6e46c5a7af98280e35c9dd868f07c59e738f7eb8f8e9cff81a73` |
| `src/parts/datepickers/perpetual-desk-calendar/styles.css` | `ab843fe709ac65bbd102e819c030f1cf7a7a2be2e1739c858ddef2cbdf9de687` |
| `src/shared/foundation/navigation.ts` | `2e0934afbded3bd5fd4b37ff2d13a197223f72c72ad946015de5dbb2318aec94` |
| `src/shared/foundation/date-ui.ts` | `9b486e75c86798ec829eea70cbd09cc8d182f83c0e950151e37ec7d35a86d56c` |
| `src/shared/foundation/core.ts` | `519458276564fc4465ebf8ca6c35e873644fb263988953a62819354b0faa6ea9` |

perpetualのwidth:auto更新後に52ケースを再実行し、現在の全対象ファイルとSHA一致を改めて確認した。

---

## 初回レビュー履歴（最終判定ではない）

# バッチ02 独立レビュー（初回・差戻しあり）

検証日時: 2026-12-02T17:01:15.937Z。実装修正は担当外。対象8件はこの記録時点で一括承認していない。

## 判定

機能の値・focus・開閉に関する52ケースは通過したが、デザイン/RTLに差戻しがある。console-pagesはこのバッチとして差戻し不要。他7件には上記の形・文字・RTLのいずれかが残る。

| 部品ID | 機能 | デザイン判定 | 実表示の根拠 | 対応 |
|---|---|---|---|---|
| pinwheel-pages | 値・端点・focusは正常 | 調整必須 | 番号自体の回転を背景頁片へ移しhover中の番号を安定させた点は改善。頁片が整列する操作との関係は読める。ただし実番号9px、320px/1000頁は前後も番号も2行へ回り、選択と長い現在表示の強弱が過大。 | 番号を実寸で読める寸法に。狭幅の前後操作と番号列の読み順を整理。 |
| channel-pages | 値・端点・focusは正常 | 調整必須 | 暗緑の箱列から金属の連続溝と持ち上がる現在キーへ変わり、現在位置と主題が結びつく。形の差戻しは不要だが実番号9px。 | 造形を保ち番号の字寸法を改善。 |
| bracket-pages | 値・端点・focusは正常 | 調整必須 | 対角の留め具で現在の大きい読み取り窓を保持する意味は改善。一般的な選択枠との差は控えめで、60px高キーに9px数字の不均衡がある。 | 番号の字寸法を改善。読み取り窓と留め具の役割を維持して磨く。 |
| console-pages | 合格 | バッチとして差戻し不要 | 3列折返しをやめ番号窓を左右の64px操作レバーで挟む小型コンソールへ変更。13pxの番号が読め、素材と実操作の関係が成立。 | スクロール端で欠ける番号の誘導は任意の改善。 |
| stitched-index-pages | 値・端点・focusは正常 | 再設計 | 多数の縫い目と横罫を消し読み順は改善。しかし現状は破線の外枠+普通の横キー列+単純な現在塗りで、縫製と索引の固有の構造が消えてB水準に収束。 | 縫製の支持・索引葉の関係を部品の形に結び、破線を足すだけにしない。 |
| folded-tab-pages | RTL表示差戻し | 調整必須 | 大きい折り紙額縁を除き、一列の折れた紙タブと現在だけ背の高い葉に整理した点は改善。RTLは旧padding/backgroundが残る。 | RTL root宣言を明示reset。390pxではLTR高さ235.8px、RTL307.8px。番号窓paddingは8px対44px 24px 44px 0。 |
| index-month-calendar | 日付操作・開閉は正常 | 再設計 | 水曜だけ濃く見えた曜日タブを撤去し誤読は解消。現在は生成りの標準カレンダー+選択の片側縁/影で、索引としてのAの構造が失われる。閉状態も大きい明色台+日付帯の共通骨格。 | 選択日と索引の読み取りを結ぶ固有構造を作る。曜日を擬似選択していた状態へ戻さない。 |
| perpetual-desk-calendar | 日付操作・開閉は正常 | 再設計 | 日付14px太字と月プレートで読みやすさは改善。2個の綴じ輪・下の台座は卓上暦を示すが、主の暦の情報構成は他の紙色Aと同じ。閉状態はdesk-blotterとほぼ同じ台+日付帯。 | 卓上暦の支持・紙葉・現在の読み取りを構造として差別化する。輪の追加だけでAの再設計完了にしない。 |

## 検査条件と証拠

- 実Vanilla init.ts / styles.css / shared runtimeをViteで表示。320 / 390 / 768 × 800px、LTR/RTL、ページ送りは1000頁999選択と既定4/12。
- 各ページ送りで999→1000/2→1、端点focus、setData時の外部focus維持、Tabでの窓内項目可視、文書横overflowなしを確認。日時2件は日付変更・フォーカス復帰・画面外閉鎖・入れ子scroll・実modal内Popover/Escapeを確認。
- forced-colors/reduced-motionの実表示も確認。
- hoverを追加確認し、pinwheel/channel/bracketの現在番号のDOM矩形がhover前後で動かないことを確認した。番号サイズ・RTL窓のpadding/高さはcomputed style/実寸から取得。
- 実行 `.test-output/independent-review/batch02-review.mjs`、結果 `batch02-final-results.json`。追加実寸 `batch02-detail.mjs` / `batch02-detail.json`。52ケースの通過はデザイン合格を意味しない。
- 画像 `../evidence/batch02-*.png`。

![index](../evidence/batch02-index-month-calendar-390-ltr-open.png)
![perpetual](../evidence/batch02-perpetual-desk-calendar-390-ltr-open.png)
![stitched](../evidence/batch02-stitched-index-pages-default.png)
![folded LTR](../evidence/batch02-folded-tab-pages-hover-ltr.png)
![folded RTL](../evidence/batch02-folded-tab-pages-hover-rtl.png)

## 検証ソース SHA-256

| ファイル | SHA-256 |
|---|---|
| `src/parts/pagination/pinwheel-pages/styles.css` | `fd0e1b1ee79bbb009ba1300ef00bbf6a2f41cb0ef8db5f2ebee1aeb8ec5cdb23` |
| `src/parts/pagination/channel-pages/styles.css` | `987f7faf9414313a7be8c411b10f39c4d7853579198ccc59eca774eea29a8cf6` |
| `src/parts/pagination/bracket-pages/styles.css` | `e5c67e6a0457b3574ced341787a2549b473e3d2c622105e7766a1f68ad66fa69` |
| `src/parts/pagination/console-pages/styles.css` | `d542ccf971cf2999eef2c1d0b8014f61d13ff62b076c7729fb820f90d46b1cec` |
| `src/parts/pagination/stitched-index-pages/styles.css` | `d145b96fc28131e2c7fb9e26d772c2227f2916e72e78408a973546f3ea6a835e` |
| `src/parts/pagination/folded-tab-pages/styles.css` | `328716ccefe86c8f7249ea2439b5546545b0b5ed1beea2a6d8c31589024cfef4` |
| `src/parts/datepickers/index-month-calendar/styles.css` | `f8e466d3eadc6d1513a6be2bc8ec50c3fed98035615471dfa24a1e1ec3821eb8` |
| `src/parts/datepickers/perpetual-desk-calendar/styles.css` | `dc8737d48071c37d227d06e90a8b53ae74cc52883be53ade25a8cbcc95c8d4fe` |
| `src/shared/foundation/navigation.ts` | `2e0934afbded3bd5fd4b37ff2d13a197223f72c72ad946015de5dbb2318aec94` |
| `src/shared/foundation/date-ui.ts` | `9b486e75c86798ec829eea70cbd09cc8d182f83c0e950151e37ec7d35a86d56c` |
| `src/shared/foundation/core.ts` | `519458276564fc4465ebf8ca6c35e873644fb263988953a62819354b0faa6ea9` |

この表は初回検査中に開始/終了一致を確認したソース。後続の修正は再検査前には承認しない。
