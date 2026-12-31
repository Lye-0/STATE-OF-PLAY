import React,{useState} from 'react';
import OutlineTabs,{type TabItem} from './OutlineTabs';
// Stable values, not positional indices. Add/remove items here; layout is not fixed to 3.
const items:readonly TabItem[]=[
{value:"choice-1",label:"図面",content:(<div className="edition" data-print="cover"><span className="edition-id">PLAN / 30</span><strong className="edition-title">設計仕様</strong><svg aria-hidden="true" className="edition-print" viewBox="0 0 100 100"><path pathLength="1" d="M4 4H94V94H4ZM4 36H52V4M64 4V74H34V94M64 44H94M16 10V30M22 10V30M28 10V30M34 10V30M40 10V30"/><path className="ink" pathLength="1" d="M8 41H48V68H28V88H8Z"/></svg><span className="edition-caption">プロダクトの寸法基準</span></div>)},
{value:"choice-2",label:"基準",content:(<div className="edition"><span className="edition-id">設計仕様 / DATA</span><div className="edition-facts"><span>幅<b>320 mm</b></span><span>高さ<b>180 mm</b></span></div><span className="edition-caption">プロダクトの寸法基準</span></div>)},
{value:"choice-3",label:"メモ",content:(<div className="edition"><span className="edition-id">設計仕様 / NOTES</span><label className="edition-note">メモ<input type="text" placeholder="気づいたことを記録" aria-label="このタブのメモ"/></label><span className="edition-caption">タブを切り替えても入力を保持します。</span></div>)}
];
export default function Example(){const[value,setValue]=useState('choice-1');return <OutlineTabs items={items} value={value} onValueChange={setValue} aria-label="Outline Tabs"/>;}
