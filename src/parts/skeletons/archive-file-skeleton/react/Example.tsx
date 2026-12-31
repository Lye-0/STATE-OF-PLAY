import React, {useState} from 'react';
import ArchiveFileSkeleton from './ArchiveFileSkeleton';
const initial = {
  "label": "コンテンツを読み込んでいます",
  "loading": true,
  "rows": 4
};
export default function Example() {
 const [loading,setLoading]=useState(true);
 return <><button type="button" onClick={()=>setLoading(v=>!v)}>読み込み状態を切り替える（デモ）</button><ArchiveFileSkeleton {...initial} loading={loading}><article className="sg-sample" data-format="cover"><div className="sg-sample-art" aria-hidden="true"></div><small>FILE.09</small><h3>街の活版所</h3><p>資料室・写真と聞き書き全12点</p></article></ArchiveFileSkeleton></>;
}
