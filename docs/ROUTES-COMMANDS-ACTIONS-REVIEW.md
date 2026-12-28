# ナビゲーション・コマンドパレット・アクションメニューの再検査

## 比較の見方

各組の左が変更前、右が変更後。番号はこの資料内の照合用で、ギャラリーの表示順とは異なる。Chromium の 850 × 760、親幅500px、縮小モーションで撮影した。入口の旧版は変更前のマークアップとスタイルを使った静止比較。展開面は変更前後のコントローラーで実際に開いた。同じ図柄が残る例にはホバー中や子階層だけが変わるものも含む。

| 対象 | 入口・通常時 | 展開時 |
| --- | --- | --- |
| ナビゲーション | [000〜049](atlas-navigation.webp) | 子階層は操作検査 |
| コマンドパレット | [050〜099](atlas-commands.webp) | [050〜074](atlas-commands-open-1.webp) ／ [075〜099](atlas-commands-open-2.webp) |
| アクションメニュー | [100〜150](atlas-actions.webp) | [100〜124](atlas-actions-open-1.webp) ／ [125〜150](atlas-actions-open-2.webp) |

## 設計判断

- 行先の比較が難しいナビゲーションは再構成した。選択位置を示す面が動いても文字とクリック位置は残す。軌道や枝そのものが道案内になる作品は維持した。
- コマンドパレットを閉じた時にも実際の操作が分かるよう、先頭の有効な候補を最大2件、実行後は選んだ項目を表示する。グローバルキーを登録しない場合は通常の Enter 操作を示す。キーボード操作と検索を維持し、入口の形が開いた面の構図を予告するようにした。
- アクションメニューでは、開いている間に対象物と操作面が混ざるものは背面の主張を抑えた。三点ボタンと対象名が同じ列を占めないようにした。Arc Bloom とガラスの背面は残した。カテゴリの識別子は従来の `contextmenus` を使用する。
- 表の判定は各作品固有の造形に対するもの。名称、実行後の表示といった共通処理の変更は別に数えた。

## 確認範囲

- Chromium で151点の中心を実ポインターで押し、外で離してからタップ。850pxでは通常速度、320pxでは実行中のアニメーションを4分の1速にして途中の状態をサンプリングした。狭幅では長い日本語の見出し・対象名を与え、横あふれと入口の当たり判定を検査。経路の往復、メニューの閉じ直し、上下キー、検索と実行を各機能に応じて確認した。
- コマンドパレットとアクションメニューの101点では、非同期処理中の重複実行、失敗時の表示状態、途中で閉じた後の完了通知の破棄、再実行後の復帰を確認した。
- ナビゲーションは既存の `tests/navigation-submenus.browser.ts` で1040px・390pxの計100ケースを検査した。開いたときの高さ、子項目の文字とヒット領域、選択、フォーカス復帰などが対象。
- 配布版は `getDelivery` から生成した TS / JS / TSX / JSX の original・portable を個別にロード。320px・縮小モーションで初期化の完了を待ち、横幅と主経路の選択またはメニューの展開を確認した。React の original TSX は StrictMode でも再検査した。
- 比較画像は動きの検査を置き換えない。スロー確認は途中の自動検査で、全フレームを人が視聴したものではない。配布形式ごとの確認は入口まで。全OS・全ブラウザーのCI、実機でのタッチ、すべてのZIPの展開、全状態の性能計測は含まない。


## ナビゲーション

| 番号 | ID | 種別 | 判断 | 理由・着眼点 |
| --- | --- | --- | --- | --- |
| 000 | [arc-dock](../src/parts/navigation/arc-dock/) | A | 微調整 | 浮いた弧を残し、現在地の図記号に重みを付ける |
| 001 | [arched-route-navigation](../src/parts/navigation/arched-route-navigation/) | A | 微調整 | アーチの頂部に余白があるのでアイコンが少し浮く |
| 002 | [axis-rail-nav](../src/parts/navigation/axis-rail-nav/) | A | 微調整 | 細い縦軸で位置を追えるよう選択行の左端を強める |
| 003 | [blueprint-dock-navigation](../src/parts/navigation/blueprint-dock-navigation/) | A | 微調整 | 遠近のあるタイルと別に図記号の太さで選択を読む |
| 004 | [book-jacket-navigation](../src/parts/navigation/book-jacket-navigation/) | A | 微調整 | 余白を生かして活字の足元に選択を刻む |
| 005 | [cantoned-navigation](../src/parts/navigation/cantoned-navigation/) | A | 全面再設計 | 不均衡な細い列を解消し、向かい合う角に沿って現在地を囲む |
| 006 | [caption-rail-navigation](../src/parts/navigation/caption-rail-navigation/) | A | 全面再設計 | 縦組みで分かれた単語を横書きの章題と朱の下線に組み直す |
| 007 | [ceramic-dock-navigation](../src/parts/navigation/ceramic-dock-navigation/) | A | 微調整 | 柔らかい面同士の差が小さいので、記号でも現在地を伝える |
| 008 | [chapter-spine-navigation](../src/parts/navigation/chapter-spine-navigation/) | A | 微調整 | 淡い面の高低だけでは曖昧なため選択側の端に色を置く |
| 009 | [clear-line-navigation](../src/parts/navigation/clear-line-navigation/) | B | 微調整 | 細いヘッダーの高さを変えず選択を下端に通す |
| 010 | [compact-navigation](../src/parts/navigation/compact-navigation/) | B | 微調整 | 短いラベルにも選択幅を確保する下罫 |
| 011 | [compact-tool-navigation](../src/parts/navigation/compact-tool-navigation/) | B | 微調整 | ツールの記号と干渉しない位置で選択を示す |
| 012 | [compartment-navigation](../src/parts/navigation/compartment-navigation/) | A | 全面再設計 | 大きい空き区画を廃止し、同寸の行を移動するライム色の窓にする |
| 013 | [contour-navigation](../src/parts/navigation/contour-navigation/) | A | 微調整 | 輪郭を残して現在行の起点を補強する |
| 014 | [corner-flag-navigation](../src/parts/navigation/corner-flag-navigation/) | A | 全面再設計 | ずれていた区画を整列し、伸びる珊瑚色の旗で移動を示す |
| 015 | [essential-header](../src/parts/navigation/essential-header/) | B | 微調整 | 小さい見出しでも追える下端に印を置く |
| 016 | [folded-index-navigation](../src/parts/navigation/folded-index-navigation/) | A | 全面再設計 | 余った片面をなくし、背から広がる青で見開きを選ぶ |
| 017 | [folio-column-navigation](../src/parts/navigation/folio-column-navigation/) | A | 微調整 | 書籍の列を維持し、題名に沿う罫にする |
| 018 | [glass-horizon-nav](../src/parts/navigation/glass-horizon-nav/) | A | 微調整 | 水平線を残して記号だけをわずかに傾ける |
| 019 | [ledger-index-navigation](../src/parts/navigation/ledger-index-navigation/) | A | 微調整 | 帳簿の区切りと区別するため見出しの幅に線を引く |
| 020 | [letterhead-navigation](../src/parts/navigation/letterhead-navigation/) | A | 微調整 | 索引を開いた先でも項目の下に選択が残る |
| 021 | [lgc-navigation-lens](../src/parts/navigation/lgc-navigation-lens/) | A | 維持 | 浮遊ガラスの光と選択面で位置を追える |
| 022 | [lgc-navigation-mist](../src/parts/navigation/lgc-navigation-mist/) | B | 維持 | 曇りの濃淡と選択面の二重表示が既に読みやすい |
| 023 | [light-sidebar](../src/parts/navigation/light-sidebar/) | B | 微調整 | サイドバーの長い説明より行頭を先に読ませる |
| 024 | [mobile-navigation](../src/parts/navigation/mobile-navigation/) | B | 維持 | 狭い画面の開閉を優先し、デスクトップ用装飾を持ち込まない |
| 025 | [mosaic-navigation](../src/parts/navigation/mosaic-navigation/) | A | 全面再設計 | 幅の狭いモザイクを対の曲線に変え、区画ごとに色が入る |
| 026 | [open-bracket-navigation](../src/parts/navigation/open-bracket-navigation/) | A | 微調整 | 括弧が開く先を示す左端を強める |
| 027 | [orbital-dock](../src/parts/navigation/orbital-dock/) | A | 維持 | 実経路の軌道と一語で収まる子見出しを優先 |
| 028 | [paper-index-nav](../src/parts/navigation/paper-index-nav/) | A | 微調整 | 紙の厚みを残し、章題に直接選択を付ける |
| 029 | [pill-navigation](../src/parts/navigation/pill-navigation/) | B | 微調整 | カプセルの内側で記号が小さく反応する |
| 030 | [plain-workspace-navigation](../src/parts/navigation/plain-workspace-navigation/) | B | 微調整 | 平坦な項目に選択の下端を足す |
| 031 | [portal-header](../src/parts/navigation/portal-header/) | A | 微調整 | モバイル入口を維持し、広幅の水平移動を下線で補う |
| 032 | [product-dock](../src/parts/navigation/product-dock/) | B | 微調整 | アイコンの占める割合が大きいので押下時に軽く縮む |
| 033 | [rail-dock-navigation](../src/parts/navigation/rail-dock-navigation/) | A | 微調整 | 連結した面の中で選択側の左端を示す |
| 034 | [receipt-index-navigation](../src/parts/navigation/receipt-index-navigation/) | A | 微調整 | 番号に重ねず、実見出しの下で選択を読む |
| 035 | [ribbon-header](../src/parts/navigation/ribbon-header/) | A | 微調整 | 連続面の端で経路の境界を強調する |
| 036 | [ribbon-top-navigation](../src/parts/navigation/ribbon-top-navigation/) | A | 微調整 | 張力のある帯を保ち、対象語をホバーで明示 |
| 037 | [scored-route-navigation](../src/parts/navigation/scored-route-navigation/) | A | 微調整 | 漂う面に対しアイコンの応答を短くする |
| 038 | [sill-dock-navigation](../src/parts/navigation/sill-dock-navigation/) | A | 微調整 | 凹んだ面の中で記号を浮かせる |
| 039 | [simple-sidebar](../src/parts/navigation/simple-sidebar/) | B | 微調整 | 縦一覧の行頭で選択を確認できる |
| 040 | [soft-section-navigation](../src/parts/navigation/soft-section-navigation/) | B | 微調整 | 淡い背景色に頼りすぎず選択箇所を縁取る |
| 041 | [split-gate-nav](../src/parts/navigation/split-gate-nav/) | A | 微調整 | 左右の分岐を保ち、現在地の起点に太さを付ける |
| 042 | [station-board-navigation](../src/parts/navigation/station-board-navigation/) | A | 微調整 | 駅名板のような各行で先頭の位置を揃える |
| 043 | [stitched-map-navigation](../src/parts/navigation/stitched-map-navigation/) | A | 維持 | 枝の伸びと移動する点で経路が十分に分かる |
| 044 | [stone-terrace-navigation](../src/parts/navigation/stone-terrace-navigation/) | A | 微調整 | 段状の石の面を残し記号の移動は小さくする |
| 045 | [switchplate-navigation](../src/parts/navigation/switchplate-navigation/) | A | 微調整 | 接点の押し心地を記号の縮みで補う |
| 046 | [terminal-routes](../src/parts/navigation/terminal-routes/) | A | 微調整 | 暗い端末で下線が選択箇所に沿って伸びる |
| 047 | [underline-navigation](../src/parts/navigation/underline-navigation/) | B | 微調整 | 既存の線を主役にし、ホバー時に語を明示する |
| 048 | [vertical-register-navigation](../src/parts/navigation/vertical-register-navigation/) | A | 微調整 | 登録行の番号から題名へ視線をつなぐ罫 |
| 049 | [warm-editorial-navigation](../src/parts/navigation/warm-editorial-navigation/) | B | 微調整 | 暖色の誌面を保ち、見出しに追随する下線にする |

## コマンドパレット

| 番号 | ID | 種別 | 判断 | 理由・着眼点 |
| --- | --- | --- | --- | --- |
| 050 | [aperture-command](../src/parts/commands/aperture-command/) | A | 部分再設計 | 候補の島を軌道と小さな星に縮め、呼び出すと軌道が交差 |
| 051 | [arc-command](../src/parts/commands/arc-command/) | A | 部分再設計 | 湾曲したドックが開く方向を扇の重なりで予告 |
| 052 | [bay-window-command](../src/parts/commands/bay-window-command/) | A | 部分再設計 | 読取り面のたわみを細い三つの波で示す |
| 053 | [blueprint-command](../src/parts/commands/blueprint-command/) | A | 部分再設計 | 方眼の線に対応した実線と破線の矩形 |
| 054 | [bookplate-command](../src/parts/commands/bookplate-command/) | A | 部分再設計 | 暗い背景に沈んでいた表紙を明るい紙に戻し、ページを開く |
| 055 | [cabled-command](../src/parts/commands/cabled-command/) | A | 部分再設計 | 枝の接続を鎖の開閉で表す |
| 056 | [call-sign-command](../src/parts/commands/call-sign-command/) | A | 部分再設計 | 識別子の並びをずれる点列に置き換える |
| 057 | [caption-command](../src/parts/commands/caption-command/) | A | 部分再設計 | 細い字幕のリズムを斜めの葉形で見せる |
| 058 | [ceramic-command](../src/parts/commands/ceramic-command/) | A | 部分再設計 | 陶器の丸みと呼応する二重の輪を回す |
| 059 | [clear-outline-command](../src/parts/commands/clear-outline-command/) | B | 微調整 | 輪郭が主役なので見出しを小さくし検索に重みを移す |
| 060 | [compact-command](../src/parts/commands/compact-command/) | B | 微調整 | 狭い一覧に合わせて予告は一行に限定 |
| 061 | [compact-command-desk](../src/parts/commands/compact-command-desk/) | B | 微調整 | デスクの幅に合わせてショートカットの読みやすさを優先 |
| 062 | [constellation-command](../src/parts/commands/constellation-command/) | A | 部分再設計 | 星の集まりを点線の円群として描く |
| 063 | [corner-gate-command](../src/parts/commands/corner-gate-command/) | A | 部分再設計 | 中央から開く矩形が両側の門を示す |
| 064 | [cradle-command](../src/parts/commands/cradle-command/) | A | 部分再設計 | 縦長の枠が重なってリールの奥行きを予告 |
| 065 | [deck-command](../src/parts/commands/deck-command/) | A | 部分再設計 | 段差の付いたキーが押下に応じて沈む |
| 066 | [description-first-command](../src/parts/commands/description-first-command/) | B | 微調整 | 詳細を読む一覧と入口の情報量を分離 |
| 067 | [dispatch-command](../src/parts/commands/dispatch-command/) | A | 部分再設計 | 斜めの三本の軌道を選択前に平行に戻す |
| 068 | [docket-command](../src/parts/commands/docket-command/) | A | 部分再設計 | 紙の束をずらして開く手応えを付ける |
| 069 | [essential-command](../src/parts/commands/essential-command/) | B | 微調整 | 操作名とキーを同じ高さで読む簡潔な入口 |
| 070 | [folded-command](../src/parts/commands/folded-command/) | A | 部分再設計 | ひだを畳んだ形から広げる |
| 071 | [index-command](../src/parts/commands/index-command/) | A | 部分再設計 | 短い罫のずれで索引の走査を表現 |
| 072 | [index-drawer-command](../src/parts/commands/index-drawer-command/) | A | 部分再設計 | 引き出しを三段に重ねる |
| 073 | [ledger-command](../src/parts/commands/ledger-command/) | A | 部分再設計 | 帳簿の行の間隔を保ったまま位置を寄せる |
| 074 | [lgc-commands-lens](../src/parts/commands/lgc-commands-lens/) | A | 維持 | 既存レンズを保ち、候補と実行結果だけを反映 |
| 075 | [lgc-commands-mist](../src/parts/commands/lgc-commands-mist/) | B | 維持 | 曇りガラス上で実際の候補と有効キーを読む |
| 076 | [light-command](../src/parts/commands/light-command/) | B | 微調整 | 明るい背景で選択行の始点を示す |
| 077 | [monogram-command](../src/parts/commands/monogram-command/) | A | 部分再設計 | 活字と呼応する細い楕円を反転 |
| 078 | [oblique-action-command](../src/parts/commands/oblique-action-command/) | A | 部分再設計 | 暗い背景で沈んでいた斜面を明るくし、傾いた三画を置く |
| 079 | [observatory-command](../src/parts/commands/observatory-command/) | A | 部分再設計 | 水平の楕円が回転してドラムの向きを変える |
| 080 | [open-frame-command](../src/parts/commands/open-frame-command/) | A | 部分再設計 | 開いた角を重ね、輪郭が移動する方向を示す |
| 081 | [optical-command](../src/parts/commands/optical-command/) | A | 部分再設計 | レンズが横にずれ、重なる部分だけ濃くなる |
| 082 | [outline-command](../src/parts/commands/outline-command/) | B | 微調整 | 外枠の内側で検索フォーカスを明示 |
| 083 | [piano-command](../src/parts/commands/piano-command/) | A | 部分再設計 | 長い鍵盤を横向きの実ボタンに戻し、操作名を常時表示 |
| 084 | [plain-workspace-command](../src/parts/commands/plain-workspace-command/) | B | 微調整 | 平坦な一覧の左端に細い選択線 |
| 085 | [pressboard-command](../src/parts/commands/pressboard-command/) | A | 部分再設計 | 丸い弾性面を開閉する三片にする |
| 086 | [rail-bank-command](../src/parts/commands/rail-bank-command/) | A | 部分再設計 | 三段の枠を左右のずれから整列へ移す |
| 087 | [receipt-command](../src/parts/commands/receipt-command/) | A | 部分再設計 | 紙送りのミシン目を使った三本の線 |
| 088 | [ribbon-command](../src/parts/commands/ribbon-command/) | A | 部分再設計 | 巻いたリボンを横切る曲線 |
| 089 | [scroll-command](../src/parts/commands/scroll-command/) | A | 部分再設計 | 余白に沿って微かに傾く細罫 |
| 090 | [shelf-command](../src/parts/commands/shelf-command/) | A | 部分再設計 | 段ごとにずれる棚板で開閉を示す |
| 091 | [shortcut-column-command](../src/parts/commands/shortcut-column-command/) | B | 微調整 | キーを常に読める幅に保つ |
| 092 | [soft-action-command](../src/parts/commands/soft-action-command/) | B | 微調整 | 淡い面の中で選択行を線でも確認 |
| 093 | [spectrum-command](../src/parts/commands/spectrum-command/) | A | 部分再設計 | 扇状の鍵が中心を支点に傾く |
| 094 | [stepped-list-command](../src/parts/commands/stepped-list-command/) | A | 部分再設計 | 伸縮する葉形に組版の幅の変化を写す |
| 095 | [stitch-command](../src/parts/commands/stitch-command/) | A | 部分再設計 | 交差する輪が織り目を作る |
| 096 | [stone-console-command](../src/parts/commands/stone-console-command/) | A | 部分再設計 | 石の短いキーを厚い底辺で表現 |
| 097 | [terminal-command](../src/parts/commands/terminal-command/) | A | 部分再設計 | 端末の入力記号を変形させ、実行結果も同じ位置に返す |
| 098 | [typecase-command](../src/parts/commands/typecase-command/) | A | 部分再設計 | 活字の箱を等幅で揃え、接近時だけ傾ける |
| 099 | [warm-project-command](../src/parts/commands/warm-project-command/) | B | 微調整 | 暖色の地を維持し、候補の予告を優先 |

## アクションメニュー

| 番号 | ID | 種別 | 判断 | 理由・着眼点 |
| --- | --- | --- | --- | --- |
| 100 | [arc-bloom-context](../src/parts/contextmenus/arc-bloom-context/) | A | 維持 | 三点から円弧へ広がる距離と指の届き方を維持 |
| 101 | [arc-label-context](../src/parts/contextmenus/arc-label-context/) | A | 部分再設計 | 二本の曲線が帯の傾きを予告 |
| 102 | [blueprint-file-context](../src/parts/contextmenus/blueprint-file-context/) | A | 部分再設計 | 二つの斜めの矩形から図面へつなぐ |
| 103 | [bookplate-tools-context](../src/parts/contextmenus/bookplate-tools-context/) | A | 部分再設計 | 交差した楕円が語の放射を表す |
| 104 | [ceramic-file-context](../src/parts/contextmenus/ceramic-file-context/) | A | 部分再設計 | 二片の釉薬が開き、丸い操作面へつながる |
| 105 | [chamfer-tool-context](../src/parts/contextmenus/chamfer-tool-context/) | A | 部分再設計 | 手触りのある工具の間隔を二つのキーで示す |
| 106 | [clear-action-context](../src/parts/contextmenus/clear-action-context/) | B | 微調整 | 白地の三点ボタンに押せる広さを持たせる |
| 107 | [compact-context](../src/parts/contextmenus/compact-context/) | B | 微調整 | 小さいメニューでも操作の入口を44px確保 |
| 108 | [compact-row-context](../src/parts/contextmenus/compact-row-context/) | B | 微調整 | 一行の密度を守り、フォーカス位置を明確にする |
| 109 | [crosshair-action-context](../src/parts/contextmenus/crosshair-action-context/) | A | 部分再設計 | 対象名へのボタンの重なりを外し、角の印を分離 |
| 110 | [cut-corner-context](../src/parts/contextmenus/cut-corner-context/) | A | 部分再設計 | 面取りした札を斜めに差し違える |
| 111 | [double-sill-context](../src/parts/contextmenus/double-sill-context/) | A | 部分再設計 | 左右の葉を逆方向へ開く |
| 112 | [essential-context](../src/parts/contextmenus/essential-context/) | B | 微調整 | 最小限の一覧に選択の始点を残す |
| 113 | [explained-action-context](../src/parts/contextmenus/explained-action-context/) | B | 微調整 | 説明を読むため行間を増やし対象名を優先 |
| 114 | [facet-context](../src/parts/contextmenus/facet-context/) | A | 部分再設計 | 二つの円を重ねてレンズの奥行きを作る |
| 115 | [file-jacket-context](../src/parts/contextmenus/file-jacket-context/) | A | 部分再設計 | ファイルの角が重なり開く |
| 116 | [fold-context](../src/parts/contextmenus/fold-context/) | A | 部分再設計 | 左下を支点にページが回る |
| 117 | [folded-label-context](../src/parts/contextmenus/folded-label-context/) | A | 部分再設計 | 斜めに折った小さな札を二つ並べる |
| 118 | [folding-dossier-context](../src/parts/contextmenus/folding-dossier-context/) | A | 部分再設計 | 左右に分かれる書類を傾ける |
| 119 | [groove-action-context](../src/parts/contextmenus/groove-action-context/) | A | 部分再設計 | 短いキーの下側に厚みを付ける |
| 120 | [hanger-action-context](../src/parts/contextmenus/hanger-action-context/) | A | 部分再設計 | 吊った紙片の上部をずらす |
| 121 | [hinge-context](../src/parts/contextmenus/hinge-context/) | A | 部分再設計 | 上の留め具を中心に回転する |
| 122 | [index-pocket-context](../src/parts/contextmenus/index-pocket-context/) | A | 部分再設計 | 内ポケットに合わせ底を丸くする |
| 123 | [ink-context](../src/parts/contextmenus/ink-context/) | A | 部分再設計 | インクの細い輪を活字の脇に置く |
| 124 | [inspection-card-context](../src/parts/contextmenus/inspection-card-context/) | A | 部分再設計 | 検査窓を二つの円の重なりで描く |
| 125 | [ledger-spur-context](../src/parts/contextmenus/ledger-spur-context/) | A | 部分再設計 | 検索の細長い枠を上下に並べる |
| 126 | [ledger-tools-context](../src/parts/contextmenus/ledger-tools-context/) | A | 部分再設計 | 状態の並びに合わせた二列の点 |
| 127 | [lgc-contextmenus-lens](../src/parts/contextmenus/lgc-contextmenus-lens/) | A | 維持 | レンズと対象物の光の連続性を守る |
| 128 | [lgc-contextmenus-mist](../src/parts/contextmenus/lgc-contextmenus-mist/) | B | 維持 | 既存の曇り面と対象名のコントラストを優先 |
| 129 | [open-corner-context](../src/parts/contextmenus/open-corner-context/) | A | 部分再設計 | 空いた角が座標を指す |
| 130 | [orbit-context](../src/parts/contextmenus/orbit-context/) | A | 部分再設計 | 衛星の間隔を点の輪で示す |
| 131 | [outline-context](../src/parts/contextmenus/outline-context/) | B | 微調整 | 外枠と選択線を別に読めるようにする |
| 132 | [paper-context](../src/parts/contextmenus/paper-context/) | B | 微調整 | 紙の上に置く三点ボタンの押せる範囲を広げる |
| 133 | [petal-context](../src/parts/contextmenus/petal-context/) | A | 部分再設計 | 花弁の開き方を小さな二片で予告 |
| 134 | [petrol-label-context](../src/parts/contextmenus/petrol-label-context/) | A | 部分再設計 | 短く斜めの信号を押すと傾きが変わる |
| 135 | [plain-document-context](../src/parts/contextmenus/plain-document-context/) | B | 微調整 | 文書名を主役にし操作を右端に固定 |
| 136 | [rail-brace-context](../src/parts/contextmenus/rail-brace-context/) | A | 部分再設計 | 曲がる支柱を交差させる |
| 137 | [rail-clamp-context](../src/parts/contextmenus/rail-clamp-context/) | A | 部分再設計 | 斜めのクランプが近づく |
| 138 | [rail-context](../src/parts/contextmenus/rail-context/) | A | 部分再設計 | 回転ノブを左右の弧に分け、三点を右端に独立させる |
| 139 | [receipt-file-context](../src/parts/contextmenus/receipt-file-context/) | A | 部分再設計 | 紙送りの点線が選択方向にずれる |
| 140 | [ribbon-file-context](../src/parts/contextmenus/ribbon-file-context/) | A | 部分再設計 | 巻物の端に合わせた曲線を動かす |
| 141 | [shortcut-rail-context](../src/parts/contextmenus/shortcut-rail-context/) | B | 微調整 | 選択行とキーの対応が追いやすい左端の線 |
| 142 | [slip-context](../src/parts/contextmenus/slip-context/) | A | 部分再設計 | 逆向きに傾いた札を滑らせる |
| 143 | [slipcase-context](../src/parts/contextmenus/slipcase-context/) | A | 部分再設計 | 細長いケースを一段ずらす |
| 144 | [soft-resource-context](../src/parts/contextmenus/soft-resource-context/) | B | 微調整 | 説明の下に広い操作ボタンを残す |
| 145 | [stepped-document-context](../src/parts/contextmenus/stepped-document-context/) | A | 部分再設計 | 段を下りる文字の流れを斜線で示す |
| 146 | [stitched-file-context](../src/parts/contextmenus/stitched-file-context/) | A | 部分再設計 | 背の縫い目だけを短い破線で示す |
| 147 | [switch-context](../src/parts/contextmenus/switch-context/) | A | 部分再設計 | 状態をつなぐ平行な輪の角度を変える |
| 148 | [thin-step-context](../src/parts/contextmenus/thin-step-context/) | A | 部分再設計 | 階段状にずれた面を開く |
| 149 | [ticket-context](../src/parts/contextmenus/ticket-context/) | A | 部分再設計 | チケットのミシン目を両端に残す |
| 150 | [warm-project-context](../src/parts/contextmenus/warm-project-context/) | B | 微調整 | 企画名の行を読みやすくし開閉位置を示す |
