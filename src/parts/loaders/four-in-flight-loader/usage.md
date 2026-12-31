# Four in Flight Loader

React では FourInFlightLoader を配置します。Vanilla では markup.html と styles.css を読み込み、init(element) で開始し、取り外す際に返り値の destroy() を呼びます。

各ボールの色はルートの CSS 変数 --ball1、--ball2、--ball3、--ball4 で指定できます。開始時の位置は順に画面左の手、頭上、画面右の手、頭です。球の位置が変わっても色は同じです。

content は読み込み状況、label と description は任意の見出しと補足です。React の paused、またはコントローラーの setPaused(true) で一時停止します。画面外、非表示タブ、縮小モーションでは停止します。読み込み完了時は利用先で表示を切り替えてください。
