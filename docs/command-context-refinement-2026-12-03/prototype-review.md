# 4試作の独立審美・motionレビュー

今回の旧全受理は根拠にしない。新しい青灰・紫灰・暗い一体面は、強彩度と厚い人工キーを外して明確に改善した。4件とも方向は支持できるが、全96の最終受理ではない。

| ID | 判断と根拠 |
|---|---|
| aperture-command | 方向受理・全体最終判定前。青灰の不規則な幅と空隙が六つの候補を軽く分散する。光沢や厚いキーを外し、浮遊3pxも主張が弱く自然。Orbitとの二列タイル系統の重複は他案へ増やさない。 |
| optical-command | 方向受理・余白要調整。実分類を高さの違う三本のrailとして読む構成がAtlas/Terminalと異なる。720で右railが下端へ長く続き、左の空白との釣合いは仕上げ余地。 |
| terminal-command | 方向受理。暗い一体面と静かな文字階層が端末として落ち着く。少数の洗練listとして残す価値があり、無理に非list化しない。 |
| orbit-context | 方向受理・全体最終判定前。紫灰の少しずれたtileと微かな浮遊は硬い原色キーより洗練されている。Atlasと共有する丸いtile文法を他の多くへ拡散しない。 |

浮遊そのものは停止を求めない。Atlas/Orbitの3px・約9秒の移動は微かな呼吸として成立する。実クリックによる再描画で他のtileまで位相が飛んだR2は差戻しとし、R3のpreserveItemMotion後に同じ操作を再測定した。非操作項目の短いサンプル間の最大差はAtlas2.525→0.0765px、Orbit2.0911→0.0351pxとなり、今回の再現条件では不連続を解消。Lens/Terminalの隣接項目は0px。

実行は独自の固定source ` .test-output/cc-refinement-review/prototype-r3-source`、Chromium、720×1000、通常motion。Atlas/Orbitは各10秒を観察し、実mousedown/upとkeep-open callback／checkbox更新を実行した。pageerror0。JSONに作者・共有SHA256、計測値、証拠保存先を記録。原本動画と連続値は`.test-output/cc-refinement-review/prototype-motion-r3/`と同名JSON。320静止像はAtlas/Lensを追加確認したが、全件の狭幅motion・全37新作motion・Safari実機はこの記録の検証範囲外。

preserveItemMotionは実IDとCSSAnimation名で無限loopだけを引き継ぎ、元delay差と実経過時間を補正する。pausedなら経過時間を足さず、有限pressを延長しない実装として妥当。最終のfilter／group変更等は統合時に別途確認する。
