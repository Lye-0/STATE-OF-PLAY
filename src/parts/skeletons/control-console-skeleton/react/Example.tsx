import React, {useState} from 'react';
import ControlConsoleSkeleton from './ControlConsoleSkeleton';
const initial = {
  "label": "コンテンツを読み込んでいます",
  "loading": true,
  "rows": 4
};
export default function Example() {
 const [loading,setLoading]=useState(true);
 return <><button type="button" onClick={()=>setLoading(v=>!v)}>読み込み状態を切り替える（デモ）</button><ControlConsoleSkeleton {...initial} loading={loading}><article className="sg-skeleton-frame sg-example-loaded"><div className="sg-sk-hero"><span>すべての記録を同期しました</span></div><div className="sg-sk-profile"><span>SM</span><div><strong>Workspace status</strong><small>Studio · Updated</small></div></div><div className="sg-sk-lines"><p>形と余白の記録</p><p>光がつくる輪郭</p><p>素材の重なり</p><p>次のアイデアへ</p></div><div className="sg-sk-tiles"><span>形</span><span>素材</span><span>記録</span></div></article></ControlConsoleSkeleton></>;
}
