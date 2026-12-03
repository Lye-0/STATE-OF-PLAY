# 共有差分 独立レビュー R1

**実データhints・RTL矢印・query固定・選択面の前景同期は、sourceと今回のnative検証範囲で受理。** 全96最終統合・React/StrictMode・配布・LGC pixel一致の完了とは区別する。

固定snapshot `.test-output/cc-review/command-guards-r2-source`。3共有ファイルのSHA-256は同名JSON。操作面を変更したauthor adapterはArcのbottom-anchorだけをsnapshotへ含めた。

- command.tsは実filtered候補からcount/index/連続group件数とgroup-sizeを生成。compactは保守的な文字長閾値。context.tsはseparatorを除いた実actionのindex/countを生成する。実行/状態管理/解除処理の変更は見当たらず、内部数値からCSS hintsを作る。
- RTLは継承された:dirを用い、nonLGCのnext/backのみを鏡映する。artworkやuser contentを反転しない。
- queryはviewport anchorを持ち、Arcだけbottomへ固定する。R1ではArcの同詳細度競合で移動したため差戻し、R2のauthor側詳細度追加で解消した。
- 読字前景と読み取り面は同時に切り替え、transform/shadow/background-positionと別after光は維持する。R1に残ったicon色補間も子guardで停止した。

Chromium全48 nonLGC command×720/320pxの96条件で、2→1検索前後のinput x/yが不変。ArrowDown選択の直後/40ms/210msで、名前/説明/icon/kbd前景とbeforeの読み面（background/image/opacity/clip）が最終値と一致し、pageerror0。sourceは読字文字/hitのtransformを動かさず、背面のtransform等は比較対象から分離した。

証拠 `command-guards.json`（差戻し）と `command-guards-r2.json`（通過）。LGCは明示selector除外を確認したが、pixel一致はまだ独立再確認していない。WebKitは各再設計バッチのnative検査を行ったが、この全48guard96条件はChromiumのみ。全フレーム動画検査は行っていない。
