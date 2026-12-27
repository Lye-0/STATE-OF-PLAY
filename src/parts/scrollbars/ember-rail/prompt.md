# Ember Rail — 面・比率・動きの仕様（STATE OF PLAY v4.3.0）

橙の残光を引く彗星が夜の点列を渡る。

## 面と比率
橙の残光を引く彗星が夜の点列を渡る。
レールとつまみの線幅は固有CSSに合わせる。中央の印はscroll-jewel.cssの配置とsop-reading-railクラスを保持する。触れる領域は通常34px、タッチ用44pxを確保する。見た目の太さとヒット領域は分離する。正確な寸法・反射・色・境界・短い変化は下記の固有CSSを正本とし、共有のscrollbar-sculpted.cssも保持する。

## 動きと意味
スクロール位置とつまみ位置はブラウザーのネイティブスクロールから即時に決まる。表面の変化はスクロール・ドラッグ中に限り、停止すると短く落ち着く。`--sop-scroll-progress`は現在のスクロール位置を0〜1で表す。進捗面を持つスキンだけ`--rail-wake`が正の値となり、前後のレールの色・質感を分ける。これは実際に読んだ内容の履歴や既読確認を表すものではない。
つまみは内容量に比例する長さを維持し、ホイール・タッチ・矢印・Home/End・PageUp/PageDown・縦横・RTLの操作を保つ。方向によって面の軸と進捗の起点も合わせる。

## 移植
contentを利用先の内容へ差し替え、制約された高さを持つコンテナ内へ置く。Reactではchildren、通常HTMLではコンテンツ領域に配置する。ネイティブ値を変える慣性や装飾の追従遅延は付けない。destroy()でイベントと監視を解除する。

## 必要なソースと配置
固有styles.cssとそこからimportする共有CSS・TSをすべて含める。ルートのスキンクラスとA専用のopt-inクラスを保持する。ファイル見出しは配布時のパスであり、導入先の階層を強制するものではない。ユーザーのプロジェクト構成と規約を確認し、相対import・CSS・例の配置を連動して変更する。既存ファイルを無条件に上書きしない。プロジェクトを参照できなければ構成を確認する。

## 確認基準
実寸の画面で形と余白を確認する。単独・他スキン混在・同じ共有CSSの重複読み込みでも造形が変わらないこと。幅320px、長い日本語、キーボード、タッチ相当、prefers-reduced-motion、forced-colorsを確認する。縮小モーション時は表面の移動を止めても位置と選択状態を維持する。ホバーできない環境でも操作可能にする。

## 固有スタイル（正本と同期）
下記はこのパーツのstyles.cssと同じ内容。共有scrollbar-sculpted.cssの寸法・操作状態と併用する。

```css
@import "../../../shared/scrollbar-sculpted.css";
@import "../../../shared/scroll-jewel.css";
.sop-scroll-area.sop-scroll-sculpted.sop-ember-rail{--sop-scroll-width:10px;--sop-handle-width:16px;--rail-radius:8px;--sop-scroll-accent:#ffad72;--rail-surface:linear-gradient(var(--rail-cross),#202224,#333132,#222527);--rail-edge:#beb4a820;--rail-wake:.55;}

/* 橙の残光を引く彗星が夜の点列を渡る */
.sop-scroll-area.sop-scroll-sculpted.sop-ember-rail > .sop-scroll-rail > .sop-scroll-track { background:repeating-linear-gradient(var(--rail-along),#af766e 0 1px,transparent 1px 9px);border-radius:0 }
.sop-scroll-area.sop-scroll-sculpted.sop-ember-rail > .sop-scroll-rail > .sop-scroll-thumb > .sop-scroll-handle { background:linear-gradient(var(--rail-along),transparent,#ff4c10 48%,transparent) }
.sop-scroll-area.sop-scroll-sculpted.sop-ember-rail > .sop-scroll-rail > .sop-scroll-thumb > .sop-scroll-handle > .sop-scroll-grip { border-radius:50%;width:16px;height:16px;background:#ffe299;box-shadow:0 0 9px #fb6022,0 0 18px #ff571088 }
.sop-scroll-area.sop-scroll-sculpted.sop-ember-rail > .sop-scroll-rail > .sop-scroll-thumb > .sop-scroll-handle > .sop-scroll-grip::before { width:6px;height:6px;background:white;border-radius:50% }
.sop-scroll-area.sop-scroll-sculpted.sop-ember-rail > .sop-scroll-rail > .sop-scroll-track > .sop-scroll-fill { background:linear-gradient(var(--rail-cross),transparent calc(50% - 1.0px),#ff724c 0 calc(50% + 1.0px),transparent 0);opacity:1 }
```
