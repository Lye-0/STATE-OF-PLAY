# 共有処理・共通CSSの最終独立レビュー

承認する。generic／Sequenceのタグ初期化時に、所有する内部タグコンテナを空にしてから新しいMapを作る処理は、destroy後に残るDOMを新controllerが継いで4→8件へ重複させる原因に対応している。通常syncでは消去せず、キー付き要素と入力フォーカスを保つ。新しいtimer/listenerは加えていない。

独立した `shared-remount.browser.ts` でgeneric／SequenceのReact StrictMode・同じhostへの反復mount、native FormData、選択、削除、別instanceとの分離、unmountを確認した。作者テストに加え、選択callbackが1回・削除後計2回、選択前inputが接続されたままというassertを追加して通過した。証拠：`.test-output/crumb-tags-review/shared-remount.log`。修正前8!=4の再現ログと修正後の作者検査も対応する。

共通CSSの40×40px省略操作域と、長文ラベル・件数の収縮／折返しを受理する。genericタグの収縮は`.lgc-root`とSequenceを除外し、パンくずの共通操作域もLiquid Glassを除外する。BotanicalのRTL経路は実ラベル右端を計測し曲線制御点を鏡映する。LTRの経路と別の意匠を流用していない。

Liquid Glassの個別ソース・デザインは対象外。通常初期表示4件×2幅の8画像が完全一致したという作者検証を確認した。ただし2タグはgeneric runtimeを使用するため、初期化時の内部DOM所有整理は適用される。「共有runtimeまで完全不変」とは扱わない。

`crumb-tags.test.ts`はカンマ区切り各selector armのコンポーネント内スコープを検査し、prefix漏れを検知する。`crumb-tags.browser.ts`は長文LTR/RTL、menu境界、操作域、選択・制御値・reset等を実ブラウザで検査する。`tag-remount.browser.ts`は今回再現したStrictMode重複を防ぐ。検査目的は異なり、単にCSS宣言を写すテストではない。作者最終検査の全96件×Chromium/WebKit・配布384実行・1536ZIP・gallery/detail192ペア通過を補完根拠とする。全体npm testの未完走を成功とは記録しない。

最終SHAは [shared-source-sha.json](shared-source-sha.json)。ブラウザはPlaywright WebKit 27.2（Linux）であり、Safari/iOS実機ではない。
