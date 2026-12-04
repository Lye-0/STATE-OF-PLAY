# 試作連続録画とBatch Aの中間独立レビュー

8試作の実操作録画について、各1秒×8フレーム列を全8件読んだ。Atlasはhover/press周辺を100ms刻みでも追加抽出した。元録画は25fpsだが、ここで実時間25fps再生の視聴やFPS性能測定をしたとは主張しない。新batch AはFacet再案を含む18件×720/320 openと、全18件の720submenuを実読した。**改訂中の試作評価であり最終受理ではない。**

## 8試作の録画

| ID | 判断 | 根拠 |
|---|---|---|
|aperture-command|方向支持・固定版待ち|ユーザー指定の不規則な実候補の浮遊/自然なpressを一件の核として評価。8秒フレーム列とhover/press周辺100ms抽出に、目立つ大飛びや粗い戻りは見えない。新情報構造の追加は必須としない。|
|deck-command|Concern|録画では選択groupの幅と傾きが変わる。しかしCREATE1件にも高い板の空白が大きい。板の面積と候補数の釣合いを仕上げ、Hingeと同じfocusflatを別色で並べただけにしない。|
|piano-command|核候補・固定版待ち|鍵盤の実選択とreadout更新が連続録画で対応する。一定幅の押込みはSpectrumの幅を譲るslatsと別の核として評価可能。AT名へ説明を含む修正も現sourceで確認。|
|terminal-command|静かな代表の維持方向|入力/空結果/復帰を含むフレーム列で一体端末の簡潔さが残る。新機構を足すノルマは設けない。|
|orbit-context|desktop核候補・r2mobile差分確認|実対象を囲むaction/checkedを録画で確認。r2mobileは52pxの帯へ整理され旧90px巨大列が改善。新mobileの連続動画は未確認。|
|hinge-context|Concern|選択面/checkedの変化は見えるが、録画では既存bayのperspective/focusflatが主。固有のhinge体験として十分かは改訂後も確認する。|
|rail-context|核候補・count2仕上げ待ち|dial選択→実候補の回転→子階層まで対応を確認。r2mobileのheading重なりは改善。一方録画後半の2候補でも大円盤が残り広い空白が支配する。|
|facet-context|旧録画はConcern・新案は別評価|旧SatinLight録画は一列の選択光に留まる。新PrismShuttersの像とは版が違うため混同しない。|

## Batch A

| ID | 判断 | 根拠 |
|---|---|---|
|arc-command|Needs motion|弧の支点と選択flatが核候補。Atlasと静止tileが近くても同じ浮遊ではないので一律差戻しにしない。2候補時の固定舞台余白は調整候補。|
|arc-label-context|Needs motion|plumの帯自身が曲面となり、標準listとの差が素材に現れる。帯の継続した応答が自然か、行をばらばらに揺らすだけにならないかを動画で確認。|
|constellation-command|Concern / count2調整|6面の静止構図はAtlasに近いが、実接続の光をprimaryとするなら動作で別評価。子候補2件が大きい緑2面になり小さい文字だけ残る支持面過多は具体調整が必要。|
|cradle-command|核候補 / Needs motion|実focusとdrag/inertiaをもつ横reelが核候補。均一カード列をただ横送りするのでなく、焦点と奥行きの連動を動画で確認する。|
|cut-corner-context|Needs motion|実操作面の端が開く青い薄面。小さい2候補でも面積は縮んでおり巨大化しない。Fold/Hingeとの体験差と展開の連続性を確認。|
|double-sill-context|再設計予定を受領|Switchと同じ3action/2state/dangerの三段bayで、静止差がpalette中心。rootは別機構へ再設計する方針。|
|facet-context|再設計予定を受領|新PrismShuttersは旧B的listから離れたが、Spectrumと縦細片/選択幅accordionが重なる。2候補でも260pxの大きい光学板になる。rootは別案方針。|
|fold-context|Needs motion|暖かい薄い紙面の反り/開きをprimaryとする一列。listだから不可とはしない。実開閉と選択が自然な素材体験になるかを確認。|
|groove-action-context|Concern / Needs motion|大きい実kbdのkeymatrix。標準toolboxとの差を押込み/溝の触感で出す方向だが、濃い底の厚みが粗く見えないか連続像が必要。|
|hanger-action-context|局所修正必要 / Needs motion|紙片の高さ/保持の変化が核候補。320で複製Ctrl Dと移動先chevronが紙片下端からはみ出す。非選択85px内の配分を直し、固定高さ一律拡大で解決しない。|
|monogram-command|Needs motion / count2調整|実活字が揃うkinetic typographyを一件の核として評価可能。微波形を全案へ配らない。子候補2語の下に固定の大空白が残る。|
|observatory-command|核候補 / Needs motion|実選択の焦点/奥行きと周囲の後退がreadoutの核候補。一列そのものを拒否しない。hoverで焦点を追えるか、対象を逃がさないかを確認。|
|petal-context|Needs motion|丸い花弁面が実操作片そのもの。Hangerとの静止grid共有だけで不可とはしない。花弁固有の保持/開きがmotionに届くかを確認。|
|pressboard-command|Needs motion|実選択の圧面と周囲の姿勢が核候補。Atlasと同じgridという理由だけでは差戻さない。109行の高詳細度height transitionを確認し、欠落との先のソース指摘は撤回。|
|scroll-command|Concern / Needs motion|生成りの連番照合表が保持候補Indexに近い。一列だから不可ではなく、文字/紙の読取り体験が補足8px移動以上の核になるか未確認。|
|slip-context|Needs motion|薄い実分類の積層と選択面の横送りを核にできる。新しい架空folder支持物は増えていない。紙の送り/戻りの自然さを確認。|
|spectrum-command|核候補 / count2調整|実slats全体が選択幅を譲る機構はPianoの一定幅押込みと別評価できる。2候補で一方が横幅の大半を占める大板になるため、件数への面積応答を調整。|
|switch-context|核候補 / Needs motion|実checkedの押込みと表示面の連動がprimary。DoubleSillとの重複は後者の再設計方針で分ける。通常/checked/復帰の連続像を確認。|

同じlist/grid/縦細片という理由だけで差戻さない。Arcの弧支点、Pressureの弾性、Atlasの浮遊が審美と連続操作で別の体験なら残せる。Pianoの一定幅押込みとSpectrumの幅を譲るslatsも別評価可能。全74に完全に違う情報構造や新機能を義務付けない。一方、Facet/SpectrumとDoubleSill/Switchはrootも重複を認識し別案を準備する。

Pressureのheight transition欠落とした先のメッセージは、高詳細度109行を見落としたため撤回。実computed/連続heightはrootの次検査で確認予定。欠落不具合として扱わない。

具体的な残件はHanger320のshortcut/chevronはみ出し、Constellation/Monogram/Spectrum/旧新Facetの2候補時の支持面過多、Rail録画後半の2候補大円盤。件数が減ったときも同じ機構のまま面積を応答させ、単にB listへ戻すことを求めない。

証拠・現source25作者＋共有SHA・版の限界をJSONへ保存。旧Facet録画と新PrismShutters像を混同せず、Orbit/Rail mobileはr2像で改善を確認した。実装sourceの修正は行っていない。
