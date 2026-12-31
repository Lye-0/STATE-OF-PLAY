# ポップアップとスクロールバーの再設計

## 見た目の判断

ポップアップでは、選択するものが一目で伝わる構図を優先した。たとえば「夜の演奏会」では舞台からの距離を同心円状の座席で示し、「冬の短編集」では紙がめくれる方向から綴じ方を読めるようにした。確認や編集を急ぐ場面では操作に関係の薄い絵を省き、対象と決定ボタンの位置を整えた。

スクロールバーでは、つまみの輪郭が途中でも端でも見つけやすいこと、指を離した位置と読み進めた量が分かることを重視した。細い軸の上で回る滑車や移動する液滴のように、狭い幅の中で視線を引く部分を絞った。

### 静止画で比較する

番号は下表に対応。ポップアップは左上から右へ5点ずつ。比較用に開いたダイアログを通常の文書内に並べたため、背景の暗転や画面の高さによるスクロールは含まない。

| 対象 | 修正前 | 修正後 |
|---|---|---|
| ポップアップ 01–25 | [前半](dialog-before-1.webp) | [前半](dialog-result-1.webp) |
| ポップアップ 26–50 | [後半](dialog-before-26.webp) | [後半](dialog-result-26.webp) |

スクロールバーは同じ長さの本文を同じ位置まで送り、レール部分を抜き出した。各組の上段が修正前（−）、下段が修正後（＋）。

![スクロールバーの前後比較](scroll-comparison.webp)

## 操作と書き出しの確認範囲

- Chromium、幅320pxで100点を操作。ポップアップは長い日本語見出し、選択の切り返し、閉じる途中の再操作、Escapeを検査。スクロールバーはドラッグ途中の逆方向への移動、縦横切替と進捗を検査した。通常速度に加え、操作時点で実行中のブラウザーアニメーションを0.25倍速にして再検査した。JavaScriptのタイマーは通常速度。
- 回帰テストは `tests/form-surfaces.browser.ts`。モーション低減時のタップ、選択とプレビューの連動、フォーカス復帰、縦横のHomeとEndでの値とつまみの収まりを対象にした。
- 100点のTS・JS・TSX・JSXをoriginalとportableの両方で読み込み、開閉またはスクロール位置の反映を確認した。800通りの全操作や全フレームを目視したわけではない。実機と他ブラウザーの確認は含まない。

## ポップアップ

| No. | パーツ | 判断 | 狙い・判断理由 |
|---|---|---|---|
| 01 | [archive-drawer](../src/parts/popups/archive-drawer) | 部分再設計 | 棚の索引を太い罫線とタブで区切り件数を右揃えにする |
| 02 | [atelier-palette](../src/parts/popups/atelier-palette) | 部分再設計 | 選んだ顔料を紙面の上端まで広げる |
| 03 | [aurora-window](../src/parts/popups/aurora-window) | 部分再設計 | 横長の光のアーチを主役にする |
| 04 | [bifold-dialog](../src/parts/popups/bifold-dialog) | 全面再設計 | 綴じる方向を切り替えると一枚の紙が背を軸に反対側へめくれる |
| 05 | [blueprint-sheet](../src/parts/popups/blueprint-sheet) | 部分再設計 | 青写真と入力欄の境界を明瞭にする |
| 06 | [botanical-note](../src/parts/popups/botanical-note) | 部分再設計 | 葉脈の隣の筆記欄を明るい罫紙にする |
| 07 | [brushed-case-dialog](../src/parts/popups/brushed-case-dialog) | 全面再設計 | 機材をチェックするとカメラとレンズとバッテリーがケースのくぼみに収まる |
| 08 | [canvas-pocket-dialog](../src/parts/popups/canvas-pocket-dialog) | 全面再設計 | チェックした装備の分だけ山道の標識が点灯する |
| 09 | [ceramic-basin-dialog](../src/parts/popups/ceramic-basin-dialog) | 全面再設計 | 光を拾う器の釉薬が、白磁から青磁、飴釉へ選んだ色に染まる |
| 10 | [compact-action-dialog](../src/parts/popups/compact-action-dialog) | 微調整 | 複製元のページを重ねた紙の縁で示す |
| 11 | [compact-dialog](../src/parts/popups/compact-dialog) | 微調整 | 小さい確認面に要点を絞る |
| 12 | [console-bay-dialog](../src/parts/popups/console-bay-dialog) | 全面再設計 | 出力先に応じて二系統のレベルメーターが点灯する |
| 13 | [copper-receipt](../src/parts/popups/copper-receipt) | 部分再設計 | 銅の質感を見出しに集めて明細の縞と競合させない |
| 14 | [dispatch-sheet-dialog](../src/parts/popups/dispatch-sheet-dialog) | 全面再設計 | 配送方法を変えるたび、送料と受け取り日が伝票の中で入れ替わる |
| 15 | [dock-sheet](../src/parts/popups/dock-sheet) | 部分再設計 | 底面の設定シートに細い取っ手を設ける |
| 16 | [essential-dialog](../src/parts/popups/essential-dialog) | 微調整 | 共有範囲を見出し直下で読めるようにする |
| 17 | [folded-folio-dialog](../src/parts/popups/folded-folio-dialog) | 全面再設計 | 封筒の奥から選んだ寸法の便箋がのぞく |
| 18 | [folio-window](../src/parts/popups/folio-window) | 部分再設計 | ノートの罫線と入力文字の行間を合わせる |
| 19 | [form-dialog](../src/parts/popups/form-dialog) | 微調整 | 入力時の輪郭をペールグリーンで示す |
| 20 | [gallery-mat-dialog](../src/parts/popups/gallery-mat-dialog) | 全面再設計 | 夕暮れの版画を固定した額の内側でマットの厚みが変わる |
| 21 | [gallery-window](../src/parts/popups/gallery-window) | 部分再設計 | 余白の中に色の重なりを大きく残す |
| 22 | [help-dialog](../src/parts/popups/help-dialog) | 微調整 | 手順を辿りやすい数字の列を保つ |
| 23 | [hinged-case-dialog](../src/parts/popups/hinged-case-dialog) | 全面再設計 | 道具を選ぶたび、革の差し込み口から真鍮の道具が持ち上がる |
| 24 | [ledger-flap-dialog](../src/parts/popups/ledger-flap-dialog) | 微調整 | 帳簿から合計を抜き出し右端で大きく揃える |
| 25 | [letterpress-dialog](../src/parts/popups/letterpress-dialog) | 全面再設計 | 大きな和文見出しに英数字の見本を添え、書体ごとのリズムを比べる |
| 26 | [lgc-popups-lens](../src/parts/popups/lgc-popups-lens) | 部分再設計 | ガラス越しに月と湖面を映しファイルの主題を示す |
| 27 | [lgc-popups-mist](../src/parts/popups/lgc-popups-mist) | 微調整 | 名前入力時のフォーカスを明確にする |
| 28 | [neutral-form-dialog](../src/parts/popups/neutral-form-dialog) | 微調整 | 入力項目の行間と見出しを整える |
| 29 | [night-task-dialog](../src/parts/popups/night-task-dialog) | 微調整 | 時間を等幅の数字で比較する |
| 30 | [nixie-console](../src/parts/popups/nixie-console) | 微調整 | 数値に視線が集まるように等幅で桁を揃える |
| 31 | [notice-dialog](../src/parts/popups/notice-dialog) | 微調整 | 情報の段差を控えめにする |
| 32 | [observatory-window](../src/parts/popups/observatory-window) | 微調整 | 軌道を大きく見せて観測値を一列に揃える |
| 33 | [oculus-dialog](../src/parts/popups/oculus-dialog) | 全面再設計 | 影が弧を描いて退き、星空に浮かぶ月が満ちる |
| 34 | [opal-window](../src/parts/popups/opal-window) | 部分再設計 | 乳白色の球に柔らかな反射と接地影を持たせる |
| 35 | [plain-confirm-dialog](../src/parts/popups/plain-confirm-dialog) | 微調整 | 退出操作に注意を向ける |
| 36 | [porthole-dialog](../src/parts/popups/porthole-dialog) | 全面再設計 | 潮の色が変わる海を白い帆が横切り、選択した島まで移動する |
| 37 | [prism-window](../src/parts/popups/prism-window) | 部分再設計 | 光線が三角柱を抜けて色帯へ広がる |
| 38 | [proscenium-dialog](../src/parts/popups/proscenium-dialog) | 全面再設計 | 舞台を囲む客席の弧が選んだフロアだけ琥珀色に灯る |
| 39 | [ribbon-heading-dialog](../src/parts/popups/ribbon-heading-dialog) | 全面再設計 | 時間を切り替えると参加証の色面と大きな数字が切り替わる |
| 40 | [separated-plinth-dialog](../src/parts/popups/separated-plinth-dialog) | 全面再設計 | 彫刻の足元で白い展示台が伸縮し設置高さを見比べられる |
| 41 | [soft-preferences](../src/parts/popups/soft-preferences) | 微調整 | 操作できる行と補足の余白を分ける |
| 42 | [split-frame-dialog](../src/parts/popups/split-frame-dialog) | 全面再設計 | 同じ夕景を固定し、選んだ縦横比の窓で切り取る |
| 43 | [stepped-corner-dialog](../src/parts/popups/stepped-corner-dialog) | 全面再設計 | 入口から屋上まで、各フロアをずらして積んだ立体案内図 |
| 44 | [summary-confirm-dialog](../src/parts/popups/summary-confirm-dialog) | 微調整 | 予約時刻を最も大きく示す |
| 45 | [tension-sheet-dialog](../src/parts/popups/tension-sheet-dialog) | 全面再設計 | 波の周期に応じて37本のバーが滑らかに新しい波形を結ぶ |
| 46 | [theatre-wing-dialog](../src/parts/popups/theatre-wing-dialog) | 全面再設計 | 上映回に合わせてスクリーンの風景が昼から夜へ移る |
| 47 | [titanium-dialog](../src/parts/popups/titanium-dialog) | 微調整 | 金属ダイヤルと測定値の読み順を保つ |
| 48 | [transit-pass](../src/parts/popups/transit-pass) | 部分再設計 | 空港コードを主役にしてミシン目で座席情報を切り離す |
| 49 | [velvet-invitation](../src/parts/popups/velvet-invitation) | 部分再設計 | 箔押しの見出しと開催情報を一枚の招待状にまとめる |
| 50 | [warm-message-dialog](../src/parts/popups/warm-message-dialog) | 微調整 | 便箋の端に二色の航空郵便の縞を添える |

## スクロールバー

| No. | パーツ | 判断 | 狙い・判断理由 |
|---|---|---|---|
| 01 | [aurora-thread](../src/parts/scrollbars/aurora-thread) | 全面再設計 | 極光の細い帯が透き通る菱形に集まり、角度に応じて色を変える |
| 02 | [beaded-wire-scroll](../src/parts/scrollbars/beaded-wire-scroll) | 微調整 | 小さな三連ビーズの間隔を保ち掴んだ粒の光を強める |
| 03 | [burn-trail](../src/parts/scrollbars/burn-trail) | 部分再設計 | 燃え残る芯を細い橙色に絞る |
| 04 | [cable](../src/parts/scrollbars/cable) | 全面再設計 | 編み線の上を二つの真鍮の滑車が逆向きに回る |
| 05 | [capillary](../src/parts/scrollbars/capillary) | 全面再設計 | 毛細管を満たした水色の液体が一滴のしずくに繋がる |
| 06 | [ceramic-inlay-scroll](../src/parts/scrollbars/ceramic-inlay-scroll) | 部分再設計 | 陶器の中央に釉薬の深い青を引く |
| 07 | [clear-gutter-scroll](../src/parts/scrollbars/clear-gutter-scroll) | 微調整 | 余白に溶ける細い線を接近時に濃くする |
| 08 | [depth-tunnel](../src/parts/scrollbars/depth-tunnel) | 部分再設計 | 奥へ抜ける矩形をつまみの内部にも刻む |
| 09 | [ember-rail](../src/parts/scrollbars/ember-rail) | 全面再設計 | 炭の割れ目を進む熾火がドラッグで二つの火花を放つ |
| 10 | [enamel-needle-scroll](../src/parts/scrollbars/enamel-needle-scroll) | 部分再設計 | 赤い計器の針が細い目盛りを横断する |
| 11 | [fiber-optic](../src/parts/scrollbars/fiber-optic) | 部分再設計 | 光の束を三本の独立した細線に分ける |
| 12 | [fine-progress-scroll](../src/parts/scrollbars/fine-progress-scroll) | 微調整 | 読み終えた位置まで一本の線を残す |
| 13 | [flush-edge-scroll](../src/parts/scrollbars/flush-edge-scroll) | 微調整 | 端に沿う平らな形を残し、掴むとだけ輪郭を強める |
| 14 | [folded-welt-scroll](../src/parts/scrollbars/folded-welt-scroll) | 微調整 | 布の折り返しの陰を深くする |
| 15 | [graphite-scroll](../src/parts/scrollbars/graphite-scroll) | 部分再設計 | 黒鉛の細い面を少しずつ広げる |
| 16 | [ink-scroll](../src/parts/scrollbars/ink-scroll) | 微調整 | 明るい紙面の線幅と黒いインクの重さを分ける |
| 17 | [lacquer-scroll](../src/parts/scrollbars/lacquer-scroll) | 全面再設計 | 朱漆の細身の印に金の一文字が回り、開いた範囲を示す |
| 18 | [led-rail](../src/parts/scrollbars/led-rail) | 全面再設計 | 発光する目盛りが一段ずつ増え、カーソルの切れ目で現在地を示す |
| 19 | [lgc-scrollbars-lens](../src/parts/scrollbars/lgc-scrollbars-lens) | 維持 | 背景屈折と光沢が連動しガラスの輪郭が十分読める |
| 20 | [lgc-scrollbars-mist](../src/parts/scrollbars/lgc-scrollbars-mist) | 維持 | 弱い反射と細い縁が本文を邪魔しない |
| 21 | [light-leak](../src/parts/scrollbars/light-leak) | 全面再設計 | シャッターの隙間から漏れる光の幅をつかんで広げる |
| 22 | [liquid-channel](../src/parts/scrollbars/liquid-channel) | 部分再設計 | 液体の表面に反射の白い点を置く |
| 23 | [living-rail](../src/parts/scrollbars/living-rail) | 部分再設計 | 葉の中央の葉脈と左右非対称な輪郭を強める |
| 24 | [magnetic-field-rail](../src/parts/scrollbars/magnetic-field-rail) | 部分再設計 | 磁場の中心に赤と青の両極を刻む |
| 25 | [magnetic-scroll](../src/parts/scrollbars/magnetic-scroll) | 維持 | 磁力で細いレールがつまみを避ける挙動を保つ |
| 26 | [mechanical-shutter](../src/parts/scrollbars/mechanical-shutter) | 部分再設計 | 金属シャッターの中央に黒い指掛かりを作る |
| 27 | [mercury-rail](../src/parts/scrollbars/mercury-rail) | 部分再設計 | 周囲が映り込む水銀の鏡面を強調する |
| 28 | [minimal-scroll](../src/parts/scrollbars/minimal-scroll) | 微調整 | 最小限の軌道を保ち操作時だけコントラストを上げる |
| 29 | [moire-rail](../src/parts/scrollbars/moire-rail) | 全面再設計 | 二層の細線が読み進める角度に合わせて干渉する |
| 30 | [orbital-track](../src/parts/scrollbars/orbital-track) | 全面再設計 | 惑星を囲む衛星が読み進めた分だけ一周する |
| 31 | [outline-scroll](../src/parts/scrollbars/outline-scroll) | 微調整 | 輪郭だけのつまみに選択時の薄い塗りを付ける |
| 32 | [paper-ribbon](../src/parts/scrollbars/paper-ribbon) | 全面再設計 | 紙の余白に差した栞が持ち上がり、折り目から裏面がのぞく |
| 33 | [paper-tear](../src/parts/scrollbars/paper-tear) | 部分再設計 | 紙の切り口を残して中央だけ毛羽立ちを抑える |
| 34 | [parallel-pencil-scroll](../src/parts/scrollbars/parallel-pencil-scroll) | 維持 | 芯の向きと筆跡が縦横ともに一貫している |
| 35 | [perforation](../src/parts/scrollbars/perforation) | 全面再設計 | 映画フィルムの一コマに再生位置を閉じ込める |
| 36 | [phosphor](../src/parts/scrollbars/phosphor) | 全面再設計 | 蛍光体の走査線がポインターの下で長く光る |
| 37 | [prism-rail](../src/parts/scrollbars/prism-rail) | 全面再設計 | 三角のプリズムに光が入り、虹色の反射面が滑る |
| 38 | [punctuated-path-scroll](../src/parts/scrollbars/punctuated-path-scroll) | 微調整 | 点列と読点の組み合わせを維持し移動中に金の反射を加える |
| 39 | [reed-clasp-scroll](../src/parts/scrollbars/reed-clasp-scroll) | 微調整 | 葦の結び目を持ち上げたときの陰を添える |
| 40 | [sightline-scroll](../src/parts/scrollbars/sightline-scroll) | 微調整 | 照準を操作中だけ明るい水色で浮かせる |
| 41 | [soft-grip-scroll](../src/parts/scrollbars/soft-grip-scroll) | 微調整 | 指掛かりの浮き出しを押した時に浅くする |
| 42 | [soft-scroll](../src/parts/scrollbars/soft-scroll) | 微調整 | 柔らかい輪郭を保ち操作時の存在感を補う |
| 43 | [spectral-wake](../src/parts/scrollbars/spectral-wake) | 部分再設計 | 光跡の中心で反射色を進捗に合わせて回す |
| 44 | [spindle-guide-scroll](../src/parts/scrollbars/spindle-guide-scroll) | 部分再設計 | 軸受けの中心に進捗と共に回る刻みを入れる |
| 45 | [spline-seat-scroll](../src/parts/scrollbars/spline-seat-scroll) | 維持 | 座面の弧と接線のつながりが自然 |
| 46 | [split-rail](../src/parts/scrollbars/split-rail) | 部分再設計 | 割れた二本のレールの間を透かす |
| 47 | [tideglass](../src/parts/scrollbars/tideglass) | 全面再設計 | 砂時計の上下に残る砂の量が読み進めた割合に連動する |
| 48 | [vernier](../src/parts/scrollbars/vernier) | 全面再設計 | 精密尺の零点を橙色の指針が指し、つかむと副尺が開く |
| 49 | [wave-rail](../src/parts/scrollbars/wave-rail) | 部分再設計 | 水面に白波の縁を残す |
| 50 | [zip-seam-scroll](../src/parts/scrollbars/zip-seam-scroll) | 微調整 | ファスナーの引手が押さえた指に合わせて傾く |
