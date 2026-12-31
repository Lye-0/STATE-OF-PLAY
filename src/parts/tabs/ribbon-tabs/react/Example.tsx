import React,{useState} from 'react';
import RibbonTabs,{type TabItem} from './RibbonTabs';
// Stable values, not positional indices. Add/remove items here; layout is not fixed to 3.
const items:readonly TabItem[]=[
{value:"choice-1",label:"Stories",content:(<div className="edition" data-print="cover"><span className="edition-id">LEAF / 35</span><strong className="edition-title">Bouquet</strong><svg aria-hidden="true" className="edition-print" viewBox="0 0 100 100"><path className="ink" pathLength="1" d="M49 90Q-13 79 16 8Q60 33 49 90 M53 73Q42 10 92 9Q98 56 53 73"/><path pathLength="1" d="M51 95L51 67M4 45Q-2 88 44 94"/></svg><span className="edition-caption">花束の色合わせ</span></div>)},
{value:"choice-2",label:"Studio",content:(<div className="edition"><span className="edition-id">Bouquet / DATA</span><div className="edition-facts" data-layout="folio"><span>種類<b>5 種</b></span><span>高さ<b>42 cm</b></span></div><span className="edition-caption">花束の色合わせ</span></div>)},
{value:"choice-3",label:"Notes",content:(<div className="edition"><span className="edition-id">Bouquet / NOTES</span><label className="edition-note">メモ<input type="text" placeholder="気づいたことを記録" aria-label="このタブのメモ"/></label><span className="edition-caption">タブを切り替えても入力を保持します。</span></div>)}
];
export default function Example(){const[value,setValue]=useState('choice-1');return <RibbonTabs items={items} value={value} onValueChange={setValue} aria-label="Ribbon Tabs"/>;}
