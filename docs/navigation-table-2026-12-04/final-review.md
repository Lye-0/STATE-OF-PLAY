# Navigation / Tables 最終独立デザインレビュー

基準 `82f6aa840338130ab5d9bef2d69ff0b7f6ef1e8c`。全96点（A72/B24、LGC4除外）の静止面を再読し、A72の1040/320両幅・採用144クリップを連続4fpsフレームで読んだ。V6 Caption/FolioおよびV7 Blueprintの補完を確認し、局所保留を閉じた。**全96点を個別所見付きで受理する。**実装sourceは変更していない。

## 確認範囲と版

静止の全378画像（通常192・nav展開90・table選択96）は `final-static-review.md/json` に固定履歴を保存。その後のtypo/V4補完を本書で追加した。採用動画は `motion-combined/clips.json` と最新版 `media-source-proof.json`。版別は V1 130本、V2 2本、V3 2本、V4 2本、V5 2本、V6 4本、V7 2本。V6 Caption/Folioの4本、V7 Blueprintの2本を最後に補完した。差替え前の像は修正履歴であり最終証拠と分ける。

各クリップの作者4＋実依存共有6を独立にSHA計算し **1440照合・不一致0**。現freeze **1024ファイル、不一致0**。全作者CSS/採用依存SHAは `final-review.json`。proof SHA `63e7442fdc3e9aa418c6b44a5715b5700d72a2d356ec50a68a63c60f4f0d5933`。フレーム資料は `.test-output/nt-review/final-motion/`、`final-motion-typo/`、`final-motion-composition-v4/`、`final-motion-composition-v6/`、`final-motion-projection-v7/`。

これは実時間再生で全時間の滑らかさを確認した主張ではない。0.25秒刻みの連続サンプルで、実操作の前・移動途中・停止後・子遷移/ソート/選択/幅変更/送りを追った。全フレームの非重複、全状態数値contrast、全件のWebKit/RTL/forced/reduced再実行は本最終passの範囲外。主担当の機能・幾何・配布検査は独立実施数へ加算しない。

## 意匠判断

旧巨大支持物を短縮しただけの案から、実現在地の幅/高さ受渡し、円弧上の行き先、実章の組替え、実列の校正・比較bay・選択解除棚・隣列幅受渡しへ改善した。特にOrbital/Stone/Book、Caliper/Relay/Blueprint/Gallery/Tension/Stitched/Row Marker/Rail Datasetは操作と核の対応が明瞭。

静かな群は強い機構型と同じ強度ではない。Vertical Register/交互Ledgerを静かなnavigation代表として保持。表のGlass/Optical/Folio Register/Ribbon Register等の列照合、Ledger Spine/Margin/Index Drawer等の名前列、Column Bay/Slotted/Folio Drawer等の列片は近縁である。比較軸を保つ実用上の価値はあり、一律派手化は求めないが、『全点が相互に別機構』『微押下だけで強いA』とは認定しない。

色は淡い紙色・青灰/紫灰・暗い端末を中心に本文と数値を優先。実面とinkを同時に変え、中央の強い断絶を読む面へ持ち込まない方向。全状態の4.5等の数値合格は未測定なので主張しない。

## 局所補完

Stitched V3は320の非currentプロジェクト一行、currentは均衡した2行、子ラベルの孤立1字なし。Open Bracket V2も非current一行と展開後の収まりを確認。

V4 Sillは連続帯の実幅配分、Folioは左current読み窓＋右経路、Captionは非current縦組→current横組、Receiptは実距離に応じた段階索引へ分かれ、以前の同一行組みから改善した。

V4 Caption320子展開では隣候補が子の高さへstretchし補足が底へ落ちたため保留した。**V6の+2.50〜3.00秒では概要/ライブラリの補足が上へ戻り、この空白を解消したため受理**。縦組列と子経路は同じ上端から自然に追える。FolioもV6のcurrent26pxで「プロジ／ェクト」の2行となり、旧34pxの3分割を解消した。

BlueprintはV7両幅で現在地変更・子展開・子への遷移後を確認。実リンク自身へ投影する最終作者CSSのSHAを採用。実サイト縮小カード内の中心hit実測は主担当の検証であり、本録画読取りを同じ実測試験として加算しない。

## 作者別の最終所見

| ID | 判断 | 実像・運動の所見 |
|---|---|---|
| `arc-dock` | 受理（個別の表現強度所見付き） | 一体dockの中を現在面が横断して収まる。320でも名前の向きと比率を保持し、静かな小型代表として成立。 |
| `paper-index-nav` | 受理（個別の表現強度所見付き） | 紙の索引と現在行の保持面を一体に扱う。子へ移った後の現在名も追える。旧造形を保持する静かな代表。 |
| `axis-rail-nav` | 受理（個別の表現強度所見付き） | 一本の軸上で節点と読取り面が現在地を受ける。Station Boardと近縁だが細い連続軸の静かな代表。 |
| `portal-header` | 受理（個別の表現強度所見付き） | 閉じたheaderから独立した選択窓へ開く。320の子展開では2列を維持して全文を折返し、静止後の欠落なし。 |
| `ribbon-header` | 受理（個別の表現強度所見付き） | 連続した帯の各bayを現在面が受け持つ。Rail Dock/Ribbon Topと近縁で、運動だけの完全な独自性とは評価しない。 |
| `orbital-dock` | 受理（個別の表現強度所見付き） | 向きを保った実行先が円弧上を周回する。初期の積み重なり・観察サンプル内の名前衝突なし。幅を越えて核が届く。 |
| `split-gate-nav` | 受理（個別の表現強度所見付き） | 左右に分かれた実経路と現在の横罫が再配分される。320の現在名は2行になるが落着き後の欠字なし。 |
| `contour-navigation` | 受理（個別の表現強度所見付き） | 湾曲した経路端と現在帯が連動する。1040の左右空間は広く、細い内容に対する面積比は控えめな留保。 |
| `mosaic-navigation` | 受理（個別の表現強度所見付き） | 実currentの大きい面を起点に他候補が組み替わる。単なる色替えではないが4件に対する現在面は大きめ。移行中の一時交差と停止後を区別。 |
| `terminal-routes` | 受理（個別の表現強度所見付き） | 一体端末のcaret/軸と現在行を対応させる。文字が動きの飾りにならない静かな旧A代表。 |
| `glass-horizon-nav` | 受理（個別の表現強度所見付き） | 上端の光の水平線と現在行が対応する。細い横帯の近縁群として静かな強度、派手な独自運動とは扱わない。 |
| `essential-header` | 維持受理 | 閉時は薄いheader、開時は標準の一列候補へ。実用的な情報順が両幅で保持される。 |
| `simple-sidebar` | 維持受理 | 現在地の淡い面と他候補の補足を整然と読める。子を下へ展開し既定ラベルは自然。実用B維持。 |
| `mobile-navigation` | 維持受理 | 明るいheader/大きすぎない現在面/一列候補。補足全文を保ち、標準mobile用途のBとして維持。 |
| `pill-navigation` | 維持受理 | 現在pillの濃い文字を明るい面上で読める。狭幅popupも色の役割が保たれ、従前の対比残件は静止像で解消。 |
| `compact-navigation` | 維持受理 | 細いheaderと単列popupの密度が整う。現在地と次の行先を短く探すB用途に適合。 |
| `light-sidebar` | 維持受理 | 明色地に現在面/他候補/子面の階層が読める。過剰な影や太い接合なし。 |
| `underline-navigation` | 維持受理 | 低いheaderと下線で現在を示し、開くと一列で補足を読む。小さな実用Bとして維持。 |
| `product-dock` | 維持受理 | 実行先を短いアイコン＋名前の横dockへ。320も4件が1列で収まり、実用Bの用途が明確。 |
| `compartment-navigation` | 受理（個別の表現強度所見付き） | 現在地を右の実bayへ受け、他候補を左へ整理する。面とinkの遅れがなくなり、320の小面でも読取りを保つ。 |
| `arched-route-navigation` | 受理（個別の表現強度所見付き） | 各実行先を浅い弧の保持面に置く。現在弧の面差が核で運動は静か。厚い架空支持物には戻っていない。 |
| `vertical-register-navigation` | 受理（個別の表現強度所見付き） | 実番号と現在章の活字を拡大し他行を圧縮する。強い機構型ではなく、番号付きの静かな代表として受理。 |
| `cantoned-navigation` | 受理（個別の表現強度所見付き） | 実経路のL境界と現在面の配分が変わる。320の現在名は複数行になるが切れず、輪郭と操作の関係が残る。 |
| `sill-dock-navigation` | 受理（個別の表現強度所見付き） | V4で4枚同型カードから、連続した低い帯が現在面へ幅を渡す骨格へ改善。320は現在面を上で保持し、他候補を小さく整理。 |
| `folio-column-navigation` | 受理（個別の表現強度所見付き） | 左の実current読み窓と右の残り経路へ再構成し、Captionと同じ行拡縮を脱した。V6の320 current26pxではプロジ／ェクトの2行へ収まり、旧3分割を解消。子展開でも読取り窓と経路の分担が保たれる。 |
| `scored-route-navigation` | 受理（個別の表現強度所見付き） | 不均等な8列fragmentと各片の微漂いが、自由面のCornerとは異なる密度を作る。320は読取り優先へ再配置。 |
| `corner-flag-navigation` | 受理（個別の表現強度所見付き） | 自由な暗い面の配置と微漂い、実pressが核。Scoredと浮遊系統は共通だが面割り/密度を区別。320一列で既定名を保つ。 |
| `switchplate-navigation` | 受理（個別の表現強度所見付き） | 実jointを持つ押下面が現在キーを受ける。320の一列化で従来の3行潰れを解消。キー自体の面応答として成立。 |
| `chapter-spine-navigation` | 受理（個別の表現強度所見付き） | 実routeの高低baselineと前後面を対応させる。活字の大小/小さい段差が主の静かな表現で、強い再構成型とは区別。 |
| `station-board-navigation` | 受理（個別の表現強度所見付き） | 実駅のdotと現在読取り面が移る。Axis Railと近縁だが複数駅の反復が主。静かな案として表現強度を留保。 |
| `folded-index-navigation` | 受理（個別の表現強度所見付き） | 左の実current apertureと右候補を再配分する。Compartmentの鏡映に近い群だが、紙と開口の関係は残る。320の長い現在名も欠落なし。 |
| `stone-terrace-navigation` | 受理（個別の表現強度所見付き） | desktopは現在bandへ実幅を渡し、320は連続bandの高さへ受け渡す。途中の一時折返し後に落着き、旧巨大支持物なし。 |
| `ledger-index-navigation` | 受理（個別の表現強度所見付き） | 交互の実列と細い基準罫がcurrentを受ける。番号拡大群とは分け、静かな帳簿の代表。強い運動型とは主張しない。 |
| `letterhead-navigation` | 受理（個別の表現強度所見付き） | 活字field内で現在名が主見出しへ移る。最大640pxに収めたことで旧横空面を縮小。320でもcurrent/候補の大小関係が明確。 |
| `rail-dock-navigation` | 受理（個別の表現強度所見付き） | 連続rail上に実候補と現在面が並ぶ。Ribbon系と近縁だが閉じたカードの並列にはしていない。狭幅popupも読める。 |
| `stitched-map-navigation` | 受理（個別の表現強度所見付き） | 親子を分ける連結と現在面を保持。V3の320で非currentプロジェクト一行、currentは均衡した2行、子ラベルの孤立1字を解消。 |
| `open-bracket-navigation` | 受理（個別の表現強度所見付き） | 実currentを開いた端が保持し他候補を外へ置く。V2の320で非currentプロジェクト一行、子展開後も読取り面内へ収まる。 |
| `book-jacket-navigation` | 受理（個別の表現強度所見付き） | 章と現在地の実活字が位置を変え、旧読み窓から開く。文字scaleは使わず比率固定。大きい紙支持物の空白を除いた。 |
| `caption-rail-navigation` | 受理（個別の表現強度所見付き） | V4で非currentの縦組索引とcurrentの横組読取りへ変更しFolioとの同形を解消。V6の320子展開+2.50〜3.00秒で隣候補の補足が上へ戻り、旧stretchの大空白は解消。縦組列の長さの差は残るが文字と子経路が自然に上から読めるため局所保留を閉じる。 |
| `blueprint-dock-navigation` | 受理（個別の表現強度所見付き） | 実候補の成形面が選択で浅く応答する。V7の両幅でnative現在地変更、子展開、子への遷移後の面を確認。実リンク自身へ投影する最終CSSを採用し、縮小サイトカードの中心hit実測は主担当証拠として区別する。 |
| `ribbon-top-navigation` | 受理（個別の表現強度所見付き） | 一続きの淡い帯と現在面を受け渡す。Ribbon Header/Railと近い小型群であり、色だけを独自性の根拠にしない。 |
| `ceramic-dock-navigation` | 受理（個別の表現強度所見付き） | 柔らかい接合面とcurrentの面配分。320子展開は54/48px級の小面へ収まり、旧100px級反復の巨大化を解消。 |
| `receipt-index-navigation` | 受理（個別の表現強度所見付き） | V4で実距離に沿った4本の段階的索引へ。320は2列の番号/名前/補足の小さな階段に変わり、旧縦一列の活字拡縮から区別。 |
| `plain-workspace-navigation` | 維持受理 | 明色の簡潔headerと標準popup。読取り/実用操作のBとして過剰な造形を足さず維持。 |
| `compact-tool-navigation` | 維持受理 | 青灰の低いheaderと短い候補列。実用Bとして現在面と他候補の区別が明確。 |
| `soft-section-navigation` | 維持受理 | 柔らかな淡色面で各行先の補足を区切る。popupでも字面を隠さず、Bの親しみやすい用途を保持。 |
| `clear-line-navigation` | 維持受理 | 薄い罫線と太めの文字で区切る。通常/狭幅とも現在地の役割が分かり、Bとして維持。 |
| `warm-editorial-navigation` | 維持受理 | 暖色紙面と順序番号の実用案。狭幅headerはやや高さを使うが、文字と開閉の余白を保ち破綻はない。 |
| `ledger-table` | 受理（個別の表現強度所見付き） | 紙色/活字/罫線を主にした旧静かなA。ソート・選択・幅変更で比較軸を乱さず、過剰な動きを足さず保持する妥当性がある。 |
| `control-room-table` | 受理（個別の表現強度所見付き） | 暗い一体端末と実progressの細かい読取り。旧静かなAを保持し、通常表の比較効率を優先する代表。 |
| `folio-table` | 受理（個別の表現強度所見付き） | 左の読取りspineと実表の対置が主。数値/行を動きで隠さない。Caption Registerと近縁だが支持物の架空面はない。 |
| `optical-matrix` | 受理（個別の表現強度所見付き） | 実ソート列を縦の光学読取り面として照合する。選択行との交差が読める。Glass/Folio Register等と近い静かな列照合系。 |
| `blueprint-table` | 受理（個別の表現強度所見付き） | 実列の幅数値inputと実gripが同じ校正bayを構成。190→205等の入力と実列の変化が録画で対応し、強い実作用の核。 |
| `gallery-table` | 受理（個別の表現強度所見付き） | 実selected記録名/比較値を棚へ出し、実native解除で元の表へ戻す。見せかけの装飾棚でなく選択操作に届く。局所focus/disabledの主担当検査は別記。 |
| `transit-board` | 受理（個別の表現強度所見付き） | ソートに応じ実tupleの面が切り替わるsort flap。320の固定checkboxを維持。途中の交差/透明期間と停止後の行配列を区別。 |
| `obsidian-grid` | 受理（個別の表現強度所見付き） | 実cellへ読取り焦点が移り、選択rowと交差する。darkの文字/値は録画サンプルで読め、装飾が中央を強く分断しない。 |
| `glass-ledger` | 受理（個別の表現強度所見付き） | 実列の光の片とselected rowを照合する静かな表。Optical/Folio Register系に近く、運動の独自性は強くない。 |
| `essential-table` | 維持受理 | 低い標準header、表内の実比較、短いfooter。標準Bとして視覚的なノイズが少ない。 |
| `zebra-table` | 維持受理 | 明色の交互行が比較を助け、状態badgeの文字が前回より読める。Bの一覧用途として維持。 |
| `compact-table` | 維持受理 | 小さい行高と暗色の罫で情報密度を保つ。選択/未選択が識別できる実用B。 |
| `air-table` | 維持受理 | 白い読み面に薄い行罫。以前の薄いbadge文字は読みやすくなり、選択しても本文を保持。 |
| `outline-table` | 維持受理 | 角のある外周と列罫が比較の骨格を作る。Bの表として明確で過剰な面変化なし。 |
| `ledger-spine-table` | 受理（個別の表現強度所見付き） | 選択した実記録名が読取り主役へ伸びる。Margin/Index Drawerと近い静かな名前列群。比較軸を保持する用途の判断として受理、機構の強さは限定。 |
| `floating-row-table` | 受理（個別の表現強度所見付き） | 同じ実row IDの不透明tupleがソート位置へ移る。Datedの同じFLIP系と近いが、独立した横row片の浮きが読める。停止後の遮蔽なし。 |
| `numeric-deck-table` | 受理（個別の表現強度所見付き） | 実数値自体を大きい数値fieldへ置く。Stoneと近縁の数値重視型だが、暗い読取り槽と細い下線で区別。 |
| `column-bay-table` | 受理（個別の表現強度所見付き） | 実列ごとの独立bayと実幅数値/gripが一致して変形する。Slottedと近縁だが校正の作用が明確。 |
| `tension-grid-table` | 受理（個別の表現強度所見付き） | 実隣列へ幅を受け渡し、罫線と比較値が総幅の中で追従する。単なるscale/見せかけの列幅変更を避けた実作用型。 |
| `dated-card-table` | 受理（個別の表現強度所見付き） | 実tupleが同じIDを保って並び替わる。不透明な個別row片を使うFloatingと近い運動群だが、紫灰の時系列カード面として整う。 |
| `slotted-record-table` | 受理（個別の表現強度所見付き） | 実列片を溝へ保持する縦bay構成。Column Bayと近く、録画上の独自作用は主に面/選択差。比較軸保持の静かな表として受理、強度は限定。 |
| `stepped-header-table` | 受理（個別の表現強度所見付き） | 浅いheader段差と淡いソート列照合が主。通常表の骨格が強く、Aの機構表現は限定的。ただし読みやすい静かな表として整う。 |
| `margin-ledger-table` | 受理（個別の表現強度所見付き） | 名前列の余白と選択活字を読取りの中心にする。Ledger Spine/Index Drawerと近い静かな群であることを留保。 |
| `progress-tube-table` | 受理（個別の表現強度所見付き） | 実percentageを細い発光tubeへ読み替える。表を巨大な支持面にせず、各値と対応する小さな素材表現として成立。 |
| `row-marker-table` | 受理（個別の表現強度所見付き） | 実表示番号と実cellのreading lensが連動する。数字だけの偽ラベルを避け、焦点cellの値を読む作用が通常操作へ届く。 |
| `folio-drawer-table` | 受理（個別の表現強度所見付き） | 淡い独立列面と通常行を使う静かな格子。明確なdrawer機構より比較効率が主で、Column/Slotted系との近さ・表現強度を留保。 |
| `border-weave-table` | 受理（個別の表現強度所見付き） | 紫灰の二重罫と選択rowを静かに使う。実運動は通常表に近い。静かな罫線型として成立するが強い機構型ではない。 |
| `readable-record-table` | 維持受理 | 太めの見出しと低い罫で比較を支える。明色Bとして状態/選択面が自然。 |
| `archive-ledger-table` | 受理（個別の表現強度所見付き） | 実page番号の側索引と表の送りが対応する。狭幅でも現在ページの移動を外側で追え、架空の支持物を増やさない。 |
| `inspection-grid-table` | 受理（個別の表現強度所見付き） | 実列境界の全高gripと幅数値が本文を直接校正する。実table幅の外の余地は幅編集の余地であり、巨大な架空支持物と混同しない。 |
| `folded-register-table` | 受理（個別の表現強度所見付き） | 実sort列を先頭の比較bayへ運ぶ。header/全値が同じ差分で受け渡され、停止後のpin/checkboxと比較値が整合。中間の一時交差は残るがsettled遮蔽なし。 |
| `stone-record-table` | 受理（個別の表現強度所見付き） | 実数値と浅い石色の小さな受け面を使う。Numericと数値fieldは共通系統、白い広面と薄い量感で区別。巨大石台なし。 |
| `letterpress-data-table` | 受理（個別の表現強度所見付き） | 実列を一体の活字読取り面として焦点化する。Optical/Glass列照合系に近く、機構の強さは限定。文字の比率/比較軸は保つ。 |
| `index-drawer-table` | 受理（個別の表現強度所見付き） | 実名前列を一体の索引面にする。Margin/Ledger Spineと近い。静かな名前列重視の用途として扱い、drawerの強い操作機構とは認定しない。 |
| `rail-dataset-table` | 受理（個別の表現強度所見付き） | 実横送りrangeと実tableのscroll位置が対応する。320の39%等の位置が列窓へ届き、飾りrailではない。 |
| `stitched-register-table` | 受理（個別の表現強度所見付き） | 実隣列の受渡しに弾性面が応答する。幅/gutter/frameの補正後、320でも固定checkboxを保つ。素材面の変化と実値を対応させた。 |
| `open-sheet-table` | 受理（個別の表現強度所見付き） | 実action群のbayと読み面を分ける。1040では実操作キーが現れるが320録画の横送り位置ではbayが外にある。独自作用の確認範囲を過大にしない。 |
| `folio-register-table` | 受理（個別の表現強度所見付き） | 独立headerと淡い列面を持つ暗い静かな表。Glass/Opticalと近い通常格子群であり、固有運動が強いとは評価しない。 |
| `caption-register-table` | 受理（個別の表現強度所見付き） | 左captionと実表を対置する静かな編集型。Folio Tableに近い構成だが通常表の比較軸を保ち、面の大きさは内容高に収まる。 |
| `blueprint-register-table` | 受理（個別の表現強度所見付き） | 実位置番号とcellの読取り焦点を持つ。320の横窓端で一部列が切れる現象を数字の潰れと誤認しない。Row Markerと近縁の静かな校正型。 |
| `ribbon-register-table` | 受理（個別の表現強度所見付き） | 帯状headerと淡い縦の実列照合が主。Folio Register/Glass系と近い通常格子で、機構型の独自性は控えめ。 |
| `ceramic-register-table` | 受理（個別の表現強度所見付き） | 実容量を面積の小さい数値fieldへ連続的に表す。progress tubeとは値の読ませ方が違い、淡い釉薬の読み面内で完結。 |
| `receipt-register-table` | 受理（個別の表現強度所見付き） | 実ページ送りを右の縦railへ持つ。320は下部へ安全に戻り、既定選択帯42pxで旧80px空白を縮小。明示80px契約の検証とは区別。 |
| `plain-records-table` | 維持受理 | 紙色の実用B。短い行と明瞭な状態badge、選択面で比較できる。 |
| `compact-work-table` | 維持受理 | 青灰の小さいB表でheader/行/下部出力の階層が明確。 |
| `soft-project-table` | 維持受理 | 淡い紫のゆとりある行でプロジェクトの名称/状態を読む。Bの親しみやすさを保ち、過度な装飾なし。 |
| `clear-grid-table` | 維持受理 | 罫線が実列/実行へ一致し、太字のheaderが読みやすい。選択時も本文が消えないB。 |
| `warm-library-table` | 維持受理 | 暖色紙面と太字の名称、濃い状態badgeで一覧性を保つ。Bの図書/資料用途を維持。 |
