# 新作群の構図・狭幅の中間レビュー

作者撮影`commands-r2-chromium`の9件720とDrawer320、`contexts-chromium`の37件×720/320 openを独立実読。画像一覧を独自の`.test-output/cc-refinement-review/commands-r2-0.jpg`、`contexts-0..4.jpg`、`contexts-narrow-0..3.jpg`へ保存した。この記録は静止像による優先差戻しであり、全37contextのmotion・操作の最終受理ではない。sourceが作者側で更新中なので、画像時点と現sourceの一致を未確認のまま最終SHAを付けない。

配色と厚みは改善した。Orbitの紫灰tile、Railの円周、Hinge/RailBraceの左右state bayは核を残せる。一方、落ち着いた色へ揃えるだけでは、以下の集合内の重複を解消できていない。

| 対象 | 所見・必要な差 |
|---|---|
| LedgerSpur / LedgerTools | 番号・罫線・文字位置までほぼ同じ。後者の静かな帳簿listを残し、前者の骨格を離したい。 |
| Ceramic / Facet / IndexPocket / Inspection | 淡青の一列menu。分割線・小さなglyph面の差だけでは四種類のAとして弱い。 |
| Ticket / ReceiptFile / Stitched / FoldedLabel | 生成りの一列menu。Ticket等の洗練listを少数残す価値はあるが、材質罫線だけの四変種を一括受理しない。 |
| Orbit / Chamfer / Hanger / CutCorner | glyph＋kbd上・label下の二列tile family。Orbitを代表に、残りは状態・親子・shortcutの読み方から構図を離す。 |
| Fold / Groove / Slipcase | 同じplum list。footer位置や区切り以外の個性が乏しい。 |
| Rail320 | 円周は核として良いが、移動labelが三行＋矢印へ圧縮。disabled補足は小tile下へはみ出す。狭幅・長文fallbackが必要。 |
| RibbonFile320 | 三本の細いrailへ長いlabelを押し込む印象。移動label三行、disabledcopy多段。railを守るため文字を細い列へ残さない。 |
| Hinge / RailBrace320 | 底部disabledの「作成」が一文字孤立。底部だけ全幅等、余白の割当てを改善する。 |

Commands R2ではPressureの連続3×2、Drawerの実nav＋三分類drawer、Ledgerの横照合、Shelfの実navはR1より違いが明確になった。Pianoの白鍵文字も読める。一方Folded720は、左角を抑えた横長plum行として見え、交互fanの重なりや向きの違いが読めない。Cabledの既定像はchild行の短い左線だけで、普通のdark listとの差が小さい。階層像を含めて続けて判断する。

Drawer720のnav `PREFEREN/CES`、Ledger720の分類`NAVIGAT/E`・`PREFERE/NCES`は単語途中で割れる。Drawer320の横navは全文が維持されているため、desktop左列の幅配分を修正する。

上記は全件を非listにする要求ではない。Terminal、Ticket、LedgerTools等、静かなlistが最もよい案は残せる。洗練された同じ文法を多数のAへ複製することと、ライブラリに一貫性を持たせることを分けて評価する。
