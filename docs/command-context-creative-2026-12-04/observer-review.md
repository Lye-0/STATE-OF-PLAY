# Panel ResizeObserver 差分レビュー

`context.ts`のscene opt-in時だけのpanel監視をソース読取りで受理。Aのサイズ変化を禁止せず、開いているpanelの位置だけをclampする意図と整合する。最新ownerのcontext37本とcommand37本の実依存SHAを照合し、全74本で収録前後・現在の固定版が一致。独立browser再実行はしていない。

- 作成条件はmount時の`--wb-scene === 1`。提供skinのB/LGC（scene0）にはobserverを作らない。
- callbackは`isOpen && !life.dead`の時だけ`position()`を呼ぶ。closeはhide前にisOpenをfalse、destroyはcleanup前にdeadをtrueにするため、queue済callbackも閉鎖/解除後には動かない。
- lifecycle cleanupでdisconnect。focus/選択/emitは追加せず、既存のopen直後・render・window resizeの位置補正も残る。
- 現作者の明示幅ではleft/topの変更自体はサイズを変えず、maxWidth/maxHeightもviewport由来の一定値。ソース読取りで自己増殖loop要因は見つけていない。実際の通常motion中の挙動は回帰結果と区別する。

境界：既定content-box監視はtransformだけの張出しを検知するものではない。CSS opt-inをmount後に切替えてもobserver登録は追従しない。`typeof ResizeObserver` guardを確認済み。未提供環境はobserverを作らず、既存open/render/window resize補正へfallbackする。

最終録画は `motion-context-anchor-final` の37本を採用。Hinge / Slipcase / Inspection / Receiptの各clipについて、冒頭・末尾各0.8秒10fps、中央3秒8fpsの計160フレームを再読した。実openerから展開、選択、階層/復帰、閉状態までの標本で、Slipcaseの高さ変化時のviewport逸脱や位置の往復振動は見られなかった。Inspectionの横送りと通常readout、Receiptの紙面伸縮、Hingeの分割面も保持される。全37本の新録画を実時間再生したという意味ではない。

ffprobeで採用元2ファイルの実尺とwallEndを独立照合し、双方とも実尺がwallEnd以上、offset0を確認。旧Inspection solo（0.541秒補正）は採用しない。動画末尾の人工的な補填を根拠にしていない。フレーム証拠は `.test-output/cc3/review/anchor-final/`。全viewport/全位相のclamp幾何はこの標本だけでは認定しない。主担当報告のWorkbench42、dense両engine各200条件、全74配信動画の両engine再生passは独立再実行と区別する。

今回読んだSHAは [observer-review.json](observer-review.json)。
