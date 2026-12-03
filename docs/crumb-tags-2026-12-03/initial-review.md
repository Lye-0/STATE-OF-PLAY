# パンくず・タグ／チップ：初期デザインレビュー

baseline `260e565d2382d70b28f5a3dcb2fd5b64b8981eb1`。Liquid Glass各2件を除く全96件を独立撮影し、**維持47・調整27・再設計22**と判定した。これは修正前の優先判断であり、修正後の承認ではない。全IDの理由・二幅の高さ・CSS SHA-256・実画像参照は [initial-review.json](initial-review.json) にある。

パンくずは祖先から現在地への補助経路として評価した。四つの短いラベルに大きい台紙・支持物・別段の現在地見出しを与え、本文カードや縦メニューになったものは構成を見直す。縦型を全廃する基準ではなく、細い樹状経路やBの縦型の用途も区別する。大きい面をpaddingだけで縮めても、関係と読み順が変わらなければ根本解決としない。

最優先はarchive-route、rail-junction、folded-index、stone-path、ledger-margin、perforated-path、console-route、stitched-route、open-marker、bookmark-routeの10件。後続のcaption-route、station-label、looped-route、recessed-route、letterpressも同じく構成から見直す。旧群ではobsidianとlabel-stackを再設計、branch/slope/tunnel等を密度・経路の連続から調整する。

タグはラベル・件数・状態・削除を一つの小さい情報単位として読めるかを評価した。receipt、stitched-label、embossed-labelは大きい下段・取手・膨らみがタグをカード状の物体へ変えている。bookbindingとrecessed-chipは280px幅で件数が別行へ落ち、四段の本体高がそれぞれ588/564pxに増えるため、札の内側構成と幅の割当てから再設計する。他の新Aタグは素材の端・支持・輪・折り等を残し、密度を調整する。Prismの文字面を横断する斜面とCopperの太い光る枠も調整対象。

Aの紙・石・計器・縫い・金属等を同じ標準ピルへ揃えない。Bの小さい標準経路・フォーム型フィルター・メタデータ用チップは、Aの物体表現と用途を分けて維持できる。数値の小ささだけを合格条件にしない。

独立証拠は `.test-output/crumb-tags-review/`。基準ソースを固定し、viewport400/320px（fixture幅360/280px）のdefault状態を撮影した。初期確認は主に形・密度・現在地/選択状態・読み取り面を対象とする。全件の長文・展開・RTL・React・配布等は未承認であり、修正後の約10件バッチで必要な範囲を確認する。
