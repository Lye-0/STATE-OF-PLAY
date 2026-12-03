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
| 選択行の背面 | Support | selectionの0ms | 140〜220ms | 面・切欠き・陰影の連続変化 | 実際の選択と同時 |
| メニューの本文・入力・キャレット・キー表示 | Static | 0ms | 0ms | 位置・可視性・クリック領域を固定 | 背面から独立 |
| 閉じる／戻る | Static | 0ms | 0ms | 常に同じ操作位置 | closeは即座に成立 |

### 動かさないものと理由

- 実候補の行：高頻度・キーボード操作を待たせず、読む位置と選ぶ位置を一致させる。
- 入力文字・キャレット：日本語入力と検索の即時性を保つ。
- 閉じる／戻る・ショートカット：反復操作の位置を記憶できるようにする。
- 件数・処理状態：演出の架空の進捗にせず、実データと実行状態に従う。

### Feel check

各意匠のopen→選択移動→検索→階層移動→閉じるを通常motionで記録・確認する。中断・連打・再進入、paused、reduced-motion切替も確認対象。静止CSSだけで動きの完成を判定しない。reduced-motionは装飾の移動を省略し、同じ情報と操作を即時表示する。
