# 初期独立デザインレビュー

全144件を通常360px／狭幅280pxで確認した。判定は{'維持': 68, '調整': 50, '根本再設計': 26}。各IDの理由・実測・CSS SHA・画像は [initial-review.json](initial-review.json)。

| カテゴリ | 維持 | 調整 | 根本再設計 |
| --- | ---: | ---: | ---: |
| colors | 20 | 21 | 7 |
| skeletons | 26 | 13 | 9 |
| timelines | 22 | 16 | 10 |

最優先は日付側の支持物が内容を圧迫するFolded Memory／Stone Milestone／Ledger Event／Open Plinth／Index Tab／Recessed Record／Letterpress History、読み込み予定形より支持模型が優位なFolded Cover／Archive File／Control Console／Stitched Page／Book Jacket／Letterpress Layout、色選択を大きい台で分断するColor Book Spread／Stacked Swatch／Pigment Cabinet／Textile Dye／Open Palette／Archive Ink。単に全体を縮めたり共通の囲い行へ変える案は根本問題を解消したとは扱わない。

baselineの独立snapshotへ正規initializerをimport。Chromiumの既定データ・reduced-motionで実幅360/280px（viewport400/320px）、通常画像288枚を18対照シートで全件実視。Timelineは既定中央1件展開状態。寸法は部品root実測。

全対象はsignature initializerを使う。ColorOptionsはHSV/RGB/HEX・palette、SkeletonOptionsはloading/rowsと利用先slot、TimelineOptionsは実items/date/status/expandedを扱う。見た目の似た汎用optionsを誤って注入していない。

今回の数字は支持面が情報を圧迫する状態の証拠であり、全カテゴリへ一律の高さ上限を課すものではない。通常motion・操作・全状態の美観は初期判定で未検証。スケルトンは利用先の完成内容と対応する比率が必要で、その一致は利用先にも依存する。Linuxの独立fixture確認でありSafari実機の結果ではない。

参照：docs/UI-DIRECTION.md、DEVELOPMENT-HANDOFF-2026-12-02.md、ローカルcreative-ui-design／ui-design。Aは実用途と結び付く構成、Bは読みやすい実用美で評価し、過去の合格や作者説明だけを承認根拠にしていない。
