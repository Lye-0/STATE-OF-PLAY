# Mono Button — 再現と組み込みの仕様
等幅のコマンドにキーキャップの浅い縁を残す。
意図はタイプB（実用重視。寸法・可読性・低い演出量を維持。）です。ギャラリーのカードではなく、このパーツ単体を実装してください。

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
/* Mono Button — B. 等幅文字と細い境界の、開発ツール向けボタン。 */

.sop-action.sop-mono-button{min-width:147px;min-height:44px;padding:12px 18px;background:#23272c;border-color:#4b535d;color:#dce1e5;border-radius:3px;font:500 12px/1.5 Consolas,monospace;letter-spacing:.06em;}
.sop-action.sop-mono-button:hover{background:#2d333a;border-color:#85909d;}
.sop-action.sop-mono-button .sop-action-icon{width:16px;height:16px;}

/* 等幅のコマンドにキーキャップの浅い縁を残す */
.sop-action.sop-mono-button { letter-spacing:.11em;box-shadow:0 3px #080a0c,inset 0 1px #ffffff1c }
```
