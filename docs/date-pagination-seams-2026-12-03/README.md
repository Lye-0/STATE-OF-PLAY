# 中央の線・継ぎ目の再点検

[画像付き全件報告](report.html)は約1.3MBの単体HTML。全96件を固定番号・ID・名称で検索でき、10件ずつ表示する。前後画像と維持した表示の合計116枚を埋め込んでいる。

## 今回の基準と範囲

ユーザーのFolio Calendar画像を起点に、機能とは別に、読み取り面を強い装飾線・急な明暗差で不自然に分断する表現を再点検した。グラデーションは問題ないという指定を優先した。紙の折り目や石の段差と説明できるだけでは合格にしない。素材の個性、選択状態、時と分、カウンターと操作列など意味のある区切りは保持する。

日時選択48種類・ページ送り48種類の計96種類を確認。Liquid Glass各2種類は引き続き対象外。今回の比較baselineは前回の完了コミット `2244ed1e`。過去の検査資料は当時の状態の記録として書き換えていない。

## 修正内容

強い分断を確認した9種類は、Folio Calendar / Ceramic Calendar / Prism Calendar / Obsidian Calendar / Instrument Date / Stone Grid Calendar / Folio Pages / Copper Pages / Prism Pages。

- Folio両種：左右の紙面の接合色を一致させ、狭い内側影を除去。広い穏やかな紙の陰影と、紙面が開く動き・積層は残した。
- CONTINUUMの日時パネル：中央で突然始まる右半面の陰影を、透明から連続して変わる淡い陰影へ。Ceramic等で目立つ半面の分断を解消。
- Copper Pages：横幅38%で切れる銅色の面を、全幅に続く反射へ。
- Prism両種：読み取り面を横切る硬い斜面を淡い斜光へ。見出しの結晶群・選択キーの形は残した。
- Obsidian Calendar：閉入力の色が30〜31%で切り替わる斜めの境界も、広い連続した金属光へ。
- Stone Grid Calendar：平日・週末の石面が重なる太い縦帯を除去。近い色と間隔で二群の関係を保った。
- Instrument Date：数字を貫く不透明な縦軸を淡い反射へ。機構を表す月見出しと左右の操作部は残した。

共有レイヤーの適用先を含む18種類（日時15・ページ送り3）に修正を反映し、78種類の表示を維持した。18種類すべてが目立つ問題だったという件数ではない。具体的な変更は `change-notes.json`、対象別状態は `scope.json`、独立判定は `audit.json` と `review.md`。

## 検査と記録

- 全96種類を320/390pxで閉状態・日時の展開状態まで再撮影。各幅で閉96＋展開48、前後それぞれ288画像。横overflow、展開パネルの左右境界、現在ページが一つであることも確認。
- 共有CSSに依存する25種類をギャラリー・詳細でも1440/390pxで操作。
- 25種類×4形式×2構成の200ソース構成を照合。通常/テキストZIP400個を生成・展開し、8880ファイルの内容一致を確認。
- 実配布のブラウザ実行はJS portable / TS original / TSX portable / JSX originalの4組×25種類、100件。実際のmodeに合わせ日付・時刻・ページを操作し、解除とpageerrorなしを確認。
- 既存の関連検査：CONTINUUM 10項目、SEQUENCE 10項目。独立デザインレビューでは通常motion/reduced-motionも確認。
- `verification.json` と各結果JSONに検査の範囲、`source-manifest.json` に最終ソースSHAを記録。

報告の比較画像は同一fixture・390×1000px・既定値・同じ開閉状態。空の下余白だけを同じ寸法で除き、WebPへ圧縮して埋め込んだ。原画像は `evidence/` に保存（Git管理外）。HTMLは画像込みでGit管理する。

検証環境はLinux Chromium。Safari/Firefox、他OS、実タッチ端末、全体npm run verifyは未検証。全8配布組はソース/ZIPを照合し、ブラウザ実行は上記4組。push後のActionsは追跡しない。

今回のユーザーの基準を `docs/UI-DIRECTION.md` にも追加した。
