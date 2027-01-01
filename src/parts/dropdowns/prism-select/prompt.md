# Prism Select — 面・比率・動きの仕様（STATE OF PLAY v4.3.0）

切り欠きのある半透明の背景面。候補へ移ると淡い分光と輪郭が動き、内容を包む形が変わる。

## 文字と背景面
切り欠きのある半透明の背景面。候補へ移ると淡い分光と輪郭が動き、内容を包む形が変わる。
候補名を最優先に、説明と小さなチェックを添える。アイコンは利用側が指定したときだけ20pxで表示し、アイコンがなくても空白を残さない。標準のフィールドはmin-height 62px、候補はmin-height 46px、説明付きなら自然に広がる。ラベル・description・badgeは折り返し、内容のないバッジは表示しない。showHeading/showHintsで補助見出しとヒントを選べる。

## 動く面
select-motion.tsが現在の候補の位置・寸法をCSS変数へ同期する。背景面はpopupの擬似要素であり、文字は移動させない。hoverとキーボード移動は同じ面に反映するが、確定済みのチェックは別に保持する。面の追従は約230ms、開閉は約240msを基準に固有CSSへ合わせる。アニメーション完了を待たず選択でき、連続操作では現在の候補へ直ちに向きを変える。
ポインター追従はマウスでのみ使い、タッチではタップ・開閉・選択の演出を使う。scroll・resize・テキスト変更で位置を再計測し、popup内のスクロールで面が行からずれないようにする。キーボードのフォーカスと確定値はselect-controller.tsが管理する。

## 状態と移植
これは単一値を返すselect-only combobox。上下/Home/End/頭文字で候補を移動し、Enter/Space/Tabで確定、Escapeで取消。無効候補・無効フィールド・空リスト・フォームresetを維持する。選択肢内に操作できるボタンを入れない。itemsとvalue/onValueChangeを利用側のデータに接続する。候補内容に依存するテーマや例文は実装の固定仕様ではない。通常の「並び順」「保存先」でも同じ造形が成立するようにする。
開く方向は画面端で反転し、Popover API対応時はtop layerを使う。destroy()で背景面の監視、イベント、RAF、タイマーを含め解除する。

## 必要なソースと配置
固有styles.cssとそこからimportする共有CSS・TSをすべて含める。ルートのスキンクラスとA専用のopt-inクラスを保持する。ファイル見出しは配布時のパスであり、導入先の階層を強制するものではない。ユーザーのプロジェクト構成と規約を確認し、相対import・CSS・例の配置を連動して変更する。既存ファイルを無条件に上書きしない。プロジェクトを参照できなければ構成を確認する。

## 確認基準
実寸の画面で形と余白を確認する。単独・他スキン混在・同じ共有CSSの重複読み込みでも造形が変わらないこと。幅320px、長い日本語、キーボード、タッチ相当、prefers-reduced-motion、forced-colorsを確認する。縮小モーション時は表面の移動を止めても位置と選択状態を維持する。ホバーできない環境でも操作可能にする。

## 固有スタイル（正本と同期）
下記はこのパーツのstyles.cssと同じ内容。共有select-sculpted.cssの寸法・操作状態と併用する。

```css
@import "../../../shared/select-sculpted.css";
/* prism-select — text-led, material-specific motion. v4.3.0 */
.sop-select.sop-select-sculpted.sop-prism-select{--sel-radius:8px;--sel-bg:#24252e;--sel-panel:#21232b;--sel-ink:#e6e8ec;--sel-muted:#adb0c1;--sel-accent:#cbc5e4;--sel-line:#bdc3dd32;--sel-plane:linear-gradient(110deg,#a9bfd41a,#d3c2df1c 40%,#c3dbd214);--sel-plane-border:#c9c5e139;--sel-plane-radius:4px;--sel-panel-image:radial-gradient(ellipse at 100% 0,#a5b6c90a,transparent 60%);}
.sop-select.sop-select-sculpted.sop-prism-select > .sop-select-trigger{border-top-color:#d2dbe154;box-shadow:inset 0 1px #c8d8ee16,0 4px 12px #0002;}
.sop-select.sop-select-sculpted.sop-prism-select > .sop-select-trigger::before{inset:auto 12px 0;height:1px;background:linear-gradient(90deg,transparent,#b9dfce66,#acb7e391,#d7bfd36b,transparent);}
.sop-select.sop-select-sculpted.sop-prism-select .sop-select-popup::before{box-shadow:inset 0 1px #c7d3e130;clip-path:polygon(7px 0,100% 0,100% calc(100% - 7px),calc(100% - 7px) 100%,0 100%,0 7px);}
.sop-select.sop-select-sculpted.sop-prism-select .sop-select-popup::after{content:'';position:absolute;pointer-events:none;z-index:0;left:calc(var(--sel-plane-x) + 8px);top:calc(var(--sel-plane-y) + var(--sel-plane-h) - 1px);width:calc(var(--sel-plane-w) - 16px);height:1px;background:linear-gradient(90deg,#b5e3d670,#d6c3df80,#b4cce680);transition:top .25s;}

.sop-select.sop-select-sculpted.sop-prism-select .sop-select-option:is([data-value="clear"],[data-value="iridescent"],[data-value="rose"],[data-value="polar"])::before,
.sop-select.sop-select-sculpted.sop-prism-select:is([data-value="clear"],[data-value="iridescent"],[data-value="rose"],[data-value="polar"]) .sop-select-value::before{
 content:"";flex:none;box-sizing:border-box;width:28px;height:28px;pointer-events:none;
 color:var(--sel-accent);transition:transform .36s cubic-bezier(.2,.8,.23,1);clip-path:polygon(50% 0,100% 93%,0 93%);background:linear-gradient(68deg,#8fc4f8 40%,#eedcff 42%,#f79bad 58%,#e6acfc 60%)
}
.sop-select.sop-select-sculpted.sop-prism-select .sop-select-option[data-active=true]::before{transform:rotateY(45deg)}
.sop-select.sop-select-sculpted.sop-prism-select .sop-select-caption{color:var(--sel-ink);background:var(--sel-bg);padding:4px 9px;margin:0 0 7px;width:fit-content;border-radius:5px}
.sop-select.sop-select-sculpted.sop-prism-select :is(.sop-select-caption>span,.sop-select-menu-heading){display:none}
.sop-select.sop-select-sculpted.sop-prism-select .sop-select-option-copy small{color:color-mix(in srgb,var(--sel-ink) 74%,var(--sel-muted))}
@media(prefers-reduced-motion:reduce){.sop-select.sop-select-sculpted.sop-prism-select .sop-select-option::before{transition:none}}
.sop-select.sop-select-sculpted.sop-prism-select .sop-select-option[data-value="clear"]::before,
.sop-select.sop-select-sculpted.sop-prism-select[data-value="clear"] .sop-select-value::before{filter:none}
.sop-select.sop-select-sculpted.sop-prism-select .sop-select-option[data-value="iridescent"]::before,
.sop-select.sop-select-sculpted.sop-prism-select[data-value="iridescent"] .sop-select-value::before{filter:hue-rotate(42deg)}
.sop-select.sop-select-sculpted.sop-prism-select .sop-select-option[data-value="rose"]::before,
.sop-select.sop-select-sculpted.sop-prism-select[data-value="rose"] .sop-select-value::before{filter:hue-rotate(-55deg)}
.sop-select.sop-select-sculpted.sop-prism-select .sop-select-option[data-value="polar"]::before,
.sop-select.sop-select-sculpted.sop-prism-select[data-value="polar"] .sop-select-value::before{filter:saturate(.3)}
.sop-select.sop-select-sculpted.sop-prism-select .sop-select-popup:has(.sop-select-option:is([data-value="clear"],[data-value="iridescent"],[data-value="rose"],[data-value="polar"]) small){display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px}
.sop-select.sop-select-sculpted.sop-prism-select .sop-select-popup .sop-select-option:is([data-value="clear"],[data-value="iridescent"],[data-value="rose"],[data-value="polar"]):has(small){flex-direction:column;align-items:flex-start;padding:13px 10px;gap:7px}
.sop-select.sop-select-sculpted.sop-prism-select .sop-select-option:is([data-value="clear"],[data-value="iridescent"],[data-value="rose"],[data-value="polar"]):has(small) .sop-select-badge{max-width:100%;font-size:10px}
.sop-select.sop-select-sculpted.sop-prism-select .sop-select-option:is([data-value="clear"],[data-value="iridescent"],[data-value="rose"],[data-value="polar"]):has(small) .sop-select-check{position:absolute;right:10px;top:12px}
.sop-select.sop-select-sculpted.sop-prism-select .sop-select-menu-footer{grid-column:1/-1}
```
