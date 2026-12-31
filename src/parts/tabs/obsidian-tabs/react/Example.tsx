import React,{useState} from 'react';
import ObsidianTabs,{type TabItem} from './ObsidianTabs';
// Stable values, not positional indices. Add/remove items here; layout is not fixed to 3.
const items:readonly TabItem[]=[
{value:"choice-1",label:"Objects",content:(<div className="edition" data-print="cover"><span className="edition-id">PEAK / 26</span><strong className="edition-title">Obsidian</strong><svg aria-hidden="true" className="edition-print" viewBox="0 0 100 100"><path className="ink" pathLength="1" d="M10 25a12 12 0 1 0 24 0a12 12 0 1 0 -24 0"/><path className="ink" pathLength="1" d="M2 86L38 40L49 53L70 22L98 86ZM33 86L56 60L63 72L77 56L89 86Z"/><path pathLength="1" d="M3 94H98"/></svg><span className="edition-caption">火山岩の断面資料</span></div>)},
{value:"choice-2",label:"Archive",content:(<div className="edition"><span className="edition-id">Obsidian / DATA</span><div className="edition-facts"><span>採取地<b>十勝</b></span><span>質量<b>84 g</b></span></div><span className="edition-caption">火山岩の断面資料</span></div>)},
{value:"choice-3",label:"Notes",content:(<div className="edition"><span className="edition-id">Obsidian / NOTES</span><label className="edition-note">メモ<input type="text" placeholder="気づいたことを記録" aria-label="このタブのメモ"/></label><span className="edition-caption">タブを切り替えても入力を保持します。</span></div>)}
];
export default function Example(){const[value,setValue]=useState('choice-1');return <ObsidianTabs items={items} value={value} onValueChange={setValue} aria-label="Obsidian Tabs"/>;}
