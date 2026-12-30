import React, {useState} from 'react';
import ScheduleGridSkeleton from './ScheduleGridSkeleton';
const initial = {
  "label": "コンテンツを読み込んでいます",
  "loading": true,
  "rows": 4
};
export default function Example() {
 const [loading,setLoading]=useState(true);
 return <><button type="button" onClick={()=>setLoading(v=>!v)}>読み込み状態を切り替える（デモ）</button><ScheduleGridSkeleton {...initial} loading={loading}><article className="sg-sample" data-format="sheet"><small>WEEK</small><h3>今週の予定</h3><p>火曜　取材　／　金曜　初校</p></article></ScheduleGridSkeleton></>;
}
