# ナビ refined — 静止差分レビュー

旧像の全48判定は[nav-expanded-review.md](nav-expanded-review.md)へ保存済み。本追補は新構図差分の審美・読字を確認したもので、全A受理ではない。

|ID|判定|根拠|
|---|---|---|
|`chapter-spine-navigation`|差戻し|1040通常：全リンクが右端約120pxへ寄り、850px以上の空面。root高573px。baseline構成が意図通り成立していない。|
|`letterhead-navigation`|差戻し|1040通常/展開：実リンク左180px程度の縦積み、右800px空白。inline indexが狭い縦列へ縮む。|
|`ceramic-dock-navigation`|差戻し|通常は一体帯へ改善。ただし1040展开でリンク/補足が左180px程度へ縮み、右の大空面が残る。展開時selector/サイズ競合を切り分けたい。|
|`compartment-navigation`|差戻し|右current bayと左候補の関係は明瞭。ただし320右currentが約350px空の面、左約70px列で実語/補足が細分化。構図を小幅へ適応できていない。|
|`corner-flag-navigation`|差戻し|非等幅offsetへ変更したが、320は4候補が約550pxの縦場へ散り、語間の空白が主役。実操作関係に見合わない大きい場。|
|`folded-index-navigation`|方向改善・運動待ち|左current apertureと右候補で以前の単一縦帯から別構図へ。320moreの2行折返しと大きいcurrent空面は再配分したい。|
|`open-bracket-navigation`|方向改善・小幅要調整|全幅の開口＋外の候補はBook等との区別が改善。320既定project/moreが2行、下側候補の幅配分を調整。|
|`stitched-map-navigation`|保留|1040はcurrentと非currentの2段分岐へ。320は補足を消した中央pillの縦積みとなり、実親子の分岐という核は未判別。静止だけでA受理しない。|
|`cantoned-navigation`|方向改善・運動待ち|current上段と下2候補/外moreのL状配置へ変わり、既定語の細分化も改善。動いた実currentがどの関係を作るか要確認。|
|`arched-route-navigation`|対比修正確認・運動核待ち|新currentは濃文字で明面上の可読性が改善。アーチの核の最終受理には実選択の動きも必要。|
|`rail-dock-navigation`|巨大展開解消・核待ち|展開時の空の330px縦板は解消。水平候補帯の意味/動作差は他類似案と比較して判断する。|
|`ledger-index-navigation`|重複解消・小幅要調整|概要の別再掲はなくなる。320は二列内のmore/補足の不自然な改行が残る。|
|`caption-rail-navigation`|重複解消・核待ち|現在語の別再掲は消え、読み順改善。Folioとの左右caption組版の近さは依然残る。|
|`mosaic-navigation`|強い縦割れ解消・小幅要調整|1字6段は解消。current上、次2枚へ再構成。more末尾るの折返しとcurrentの空面を調整したい。|
|`portal-header`|文字改善・核待ち|320projectが一行化し小幅読字は改善。ただし2x2カード＋clip入口で他群との差は運動実像待ち。|
|`split-gate-nav`|既存残件保持|320-expandedは前版と同一SHAでproject/補足の不自然な折返しが残る。|
|`scored-route-navigation`|改善・核待ち|外側余白は圧縮方向だが、320既定4候補の大きい上下空白は残る。幅差だけの機構を超えるか要確認。|

4種の大きい空面/狭い列を優先して修正し、候補が増えた時や実currentが変わった時も同じ関係が成立するか確認したい。構図が違うだけではAの受理とせず、自然な実操作の核を後続motionで見る。

確認範囲と全画像SHAは[nav-refined-review.json](nav-refined-review.json)。静止の接触シート中心で、新browser起動・通常motion評価はしていない。作者source変更なし。
