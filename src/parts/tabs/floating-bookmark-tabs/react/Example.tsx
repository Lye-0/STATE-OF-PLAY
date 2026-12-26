import React,{useState} from 'react';
import FloatingBookmarkTabs,{type TabItem} from './FloatingBookmarkTabs';
// Stable values, not positional indices. Add/remove items here; layout is not fixed to 3.
const items:readonly TabItem[]=[
{value:"choice-1",label:"図鑑",content:(<div className="edition" data-print="cover"><span className="edition-id">LEAF / 12</span><strong className="edition-title">Leaflet</strong><svg aria-hidden="true" className="edition-print" viewBox="0 0 100 100"><path className="ink" pathLength="1" d="M49 90Q-13 79 16 8Q60 33 49 90 M53 73Q42 10 92 9Q98 56 53 73"/><path pathLength="1" d="M51 95L51 67M4 45Q-2 88 44 94"/></svg><span className="edition-caption">植物園のガイドブック</span></div>)},
{value:"choice-2",label:"書誌",content:(<div className="edition"><span className="edition-id">Leaflet / DATA</span><div className="edition-facts" data-layout="folio"><span>発行<b>春号</b></span><span>ページ<b>72 p</b></span></div><span className="edition-caption">植物園のガイドブック</span></div>)},
{value:"choice-3",label:"付箋",content:(<div className="edition"><span className="edition-id">Leaflet / NOTES</span><label className="edition-note">付箋<input type="text" placeholder="気づいたことを記録" aria-label="このタブの付箋"/></label><span className="edition-caption">タブを切り替えても入力を保持します。</span></div>)}
];
export default function Example(){const[value,setValue]=useState('choice-1');return <FloatingBookmarkTabs items={items} value={value} onValueChange={setValue} aria-label="Floating Bookmark Tabs"/>;}
