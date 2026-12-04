# ナビ48件 — 初回実装の静止・展開レビュー

全48件、1040/320通常96像＋展開可能45件×2幅90像、**計186像を独立確認**。残る3件はdockに追加展開状態がない。静止方向維持18件（A5/B13）、残るA30件は運動核確認または修正/再検討を保留する。全Aの通常motionをまだ見ておらず、静止で判る問題とAの最終受理を分離する。

## 先に直す具体的な問題

- Mosaic320：もっと見るが一文字ずつ縦6段、現在地の大空面と細い候補列。
- Arched1040/320：明色currentアーチが白文字/薄glyphで読みにくい。
- Rail1040：通常高206pxから展開で4候補が約330px高の空板へ。文字上端とbadge/矢印下端が離れる。
- Portal/Split/Compartment/Cantoned/CornerFlag/Switchplate/Stitched/Ceramic320：既定プロジェクト/もっと見る/補足が不自然に細く分断。
- Scored：1040通常高537px、320展開とも4行先に対し空白間隔が主役。

## 集合の差別化

大支持物を外したことは改善。しかし縦current帯、2x2card、番号付き四行、caption左右対照、横候補帯という少数の骨格へ収束している。色/角/細罫/currentだけの文字増大/小押下は今回のAを認定する十分条件にならない。全listを否定せず、Paper/Axis/Terminalの静かな代表、先行Book/Stoneの実組替えは保持する。他の近縁は実親子/行先への作用と通常motionで区別できる核を示したい。

|ID|A/B|静止段階の判定|具体的根拠|
|---|---|---|---|
|`arc-dock`|A|運動核の確認待ち|小さいdockと実4行先は読みやすく巨大面なし。ただし静止ではProduct Dockの暗色差に近い。実currentの弧/距離が独自の運動へ届くかを要確認。|
|`paper-index-nav`|A|静止方向維持|紙の細い背、現在章の淡い索引面、親から開く子紙が小さい実経路としてまとまる。既存静かな代表を残せる。|
|`axis-rail-nav`|A|静止方向維持|一本の細軸と現在地の節点が連続。行先/子を読む面が分断されず、巨大なrail支持物になっていない。|
|`portal-header`|A|要修正・核保留|320二列で既定プロジェクト/もっと見る/補足が不自然に割れる。通常は入口、展開は2x2カード＋clip入口で、他の2x2群からの操作体験差が弱い。|
|`ribbon-header`|A|核の再検討|desktopの四区画と320の全幅current帯＋三行は端正だが、Rail Dock/Glass Horizonと近い。境界線の形だけでなく実階層と媒体の受渡しを核へ。|
|`orbital-dock`|A|運動核の確認待ち|小さい4行先dockは整理される。一方Arc Dock/Product Dockと配置がほぼ同じため、紫色/丸いselectedだけでAとしない。実選択の円環応答を要確認。|
|`split-gate-nav`|A|要修正・核保留|二列の互い違い活字はBookと区別し得るが、320ではプロジェクトと補足が細かく分断。25pxの段差と上罫だけが違いにならない実親子の受渡しを深める。|
|`contour-navigation`|A|核の再検討|各行の右端曲面と側軸は静かだが、通常のsidebarへ輪郭の尾を足した姿。Axis Railの実経路関係に比べ操作上の核が弱い。|
|`mosaic-navigation`|A|要修正・根本再検討|320展開で巨大current1枚＋右2枚、もっと見るが一文字ずつ縦6段へ割れる。少ない語に大きい空面が支配し、既定の入口操作すら読みにくい。|
|`terminal-routes`|A|静止方向維持|既存の控えめな端末。インデントと小さいprefix、現在行の光が一体の読取り面を作り、子panelも同じ素材で連続。|
|`glass-horizon-nav`|A|核の再検討|desktop水平4区画、mobile全幅currentと3行。薄いgradient/左indentに留まり、Ribbon/Railと同じ候補帯の近縁。実行先の選択関係から独自機構を要する。|
|`essential-header`|B|静止方向維持|小さいheaderと標準flyout/dialog。現在地と行先が明瞭で、実用Bの一貫性として妥当。|
|`simple-sidebar`|B|静止方向維持|淡いcurrent帯と縦の行先/子panelが読みやすい。Bのsidebarとして密度が過不足ない。|
|`mobile-navigation`|B|静止方向維持|見出し/close/四行の標準mobile menu。フォームでない大余白を新造せず、実用Bとして維持。|
|`pill-navigation`|B|静止方向維持|320明色currentの濃文字を新原寸で確認。既知の対比問題が改善し、pillの実用性を保持。|
|`compact-navigation`|B|静止方向維持|狭いheader/標準dialogの組み合わせは予測しやすい。Bとして固有機構追加は不要。|
|`light-sidebar`|B|静止方向維持|明色の縦行/currentと子panelが一体で読める。明暗役割が崩れていない。|
|`underline-navigation`|B|静止方向維持|細い現在下線のheaderと標準mobile dialog。Bの用途に対し十分。|
|`product-dock`|B|静止方向維持|実4アイコンの小さいdock。320でも実語が保たれ、意味のない支持物を増やさない。|
|`compartment-navigation`|A|要修正・核保留|2x2均等cardでcurrentだけ暗い角変形。320既定語の分断と補足の端字折返し。Stitched/Ceramic/Cantonedとの差が色/丸角中心。|
|`arched-route-navigation`|A|要修正・運動核保留|明色アーチのcurrentが白文字/薄いglyphで、1040/320とも現在地を読みづらい。アーチを残す場合も実選択の開口/面関係まで届くかを要確認。|
|`vertical-register-navigation`|A|核の再検討|実番号とcurrentの大きい活字は整理されるが、Receiptと同じ番号付き四行の構図。番号増大/行高だけでAの核を認定しない。どちらかの意味/運動を別方向へ。|
|`cantoned-navigation`|A|要修正・核保留|2x2の角の切れ/辺罫は読めるが、他の2x2群と同じ実配置。320プロジェクト/もっと見る/補足が分断し、静止差も小さい。|
|`sill-dock-navigation`|A|核の再検討|四候補の浅い押し面と現在地の持上げ。mobileは単なる縦cardになり、全体が実用Bのhover/pushの範囲に近い。実親子が場を組替える関係へ。|
|`folio-column-navigation`|A|核の再検討|全幅ラベルと右端補足を対照する組版。Caption Railとほぼ同じ静かな説明二列の核で、mobileは同じ四行へ戻る。両方を近い活字案で受理しない。|
|`scored-route-navigation`|A|要修正・核保留|1040root高537px、320展開で4リンク間に大きい空白。細い左端と数十pxの幅差が、余白に見合う実経路関係になっていない。|
|`corner-flag-navigation`|A|要修正・核保留|2x2カード＋細い片側の辺。320補足/もっと見るの不自然な折返し。Cantoned等と同じ骨格の小印差に留まる。|
|`switchplate-navigation`|A|要修正・核保留|2x2の浅い面にcurrent下縁が明るい。320語分断もあり、実現在地と次行先の関係が単なる選択cardを出ない。|
|`chapter-spine-navigation`|A|核の再検討|左背線とcurrentからの距離でindentを変える四行。大支持物撤去は改善だが、既存AxisやFolded/OpenBracketと同じ選択帯＋残行の近縁。|
|`station-board-navigation`|A|核の再検討|細いrailと実リンクの点は読みやすいが、Axis Railとほぼ同じ構成。新15の一種としては、実子の分岐等の関係へ核を深めたい。|
|`folded-index-navigation`|A|核の再検討|全幅current帯の文字増大とindent/padding変化。旧大紙面は外れたが、OpenBracket/Letterheadと同じ一列の受け皿へ近づいている。|
|`stone-terrace-navigation`|A|静止方向維持|先行Offset Bandを保持。desktopの幅受渡しと320連続bandの現在地への高さ配分が同じ実経路を作る。審美受理はpilot-final-review参照。|
|`ledger-index-navigation`|A|要修正・核保留|二列の欄と現在語の下線は端正だが、320現在語概要が別要素で再掲され余白を占める。二列card群との差と実親子の結び付きを深めたい。|
|`letterhead-navigation`|A|核の再検討|大きい明色current pill＋残る三行。320でも一般的な縦menuで、OpenBracketと明暗違いが主になっている。実行先への固有の体験が弱い。|
|`rail-dock-navigation`|A|要修正・運動核保留|通常1040root高206pxから展開時に4候補面が約330px高の空の縦板へ伸びる。上の実語と底のbadge/矢印が分離。popupが巨大支持面を戻す。|
|`stitched-map-navigation`|A|要修正・核保留|丸角の2x2カード、currentだけ一角が異なる。320は実語/補足が細く割れ、Compartment/Ceramicと同じ骨格の素材差に近い。|
|`open-bracket-navigation`|A|核の再検討|大currentの片側丸端を持つ全幅帯＋三行。Letterheadと明暗/端形差に近く、開口という実親子/行先の保持関係がまだ薄い。|
|`book-jacket-navigation`|A|静止方向維持|先行Type Routesを保持。現在語の全幅章行と残り語/子の組み替えが小さい活字面として成立。審美受理はpilot-final-review参照。|
|`caption-rail-navigation`|A|要修正・核保留|Folio Columnと同じラベル/補足の左右対照。320は4行へ戻り、現在語概要の別再掲も残る。captionを複製するのでなく実子との基準を固有化。|
|`blueprint-dock-navigation`|A|核の再検討|desktop4枚の丸角候補、mobile3card＋group。浅い曲面/位置差だけではSill/Stoneに近い。実現在地を中心とする独自の回転/経路があるか実像待ち。|
|`ribbon-top-navigation`|A|核の再検討|候補帯の段差とgradientは穏当だが、Ribbon Header/Railと近縁。320headerのcloseと概要の再掲が同じ行に並び、現在語を増やす方が主役に見える。|
|`ceramic-dock-navigation`|A|要修正・核保留|2x2の淡い面/影が中心。320語が割れ、片側の空きが大きい。Compartment/Stitchedとの操作関係差が弱い。|
|`receipt-index-navigation`|A|核の再検討|連番＋current大文字の四行はVertical Registerと近い。320末尾に概要が再掲され、紙の処理を外した後の独自性が通常indexの範囲に留まる。|
|`plain-workspace-navigation`|B|静止方向維持|淡い紙色の標準header/dialog。文字と現在地の読取り面が安定。|
|`compact-tool-navigation`|B|静止方向維持|薄い青の標準toolbarとmobile menu。Bの実用密度を保つ。|
|`soft-section-navigation`|B|静止方向維持|淡いplumのsectionカードは実用的に整理。Aの差別化を同じBへ求めない。|
|`clear-line-navigation`|B|静止方向維持|細罫と現在帯で読み順が明確。実用Bの静かな階層として維持。|
|`warm-editorial-navigation`|B|静止方向維持|暖色紙と番号の標準nav。実用Bの表情と読字が両立。|

## 証拠と限界

全186像を32接触シートで目視し、疑わしいMosaic/Arched/Rail/Folioは原寸確認。全186枚を一枚ずつ原寸で再読したという意味ではない。新browser起動なし。初回実装source48作者CSS＋共有3ファイルの読取り時SHAを[nav-expanded-review.json](nav-expanded-review.json)へ保存。撮影resultsにsource前後manifestがないため、撮影中source不変やcurrentとの完全一致は認定しない。各画像SHAも保存。

B Pillの現在地対比は改善確認。他B12は実用Bの維持が妥当。これはAPI/長文/RTL/forced/focusの最終機能合格とは分ける。作者sourceは変更していない。
