# Atlas残留style負荷の独立切分け

作者source編集なし。Atlasだけをimportする小fixtureを作り、Chromium `/usr/bin/chromium`、720×1000、到着後1秒待機、idle800msと同じ候補内40mousemovesをCDP Performanceで計測した。move窓は前後の350ms待機を含む。144作者一括importを避けた。各variantはページを読み直し、診断用のruntime CSS/Animation変更だけを注入。端末実機/他engineでは未測定。CPU競合のある環境なので絶対時間や倍率を一般化しない。

## 結果

| 診断variant | idle RecalcStyleCount | 40move RecalcStyleCount |
|---|---:|---:|
| CSS baseline（初回） | 37 | 116 |
| mx/my書込みだけ遮断 | 23 | 71 |
| hidden symbol orbit3だけpause | 29 | 115 |
| visible float6だけpause（原因切分け用） | 3 | 98 |
| 全animation pause（原因切分け用） | 2 | 96 |
| CSS baseline（再読） | 23 | 100 |
| float6をWAAPIへ置換、浮遊を維持 | 4 | 100 |
| float6＋orbit3をWAAPIへ置換 | 3 | 98 |
| play-stateをliteral runningへ | 45 | 114 |
| CSS baseline（次run） | 26 | 109 |
| WAAPI float（pointer再比較） | 3 | 97 |
| WAAPI float＋mx/my書込みだけ遮断 | 4 | 51 |

will-change:transform、native transition:none、静的rotate/translate解除、animation-delay:0もidle34〜48で、根本解消しなかった。各実測でLayoutCountは0。したがってこの小fixtureで残る負荷はlayoutサイズ変更よりstyle samplingが主体。

1秒idleのtraceではUpdateLayoutTree47回、StyleRecalcInvalidationTracking423件。内訳は9対象（symbol I3＋option DIV6）×47、reasonはいずれもAnimation。各frameに約48要素のstyleを解決している。SVGをJSで毎frame描き直したというtraceにはなっていない。

## 解釈と修正候補

1. **visible floatのCSSAnimation samplingが主なidle負荷。** transformへの文字列置換だけでは解消せず、同じ浮遊をWAAPIへ移した診断で大きく減った。浮遊を止める必要はない。CSSAnimationがこの構成でmain threadのstyle更新へ落ちる内部のcompositor失敗理由までは今回のtraceでは確定していない。
2. **pointer光は別の加算要因。** WAAPIへ替えた後もmx/my更新の遮断で97→51。光を削除せず、座標dead-zone/量子化、同一nodeの境界cache、単純な光overlayのtransform追従などを検討できる。少なくとも、全ambientを停止してpointer問題まで解決したと扱わない。
3. **hidden orbitは二次的。** 単独pauseでvisible float由来のidle負荷を解消しなかった。全symbolを止めることを先決の修正案にしない。

WAAPI診断は端点-2/+2/-2px、8秒周期、負delay、元currentTimeを引き継ぐ。probeはeffect全体へease-in-outを指定しており、CSSが各keyframe区間へ適用する曲線との完全一致は主張しない。採用時はkeyframe0/.5へeasing＋effect linearで元の区間補間を再現するか、実像で自然さを調整する。実clipの審美受理は別途必要。

製品へWAAPIを採用する場合、pause/reduce/visibility/destroy・再描画後のphase連続性をownerで管理する必要がある。既存preserveItemMotionがCSSAnimation.animationNameをキーにしているため、そのままでは通常Animationの位相を保存しない。診断コードをそのまま製品へコピーする提案ではない。

## 証拠

- `index.html` / `run.ts` / `variants.ts` / `waapi.ts` / `mx.ts`：独立小fixtureと診断条件。
- `results.json` / `results-variants.json` / `results-waapi.json` / `results-mx.json`：CDP差分、getAnimationsの名前・状態・timing。
- `trace.json` / `trace.ts`：idleのstyle invalidation trace。
- `source-at-report.json`：報告時sourceの識別SHA。調査中の全runをimmutable freezeで照合したという証明ではない。
