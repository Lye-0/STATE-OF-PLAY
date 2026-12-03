# Batch 02：最終独立レビュー

10件のデザインを承認する。追加5件は小さい素材構造を、旧5件は経路の性格と可読性を保持した。初回の単純slash列への収束を差戻し、以下の構成を受理した。

| 対象 | デザイン判断 |
| --- | --- |
| caption-route-trail | 親のcaption行と低い現在地面を小さい脚注紙へまとめ、紙尾も外縁へ留めた。巨大な説明カードを廃した。 |
| station-label-trail | 各駅札が短い支柱で同じ案内線へ支持される。濃い現在地と祖先が小さい経路として読める。 |
| looped-route-trail | 祖先を保持する環が隣の環とつながるchainになった。単なる丸い区切り記号から改善した。 |
| recessed-route-trail | 側端の浅い斜面と現在地の保持縁が小さい溝を作る。巨大な左右壁や文字面の中央切断はない。 |
| letterpress-trail | 活字の小片が同じ組版台に並び、終端の字面を区別する。大きい紙面と別段見出しを廃した。 |
| copper-trail | 点格子や強いT字光を整理し、銅の低い横経路と現在地を優先する。 |
| botanical-trail | 細い蔓と葉を実階層へ接続した縦経路を保ち、過剰な余白を減らした。RTLでも蔓と葉が文字側へ対応する。 |
| obsidian-trail | 大きい二段の札と文字を、小さい暗い切断面の経路へ変えた。現在地と祖先を同じ順で読める。 |
| branch-trail | 細い樹状経路という用途を維持し、幹/枝/現在地端をRTLにも対応させた。大きい独立カード列にしていない。 |
| slope-trail | 四枚の全幅段を横へ連続する低い段の経路にした。起伏の個性は残し縦の大面を廃した。 |

機能はChromiumとPlaywright WebKit 27.2（Linux）の独立fixtureで、360/280px通常・menu展開、長い日本語祖先と改行なし英数字現在地×LTR/RTLを確認した。各engine20長文条件で横overflowなし、menuがviewport内、Escape後focus復帰を通過。全省略buttonは40×40px以上。代表的なforced-colors表示も確認した。

Botanical/Obsidianは後勝ちの40px指定が元の高詳細度32/36px指定に負ける問題を差戻し、元の宣言を修正した版で実寸を再確認した。BranchとBotanicalは幹/蔓/葉と実ラベルがRTL側で接続することを実画像で確認した。WayfindingのRTL計測はBotanicalの縦経路にのみ反映し、水平経路の既存計測やLiquid Glassへ適用していない。

独立証拠は `.test-output/crumb-tags-review/batch2new-images/` / `batch2new-webkit-images/`、旧群は `legacy2-images/` と最終変更5件の `legacy3-images/` / `legacy3-webkit-images/`。寸法と操作結果は各checks JSON。CSS/説明・関係する共有source SHA-256は [batch-02.json](batch-02.json) に記録した。Safari/iOS実機とは区別する。全配布/Reactの総合検証は主担当の記録と共有runtimeレビューへ分離する。
