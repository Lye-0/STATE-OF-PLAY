# 日時選択・ページ送り 最終独立レビュー

**最終判定: 96件すべて、この依頼の範囲で機能・デザインの必須差戻しなし。65件は修正後を採用、31件は元の意匠を維持する。** Liquid Glass各2件は対象外。分類はA73/B23のまま、種類の追加・削除・A/Bの付替えで問題を回避していない。

## 評価の根拠

初期の96件の閉状態と日時48件の展開画像を比較し、機能の成功とデザインの合格を別々に判定した。問題は部品IDごとに保持し、約10件のまとまりで作者の修正を独立の実表示・実入力へ戻して確認した。色・角丸・数値だけの変更を自動的な合格にせず、紙葉と背、孔と糸、台座と実紙、稼働ベイと実選択、軌道と実際の送りなどの関係が成果物に見えることを判断した。

Aは形・素材・構造・選択の関係を中心に評価し、Bは読み取り、密度、組込みやすさを評価した。Aの造形をBへ一律に持ち込まず、落ち着いたBの仕上がりを低く扱っていない。他カテゴリの成功例を写す基準にはせず、各部品の元の表現と操作目的を比較した。

| バッチ | 件数 | 最終結果 | 正式記録 |
|---|---:|---|---|
| B01 | 6 | 修正後採用・必須差戻しなし | [batch-01.md](batch-01.md) |
| B02 | 8 | 修正後採用・必須差戻しなし | [batch-02.md](batch-02.md) |
| B03 | 10 | 修正後採用・必須差戻しなし | [batch-03.md](batch-03.md) |
| B04 | 10 | 修正後採用・必須差戻しなし | [batch-04.md](batch-04.md) |
| B05 | 9 | 修正後採用・必須差戻しなし | [batch-05.md](batch-05.md) |
| B06 | 11 | 修正後採用・必須差戻しなし | [batch-06.md](batch-06.md) |
| B07 | 11 | 修正後採用・必須差戻しなし | [batch-07.md](batch-07.md) |
| 元の意匠を維持 | 31 | 共有修正後の実表示を再確認して維持 | 下表 |

## 解消を確認した代表的な問題

- 大きい縦積みのページ索引、番号列の折返しで孤立した送り、画面外へ消えた44px矢印、狭幅で楕円になった印面を解消。素材の意味を残すための再設計を経て、単なる横の箱列への収束も差戻した。
- 日付数字を装飾より優先し、不要な回転・translateを実文字やhitから背後の素材へ分離。静的な全週強調、曜日を選択状態に見せる索引、展開後に重複する大円も整理。
- RTLにだけ残った旧padding/background、台座に残った旧pseudo幅、偶数キーに残った高specificityのtransformを実画像と計算済みStyleで検出し、再確認して解消。
- inlineの再描画後focus消失、SEQの初期/外部値の欠け、scale下のTab可視、StrictMode再mountの番号DOM重複、同期/通常React commitでクリック元とURLがずれるリンクを解消。通常React・flushSync・修飾クリック・解除も区別して確認した。

## 維持31件の最終講評

初期の維持判断をそのまま流用せず、最終共有ソースで15日時・16ページを320/390pxの62組で新しく表示した。日時は閉状態と展開状態、ページは現在キー1個と窓内可視、全件の文書横overflowなしを確認し、その画像を再読した。31件はA11/B20。これらの部品ディレクトリは基準コミット18f5282754bbe55d3e5960cf150bec8b5ee9f098から変更されておらず、維持のために別の意匠を移植していない。

| 固定番号 | 部品ID | 型 | 維持する理由 | 最終実画像 |
|---:|---|---|---|---|
| 4 | folio-calendar | A | A。閉じた紙の帯から、折り目と積層を持つ展開面へつながる。紙面の静かな陰影と選択日の濃い面が成立しており、他の枠へ置き換えない。 | [390px](../evidence/maintained-folio-calendar-390-open.png) |
| 8 | botanical-calendar | A | A。葉の見出しと時/分の二列に一貫した主題があり、選択時刻の面も明瞭。時刻専用として評価し、隠れた日付グリッドを操作対象にしていない。 | [390px](../evidence/maintained-botanical-calendar-390-open.png) |
| 11 | ceramic-calendar | A | A。乳白色の釉薬の輪・入力面・青い現在日がまとまり、日付の背後を過剰に装飾していない。 | [390px](../evidence/maintained-ceramic-calendar-390-open.png) |
| 14 | essential-calendar | B | B。入力と開く操作を小さい暗色面へまとめ、展開後も日付と現在位置が素直に読める。装飾を足す理由がない。 | [390px](../evidence/maintained-essential-calendar-390-open.png) |
| 15 | soft-calendar | B | B。明色の丸い入力と連続した範囲面が対応し、範囲端点と中間を落ち着いて読める。 | [390px](../evidence/maintained-soft-calendar-390-open.png) |
| 16 | paper-calendar | B | B。生成りの小さい時刻入力と時/分の二列が汎用的。大きい読み取りと実際に選ぶ列の役割が明確。 | [390px](../evidence/maintained-paper-calendar-390-open.png) |
| 18 | slate-calendar | B | B。青灰の一体の範囲入力と、端点/中間の抑えた面が整う。過剰な枠や素材の説明がない。 | [390px](../evidence/maintained-slate-calendar-390-open.png) |
| 26 | stepped-date-calendar | A | A。開始/終了の段違い入力と展開した範囲の下辺が対応し、範囲操作に造形の意味がある。 | [390px](../evidence/maintained-stepped-date-calendar-390-open.png) |
| 28 | form-date-calendar | B | B。端正な青の入力と単純な暦で、通常のフォームへ組み込みやすい。現在日を一つの面で読める。 | [390px](../evidence/maintained-form-date-calendar-390-open.png) |
| 38 | letterpress-month | A | Aの中では静かな文字組みを中心とする。セリフの年月、細い印刷罫、選択面のまとまりを保つ。大胆さは強い造形のAより控えめだが、別素材へ寄せるより元の紙面を維持する判断。 | [390px](../evidence/maintained-letterpress-month-390-open.png) |
| 44 | plain-booking-calendar | B | B。生成りの入力と青い現在日だけで予約日を読める。読取と選択の階層が整い、不要な擬物装飾を増やさない。 | [390px](../evidence/maintained-plain-booking-calendar-390-open.png) |
| 45 | compact-schedule-calendar | B | B。小型の淡青の面で文字・月送り・現在日をまとめる。Aの大きい装置へ寄せると組込みやすさを失う。 | [390px](../evidence/maintained-compact-schedule-calendar-390-open.png) |
| 46 | soft-event-calendar | B | B。柔らかい面と落ち着いた選択色が用途に合い、情報と余白が整う。 | [390px](../evidence/maintained-soft-event-calendar-390-open.png) |
| 47 | clear-date-calendar | B | B。軽い水平線と濃い現在面で十分な階層がある。材質の追加より明快さを維持する。 | [390px](../evidence/maintained-clear-date-calendar-390-open.png) |
| 48 | warm-journal-calendar | B | B。生成りと茶の選択面が日記の用途に合う。余白・罫線・現在日の優先が落ち着いている。 | [390px](../evidence/maintained-warm-journal-calendar-390-open.png) |
| 50 | mercury-pages | A | A。左の読み取り計器と右の金属キーに異なる役割があり、物理的な構成がページ操作に結びつく。共有SEQ修正後もこの配置は保たれる。 | [390px](../evidence/maintained-mercury-pages-390.png) |
| 51 | nixie-pages | A | A。上の発光番号と下の管状キーが一つの表示装置としてまとまる。ローダー等の別カテゴリへの好評を根拠にはせず、この読み取り/操作の構造を評価。 | [390px](../evidence/maintained-nixie-pages-390.png) |
| 52 | folio-pages | A | A。現在の折り返した紙葉と見開きの構図が、ページをめくる操作に合う。共有修正後の表示でも紙と活字の関係が残る。 | [390px](../evidence/maintained-folio-pages-390.png) |
| 59 | essential-pages | B | B。必要な番号と一つの現在面を小さい枠に収める。汎用の一覧へ導入しやすい構造を維持する。 | [390px](../evidence/maintained-essential-pages-390.png) |
| 60 | soft-pages | B | B。明色の柔らかい面と現在キーに一貫性があり、Aの装置的な構造を持ち込む必要がない。 | [390px](../evidence/maintained-soft-pages-390.png) |
| 61 | outline-pages | B | B。細い外枠と現在だけの塗りで機能が読める。色と形を増やさないことが用途に合う。 | [390px](../evidence/maintained-outline-pages-390.png) |
| 73 | spaced-serif-pages | B | B。セリフの読みやすい数字、選択の上下線、余白が整う。控えめな読書用ナビとして維持。 | [390px](../evidence/maintained-spaced-serif-pages-390.png) |
| 74 | condensed-pages | B | B。前/現在/次へ情報を絞った短いバーが用途に合う。全番号を展開して大きくする理由がない。 | [390px](../evidence/maintained-condensed-pages-390.png) |
| 76 | divider-pages | B | B。区切りと現在面だけで順序を追える。普通のサイトへ組み込める密度を維持。 | [390px](../evidence/maintained-divider-pages-390.png) |
| 82 | perforated-pages | A | A。切取線と選択券に一貫性がある。狭幅では番号を規則的な二段にし、前後は別の対向操作として保つ。全種類を一列窓へ統一する判断にはしない。 | [390px](../evidence/maintained-perforated-pages-390.png) |
| 86 | coin-stack-pages | A | A。硬貨の厚みと濃い現在硬貨が番号と対応し、横の順序も読める。素材を他の成功例へ交換しない。 | [390px](../evidence/maintained-coin-stack-pages-390.png) |
| 91 | bookplate-pages | A | A。セリフの番号と現在から下がる栞が読書の構造を作る。既存の栞の意味が成立しており、別の券や索引へ寄せない。 | [390px](../evidence/maintained-bookplate-pages-390.png) |
| 92 | plain-result-pages | B | B。明快な番号キーと対になった前後操作で、検索結果等へ導入しやすい。 | [390px](../evidence/maintained-plain-result-pages-390.png) |
| 93 | compact-data-pages | B | B。淡青の小さい面へ必要な番号をまとめ、現在だけを明確に塗る。情報密度と操作の優先が整う。 | [390px](../evidence/maintained-compact-data-pages-390.png) |
| 95 | line-navigation-pages | B | B。線・数字・現在下線だけで役割が読め、最も軽い組込み先に適する。 | [390px](../evidence/maintained-line-navigation-pages-390.png) |
| 96 | warm-book-pages | B | B。セリフと生成りの紙面が調和し、読み物のページ送りとして落ち着く。追加装飾でAへ寄せない。 | [390px](../evidence/maintained-warm-book-pages-390.png) |

各31件のStyle SHA・共有ソースSHA・判断理由は [maintained-final-evidence.json](maintained-final-evidence.json)。実行記録は `.test-output/independent-review/maintained-review.mjs` / `maintained-results.json`。画像は `../evidence/maintained-*.png` に320/390pxと日時の閉/展開を保存した。

## 機能・配布・提出物の検証を分ける

独立レビューでは実Vanilla init・CSS・共有runtimeをViteで動かし、通常クリック、キーボード、端点、外部値、狭幅、RTL、forced-colors/reduced-motion、長い日本語、スクロールによる開閉を対象にした。共有SEQは実React/StrictMode・受理/拒否・リンク・scale・focus・unmountも別途検査した。各バッチに条件・限界・ソースSHAを保存している。

主担当による完了報告は次と区別して受領した。これは独立レビュー担当が同じ検査を再実行したという意味ではない。

- 最新sourceのギャラリー/詳細: 96件×2幅の192組。
- 配布: 768構成、source/text ZIP1536、28720ファイル一致。実配布4組×96件=384件を実modeに合わせ日付/時刻・ページ操作、unmount/pageerror0。
- 単体HTML: 96件・161画像のdecode、10件ページング、検索/絞込、320px、外部request0。最終build・source-manifestとの一致も主担当で確認。

時刻専用のbotanical-calendarをhiddenの日付グリッドへ操作した配布テストの停止は、実modeに合わせて検査を修正したと報告を受けた。独立側も時刻型は時/分を操作しており、非表示グリッドを成功条件にはしていない。

## 残る範囲

必須の未対応差戻しはない。美しさの判断は実ユーザーテストの実証ではなく、実際の見た目と操作を根拠にした独立レビューである。Aの中にも強い造形と静かな文字組みがあり、細部の色・余白には好みや利用先に応じた調整余地がある。prism/tide等の日時面の高さ、横番号窓のスクロールの発見性は各バッチに任意の調整として残した。実タッチ機器固有の慣性や全OSの見え方、number APIで正確に表せない40桁整数の対応までを合格と主張しない。

レビューで使ったui-evolveの既存の代表性・実状態確認の手順により、RTLや再mount等の見逃しを再検査へ戻せた。今回の数値・selector・判定は案件記録に残し、既存の汎用手順を変更する必要はないと判断した。
