# Cable — 面・比率・動きの仕様（STATE OF PLAY v4.3.0）

二本の張線をまたぐアルミの滑車が移動量に応じて回転する。

## 面と比率
二本の張線をまたぐアルミの滑車が移動量に応じて回転する。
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
.sop-scroll-area.sop-scroll-sculpted.sop-cable{--sop-scroll-width:10px;--sop-handle-width:15px;--rail-radius:8px;--sop-scroll-accent:#f0bd91;--rail-surface:#333431;--rail-edge:#959a8724;--rail-wake:.45;}

/* 二本の張線をまたぐアルミの滑車が移動量に応じて回転する */
.sop-scroll-area.sop-scroll-sculpted.sop-cable > .sop-scroll-rail > .sop-scroll-track { background:linear-gradient(var(--rail-cross),#858681 1px,transparent 1px calc(100% - 1px),#858681 0) }
.sop-scroll-area.sop-scroll-sculpted.sop-cable > .sop-scroll-rail > .sop-scroll-thumb > .sop-scroll-handle { background:linear-gradient(var(--rail-cross),transparent calc(50% - 1.0px),#bebeb4 0 calc(50% + 1.0px),transparent 0) }
.sop-scroll-area.sop-scroll-sculpted.sop-cable > .sop-scroll-rail > .sop-scroll-thumb > .sop-scroll-handle > .sop-scroll-grip { width:28px;height:28px;border-radius:50%;background:linear-gradient(135deg,#f7f5e8,#7b8186 45%,#353938 60%,#d0d0cc);box-shadow:0 3px 6px #0008 }
.sop-scroll-area.sop-scroll-sculpted.sop-cable > .sop-scroll-rail > .sop-scroll-thumb > .sop-scroll-handle > .sop-scroll-grip::before { width:22px;height:22px;background:repeating-conic-gradient(#101315 0 18deg,#9a9b91 18deg 24deg);border-radius:50%;rotate:calc(1turn * var(--sop-scroll-progress)) }
.sop-scroll-area.sop-scroll-sculpted.sop-cable > .sop-scroll-rail > .sop-scroll-thumb > .sop-scroll-handle > .sop-scroll-grip::after { width:11px;height:11px;background:#ef7034;border-radius:50%;border:3px solid #191d20 }

.sop-scroll-area.sop-scroll-sculpted.sop-cable > .sop-scroll-rail > .sop-scroll-track > .sop-scroll-fill { background:linear-gradient(var(--rail-cross),transparent 40%,var(--sop-scroll-accent) 40% 60%,transparent 60%);opacity:.55 }
```
