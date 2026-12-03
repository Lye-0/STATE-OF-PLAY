# クリエイティブな操作部品としての設計

Aは実際の検索口、分類、候補、選択、キー操作の情報を表現の主役にする。大きな台紙・支柱を縮小しただけの見せ方や、通常カードの色違いにしない。Bは密度と読み順を優先し、Aと同じ造形を薄めて量産しない。

## 最初の再設計10点

| ID | 方向 | 主な表現の担い手 |
| --- | --- | --- |
| dispatch-command | Voltage Desk | 深い金属面と電圧色の実検索口・選択レーン |
| optical-command | Lenticular Command | 濃色フィルムの曲面と実候補を包むレンズ面 |
| folded-command | Prism Queue | 全実候補の屈折媒体と実kbdの側面 |
| stone-console-command | Satin Switchboard | 黒い実検索slotと研磨された銀の実操作面 |
| ledger-command | Column Press | 実ショートカットの太いキー列と印刷本文 |
| index-drawer-command | Slot Matrix | 実分類の独立3列キー盤（狭幅は縦のキー列） |
| rail-bank-command | Magnet Channels | 実分類の保持縁と青白い磁性面 |
| stitch-command | Orbit Keys | 実選択の円環と本文に沿う紫の曲面 |
| open-frame-command | Tangerine Console | 実操作名と実説明が噛み合う二つの読取り面 |
| bookplate-command | Cobalt Types | 実順序・操作名・件数による強い活字構成 |

## Motion timeline

choreographの役割と時系列を実装前に固定する。頻繁に使うメニュー行を順番待ちで登場させない。

| Element | Role | Starts | Duration | Motion | Relationship |
| --- | --- | --- | --- | --- | --- |
| 実面の背面・開口・縁 | Lead | openの0ms | 180〜260ms | 材料の展開、光や輪郭の露出（部品ごとに設計） | openと同時、内容は既に操作可能 |
| 選択行の背面 | Support | selectionの0ms | 140〜300ms | 面・切欠き・陰影の連続変化 | 実際の選択と同時 |
| メニューの本文・入力・キャレット・キー表示 | Static | 0ms | 0ms | 位置・可視性・クリック領域を固定 | 背面から独立 |
| 閉じる／戻る | Static | 0ms | 0ms | 常に同じ操作位置 | closeは即座に成立 |

### 動かさないものと理由

- 実候補の行：高頻度・キーボード操作を待たせず、読む位置と選ぶ位置を一致させる。
- 入力文字・キャレット：日本語入力と検索の即時性を保つ。
- 閉じる／戻る・ショートカット：反復操作の位置を記憶できるようにする。
- 件数・処理状態：演出の架空の進捗にせず、実データと実行状態に従う。

### Feel check

各意匠のopen→選択移動→検索→階層移動→閉じるを通常motionで記録・確認する。中断・連打・再進入、paused、reduced-motion切替も確認対象。静止CSSだけで動きの完成を判定しない。reduced-motionは装飾の移動を省略し、同じ情報と操作を即時表示する。

## 最終採用した全面再設計43点

| ID | 名称 | 実操作と素材の対応 |
| --- | --- | --- |
| aperture-command | Iris Command | 実際の候補数と順序で操作片を虹彩状に配置し、中央に現在の実分類を示すコマンドパレット。長文や多数項目は一覧へ、狭幅はキーの二列へ切り替わる。 |
| deck-command | Depth Stack | 実コマンドごとの傾いた背面が選択時に沈み、本当の親階層の戻りキーも別の深さへ組まれるコマンドパレット。文字と実操作位置は固定する。 |
| arc-command | Saddle Dock | 実候補の下に深い検索スロットを据え、結果を読みながら手元の入力で絞り込む銅色のコマンドパレット。実操作片の曲面と入力位置を一つのドックへ組む。 |
| spectrum-command | Spectral Gates | 実際の分類ごとに二列の屈折コマンドキーを組み、実ショートカットと候補本文が同じ光の面に浮かぶコマンドパレット。 |
| observatory-command | Marquee Actions | 実際の操作名を大きな発光活字として黒い表示窓へ刻み、補足と実ショートカットが琥珀の操作面を支えるコマンドパレット。 |
| scroll-command | Flip Plates | 実際の候補名と説明を二枚の青磁色のフラップへ載せ、選択した背面だけが開くコマンド。 |
| pressboard-command | Pressure Keys | 紫の実操作キーを厚い樹脂として成形し、選択時に背面の深さが沈むコマンド。 |
| corner-gate-command | Vector Window | 候補名を固定したまま、ショートカット側の深い青のプリズムが開く白と朱色のコマンド。 |
| monogram-command | Type Slugs | 実際のコマンド名の頭文字を活字として組み、黒い読字面と銀色の打刻面で選択を伝えるコマンド。 |
| bay-window-command | Glazed Ribs | 琥珀と青緑の施釉面で実際の候補を組み、選択した候補の背面が波打つように面を返すコマンド。 |
| oblique-action-command | Oblique Stages | 実際の候補を斜めに切り出した紫とレモン色の舞台へ載せ、選択に合わせて背面の角度が反転するコマンド。 |
| cabled-command | Forked Actions | 実際に子階層を持つ候補だけを分岐した緑の面にし、末端の実行キーを青い面に分けるコマンド。 |
| dispatch-command | Voltage Desk | 深い青の金属面に実際の検索口と分類を刻み、選択した操作の背面だけに電圧色の境界が走るコマンドパレット。 |
| optical-command | Lenticular Command | 橙と菫のフィルムで実検索と候補を包み、現在の選択面にレンズの光が滑るコマンドパレット。 |
| folded-command | Prism Queue | 青い屈折面へ実際の候補とキーを刻み、選択した面にオパールの光が広がるコマンドパレット。 |
| stone-console-command | Satin Switchboard | 黒い検索スロットと銀色の実コマンド面を研磨された操作キーとして組み、選択した面だけを青黒いくぼみに切り替えるコマンドパレット。 |
| ledger-command | Column Press | 紫の本文と酸味のある黄のキー列を組み、実ショートカットの位置と選択する操作を太い印刷面で照合するコマンドパレット。 |
| index-drawer-command | Slot Matrix | 実際の分類ごとにコマンドキーを縦に束ね、三つの操作列を一つの赤いキー盤で照合するコマンドパレット。 |
| rail-bank-command | Magnet Channels | 群ごとの青白い操作面を磁性の短い縁へ留め、選択した候補と検索口に同じ冷光が通るコマンドパレット。 |
| stitch-command | Orbit Keys | 紫の曲面へ実操作の節点を置き、選択された候補の円環と光だけが本文の周囲へ広がるコマンドパレット。 |
| open-frame-command | Tangerine Console | 実際の操作名とその説明を二つの噛み合う面へ置き、橙の筐体と濃紺の操作片で選ぶコマンドパレット。 |
| bookplate-command | Cobalt Types | 実際のコマンド順・操作名・説明・件数を青い活字ポスターとして組み、選択された一行だけを白い印刷面へ反転するコマンドパレット。 |
| caption-command | Relay Blocks | 実分類に含まれる候補数に応じて一枚の接合面を1・2・3の操作片へ分け、検索と実キーを同じ銅色の複合面で照合するコマンドパレット。 |
| blueprint-command | Porcelain Channels | 黒い検索口と白磁の実操作面を一体の溝として成形し、選択した候補へ鮮やかな朱のくぼみが現れるコマンドパレット。 |
| ribbon-command | Signal Fold | 実候補の一つ一つを交互に噛み合う信号片へ組み、分類と実ショートカットの側面が橙と青で立ち上がるコマンドパレット。 |
| ceramic-command | Lacquer Command | 深紅の実コマンド面と金色の実キー表示を漆の操作片へ組み、現在の選択にだけ滑らかな縁の光が通るコマンドパレット。 |
| receipt-command | Carbon Link | 実キーの列と候補本文を黒い複合面でつなぎ、選択された操作のインク面だけが橙の光を返すコマンドパレット。 |
| hinge-context | State Rack | 実actionの銀色キーとcheckboxの保持スロットを分け、対象の状態と実行する操作を一つの小さなラックで照合するメニュー。 |
| orbit-context | Halo Menu | 実際のaction数と順序で操作片を円環へ置き、中央に実対象を示すメニュー。長文・分類付き・多数項目は読める一覧へ、短い画面は小さいキー列へ切り替わる。 |
| slip-context | Contrast Tabs | 実actionと状態群を黒と橙の操作タブへ組み、文字・実shortcut・checkedの印が一つの強い小さな面で読めるメニュー。 |
| rail-context | Citrus Junction | 実際に子階層を持つ操作だけを横断するゲートへ、末端の実行を二列の黒い活字キーへ組む柑橘色のメニュー。 |
| fold-context | Ultraviolet Slats | 実glyphの金色キーと、実操作名を載せた紫の読む羽根を対向させる。大型紙模型を離れ、操作そのものが一組の立体を作るメニュー。 |
| petal-context | Bloom Switches | 操作は細い葉型のキー、状態切替は対の丸い操作面として咲く、深い緑と珊瑚色のメニュー。 |
| facet-context | Chrome Selection | 実際の操作片を小さなクロムの稜面で構成し、選択した読字面だけを朱色へ切り替えるメニュー。 |
| petrol-label-context | Shortcut Louvers | 実際のshortcutを左側の大きなルーバー面へ、実行名を右へ分け、選択で銀色の背面を返すメニュー。 |
| cut-corner-context | Cherry Tiles | 実際の操作を二列のチェリー色の成形キーに組み、選択したキーの背面だけが押し込まれるメニュー。 |
| crosshair-action-context | Editorial Spread | 実操作名と実shortcutを編集された二列の活字領域として組み、実子階層だけが二列をまたぐ青い見開きになるメニュー。 |
| rail-brace-context | Gasket Split | 実行群と実状態の切替群を隣り合う成形溝へ分け、実状態の保持面を縦の二つのキーとして照合するメニュー。長文は完全な横列へ戻す。 |
| file-jacket-context | Jade Junction | 実対象を翡翠色の小さな接合面へ置き、実分類が分岐する仕分け面と一体に扱うメニュー。 |
| folding-dossier-context | Cobalt Sleeve | 実対象名と操作キーを一つのコバルトの差し口へ組み、現在の実メニューが折面から現れる構成。 |
| stitched-file-context | Mulberry Binding | 大きな紙模型をなくし、実文書名と操作キーを桑の実色の小さな綴じ口へ揃えるメニュー。 |
| bookplate-tools-context | Amber Comb | 実対象を琥珀色の操作口へ収め、実分類だけが分かれた一体の選別面へつなぐメニュー。 |
| blueprint-file-context | Glacier Cantilever | 対象の操作口を氷青色の小さな成形面へ置き換え、実対象名と実分類の片持ち面をつなぐメニュー。 |
