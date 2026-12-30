import React, {useState} from 'react';
import ControlConsoleSkeleton from './ControlConsoleSkeleton';
const initial = {
  "label": "コンテンツを読み込んでいます",
  "loading": true,
  "rows": 4
};
export default function Example() {
 const [loading,setLoading]=useState(true);
 return <><button type="button" onClick={()=>setLoading(v=>!v)}>読み込み状態を切り替える（デモ）</button><ControlConsoleSkeleton {...initial} loading={loading}><article className="sg-sample" data-format="sheet"><small>MIX.01</small><h3>スタジオ出力</h3><p>左右2チャンネル・48kHz</p></article></ControlConsoleSkeleton></>;
}
