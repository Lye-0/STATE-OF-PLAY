import React,{useState} from 'react';
import GabledTabs,{type TabItem} from './GabledTabs';
// Stable values, not positional indices. Add/remove items here; layout is not fixed to 3.
const items:readonly TabItem[]=[
{value:"choice-1",label:"建築",content:(<div className="edition" data-print="cover"><span className="edition-id">PEAK / 15</span><strong className="edition-title">Nord Haus</strong><svg aria-hidden="true" className="edition-print" viewBox="0 0 100 100"><path className="ink" pathLength="1" d="M10 25a12 12 0 1 0 24 0a12 12 0 1 0 -24 0"/><path className="ink" pathLength="1" d="M2 86L38 40L49 53L70 22L98 86ZM33 86L56 60L63 72L77 56L89 86Z"/><path pathLength="1" d="M3 94H98"/></svg><span className="edition-caption">北の山小屋の建築記録</span></div>)},
{value:"choice-2",label:"立地",content:(<div className="edition"><span className="edition-id">Nord Haus / DATA</span><div className="edition-facts" data-layout="figures"><span>標高<b>860 m</b></span><span>竣工<b>2024</b></span></div><span className="edition-caption">北の山小屋の建築記録</span></div>)},
{value:"choice-3",label:"メモ",content:(<div className="edition"><span className="edition-id">Nord Haus / NOTES</span><label className="edition-note">メモ<input type="text" placeholder="気づいたことを記録" aria-label="このタブのメモ"/></label><span className="edition-caption">タブを切り替えても入力を保持します。</span></div>)}
];
export default function Example(){const[value,setValue]=useState('choice-1');return <GabledTabs items={items} value={value} onValueChange={setValue} aria-label="Gabled Tabs"/>;}
