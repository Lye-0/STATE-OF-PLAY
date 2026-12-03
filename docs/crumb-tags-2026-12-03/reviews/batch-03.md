# Batch 03：最終独立レビュー

10件のデザインを承認する。旧9件の経路構造とA/Bの用途を保持し、可読性・密度・狭幅の調整を受理した。Captionは件数を同じ情報単位へ戻した。

| 対象 | デザイン判断 |
| --- | --- |
| gutter-trail | 溝の外枠と陰影を抑え、小さい経路と現在地の押し面を優先する。 |
| border-route-trail | 重複する番号列を整理し、細い欄外の経路を保持する。 |
| label-stack-trail | 縦の全幅カード列を小さい横短冊の積層へ変え、現在地の端を区別する。 |
| corner-ribbon-trail | 短い角折りをbackingだけに載せ、実リンクとnative focusの形を切らない。 |
| tunnel-trail | 小さい開口が階層順に並ぶ。大きい空き面を減らし、現在地の終端を区別する。 |
| vertical-location-trail | 縦型Bの用途を保持し、細い縦線と小さい現在地面でまとめる。RTLの線も対応する。 |
| current-location-trail | 大きい二重の囲いを整理し、現在地の文字と面を主役にする。 |
| soft-location-trail | 現在地の別段見出しを廃し、同じ柔らかい経路として読む。長い現在地の横overflowも解消。 |
| warm-reading-trail | 読書向けの活字を保ち、大きい現在地見出しを小さい横経路へ戻す。 |
| caption-band-tag | ラベルと件数を同じ帯に戻し、件数が別の下段へ離れないようにした。 |

ChromiumとPlaywright WebKit 27.2（Linux）の独立fixtureで、9パンくずの通常/狭幅menuと長文LTR/RTLを確認した（各engine18長文条件）。全more40×40px、overflowなし、menu境界、Escape後focus復帰を通過。Softの長い英数字現在地で発生したLTR横overflowは修正後に再確認した。Captionは通常・選択・削除・Space・長文LTR/RTLを両engineで確認した。

Cornerの最終版はbackingへ折れ形を移し、li全件のcomputed clip-pathがnone。keyboardで省略menuを開きEscape復帰したfocus ringを実画像で確認し、切れがない。証拠は `.test-output/crumb-tags-review/batch3-images/` / `batch3-webkit-images/`。旧群の証拠は `legacy2-images/`、最終変更分は `legacy3-images/` / `legacy3-webkit-images/`。変更していない旧群のCSSはハッシュで照合した。

CSS/説明SHAは [batch-03.json](batch-03.json)。Caption Band Tagの古い二段コメントは、ラベルと件数が同じ帯という現構成へ同期済みで、最終SHAへ更新した。Caption Route Trailの祖先caption行＋現在地脚注の二段構成とは区別する。documentation-sync.jsonで表示宣言の同一性を確認し、再撮影は行っていない。全配布/Reactの総合検証と、共有runtimeの最終レビューは別に記録する。Safari/iOS実機の検証ではない。
