# サイト本体のレスポンシブ修正

[前後画像付き報告](report.html)は約0.5MBの単体HTML。15画像を埋め込んでいる。比較baselineは `3b769128`。

## 問題と修正

- カテゴリ欄：761〜1050pxで、既存の折返し指定・タブのwidth100%・後続flex:1のbasis0%・選択欄のflex-growが競合。選択欄が過半幅を占有し、タブを同じ行へ押し込んでいた。1050px以下を一列のgridへ切り替え、選択欄最大420px、タブは次行の横スクロール窓とした。
- 見出し：横並びの説明と大きい固定見出しが競合する幅を避け、900px以下で上下に配置。画面幅に応じる文字サイズと自然な折返しを使う。狭幅で隠していた説明と案内リンクを再配置し、読む順序を保った。補助の所蔵数は従来どおり600px以下で非表示。
- Safari向け：htmlの`-webkit-text-size-adjust`/`text-size-adjust`を100%に揃え、OSの自動文字補正によるレイアウト変化へ備えた。ユーザーzoomを制限するviewport設定は追加していない。Linux WebKitはiOSの文字自動拡大そのものを実装・再現する環境ではないため、実機の挙動まで確認済みとは扱わない。
- 記号：Unicodeの✳が色付き絵文字へfallbackするため、サイトのアスタリスクをinline SVGへ。サイトのcounterpartとして配布するHero Asteriskも同じpath・色・回転時間へ同期した。
- 詳細：320/390pxでエディタ操作列が横切れしていた。行を分け、固定heightをautoへ変更し、内容の高さを確保。900px以下のdialog幅も100vwから100%へ変更し、予約gutterの下へ右端操作が隠れる描画を解消した。
- 現在カテゴリ：ドロップダウンから遠いカテゴリを選ぶと現在タブが窓外へ残ったため、タブ列内だけを必要量スクロールして見える位置へ移す。ページやfocusは動かさない。カテゴリ選択→タブのDOM順と視覚順も統一した。

ユーザーのSafari実機画像と同じヒーロー左右切れは、Linuxのbaselineで完全には再現していない。確認できたカテゴリ欄・記号・詳細操作の問題と、幅/文字拡大への備えを区別している。カード個別意匠の再設計やLiquid Glass作者ファイルの変更は行っていない。

## 確認

- Chromium 156とPlaywright WebKit 27.2（Linux）、それぞれ19レイアウトケース。320/360/390/430/600/601/760/761/768/820/900/1024/1050/1051/1280/1440px、見出し150%のストレス確認、モバイル相当390×844・844×390。
- 各エンジンでカテゴリ候補5ケース、詳細7ケース。コード操作の親内収まりとスクロール後の到達性、code/guide/prompt、閉じる操作、カテゴリ同期・遠い現在タブの可視性、キーボード順を確認。
- 独立レビューもChromium/WebKitで11幅、詳細5幅、モバイル相当の縦横、候補、footerを確認。途中で差し戻した詳細の切れは再修正後に承認。
- 型チェックapp/react/tools、本番build（3861 modules・3m54s）、既存category-select、ornaments単体5件・ブラウザ6件を通過。
- 新回帰検査は `tests/site-responsive.browser.ts`。`test:category-select`からも実行し、既存のCI経路に組み込んだ。

通常は `CHROMIUM_PATH=/usr/bin/chromium npm run test:site-responsive`。WebKitが導入された環境では `SOP_BROWSER=webkit npm run test:site-responsive`。

このクラウドでは、許可反映後にPlaywright公式配布からWebKitを取得した。不足する共有ライブラリはDebian公式配布からworkspace内へ展開し、ブラウザのユーザー所有bundleへ供給した。システムのldconfigにユーザー配置ライブラリが載らないため、事前のhost検出のみ`PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS=1`で回避し、実ブラウザ起動とページのアサーションは通常どおり実行。ブラウザ本体・ライブラリはリポジトリへ含めない。

## 成果物と限界

`review.md`に独立講評、`chromium-results.json`/`webkit-results.json`に主担当の結果、`verification.json`に範囲、`source-manifest.json`に最終SHAを保存。原画像は`evidence/`（Git管理外）、HTMLは埋込み画像込みでGit管理する。比較は同じCSS幅・1000px高のChromiumで、上部760pxを掲載。WebKit画像は修正後の補助証拠として別に示している。

iOS/macOS Safari実機、OS固有フォント、アドレスバーやソフトキーボード、実タッチ端末は未検証。モバイル相当contextと実機を同一視しない。見出し150%はh1の文字サイズを増やすストレス確認で、SafariのAA設定の再現ではない。全体`npm run verify`とFirefoxは未実行。push後Actionsは追跡しない。
