# Outline Scroll — 再現仕様

輪郭の中心を空けて背後の線を読めるようにする。

タイプB: 控えめな装飾と実用性を優先する。粒子や常時光るループを追加しない。

## 固有の外観
レールの素材は ESSENTIAL / OUTLINE。形状と色、陰影はstyles.cssの値を正本にする。つまみはスクロール量に比例して長さが変わる設計なので固定長へ変更しない。
## 操作と構造を維持
ネイティブのoverflowとscrollTop/scrollLeftを状態の正本にする。ホイールやタッチを横取りせず、偽の慣性スクロールを実装しない。内容に対するviewport比率からつまみの長さを決め、scrollと連動する。ドラッグ、トラッククリック、矢印・PageUp/PageDown・Space/Shift+Space・Home/Endを維持する。横方向とRTLにも対応する。

## 導入時の条件
ページ全体やbodyのスクロールバーを置換しない。選んだ領域をこのコンポーネントで包む。高さに制約が必要。装飾レールは役割scrollbar、aria-controls、aria-valuenowを持ち、viewportにも名前とキーボードフォーカスを提供する。中身はchildren/スロットとして受け取る。デモ文章を本体に固定しない。

## 後片付けとフォールバック
イベントとObserver、予約済みRAF、idleタイマーをdestroyで解除する。毎フレームの常時描画はしない。動きを減らす設定を尊重し、強制カラー時は標準スクロールバーへ戻す。JavaScript初期化前も内容は標準のoverflowで読める。内容が短いときは不要なレールを表示しない。リサイズ・動的コンテンツ・画像の読み込みにも長さを追従させる。

## 固有スタイル（設計値）
```css
@import "../../../shared/scrollbar-base.css";
/* Outline Scroll — ESSENTIAL / OUTLINE / B */

.sop-scroll-area.sop-outline-scroll{--sop-scroll-gutter:32px;--sop-scroll-width:10px;--sop-scroll-track:transparent;--sop-scroll-thumb:transparent;--sop-scroll-accent:#c0d4dc;--sop-scroll-radius:5px}
.sop-scroll-area.sop-outline-scroll > .sop-scroll-rail > .sop-scroll-track{border:1px solid #65798551}
.sop-scroll-area.sop-outline-scroll > .sop-scroll-rail > .sop-scroll-thumb > .sop-scroll-handle{border:1px solid #b2c9ce;background:#8097a024}
.sop-scroll-area.sop-outline-scroll > .sop-scroll-rail > .sop-scroll-track > .sop-scroll-fill{display:none}

/* 輪郭だけのつまみに選択時の薄い塗りを付ける */
.sop-scroll-area.sop-outline-scroll > .sop-scroll-rail > .sop-scroll-thumb > .sop-scroll-handle{transition:background-color .24s}
.sop-scroll-area.sop-outline-scroll > .sop-scroll-rail:is(:hover,:focus-visible) .sop-scroll-handle{background-color:#b9d0df38}
.sop-scroll-area.sop-outline-scroll[data-scrolling=true] > .sop-scroll-rail > .sop-scroll-thumb > .sop-scroll-handle{background-color:#b9d0df38}

/* 輪郭の中心を空けて背後の線を読めるようにする */
.sop-scroll-area.sop-outline-scroll { --sop-handle-width:9px;--sop-scroll-thumb:#99bfc6 }
.sop-scroll-area.sop-outline-scroll > .sop-scroll-rail > .sop-scroll-thumb > .sop-scroll-handle { transition:scale .26s ease,filter .2s }
@media(prefers-reduced-motion:no-preference){
.sop-scroll-area.sop-outline-scroll > .sop-scroll-rail:is(:hover,:focus-visible) > .sop-scroll-thumb > .sop-scroll-handle { scale:1.24 1 }
.sop-scroll-area.sop-outline-scroll[data-orientation=horizontal] > .sop-scroll-rail:is(:hover,:focus-visible) > .sop-scroll-thumb > .sop-scroll-handle { scale:1 1.24 }
.sop-scroll-area.sop-outline-scroll[data-orientation][data-dragging=true] > .sop-scroll-rail > .sop-scroll-thumb > .sop-scroll-handle { scale:.96 }
}
```
