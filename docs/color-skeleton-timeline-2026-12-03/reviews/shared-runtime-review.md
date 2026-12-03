# 共有CSS・runtime：最終独立レビュー

受理する。個別デザイン判定とは別に、全48色ピッカー・全48タイムラインと除外対象Liquid Glass6件をChromium／Playwright WebKit 27.2（Linux）で確認した。

色は実palette buttonのhover/pressed移動を止め、SV・色相面・素材の子要素を一律に止めない。`data-sg-kind=colors`とLiquid Glass class除外でscopeを限定し、`!important`で後続の作者CSSに負けない。最終版は`--sg-swatch-rest-transform`を使い、Swatch Deskの±3度、Color Swatch Binderの±4度という静的紙角度を保持する。両engineで48件の全paletteボタンのcomputed変形がrestに一致し、可視45件はhover/pressedでも変形とbboxが不変。仕様上palette非表示のInline/Native Field/RGB Control Board3件はcomputedのみ確認した。

本文は`data-sg-kind=timelines`・Liquid Glass除外のscopeで、開直後からanimation/transformなし・opacity1。両engineで48件を実開閉し確認した。chevronや外の素材まで停止する指定ではない。初期全体テストがpassでも共有fade/translateが残っていた点を区別し、既存維持群にも安定化が及ぶ事実を記録する。

Promenadeでは部分可視のnative focusが内部窓を十分scrollしない問題を再現した。追加のfocusin listenerは、実際に横overflowするlist内の対象だけを差分でrevealする。新たなfocus呼出しやページscrollは行わない。view/client幅とscrollByの単位をscaleで揃え、LTR/RTLの符号をgeometryから決める。Liquid Glassではlistener自体を登録せず、AbortSignalでdestroy時に解除する。snapはfocus中のみ外してrevealを引き戻さない。

両engineで実幅360/280×LTR/RTL×scale1/.75/1.25各12条件、Tab2/3→ShiftTab2/1で対象全体の可視を確認。spyはdestroy前1回・destroy後0回。React StrictModeの2配置でもLTR/RTL実Tab、controlled開閉callback1回、他instance不変、live listener1個、unmount後0を確認した。入力値・expandedのstate契約・リンク遷移を置き換える変更はない。

Liquid Glass6件はbaselineから全個別ファイルが一致し、両engineの実DOMで共有安定化selectorに不一致。作者の通常2幅12画像pixel一致の記録も補完根拠とする。LGC個別意匠を今回承認し直したという意味ではない。

`core/color/color-model/skeleton`のruntimeはbaselineと同一。timeline runtimeの差分は上記listener追加のみで、既存のcreate/update/reset/destroy/controlled state経路は維持する。最終SHAは [shared-source-sha.json](shared-source-sha.json)。証拠は `.test-output/cst-review/finalshared2-{chromium,webkit}/results.json`、`promenade-final2-*.json`、`promenade-react-*.json`。全体の配布検査やSafari実機検証を、この独立検査へ混在させない。
