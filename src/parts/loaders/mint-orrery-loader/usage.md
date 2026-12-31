# Mint Orrery Loader

青緑の光点が三重の円を異なる速さで巡り、中央の光がゆっくりと明滅する。

通常のHTMLでは markup.html と styles.css を配置して init(element, options) を呼び、取り外すときは destroy() を呼びます。React では MintOrreryLoader を使用します。

label は見出し、description は補足、content は読み込み状況です。paused で一時停止できます。画面外、非表示タブ、縮小モーションでは動きを止めます。完了時には利用先で表示を切り替えてください。
