# CC3 r2全74件・審美残件の集約

r2録画のA74件を確認した。先行15件は1fps、残り59件は各clipの20/34/48/62/76/90%の6時点を順に目視。比較対象8件は+1〜4秒を8fpsで追加確認した。**全fpsを実時間再生した保証ではなく、最終受理でもない。** B22は先の全96静止レビューを参照。

## 修正・再検討を優先する主な残件

1. **ledger-command, ribbon-command** — Ledgerの2子/1検索は小さい実文字が大きな紙面の上端に残る。Ribbonの2子は三段帯が一枚の深いplum面へ変わり、候補は上端だけになる。 各核は維持し、少数候補の読取り面の深さを実内容へ追従させる。
2. **rail-clamp-context** — 720録画clip+2.07sでProject notes対象名が2行目のピン留め/更新通知の実キー上を横切る。 C配置のfallbackでも中央の空セルを確保するか、対象名を通常見出しへ戻す。Cの方向自体は維持。
3. **monogram-command, caption-command** — 黒い二列の実操作語/補足/shortcutと、選択時の小角度・小さい字波が近い。8fps選択前後の各24フレームでも別の主役の体験には見えにくい。 一方を代表として残し、他方は語全体の組上げや補足の読み順等、実内容の主な振る舞いを深める。字波の振幅を増やすだけにはしない。
4. **folded-label-context, bookplate-tools-context** — 紙葉の左支点Y回転から選択flatへ変わる核が共通。番号/色/列数の差が大きく、実選択推移を8fpsで見ても主役の運動差は薄い。 両方の情報構造を別にする義務ではなく、片側で紙葉を扱う体験を別の主役の動きにする。
5. **rail-brace-context, slipcase-context, blueprint-file-context** — 操作左3項目/状態右の同じ二列。選択は浅い面回転からflatへ、祖先表示と線は階層で有用だが通常の選択体験は近い。 3件全廃ではなく代表を保持し、他側の実操作面の主役の振る舞いを深める。全件別DOMや新機能追加は要求しない。

## 改善を確認した範囲

Deck/Arc/Observatoryは最新corrected画像の720/320 filtered/submenu計12像を確認した。Deckの翼とArcのstageは少数時に畳まれ、Observatoryの1検索選択面は補足を同じ面へ受け止めている。旧録画の当該所見は修正済みとして分離する。通常motionの最終再録は待ち。

Inspectionの横送りはFacetの二列曲面との差を作る。CeramicFileの丸い交互片はPetalの扇面から離れた。Railの2子は小さい面へ畳まれる。Piano固定幅押込み/Spectrum幅共有、Atlas浮遊/Arc支点/Pressure高さ受渡しは別の核として見える。同じgridやlistという理由だけで追加差戻しはしない。

## 証拠と限界

全IDの元clip時刻・抽出像・sourceBefore/AfterはJSON。証拠は `.test-output/cc3/review/motion-r2-rest/`、局所8fps比較は `motion-r2-detail/`、修正3件静止像は `corrected-first/`。

r2記録中に変更がある5ファイル：
- `src/parts/commands/deck-command/styles.css`
- `src/parts/commands/arc-command/styles.css`
- `src/parts/commands/observatory-command/styles.css`
- `src/parts/contextmenus/facet-context/styles.css`
- `src/shared/workbench/scene.ts`

Cradle/BayWindow/Inspectionのdrag後Branch pointer missedは既知修正前であり、新しい差戻しとして数えない。sourceの同時性が確定した最終再録を受理根拠とする。色は目視の所見で、全状態コントラストの数値検査とはしない。実装編集はしていない。
