# Amber Gyre Loader

琥珀色の小さな四角が角丸の正方形を巡り、内側の軌道が逆向きに回る。

通常のHTMLでは markup.html と styles.css を配置して init(element, options) を呼び、取り外すときは destroy() を呼びます。React では AmberGyreLoader を使用します。

label は見出し、description は補足、content は読み込み状況です。paused で一時停止できます。画面外、非表示タブ、縮小モーションでは動きを止めます。完了時には利用先で表示を切り替えてください。
