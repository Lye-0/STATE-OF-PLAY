# 先行4件 r5 独立レビュー

**Book / Caliperの審美方向を受理。Stone / Relayは局所motion・読字の差戻し。** 最終機能受理とは分ける。録画folder名はr4だが、収録SHAはr5 sourceと一致している。

## book-jacket-navigation — 審美方向受理・機能統合は別途

li scaleが撤去され、文字の比率を保ったまま位置と旧窓からの開きへ変更。実現在語が全幅の章行を受け、残る行先の二列組みが変わる核が素直に読める。4代表中の静かな活字Aとして成立。Yu Mincho文字列も復旧を確認。

## stone-terrace-navigation — 方向維持・局所差戻し2

320も四枚cardから連続bandへ改善し、現在地が高さを受ける構図になった。一方、最後summaryの文字下端が丸底で切れる。desktop選択直後0.6秒標本で明面へ白に近い文字が残り、0.7秒以降に濃色へ落着く。

## inspection-grid-table — 審美方向受理・機能統合は別途

大きいheader keyを撤去し、実列の全高境界がresizerとなった。実pxと可動境界が同じ列軸に対応し、本文は平坦に保つ。太い外部支持物ではなく実column自体を伸縮する核が見える。静かな計測表として成立。

## folded-register-table — motion差戻し・機構方向は改善

交差row FLIPはなくなり、sort列を残してtupleが左右へ開く独自方向へ進んだ。ただし0.3/0.4秒で新行名が全文表示→0.5秒で消える→0.6–0.9秒断片から復帰する。既読の値を消す反復が不自然。

## 修正の要点

Stoneは連続bandという構図を保ったまま、group行の実内容最小高とband割当を整える。原寸cropの3倍表示 `.test-output/nt-review/pilot-r5/stone-bottom.png` で下端切れを確認した。明暗の前景は、面が明色になってから白文字が遅れて残らないよう同期する。

Relayは実sortの受渡しを表現する方向を保持できるが、読めた値を一度消す動作は修正が必要。単にdelayへbackwardsを足して本文を待たせるのではなく、値を保持しつつ面/接点/基準側を開くなど、操作と読み取りの自然さを両立させる。全件へ同じ表面演出を展開する受理ではない。

## 証拠・限界

静止16像を原寸確認。通常motionの10fps標本はBook0–3.1秒、Stone0–1.5秒、Inspection1.6–3.1秒、Relay0–1.5秒を再読。全実時間再生/FPS測定ではない。収録前後と独立10ファイルsnapshotのSHA一致。ナビscale撤去・座標scale補正・計測値offsetWidth・paused/reduced橋渡しはソースでも確認した。browser追加検査なし。RTL/長文/全列横送り/manual/React/強制配色等をこの審美標本で通過としない。

詳細と全SHAは[pilot-r5-review.json](pilot-r5-review.json)、証拠は `.test-output/nt-review/pilot-r5/`。作者ファイルは変更していない。
