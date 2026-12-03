# B02 R1 独立レビュー

**3件受理・7件差戻し。** 機能と意匠は別に判定した。固定sourceと各ファイルSHAは同名JSONへ保存。

## 確認範囲

Native Chromium / Playwright WebKit 27.2（Linux）で160条件（10件×実幅360/280px×LTR/RTL×scale1/.75×2engine）。実行失敗・pageerror・ページ横はみ出し・検査対象boxのroot外脱出は0。

ウィザードは必須/emailの停止、Enter次段、次の入力へのfocus、長い4工程、完了callback1回、完了後disabled、reset、長いbeforeNextエラーとfocus復帰を確認。検索はArrowDownで無効候補を飛ばす、Enter選択callback1回と閉鎖、query submit、filterによる件数、clearとinput focus復帰、明示エラー、Escapeを確認。

通常/次/確認/エラーまたは検索展開/絞込/エラー、長文RTL狭幅、両engineのforced-colors/reduced-motion実像を比較。通常motionで操作本体のtransformはnone。React/非同期競合/配布物/実Safari/装飾motion全フレームはこのバッチ記録の範囲外。

## 差戻しの基準

全10件で旧巨大支持物の撤去と旧配色・素材からの転換は確認。ただし、実用Bの共通フォームや既存Aへ色・小ノードだけを変えて収束した案は受理しない。操作160条件の成功はこの意匠差戻しを取り消さない。Blueprint/LetterpressのRTL背面が実現在キーから離れる点も次修正で確認する。

## 各部品

| ID | 意匠判定 | 根拠 |
|---|---|---|
| clipped-page-wizard | 差戻し | 実数カウンタ＋水平目次＋下線フォームがB01 Dial Registerと近い。円を直数字へ置換した程度では別Aの骨格が弱く、現在番号と実フォームの関係から別構成へ。 |
| blueprint-stage-wizard | 差戻し | 連結した3小矩形と暗いフォームは既存blueprint-workflow/fabrication-workflowへ近い。実工程に固有の別骨格が必要。加えてRTLでは現在の外側小輪郭が物理leftに残り、実01から離れて浮く。 |
| ribbon-stage-wizard | 受理 | 通常幅では章見出し/説明と実入力が並列、狭幅では自然に縦へ続く。入力そのものの編集配置に独自性があり、旧大リボン支持物とは別構成。 |
| ceramic-stage-wizard | 差戻し | 暗紫の標準三分割進捗と下線フォーム、外端の色線であり、色と短い罫以外のA固有構成が弱い。実工程と実入力の関係から再設計。 |
| letterpress-stage-wizard | 差戻し | 淡色の標準進捗＋白い本文カードは実用Bに近い。小さな現在駒と色替え以上の構成が必要。RTLでは現在駒の背後面も実駒から離れる。 |
| card-catalog-search | 受理 | 実候補metaを左の細い索引へ置き、右の候補名/説明と同じ行で照合する。巨大引出しを廃し検索情報そのものの構成で区別できる。 |
| radar-window-search | 受理 | 実フィルタを左へ保持し、右の候補を絞り込む関係が明快。大きい計器を廃した後も検索操作と候補の非対称で独立したA。 |
| folded-query-search | 差戻し | 暗い一般的な候補行と右meta枠という構成で、閉時も普通の下線入力に留まる。metaの箱を小飾りにせず、入力条件と実候補の固有の関係へ設計を深める。 |
| stone-desk-search | 差戻し | 青い標準検索＋白い通常候補カードは既存Soft Resource Bに近い。台紙撤去・旧石色の廃止は達成したが、色を除いた構成が実用Bへ収束。 |
| letterpress-query-search | 差戻し | 斜体見出し・下線入力・細い候補罫が既存Margin/Typesetterへ近い。活字を変えるだけでなく実検索/候補の別の骨格が必要。 |

詳細SHA・実高・証拠は [batch-02-r1.json](batch-02-r1.json)。初期96件とR1履歴は上書きしていない。
