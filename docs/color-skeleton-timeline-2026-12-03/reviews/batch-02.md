# B02 最終独立レビュー

R3とLoop保持環の追加修正を確認し、10件を最終受理する。初回の構成差戻し5件は素材と実情報の関係を深め、完成slotの問題も表示を再確認して解消した。長日時のLoopに検出した残件も追加修正後に再確認した。初回記録は [batch-02-r1.md](batch-02-r1.md) に保存している。

| ID | 最終デザイン根拠 |
| --- | --- |
| editorial-spread-skeleton | 左の図版と右の見出し/本文、下の三領域が編集組版の予定配置を示す。大きい空白を整理し、単純な共通hero型へ揃えない。 |
| blueprint-wire-skeleton | 大きい予定領域と右の三枠が細い線で整理され、本文線の描画motionが設計の組立てに結び付く。予定領域を巨大な支持模型にしていない。 |
| folded-cover-skeleton | 実際の予定図版を縦の表紙面へ載せ、返しの縁から右の本文予定へつなぐ。小さい三角だけだった構成を、内容と表紙の関係へ深めた。 |
| stone-mosaic-skeleton | 三つの不整形の媒体片と本文の予定行をモザイクとしてまとめる。中央の強い断絶や巨大な石板を戻さず、基本Bと同じhero構造から離れた。 |
| archive-file-skeleton | 小さいフォルダー形の予定領域と右の見出し/本文が同じファイル内容を予告する。巨大な左右箱と連結背を除き、支持物より内容形を優先した。 |
| index-tab-timeline | 実日時の索引耳が同じ記録紙へ続き、背の列が順序を保持する。大きい左右移動の札を除き、索引の役割を小さい構成へ戻した。 |
| blueprint-route-timeline | 細い時間軸から実日時を通り本文の接点へ分岐する。大きいコの字空間を作らず、設計経路と実記録の支持関係を具体化した。 |
| loop-history-timeline | 環が実日時を通し、同じ横の接続が記録紙へ届く。楕円節点だけの弱さを解消し、長い日時でも内容を切らない保持構造を作った。 |
| recessed-record-timeline | 外の浅いくぼみと内側の記録面を分離し、実日時を同じトレーへ整列した。巨大なくびれと中央断絶を除いても、保持縁と内面の関係が残る。 |
| letterpress-history-timeline | 日付の活字片と実本文の字面が同じ組版台へ載る。色・セリフ・下線だけでなく、時間順を支える小さい版の関係を作った。 |

## 完成作例の再確認

同梱markupの完成作例を独立fixtureで再表示した。SVGを予定領域内へ収め、SMは固定された枠で折らず、本文のmargin/行間と下部のcaption列を整理している。既定LTR・実幅280pxの比較は次の通り。読み込みと完成の高さが完全一致することを必須とはせず、予定形と実内容の比率・配置・文字形の崩れが解消したことを受理理由とする。

| ID | loading | loaded |
| --- | ---: | ---: |
| editorial-spread-skeleton | 212.0px | 229.2px |
| blueprint-wire-skeleton | 206.0px | 265.2px |
| folded-cover-skeleton | 183.0px | 208.2px |
| stone-mosaic-skeleton | 232.0px | 261.2px |
| archive-file-skeleton | 180.0px | 205.2px |

独立Chromium／Playwright WebKit 27.2（Linux）。timeline5の全3開閉/44px/focus、長い日時/見出し/本文/リンクLTR/RTL各engine10条件、開直後のbody即時表示。skeleton5のrows2/8×LTR/RTL各engine20条件、loading/slot表示・inert・focus往復、paused、destroyを通過。通常motion2時点・reduced/forced画像を確認。同梱loaded作例のLTR/RTLでSM・SVG・本文を実視。

rows8/RTL後のloaded画像には、focus往復を検証するため追加した「完成内容の操作」ボタンがある。これは検査用で、配布デザインの一部ではない。`*-loaded-default-ltr.png`は追加なしの同梱完成作例。利用先が独自contentを渡す場合の最終比率は利用先にも依存する。

証拠：`.test-output/cst-review/batch02r3-source/`、`batch02r3-images/`、`batch02r3-{chromium,webkit}-checks/`、`batch02r3-{chromium,webkit}-skeletons/`、`batch02r3-*-motion.json`、`batch02r3-chromium-loaded-dimensions.json`。最終SHAは [batch-02.json](batch-02.json)。Safari/iOS実機、実配布・React StrictModeの総合検証は本記録に含めない。

## 長日時の最終画像に残った1点

Loop Historyは通常造形を受理できるが、長日時の実文字と保持環の干渉が残る。`border-radius:50%`の輪が縦に伸びると両端で幅がすぼまり、先頭/末尾の文字が輪郭へ接触する。ページoverflow・要素boxの外れ・日時と見出しの重なりは全てpassでも、文字と装飾の見た目は別である。証拠：`batch02r3-webkit-checks/loop-history-timeline-long-rtl.png`。長い実日時でも文字周囲に一定の余白を持つ保持環へ調整後、この1点を再確認する。他9件の受理を取り消すものではない。

Loop追加修正：保持環の端を固定16pxへ変更。`.test-output/cst-review/batch02r4-{chromium,webkit}-checks/`で長日時LTR/RTL・全開閉を再確認し、先頭/末尾の文字が輪郭へ接触しないことを実視した。Loopの最終SHAは追加修正snapshotから更新し、他9件はR3のまま変更していない。上記の保留所見は検出時の履歴であり、現在は解消済み。
