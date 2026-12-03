# 8試作 R1：静止像・source独立レビュー

720/320の2sheetを全8件確認し、scene.tsと8作者CSS、共有command/contextの接続を読んだ。実動画は未確認。**この段階で8件や全96の最終受理はしない。**

| ID | 判断 | 所見と必要な次の証拠 |
|---|---|---|
|aperture-command|指定された運動の核候補 / Needs runtime|ユーザー指定の不規則な実候補の滑らかな常時浮遊＋自然なクリック応答をAtlas一件のprimaryとして評価する。静止6tileだけで不足扱いせず、追加の情報構造/新機能を必須条件にしない。連続実像の審美・自然さ・読取り・選びやすさで判定する。|
|deck-command|Concern / Needs runtime|実分類を板として扱う方向はある。ただしCREATE1件に375pxの板があり、下部空白が大きい。focusでflex1.7/rotateY0にするだけだと通常columnsの立体化。 板が選択・絞込・階層でどのように開くか。Hingeと同じperspective板focusflatを別色で量産しない。|
|piano-command|核候補 / Needs runtime|実キーの並び・押下方向が前回の行listから離れ、鍵盤の体験の核が見える。読字は縦組だが小幅でも大きい架空台座は増えていない。 連続選択/pressの連動とreadout。画像後のreadout修正をsourceで確認。small全非表示＋readout aria-hiddenによりAT説明が消える可能性は別途修正する。|
|terminal-command|静かな代表の維持方向 / Needs runtime|暗い一体端末とpromptは少数の静かな代表として保持できる。文字span化や共通到着を追加したこと自体をA根拠にはしない。 実入力/IME/選択で字間や読取りが不自然にならないか。不要に機構を増やして静けさを壊さない。|
|orbit-context|mobile差戻し / desktop Needs runtime|desktopは実対象を囲む構図へ前進。320は大きい候補7枚の一列へ戻り、高さと余白が支配。対象周囲の関係が失われる。 小幅で小さい対象核を保つ扇/弧/まとまり等へ移し、90pxカードlistへ落とさない。動きは連続像待ち。|
|hinge-context|Concern / Needs runtime|既存statebayを傾けた板にした段階で、checked/子階層のhinge機構は静止像に出ていない。Deckとの板表現の収束も懸念。 実checked/階層/戻りで保持端がどう働くか。focusでflat、pointerで±3degだけでは完成Aの十分条件にしない。|
|rail-context|mobile差戻し / 核候補|回転入力が実選択へ届く点は前進。320はheading/ESCが底の候補に重なり、label10px/kbd7pxまで縮小して円盤を維持している。 dialと候補矩形/headingの住分け。選択回転の途中も候補が交差しないか。中心currentの複製はreadoutとして役割を明示し、二つの実行先に見せない。|
|facet-context|再設計継続|通常一列menuにperspective距離・選択光・丸glyphを加えた構造。静止像では依然B的で、前回の光listから主機構の差が薄い。 光学がprimaryなら実焦点/層が候補と説明の読取りの関係そのものを変える。単なるcursor光やselected持上げを完成核にしない。|

scene.tsは実項目のbboxに基づくreflow、同じeasingの到着、pointer座標、dial/readout等の土台を提供する。共通基盤の再利用は妥当だが、同じstagger/FLIP/pointer tiltを配ることを各A固有の表現と取り違えない。各primary mechanismが開く→選ぶ/入力→child/checked→戻るへ届く連続像が次の判断根拠。

Atlas/Orbitのlinksは実controlを順に結ぶ一般経路で、親子/分類の意味関係を自動で描く実装ではない。これを空間的探索の核として説明するなら、対応する読み方・動きが必要。decorの線自体を禁止する指摘ではない。

Pianoの旧sheetにある説明位置は、後のreadout source修正を無視して未修正と断定しない。一方で現在smallが非表示、readoutがaria-hidden、scene.nameがtype時のみ補うため、意味のある説明をATへ残す接続は要確認。

証拠と作者/共有SHAはJSON、固定sourceは`.test-output/cc3/review/prototype-r1-source`。partsの修正は行っていない。

Atlas方向の訂正：追加filter/子階層の情報機構を必須とするように読める初期所見を撤回した。ユーザー指定の運動自体が核であり、その仕上がりを動画で評価する。他Aへ同じ浮遊を配ることとは区別する。
