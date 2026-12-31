# トグルとローダーの点検記録

[トグル 00–49](toggle-pairs.webp) は左から旧 OFF・旧 ON・新 OFF・新 ON。[ローダー 50–74](loader-pairs-1.webp) と [75–99](loader-pairs-2.webp) は旧静止・新静止・新動作中。番号はこの比較内のもの。Chromium で通常 DOM 版を幅 360px の同一枠に配置。静止画は縮小モーション指定。動作中の列はアニメーションを一時停止した一例。

## 判断と確認範囲

見た目の判定と共通処理の変更を分けた。例えば機構の残るトグルでも、ドラッグ中の Esc 後にボタンを離したときの誤確定は修正。ローダーは既存の軌道や素材が読み取れるものを残した。既定の宣伝文を外した9点は label で任意の見出しを設定できる。小型の状態表示と、余白ごと鑑賞する立体の作品を区別した。

- `npm run test:toggle-loader` で幅320pxの全件を検査。トグルはタップ、キーボード、ドラッグ、取消、連続切替時の外形。ローダーは長い日本語、停止と再開、画面外停止、対象図形の途中位置。
- Screw Jack で Esc 取消後、タップ直後に Space を押す操作を120回繰り返した。修正前は5回、キーの解放を受け取っても click が生じなかった。修正後は120回すべてでオフに戻った。
- 別途、図形が .x-composition i または .ld-dot の26点は48時点で矩形を採寸。影や疑似要素は矩形に含まない。
- 書き出し4形式と2構成の全組合せでマークアップと依存先を含むCSSを照合。TS・TSX は original、JS・JSX は portable で読み込み、切替か状態ラベル表示を検査。実機タッチ、全件のスロー動画の目視、他ブラウザは未確認。


## トグル

| # | 部品 | 造形・操作 | 判断の理由 |
|---|---|---|---|
| 00 | anemometer-toggle | 維持 | 風杯の回転と軸の対応が明快 |
| 01 | aperture | 維持 | 虹彩の絞りで開閉が読める |
| 02 | aurora | 維持 | 光帯の中をレンズが移動する奥行き |
| 03 | balance-stone-toggle | 部分再設計 | 重心に合わせて台座が動く。目盛りも押せる範囲に収めた |
| 04 | bloom | 維持 | 花弁の展開が端点を示す |
| 05 | braided-toggle | 維持 | 編組端の金具を引く距離に合わせた |
| 06 | camber-strip-toggle | 部分再設計 | 弓の反りを残し、先端の光と目盛りを調整 |
| 07 | cantilever-toggle | 部分再設計 | レバーの先を追う灯りと押下時の陰影 |
| 08 | capstan-toggle | 維持 | 索を巻き取る方向と回転が対応 |
| 09 | chrome | 維持 | 金属の反射と窓の対比 |
| 10 | comb-contact-toggle | 維持 | 櫛の噛み合いで接続が分かる |
| 11 | compartment-toggle | 維持 | 引き戸の重なりで二室を区別 |
| 12 | concertina-latch-toggle | 維持 | 蛇腹の折り数が位置を伝える |
| 13 | curtain-track-toggle | 維持 | 幕の開閉に一貫した方向性 |
| 14 | differential-toggle | 全面再設計 | 左右の偏心軸が逆回転し、接点が向き合う |
| 15 | drawbridge-toggle | 維持 | 橋桁の接合がオンを示す |
| 16 | eclipse | 維持 | 月と太陽で昼夜が明瞭 |
| 17 | ember | 維持 | コイルの発熱と冷却が対になる |
| 18 | fold | 維持 | 紙の折り返しに陰影が沿う |
| 19 | gimbal-window-toggle | 全面再設計 | 二軸の回転で細い反射が円形レンズに開く |
| 20 | gyro | 維持 | 環の傾きで姿勢が読める |
| 21 | lg-lens-toggle | 維持 | 透明なノブ越しにも状態が分かる |
| 22 | lg-mist-toggle | 維持 | 小さな面積で印と位置を併用 |
| 23 | liquid | 維持 | 流体と球の重なりに奥行き |
| 24 | nixie | 維持 | 数字の点灯で状態が明快 |
| 25 | orbit | 維持 | 楕円軌道に沿う重さが特徴 |
| 26 | outline | 微調整 | 細い外周を保ち状態語を中央に拡大 |
| 27 | paired-disc-toggle | 全面再設計 | 二つの円盤が互い違いに沈む |
| 28 | periscope-toggle | 全面再設計 | 真鍮の取っ手を上げて朝日を見せる |
| 29 | pneumatic-toggle | 維持 | 空圧球の引き戻しの遅れを抑制 |
| 30 | porcelain | 微調整 | 白い釉薬に濃い文字を大きく置く |
| 31 | prism | 維持 | 分光の広がりが切り替えに同期 |
| 32 | quiet | 微調整 | 小さなチェックと状態語を読み分けやすく |
| 33 | rack | 維持 | 歯とラックが噛み合う動き |
| 34 | rail | 微調整 | 細線の上に状態語を大きく配置 |
| 35 | raster-reveal-toggle | 維持 | 縞の密度が開閉を伝える |
| 36 | recessed-line-toggle | 全面再設計 | 細い溝にノブの移動距離を発光表示 |
| 37 | reel | 維持 | 巻き取りと表示窓が連動 |
| 38 | ribbon | 維持 | 帯が光沢を保ったまま折り返す |
| 39 | rocker | 部分再設計 | シーソーの傾きに点灯位置と影が追従 |
| 40 | screw-jack-toggle | 維持 | ねじ山の移動が力の方向を示す |
| 41 | segment | 維持 | 二択の位置が安定 |
| 42 | shoji-toggle | 維持 | 障子の引き幅と入力を合わせた |
| 43 | signal | 維持 | ドット文字とスイッチの役割分担 |
| 44 | single-groove-toggle | 維持 | 44pxの操作高に軸とノブを揃えた |
| 45 | status-notch-toggle | 全面再設計 | 固定ラベルの下を切り欠き付きの面が移動 |
| 46 | tide | 維持 | 水面とフロートに時間差 |
| 47 | trammel-toggle | 全面再設計 | 直交する溝を一本の連結棒が往復 |
| 48 | vertical-sleeve-toggle | 全面再設計 | 下へ引く動作とランプ・矢印キーを一致 |
| 49 | volt | 維持 | 波形と端子に電気的な連動 |

## ローダー

| # | 部品 | 造形・操作 | 判断の理由 |
|---|---|---|---|
| 50 | arc-spinner-loader | 維持 | 小径の円弧は行内で識別しやすい |
| 51 | aurora-loader | 全面再設計 | 三層の光帯が交差 |
| 52 | bimetal-loader | 部分再設計 | 潰れていた三重の開いた弧を復元 |
| 53 | ceramic-loader | 部分再設計 | 角皿の縁に厚みと落ち影 |
| 54 | column-charge-loader | 全面再設計 | 六本の槽の液面に位相差 |
| 55 | compact-step-pulse-loader | 微調整 | 階段の中心を表示枠に合わせた |
| 56 | copper-loader | 微調整 | 銅の歯車を残し見出しを整理 |
| 57 | corner-trace-loader | 維持 | 小さな角の移動が目印 |
| 58 | counterflow-lines-loader | 微調整 | 二段の逆流が間延びしない高さ |
| 59 | crossing-pins-loader | 微調整 | 交差する棒の両端に余白 |
| 60 | eclipse-arc-loader | 維持 | 食の輪郭に沿う光が特徴 |
| 61 | expanding-brackets-loader | 微調整 | 括弧が開く最大幅を保ち上下を圧縮 |
| 62 | fine-ring-sequence-loader | 微調整 | 輪の連なりを中央に配置 |
| 63 | folding-checkpoints-loader | 微調整 | 折り返しに必要な高さに圧縮 |
| 64 | folding-cube-loader | 維持 | 立方体の開閉を面で見せる |
| 65 | helix-thread-loader | 維持 | 螺旋の奥行きを粒で表現 |
| 66 | inset-loader | 全面再設計 | 小さな軸の二重弧と文言を一行に |
| 67 | iris-bloom-loader | 維持 | 絞りの枚数と透過が調和 |
| 68 | kinetic-abacus-loader | 部分再設計 | 三本の軸の中心に玉を通す |
| 69 | lift-platform-loader | 微調整 | 台の最大上昇量に合わせた高さ |
| 70 | line-sweep-loader | 維持 | 一方向の走査を小さく見せる |
| 71 | liquid-merge-loader | 維持 | 二滴の接触と分離が自然 |
| 72 | lozenge-transfer-loader | 部分再設計 | 三枚に分離して一方向の反転を完結 |
| 73 | magnetic-pendulum-loader | 維持 | 糸の長さと振り子の関係が明快 |
| 74 | mercury-loader | 全面再設計 | 銀粒がうねりながら伸縮 |
| 75 | mini-bars-loader | 維持 | 狭い領域でも高さの差が読める |
| 76 | mono-loader | 微調整 | 残像を残し既定の見出しを整理 |
| 77 | nixie-loader | 部分再設計 | 目盛盤と発光管で角皿から区別 |
| 78 | orbit-dot-loader | 維持 | 点の位置だけで回転が伝わる |
| 79 | orbital-loom-loader | 維持 | 糸の軌道の交差が球を包む |
| 80 | outline-loader | 全面再設計 | 三枚の紙葉の開閉を行内に収めた |
| 81 | paired-crescents-loader | 微調整 | 傾いた輪列の外縁に合わせた高さ |
| 82 | paper-carousel-loader | 維持 | 紙束の手前と奥が区別できる |
| 83 | pinwheel-notches-loader | 微調整 | 切れ込みを残して余白調整 |
| 84 | prism-loader | 微調整 | 分光の面を残し既定の見出しを整理 |
| 85 | quiet-pair-pulse-loader | 全面再設計 | 上下の点が中央で対ごとに合流 |
| 86 | rolling-diamonds-loader | 微調整 | 菱形の回転半径を確保 |
| 87 | rotary-gate-loader | 微調整 | 最大径のゲートは高さを多めに確保 |
| 88 | segment-orbit-loader | 微調整 | 分割された外周を保ち上下を短縮 |
| 89 | semaphore-loader | 部分再設計 | 旗竿の根元が基線から離れないよう配置 |
| 90 | shuttle-loader | 部分再設計 | 杼を三段に分け交差を見せる |
| 91 | sliding-windows-loader | 微調整 | 窓の奥行きを保って余白短縮 |
| 92 | slim-dash-loader-loader | 微調整 | 細い列に合わせて縦の空きを削減 |
| 93 | small-square-pulse-loader | 全面再設計 | 角を支点に起き上がるタイルの列 |
| 94 | soft-pulse-loader | 維持 | 呼吸のような収縮を最小面積で表現 |
| 95 | swing-weight-loader | 微調整 | 重りの最下点までの距離を確保 |
| 96 | telescopic-stroke-loader | 微調整 | 水平に伸びる筒に合わせて上下を短縮 |
| 97 | three-dots-loader | 維持 | 小さくても三点の順番が読める |
| 98 | tick-spinner-loader | 維持 | 短い放射線の密度が実用的 |
| 99 | transfer-shuttles-loader | 微調整 | 往復路の両端が収まる高さ |
