# サイト本体のレスポンシブ独立レビュー

最終判定：今回のサイト本体のレスポンシブ修正を承認する。ChromiumとPlaywright WebKitの実表示を独立に確認し、差戻した詳細操作欄の切れも再修正で解消した。

比較baseline: `3b769128`。対象はshell、hero、collection toolbar、design filters、details、footer。カード個別意匠の再設計は対象外。ui-designとそのResponsive指針を参照した。

## 初期所見（修正後の判定前）

| 優先 | 所見 | 根拠・原因 |
| --- | --- | --- |
| 高 | カテゴリ選択欄がタブを押し込む | 761pxではjump462px/tabs222px、1050pxでもjump607px/tabs367px。baseline gallery.css:321には1050px以下のtoolbar `flex-wrap:wrap` が既にある。一方、同じmediaのtabs `width:100%` が後続423行の `.category-tabs{flex:1}`（basis 0%）とjumpのflex-growに競合し、同一行へ詰まるcascadeが原因。 |
| 高 | アスタリスクが緑の絵文字になる | `✳` の文字がChromium/Linuxで緑色の記号に表示された。フォント/OSによる絵文字fallbackを避けるには形を固定する必要がある。 |
| 高 | 320px詳細のコピー操作が右へ切れる | `before/detail-320.png`。editor上部のcurrent-file・download・固定幅copyを同居させる行が狭幅に収まらない。 |
| 中 | タブレットのheroに余裕がない | 761pxではtitle422px + aside236px + gap32pxでshell690pxを使い切る。600px以下はblock化済み。今回のLinuxフォントでは320/390/601/760/768/1050の左右切れ自体は再現せず、添付の切れとは区別する。 |
| 中 | スマホでhero説明を非表示にしている | 600px以下でdescription `display:none`。内容を保つ再配置が望ましい。 |

## 実画像の証拠

独立作業は `.test-output/site-responsive-review/`。baselineのindexとgallery.cssを固定し、320/390/600/601/760/761/768/900/1024/1050/1280pxの上部を撮影。footerは320/768/1024px、detailsは320/390/600/768/1024px。画像と寸法は `before/` に保存した。

320px footerはコピーが画面内に収まる。768/1024pxの詳細はプレビュー・コードの構成が成立している。design filtersは今回の画像で独立した操作群として識別できる。カテゴリタブは意図した横スクロール領域であり、全タブを同時に一行へ収めること自体は要件にしない。



## 初回修正案の再検査

通常サーバーで、同じ11幅の上部と詳細5幅のcode/guide/prompt、カテゴリ候補一覧320/768pxを追加撮影した。証拠は `.test-output/site-responsive-review/after/`。

ヒーローの二行見出しとSVG記号は画面内に収まり、320pxでも説明文・CTAが残る。601〜900pxの説明の下段配置も成立する。カテゴリ選択欄は420pxを上限としてタブと別行になり、761〜1050pxの押し合いが解消した。候補一覧は画面内で展開し、選択状態とスクロール可能な項目群を識別できる。footer、guide、promptには今回の範囲で新たな横切れは見られない。

ただし初回案は、320/390pxの詳細コード欄を差戻しとした。editor-toolsを二行目へ移すと横方向は収まったが、editor-barの既存固定高さにより二行目のボタン下半分がcode-scrollの上端で切れた。`after/detail-320.png` と `after/detail-390.png` に再現。横方向の寸法だけでは検出できないため、修正後はボタンの上下も親領域内に収まることを再検査する。

Safari/WebKitはこの時点で未実行。Chromiumでの確認をSafariでの成功とは記載しない。

## 再修正後の判定

Chromiumの今回のデザイン範囲は承認する。editor-barを内容の高さへ合わせたことで、二行目のコピー・保存操作は上下とも見える。全画面dialogの幅を100vwから100%へ変更した最終案では、予約gutterを含まない領域に全操作が収まる。320pxの実測はdialog右305px、copy右294px、tools下796.6px、editor-bar下805.6px。証拠は `.test-output/site-responsive-review/gutter-experiment/detail-320.png`。rootのgutterだけautoへ変える一時注入も比較したが、100%の修正で整合が取れているため、rootの変更は不要と判断した。

WebKitの結果は末尾に記録した。Safari/iOS実機での成功をChromiumやLinux WebKit確認から推定しない。

最終100%版の詳細を320/390/600/768pxでも再撮影し、editor-toolsの各buttonがeditor-barの上下・dialogの左右に収まるassertを通過した。code/guide/promptの画像と実測は `.test-output/site-responsive-review/final-details/`。ブラウザの拡大操作を妨げるviewport制限は追加されていない。

今回独立確認したsiteソースのSHA-256:

- `index.html`: `5a19d4d21a4543e881252d63863baae32686bbe55cae54266f6104e6ff9c73a4`
- `src/app/gallery.css`: `2d7ad2517cd888d9619283856f13c2e6a999c5053ed7172836a54e160ff380d6`

## WebKitでの最終確認

Playwright WebKit 27.2（Linux）を独立サーバーで起動し、Chromiumと同じ11幅の上部、詳細5幅のcode/guide/prompt、カテゴリ候補一覧320/768px、footerを撮影した。さらにisMobile/hasTouchの390×844px・844×390pxでも上部、詳細3タブ、候補一覧を撮影した。証拠は `.test-output/site-responsive-review/webkit/` と `webkit-mobile/`。新たな横切れ・見出しと説明の重なり・記号の絵文字化はない。縦が短い画面では本文とコード操作へダイアログ内のスクロールが必要である。

カテゴリ変更時の共有タブ可視化は、strip自身のscrollByだけを更新する範囲で妥当。遠いカテゴリを選んだ際の現在タブを見せるために、ページスクロールやフォーカスを変更していない。配布hero-asteriskのVanilla/ReactマークアップとsiteのSVG pathが同形であり、CSSも1emの寸法へ同期したことをソース比較で確認した。

これはWebKitの実行・描画確認であり、iOS/macOS Safari実機、OS固有フォント、iOSの文字自動拡大そのものを再現した検査ではない。Safari向けの `-webkit-text-size-adjust:100%` は追加されているが、Linux版のcomputed property取得結果だけでiOSの動作を断定しない。

最終site/共有動作/counterpart計6ファイルのSHA-256は `.test-output/site-responsive-review/final-source-sha256.json` に保存した。カード個別意匠は今回の再設計対象としていない。
