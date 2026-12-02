# 日時選択・ページ送りのデザイン改善

対象はLiquid Glass各2種類を除く96種類。過去の合格・操作検査だけでデザインを合格にしない。初期評価と修正後の判定は別に記録する。

## 第1バッチ

6種類のデザイン・独立レビュー・操作検査完了。結果は `batch-01.html`、独立講評とソースSHAは `reviews/batch-01.md`。前後画像は18f52827と承認ソースを同一fixture条件で撮影。ページ送りの共有修正はLiquid Glassを除くinline型のフォーカス復帰。

実施：型チェック全3種、feedback-geometry、pagination-strip、48種類pagination-focus、6種類×4形式×2構成の配布CSS・エントリ照合。配布コードの全React形式実行やZIP全展開の完走は主張しない。検査はLinux Chromium。

## 継続中

第2バッチ8種類は差戻しを反映して最終独立合格。batch-02.html、reviews/batch-02.md、64通りの配布ソース照合を記録。第3バッチ10種類も70ケースと独立デザインレビューに合格し、80通りの配布ソースとbatch-03.htmlを確認済み。以降のバッチは継続中。対象別状態はprogress.json。

全体の本番ビルド、最終配布検証、全件結果HTMLは継続中。Actions結果はpush後に追跡しない。未承認の変更を第1バッチのコミットに混ぜない。
