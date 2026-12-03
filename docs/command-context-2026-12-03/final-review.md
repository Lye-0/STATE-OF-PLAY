# コマンドパレット・右クリックメニュー 最終独立レビュー

**対象96件を受理。既知の意匠・局所表示の残件なし。** commands/contextmenus各48件、Liquid Glass各2件は除外した。初回判定の全面再設計43件・個別調整33件・作者造形維持20件を、各段階の実像と最終sourceへ照合した。A74件とB22件は用途を分けて評価した。

基準は `24bad852fb8dab8dc4c58bde9e1105604de0fa3a`。最終snapshotは `.test-output/cc-review/final-review-source`。全96の作者960ファイルと共有14ファイルのSHA-256を [final-review.json](final-review.json) に保存。保存時点でworkspaceとの内容不一致0。source集合の署名は `0d4ebeb7b512176c198cce961ea5b6b6dbc13fbd7e83e82f3c0dde67d448ee70`。

## 意匠の最終判断

巨大な架空支持物はpaddingの短縮で済ませず、実候補・実分類・実状態・実対象へ主構造を戻した。Prism Queueの屈折操作片、Voltageの実分類対照、Iris/Haloの実件数配置、Type Slugsの実頭文字、Slatsの実glyph/copy対向面などを、色や小記号だけでないAの根拠とした。普通のBカードに薄縁・斜体・小切角を足した段階では受理せず、複数回差戻した。

一方、実prompt・索引・明暗鍵・節点・保持段・帳簿照合・groupを留める外端など、用途に働いていた構造は保存した。強い演出を全件へ義務付けず、各材料の静かな案も用途との結び付きで評価。Bは検索/照合/チェックを素直に行える実用美を優先し、Aへ見せるための支持物を足していない。

大きな面の明暗は連続gradientを許容し、本文を理由なく横切る硬い継目は受理していない。Scrollの名/説明の対向面、State Rackのaction/state bay、Citrusのchild gate等の境界は、別の実内容と保持関係を表すため保存した。文字・caret・native hitは固定し、大胆な動きは材料面・断面・光へ持たせた。

| バッチ | 件数 | 最終記録 |
|---|---:|---|
| B01 | 10 | [最終受理記録](reviews/batch-01.md) / [SHAと個別根拠](reviews/batch-01.json) |
| B02 | 10 | [最終受理記録](reviews/batch-02.md) / [SHAと個別根拠](reviews/batch-02.json) |
| B03 | 10 | [最終受理記録](reviews/batch-03.md) / [SHAと個別根拠](reviews/batch-03.json) |
| B04 | 10 | [最終受理記録](reviews/batch-04.md) / [SHAと個別根拠](reviews/batch-04.json) |
| B05 | 10 | [最終受理記録](reviews/batch-05.md) / [SHAと個別根拠](reviews/batch-05.json) |
| B06 | 10 | [最終受理記録](reviews/batch-06.md) / [SHAと個別根拠](reviews/batch-06.json) |
| B07 | 10 | [最終受理記録](reviews/batch-07.md) / [SHAと個別根拠](reviews/batch-07.json) |
| B08 | 6 | [最終受理記録](reviews/batch-08.md) / [SHAと個別根拠](reviews/batch-08.json) |

過去の判定snapshotは書き換えていない。B01/B03の作者SHAは最終と一致し、B02だけ `arc-command/styles.css` に後続のquery bottom-anchor詳細度修正がある。共有graphも初期と異なるため、全96の現SHAを持つ本masterを最終照合先とする。過去→現SHA差はJSONに列挙した。

## 造形を維持した20件

全20件はBで、作者ファイルはbaselineと完全一致。初回の全件実像判断に加え、主担当の最終720/320px閉/open画像80枚を独立に再読した（`maintained-final-sheet-0..3.jpg`）。下表の実用性が保たれているため維持を確定。共有のcaret固定・操作静止・前景同期・placeholder/ESC補正は適用されるので、完全なpixel不変とは記載しない。

| ID | 維持根拠 |
|---|---|
| `essential-command` | Bとしてquery→group→候補→実行案内が素直で、不要な模型を持たない。 |
| `light-command` | 明るい面と浅い選択帯で実候補を読める。Bの実用密度を保つ。 |
| `compact-command` | 短いlauncherと密な候補が用途に合い、狭幅でも検索と実行へ直結。 |
| `outline-command` | 輪郭と選択枠だけで操作を示すBの簡潔さが成立。 |
| `description-first-command` | Bとして説明を主に読む字面と選択帯が明快。余計な造形を足さない。 |
| `plain-workspace-command` | Bの入力と候補が落ち着いた紙面に近接し、既定/狭幅の実行順が明快。 |
| `compact-command-desk` | Bとして検索欄と実候補を圧縮し過ぎずまとめ、素材を主張しない。 |
| `soft-action-command` | 柔らかい候補面が選択を示し、queryと実行の関係は簡潔なまま。 |
| `clear-outline-command` | query/候補の見分けを浅い線と選択面で示す実用構成。 |
| `warm-project-command` | 落ち着いた活字と暖色の選択面がBの用途に適合し、模型的な支持物がない。 |
| `essential-context` | Bのmenuとして操作/checkbox/危険actionの群が簡潔で、対象行から自然に開く。 |
| `compact-context` | Bの小さい対象行と密なmenuが用途に合い、余計な支持物を持たない。 |
| `outline-context` | 輪郭/選択枠/区切りだけで群と現在操作を理解できるB。 |
| `shortcut-rail-context` | Bとしてshortcutを一列で照合でき、操作名の幅も保つ。 |
| `explained-action-context` | Bの説明付きmenuとして操作群と補足の読み順が素直。 |
| `plain-document-context` | Bの対象行と連続menuの密度が適切。群/checked/危険actionを素直に示す。 |
| `compact-row-context` | 小さい対象行から実menuへ直接入れるB。対象/操作の情報が近い。 |
| `soft-resource-context` | Bの柔らかい選択面と区切りが穏やかで、実メニューを過度に飾らない。 |
| `clear-action-context` | 薄い線と明快な選択帯がBの用途に合い、群の区分も自然。 |
| `warm-project-context` | Bの暖色紙面/活字と対象行が一貫し、過大な支持物を持たない。 |

## 共有差分

実データ由来のcount/index/group-size/compact hintsは、表示中の実操作数と順序に一致する。commandのgroup数は実renderと同じ連続run単位。CSSへ渡す値は内部数値で、実行・状態管理・解除の意味を変える差分は見当たらない。

native dialog/panelの開時animation/transformはnonLGCで停止し、queryはviewport anchor（Arcのみbottom）へ固定。読字前景と読み取り面は即時に切り替え、背面transform/shadow/別afterの光は保存する。RTLは継承:dirに対応した前後矢印だけを反転する。context前景guardの誤記menu-iconは実DOMのmenu-glyphへ訂正済み。

API.setPausedは明示paused状態をdata属性へ公開し、該当するcommands/contextmenusの素材transitionを停止する。独立確認ではCommand/Slatsともtrue時body/pseudo transition0s、falseで元の素材transitionへ復帰した。全カテゴリの既存--wb-play契約は保ち、LGCをvisual ruleから除外する。

全48command×720/320の96条件でquery絞込み時座標を確認し、選択直後/40ms/210msの前景・読み面が最終値と一致。B05〜08の36点は実computed前景とopacityを同位置の背景pixelに合成し、局所補正後の観測点に4.5未満の実文字サンプルなし（disabled除外）。最後のShelf/Cradle/DoubleSillも4.718/4.561/4.735へ改善。これは選択した読字位置の近似測定で、全pixel/全状態の適合認証ではない。

5つのcompact対象を440/320×LTR/RTLの20条件で検査し、copy/opener重複0・横overflow0・opener44px保持。Amberの旧container負marginによる説明潜りも解消した。LGCの作者sourceは変更対象外で、主担当撮影の通常閉/open×720/320の16画像を独立にファイルpixel照合し全一致。

## 検証の分担と限界

独立レビューは初回96全点、改修76点の再審査、維持20点の最終再読、各batchに明記したnative/geometry/longRTL/forced/contrast/motionサンプルを実施。主担当は別途、全96の両engine機能・normal hit/paused/reduced/forced、gallery/detail192組を通過と報告している。配布1536ZIP/384browser・共通workbench・buildの最終結果は主担当の検証資料へ分け、ここで独立実行したとは主張しない。

Playwright WebKit 27.2（Linux）の結果をSafari実機検証とは扱わない。motionは記録した時点のサンプルで、全フレーム動画検査ではない。React/StrictModeと配布形式の統合検証も主担当の範囲。全作者/共有SHAと各部品の最終理由・根拠はJSONへ保存した。

## 主担当からの最終統合報告

最終freezeで768ソース群、source/text ZIP1536件・27648ファイル一致、実browser384ケース（React親props/StrictMode/open中unmountを含む）、共通Workbench42・関連単体21・型検査が通過と報告された。報告HTML11本×JS有無×両engineの44条件も画像失敗/外部通信/error0、最終96画像とfreeze差分0。これらは主担当の実行結果を受領した記録で、独立レビューの再実行数へ合算していない。buildは主担当の最終検証資料で管理する。
