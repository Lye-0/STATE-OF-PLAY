# External Link — 再現と組み込みの仕様
新規タブの印を文字に近づけて関係を明確にする。
意図はタイプB（実用重視。寸法・可読性・低い演出量を維持。）です。ギャラリーのカードではなく、このパーツ単体を実装してください。

## 正本の構造と外観
markup.htmlおよびReact実装の.sop-link内の順序を保ちます。固有スキンはstyles.css、基本の操作寸法とフォーカスは共有CSSが正本です。デザイン名だけから一般的な青い下線リンクへ作り直さないでください。ラベルと移動先/処理は利用先に合わせて変更できますが、寸法・境界・陰影・アイコン周辺の構造は保持します。

## 状態と意味
実体はhrefを持つa。通常のページ移動、ページ内移動、新しいタブ、中クリック、リンク先コピーを壊さない。クリックをJavaScriptで常にpreventDefaultしない。アプリのルーター規約を確認し、aの入れ子を作らない。見本の#destinationは実在する移動先へ置換する。
通常、hover、focus-visible、activeをそれぞれ確認します。文字やフォーカス位置を装飾のアニメーションで動かさず、縮小モーションでは装飾だけを止め、操作を残します。forced-colorsでは意味のある輪郭とラベルを保持します。

## 配布と開発
状態・処理・文言は外側のアプリが所有します。展示用カウンター、疑似的な処理時間、遷移先の見本は本体へ持ち込みません。Reactはネイティブ属性とrefを渡せる構造を維持し、補助処理を同梱します。配置は導入先のディレクトリ構造へ適応させ、変更したimportとCSS参照を同時更新します。長い日本語のラベル、同じページの複数配置、キーボード、フォーム、取り外しを確認してください。

## 固有スキンの数値（参照CSS）
```css
@import "../../../shared/navigation-link-base.css";
/* External Link — B. 外部リソースへの移動を示す、コンパクトな記号。 */

.sop-link.sop-external-link{color:#cbdce8;font-size:14px;gap:11px;}
.sop-link.sop-external-link .sop-link-icon{width:21px;height:21px;padding:2px;border:1px solid #889bad73;border-radius:3px;}
.sop-link.sop-external-link:hover .sop-link-label{text-decoration:underline;text-underline-offset:4px;}
.sop-link.sop-external-link:hover .sop-link-icon{background:#b9d4e318;}

/* 新規タブの印を文字に近づけて関係を明確にする */
.sop-link.sop-external-link { gap:10px;min-height:44px;color:#dbe7ff }
```
