# 再修正の判断と構成

基準はae207313。前回の強彩度・厚い疑似素材・似たカード構図は成功と扱わない。

配色はui-design/design-taste-frontendの色の役割・面積・明度階層を中心に参照。Aの構図やmotionへpreset制約は一律適用しない。低彩度のnavy/plum/carbon、少数の温かな明色や研磨面を、実際の読みと操作の役割に合わせる。

Aの74点は造形・質感・動きを改めて点検・調整する。B22点は同じ検査を行い、健全な造形を保持。Liquid Glass4点は作者ソース対象外。

## 実操作が作る違い

- Drift Atlas：不規則な余白を持つ操作片。上下3px/約9秒の連続した浮遊と短いpress。
- Lens Rail：実分類の高さの異なる縦のrail。
- Category Shelf/Index Drawers：実分類を切り替えるnative navigation。横の棚/左のnav＋drawer列。
- Pressure Field：連続した3×2の実操作pad。
- Branch Desk：実childのpreviewと実ancestor、階層先の別読取面。
- Open Leaves：実順序から決まるfanの余白。reduced-motionでも静的な構図は保持。
- Search Ledger：その場の実メニューを絞り込む検索。
- State Lattice：左右交互の二つの流れ。
- Orbital Menu：実項目数に沿う楕円の操作面。
- Reading Spines：短いCJK実ラベルを縦組の細い読取面へ。
- Satin Light：淡い研磨光がpointerへ遅れて追従。
- Crescent Context：実操作片の余白が緩いC曲線を作る。
- 静かな端末/索引/明暗鍵/活字menuは少数の基準として保つ。

## Motion

操作の確定は即時。pressは約160〜180ms、選択面の移動は230〜280ms、研磨光は約320msで連続して追う。浮遊は3px以内の小振幅・長周期とし、文字・hitの可視性と隣接余白を確保する。再描画では実IDごとの無限CSS loop位相を引き継ぐ。キーボード操作、途中の再進入、pause、reduced-motionを実測する。
