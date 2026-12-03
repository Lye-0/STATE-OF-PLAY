# 指摘反映10種・独立snapshot再確認

現在の作者10フォルダ＋共有を283ファイルのsnapshotへ固定し、Chromium/reduced-motion: reduce、720/320pxで再撮影した。20open＋12filtered＋20submenuの52像を目視。native子項目click、query fill、close非表示の20条件を通過。pageerror/ページ横overflowは0。**通常motionの最終受理ではない。**

## 結論

静止像から新たな根本差戻しはない。Caption/WordRose/Slipcase/Blueprintは指摘した対との骨格差が明瞭になった。RailClampの中央名重なり、Ledger/Ribbonの少数面の深い余白は現在の像で解消。Atlasの非等幅/Piano黒鍵/C配置がdata-wb-indexにより実際に有効になった状態で評価する。旧index無効像での受理は引き継がない。

| ID | 観察 |
|---|---|
| aperture-command | data-wb-index適用によりPCの真の非等幅・不規則位置が見える。320の2列fallbackは読みやすい。1検索/2子は島だけへ縮む。通常motionで常時浮遊とpressの自然な切替を確認待ち。 |
| piano-command | 黒鍵が短く、白鍵との高さ差が現在有効。320も固定幅の鍵と実説明readoutが保持される。Spectrumの幅共有とは別核。現在の選択応答を最終動画で確認待ち。 |
| folded-command | 実分類を載せた広い葉が青い背から重なる。320は縦3分類へ、1検索/2子も小さい一枚の葉へ畳まれる。元の大きい空台紙ではない。開きの連続性を動画待ち。 |
| ledger-command | 1検索/2子で紙の読取り面が内容高へ縮み、r2の深い余白は解消。320の項目名/shortcut再配分も既定値を保持。通常時の微応答の上品さを最終確認待ち。 |
| caption-command | 黒い二列字波から単列の実見出しへ変更。現在候補だけ大きな見出しと補足を同じ基準線から開くためMonogramとの静止骨格差が明瞭。補足の開閉が次候補へ急に飛ばないか動画待ち。 |
| ribbon-command | 1検索/2子で深い帯を残さず、低い実分類帯へ縮む。320の通常像では右候補が横に続く。drag/keyboardのrevealと検索後にcaretが安定する動きを最終確認待ち。 |
| slipcase-context | 操作左/状態右の二列をやめ、実候補が前後へ連なる縦の焦点stackへ変更。320/2子でも読取り面を保持し、RailBraceとの近さは改善。現在面が隣面へ自然に受け渡されるか動画待ち。 |
| rail-clamp-context | data-wb-indexでC配置が有効。対象名が開いた中央の空白へ入り、ピン留め/更新通知へ重なった旧r2像は解消。320も空白が保たれる。移動中の追跡と当たり面は最終動画/主担当回帰を参照予定。 |
| bookplate-tools-context | 紙6葉から実対象を囲むWord Roseへ別骨格。各操作語・shortcutが対象の周囲に分かれ、320も既定日本語を読める。2子では単純な二領域へ畳む。過大な架空支持物ではなく対象との関係に空白を使う。語の応答と視線経路を動画待ち。 |
| blueprint-file-context | 箱を除いた実ノード3方向配置と流路へ変更。RailBrace/Slipcaseの二列カードとは別の骨格。320の標準文字とshortcutは収まり、2子も小さな二ノード面へ縮む。流路が読む順を邪魔しないか通常motionで確認待ち。 |

## 残る最終録画での重点

- Atlasの常時浮遊、press、絞込の自然な中断と復帰。
- Caption補足の開閉、Slipcase焦点面の受渡し。
- WordRoseの語と対象の視線経路、Blueprintの流路と読字の関係。
- Piano黒鍵の実押込み、RailClampの移動中の中心、Ribbon横送とcaretの安定。

## 根拠と限界

snapshotと全SHA：`.test-output/cc3/review/identity-current-source/manifest.json`。独立像：`.test-output/cc3/review-identities-current-chromium/`。比較シート：`.test-output/cc3/review/identity-current-images/`。

現在の生成markupはcommands/context双方がdata-wb-indexを実indexと同期して持つ。全作者CSSの検索で旧 `[style*=` index selector残留は見つからず、CSSOM文字列から分離する方針は妥当。全keyboard/AT/両engine検査や全状態対比数値の検査ではない。parts/共有sourceは編集していない。
