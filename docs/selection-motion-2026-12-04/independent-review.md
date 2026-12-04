# 選択応答・開閉負荷の独立レビュー

2026-12-04。対象は commands/contextmenus/navigation 各48、計144（A109/B35）。Liquid Glass各2、計6は意匠除外。実装は変更していない。

今回の既定表示・現在地明瞭性について、補完後に追加の修正必須箇所は認めなかった。これは全Aの創造性・全操作・全フレーム平滑性を一括合格とする判断ではない。

## 実際に確認した範囲

- `.test-output/selection-motion/after-chromium-final` の144×1040/390、288既定画像を全点読取り。全体比較はコンタクト、疑義と補完は原寸で確認。
- Aナビ35×2幅の実Projectsクリック後100ms/約550ms、計140画像を全点比較。上記と合わせ採用画像428。
- Receiptは `after-chromium-receipt-final`、Vertical Registerは `after-chromium-register-final` の各6画像へ差替え。旧像の問題を消した扱いにはせず下記へ記録した。
- root撮影の `audit.ts` と288条件のopening samplesを独立集計。初回から約650msまでauto/scroll軸のoverflow有無を追った。今回、途中でtrueになり停止後falseへ戻る軸フラグは0。これはOS常時スクロールバーの描画全フレームを直接検査した数ではない。
- scene.ts、collection-motion.ts、関連作者CSSを読取り。Atlasの小fixture性能切分けは別途 `atlas-probe/review.md` に保存。

**今回独立では未検証**：全動画の連続再生、全フレームの滑らかさ、WebKit/Safari実機、任意長文/RTL/階層/全状態、全状態コントラスト比、配布。主担当の機能検査件数は独立確認件数へ加算していない。停止したbaseline静止像を通常motionの成功根拠にも用いていない。

## 具体的な指摘と補完判断

| 対象 | 独立所見 | 最終判断 |
|---|---|---|
| Receipt Index | 旧最終像は7pxの紙送りだけで現在Projectsが他候補と区別しづらかった。 | 補完後は実番号02だけの小さいink面へ反転。2幅で現在地と日本語の収まりを確認、留保解消。 |
| Vertical Register | 旧像は実番号の6px送りと微妙な色差のみ。静かな代表でも現在地を読み取るには弱かった。 | 補完後は番号に短い側罫と太字が追従。Receiptの小箱と異なる番号索引の語彙を保ち、2幅で留保解消。 |
| Cantoned / Mosaic | 100msで選択面が旧面の文字の一部を覆う。 | 原寸では不透明なProjects面の字は明瞭。透過で文字が混ざる状態ではなく自然な遮蔽。停止後の候補分離も正常。動きを消す修正は不要。 |
| Observatory | 読取り窓430pxに実内容575px。1040/390とも初回・停止後で同じ縦overflow。 | 必要なスクロール。maskで消してはならない。 |
| Deck | 1040は窓440/実内容440。390は430/636で下の実候補が続く。 | 1040は不要バーなし、390は必要なスクロール。 |
| Folio / Folded | 大きい現在の読取り面＋右候補という近い骨格。選択回復は確認できるが広い空面は残る。 | 今回の現在地修正は妥当。独創性十分と一括承認せず、静かな近縁案として審美留保。 |

今回の288既定像には、追加の文字切断・孤立1字・停止後の面重なりを認めなかった。選択のないAコマンド/メニューについては、既定像を見た範囲の判断であり、各作者の全状態の自然さまで保証しない。

## Aナビ35の選択表現

全作者で実Projectsの100ms/停止後を比較した。表現の強さと不具合を分けて記す。

| ID | 2幅の所見 |
|---|---|
| arc-dock | 実現在キーの持上がりと面。小さい応答だが読みは保つ。 |
| paper-index-nav | 紙の現在行の色面が移る静かな索引。 |
| axis-rail-nav | 側軸と現在行の点/面が一致。 |
| portal-header | 展開内の現在面は明瞭。保存像だけで開閉速度は断定しない。 |
| ribbon-header | 実現在帯の反転を維持。狭幅は縦の帯へ。 |
| orbital-dock | 100msと停止後で円周上の受渡しが分かる。独自な位置関係は残る。 |
| split-gate-nav | 現在リンクの短い上罫が追従。大面の拡縮を要しない。 |
| contour-navigation | 曲面の現在面を実リンクへ。字の混ざりなし。 |
| mosaic-navigation | 大きい実現在片へ入替え。遮蔽は上記の範囲で妥当。 |
| terminal-routes | 接頭記号と現在行面の組合せ。静かなコード索引を保つ。 |
| glass-horizon-nav | 読取り面の上端/高さを実現在へ。狭幅でも現在行を区別。 |
| compartment-navigation | 現在bayへ実Projectsが入り、旧Overviewは候補側へ。 |
| arched-route-navigation | アーチの現在面へ淡い色と縁。既定字は収まる。 |
| vertical-register-navigation | 補完後の実番号側罫/太字で現在を保持。 |
| cantoned-navigation | L字の大きい現在面へ入替え。opaqueな面として追える。 |
| sill-dock-navigation | 濃い現在の床面を実リンクへ。静止の対比も明瞭。 |
| folio-column-navigation | 実現在が大きい左読取り欄へ。Foldedとの近縁性は留保。 |
| scored-route-navigation | 不均等な断片の構図を保ち、現在面だけ明確。 |
| corner-flag-navigation | 広幅の非対称面を維持。狭幅は行に寄り表現強度が下がるが破綻ではない。 |
| switchplate-navigation | joint/押下面の小さい差。狭幅では静かなキー列として読む。 |
| chapter-spine-navigation | 高低と実現在下罫。狭幅は簡素な章行へ落ちる。 |
| station-board-navigation | 側の駅点と実現在行が一致。 |
| folded-index-navigation | 実現在の開き面を入替え。Folioとの近縁性・空面を留保。 |
| stone-terrace-navigation | 広幅は現在面の幅受渡し、狭幅は高さを持つ現在帯。 |
| ledger-index-navigation | 交互欄の罫が実現在へ。補足の改行も文として読める。 |
| letterhead-navigation | 実現在が活字fieldへ。既定Projectsの語幅を保持。 |
| rail-dock-navigation | 上端と持上がる現在面。狭幅でも現在を区別。 |
| stitched-map-navigation | 有機的な親子面を保ち、実現在の色面へ。既定孤立1字なし。 |
| open-bracket-navigation | 開いた保持端が実現在を受ける。狭幅の語幅も保持。 |
| book-jacket-navigation | 固定Overviewでなく実Projectsが見出しへ。文字比率を保つ。 |
| caption-rail-navigation | 実現在の横書き読み面と周囲の縦索引。小幅でも役割が分かれる。 |
| blueprint-dock-navigation | 実現在の投影面の差を保持。保存像だけで全hit契約は断定しない。 |
| ribbon-top-navigation | 階段帯の実現在が反転。隣帯の語も読める。 |
| ceramic-dock-navigation | 薄い接合面を保持。色差は控えめで、強い機械的応答とは別の方向。 |
| receipt-index-navigation | 紙送り＋実番号ink面へ補完。現在地は静止でも明瞭。 |

Aが一律のpulse/共通markerへ置換されてはいない。一方、多くの狭幅fallbackは静かな行構成であり、今回の選択明瞭性の改善をそのまま全35件のcreative核成立へ読み替えない。

## ソース・性能所見

同一IDのhover省略とRAF集約、SVGの自己増幅を避けたresting extent、選択先だけへの局所pointer変数、実layoutに収まる軸だけのarrival maskは、調査した重複計測/一時overflowの原因に対応する。必要な縦スクロールも上記2作者では保持された。

Atlasの元CSS ambientは小fixtureのidleでもstyle再計算が反復し、Layoutは0だった。WAAPIへ浮遊を維持した比較でidleのstyle回数が減った（数値/条件はprobe別紙）。現在の実装は8秒/±2px、区間easingをkeyframe側へ置き、ノード別Mapでpause/visibility/reduced/destroyを扱う。動きを全停止して軽くした対応ではない。今回最終媒体全件についてCPU/GPU負荷や全端末のフレームレートを再測定した主張はしない。

## 証拠の固定

- `final/visual-audit.json`：全288条件のID・幅・採用画像、**428画像すべてのSHA256**、opening集計、未検証範囲。
- `final/source-at-start.json` / `final/source-final.json`：144作者のmeta/styles/markup/initとworkbench直下16ファイル、**592ファイル**のSHA256。これは全持出し形式の推移的依存グラフではない。
- 開始後の変更はReceipt styles、Vertical Register styles/metaの3ファイル。これらは補完画像を採用。他589ファイルは開始時から一致。
- 共有scene `1c257da08606…`、collection-motion `d21b71a815ea…`、base `4b76e2d3f416…`。完全SHAはsource-final.json参照。

過去のレビュー資料は変更していない。今回の結論は上記保存像・ソース読取りの範囲に限定する。
