# Folded / Cabled 再確認とR3原因説明の訂正

2件とも**方向受理**へ更新する。独自固定source `.test-output/cc-refinement-review/hierarchy-r4-source`で、Chromium・720/320・通常/reducedの8条件を実行し、各条件でopenと実clickによるsubmenuを撮影した。全件の最終受理・Safari実機確認ではない。

**訂正：** R3で「compact=falseのfallbackが既定像を等幅にした」と断定したが、当該画像の属性を実測していなかった。この原因説明を撤回する。提供撮影はreduced-motionであり、その旧media ruleがrotateと同時に静的margin/widthまで解除していた。最新既定markupは全8条件compact=trueと実測した。等幅に見えたという画像所見は有効だが、fallbackへ原因を結び付けた点が誤り。

Foldedは修正後720の通常/reducedとも、先頭3項目のmargin-inlineが0/36、18/18、36/0px。reducedはrotateのみnoneとなり、横へ少しずつ開く葉のリズムが残る。通常の最大±.8degは浅く、厚い人工的斜面へ戻っていない。320では等幅の読みやすいfallbackとなる。

Cabledはrootの実child名previewと、720の左ancestor列から子候補への関係が読める。320はancestorが上帯へ移り、文字を細いsidebarへ押し込まない。静かなdark listの中でも階層を読む固有性が実像に現れた。

作者・共有SHA256、8条件のcompact属性とmargin/rotate実測をJSONへ記録。原本画像は`.test-output/cc-refinement-review/hierarchy-r4/`。R3の記録は観察履歴として残し、この追補を最新判定とする。
