# Tessera Button — 再現と組み込みの仕様
散らばった四枚のタイルが正方形に揃う。
意図はタイプA（表現重視。素材、層、輪郭と動きの対応を優先。）です。ギャラリーのカードではなく、このパーツ単体を実装してください。

## 正本の構造と外観
markup.htmlおよびReact実装の.sop-action内の順序を保ちます。固有スキンはstyles.css、基本の操作寸法とフォーカスは共有CSSが正本です。デザイン名だけから一般的な単色ボタンへ作り直さないでください。ラベルと移動先/処理は利用先に合わせて変更できますが、寸法・境界・陰影・アイコン周辺の構造は保持します。

## 状態と意味
実体はbuttonで、初期typeはbutton。Enter/Spaceの標準clickを使い、keydownでもう一度発火させない。loadingは表示・再操作防止のみで、保存や送信の成功を勝手に演出しない。disabled、submit/reset、フォームとの接続を維持する。
通常、hover、focus-visible、active、loading、disabledをそれぞれ確認します。文字やフォーカス位置を装飾のアニメーションで動かさず、縮小モーションでは装飾だけを止め、操作を残します。forced-colorsでは意味のある輪郭とラベルを保持します。

## 配布と開発
状態・処理・文言は外側のアプリが所有します。展示用カウンター、疑似的な処理時間、遷移先の見本は本体へ持ち込みません。Reactはネイティブ属性とrefを渡せる構造を維持し、補助処理を同梱します。配置は導入先のディレクトリ構造へ適応させ、変更したimportとCSS参照を同時更新します。長い日本語のラベル、同じページの複数配置、キーボード、フォーム、取り外しを確認してください。

## 固有スキンの数値（参照CSS）
```css
@import "../../../shared/action-button-base.css";
/* 散らばった四枚のタイルが正方形に揃う */
.sop-action.sop-tessera-button { background:#212327;color:white;border:1px solid #494a50;border-radius:16px;padding-left:62px }
.sop-action.sop-tessera-button .sop-action-art i { height:11px;width:11px;border-radius:3px;transition:transform .48s }
.sop-action.sop-tessera-button .sop-action-art i:nth-child(1) { left:18px;top:calc(50% + -12px);background:#ef945f;transform:translate(-3px,4px) rotate(-35deg) }
.sop-action.sop-tessera-button .sop-action-art i:nth-child(2) { left:31px;top:calc(50% + -12px);background:#bba8ff;transform:translate(-1px,2px) rotate(-13deg) }
.sop-action.sop-tessera-button .sop-action-art i:nth-child(3) { left:18px;top:calc(50% + 1px);background:#94c9fa;transform:translate(1px,0px) rotate(9deg) }
.sop-action.sop-tessera-button .sop-action-art i:nth-child(4) { left:31px;top:calc(50% + 1px);background:#c2ef94;transform:translate(3px,-2px) rotate(31deg) }
.sop-action.sop-tessera-button:enabled:not([aria-disabled=true]):is(:hover,:focus-visible) .sop-action-art i:nth-child(1) { transform:none }
.sop-action.sop-tessera-button:enabled:not([aria-disabled=true]):is(:hover,:focus-visible) .sop-action-art i:nth-child(2) { transform:none }
.sop-action.sop-tessera-button:enabled:not([aria-disabled=true]):is(:hover,:focus-visible) .sop-action-art i:nth-child(3) { transform:none }
.sop-action.sop-tessera-button:enabled:not([aria-disabled=true]):is(:hover,:focus-visible) .sop-action-art i:nth-child(4) { transform:none }
```
