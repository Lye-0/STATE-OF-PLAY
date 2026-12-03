# B02 初回独立レビュー

デザインは2件受理、3件完成状態調整、5件構成差戻し。小型化は確認したが、Aの素材・構造が基本Bの形や小記号まで弱まる案は受理しない。

| ID | 判定 | デザイン根拠 |
| --- | --- | --- |
| editorial-spread-skeleton | 読み込み造形受理／完成状態要調整 | 左の図版と右の見出し/本文、下の三領域が編集組版の予定配置を示す。大きい空白を整理し、単純な共通hero型へ揃えない。 |
| blueprint-wire-skeleton | 読み込み造形受理／完成状態要調整 | 大きい予定領域と右の三枠が細い線で整理され、本文線の描画motionが設計の組立てに結び付く。予定領域を巨大な支持模型にしていない。 |
| folded-cover-skeleton | 差戻し | 左の二重線とhero右上の小さい三角以外は基本Bと同じhero/profile/lines型へ寄った。巨大な表紙を戻さず、実予定領域を表紙の返しがどう保持するかを構成として深めたい。 |
| stone-mosaic-skeleton | 差戻し | 中央の硬い紙色断絶は解消したが、基本Bと同じhero/profile/linesへ僅かな角形状を足す表現に弱まった。石片のまとまり・間隔・読み込み進行を予定内容の構成へ結び直したい。 |
| archive-file-skeleton | 読み込み造形受理／完成状態要調整 | 小さいフォルダー形の予定領域と右の見出し/本文が同じファイル内容を予告する。巨大な左右箱と連結背を除き、支持物より内容形を優先した。 |
| index-tab-timeline | 受理 | 実日時の索引耳が同じ記録紙へ続き、背の列が順序を保持する。大きい左右移動の札を除き、索引の役割を小さい構成へ戻した。 |
| blueprint-route-timeline | 差戻し | 一般の直線時間軸と本文の左罫へ弱まり、設計経路が実日時・記録へ接続する構造が薄い。大きいコの字空間を戻さず、小さい直角の計測/接続関係として具体化したい。 |
| loop-history-timeline | 差戻し | 左の楕円節点だけが残り、環が日時札や記録紙を保持する関係がない。基本タイムラインに小記号を足す構成から、実情報を環が留める形へ深めたい。 |
| recessed-record-timeline | 受理 | 外の浅いくぼみと内側の記録面を分離し、実日時を同じトレーへ整列した。巨大なくびれと中央断絶を除いても、保持縁と内面の関係が残る。 |
| letterpress-history-timeline | 差戻し | 日付を小さい赤い活字と下線に戻したが、実日時と本文が一つの組版を作る構造が薄い。色と字体だけでなく、字面・版の支持・時間順の組み方を小さいまま深めたい。 |

timelineは両engineの全開閉/44px/focus、長文LTR/RTL各10条件。skeletonはrows2/8×LTR/RTL各20条件、loading/slot hidden/inert/focus往復、paused、destroy、通常motion2時点・reduced/forcedを確認。Safari/iOS実機・React・配布の総合検証は含めない。

スケルトンの完成内容slotは配布markupにある同じ予定領域の作例を使い、loading:falseで実表示を確認した。利用先の別コンテンツと比率が一致するかは利用先依存。動きは薄い光/線描画で予定内容へ結び付くことを評価し、通常motionが一般の全体shimmerであるだけで個別の構造不足を補ったとは扱わない。

証拠：`.test-output/cst-review/batch02-source/`、`batch02-images/`、`batch02-{chromium,webkit}-checks/`、`batch02-{chromium,webkit}-skeletons/`。SHA・実測は [batch-02-r1.json](batch-02-r1.json)。

## 完成状態の追加所見

読み込み中の造形と、完成内容の作例を分けて評価する。skeleton5件のloading:false時、配布markupの`.sg-example-loaded`では本文pの段間が大きく、SVGがheroで切れる・SMが小さい枠で折れる箇所がある。任意の利用先内容とは別に、同梱作例として修正が必要。既定LTR・実幅280pxでも再現し、読み込み→完成の高さは次の通り。高さの変化だけを不具合とするのではなく、予定内容の形と実作例の比率・文字の形がずれることを問題とする。

| ID | loading | loaded |
| --- | ---: | ---: |
| editorial-spread-skeleton | 212.0px | 360.1px |
| blueprint-wire-skeleton | 206.0px | 395.3px |
| folded-cover-skeleton | 250.0px | 435.1px |
| stone-mosaic-skeleton | 260.0px | 433.1px |
| archive-file-skeleton | 180.0px | 337.1px |

証拠：`batch02-chromium-skeletons/*-loaded-default-ltr.png`、`batch02-chromium-loaded-dimensions.json`。Editoral/Blueprint/Archiveの読み込み造形は受理方向だが、完成状態を含む全体受理は保留する。Folded/StoneのA構成差戻しはこれとは別件。
