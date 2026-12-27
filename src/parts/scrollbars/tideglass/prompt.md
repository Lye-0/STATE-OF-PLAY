# Tideglass — 面・比率・動きの仕様（STATE OF PLAY v4.3.0）

砂時計の上下に残る砂の量が読み進めた割合に連動する。

## 面と比率
砂時計の上下に残る砂の量が読み進めた割合に連動する。
レールは9〜12px、つまみは15〜18pxを中心とする。触れる領域は通常34px、タッチ用44pxを確保する。見た目の太さとヒット領域は分離する。正確な寸法・反射・色・境界・短い変化は下記の固有CSSを正本とし、共有のscrollbar-sculpted.cssも保持する。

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
.sop-scroll-area.sop-scroll-sculpted.sop-tideglass{--sop-scroll-width:12px;--sop-handle-width:17px;--sop-scroll-accent:#9ac5d2;--rail-surface:linear-gradient(var(--rail-cross),#99c7d319,#b9d3e80a 70%,#c7dee525);--rail-edge:#b7d0d12b;--rail-wake:.6;}

/* 砂時計の上下に残る砂の量が読み進めた割合に連動する */
.sop-scroll-area.sop-scroll-sculpted.sop-tideglass > .sop-scroll-rail > .sop-scroll-track{box-shadow:none;border:none;background:linear-gradient(var(--rail-cross),transparent calc(50% - 1px),#87939d55 calc(50% - 1px) calc(50% + 1px),transparent 0)}
.sop-scroll-area.sop-scroll-sculpted.sop-tideglass > .sop-scroll-rail > .sop-scroll-thumb > .sop-scroll-handle > .sop-scroll-grip{width:21px;height:25px;border-radius:2px;clip-path:polygon(0 0,100% 0,56% 50%,100% 100%,0 100%,44% 50%);background:linear-gradient(#e8bc73,#e8bc73) bottom/100% var(--sop-scroll-percent) no-repeat,#44505a;border-block:2px solid #f5e3be}
.sop-scroll-area.sop-scroll-sculpted.sop-tideglass > .sop-scroll-rail > .sop-scroll-thumb > .sop-scroll-handle > .sop-scroll-grip::before{background:#fff2cd;width:100%;height:46%;top:0;scale:1 calc(1 - var(--sop-scroll-progress));transform-origin:bottom}
.sop-scroll-area.sop-scroll-sculpted.sop-tideglass > .sop-scroll-rail > .sop-scroll-thumb > .sop-scroll-handle{background:none}
```
