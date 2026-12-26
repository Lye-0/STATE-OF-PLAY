import React,{useState} from 'react';
import OpenCornerTabs,{type TabItem} from './OpenCornerTabs';
// Stable values, not positional indices. Add/remove items here; layout is not fixed to 3.
const items:readonly TabItem[]=[
{value:"choice-1",label:"配置",content:(<div className="edition" data-print="cover"><span className="edition-id">PLAN / 28</span><strong className="edition-title">Open Plan</strong><svg aria-hidden="true" className="edition-print" viewBox="0 0 100 100"><path pathLength="1" d="M4 4H94V94H4ZM4 36H52V4M64 4V74H34V94M64 44H94M16 10V30M22 10V30M28 10V30M34 10V30M40 10V30"/><path className="ink" pathLength="1" d="M8 41H48V68H28V88H8Z"/></svg><span className="edition-caption">公共広場の配置計画</span></div>)},
{value:"choice-2",label:"区画",content:(<div className="edition"><span className="edition-id">Open Plan / DATA</span><div className="edition-facts"><span>区画<b>北側</b></span><span>広さ<b>420 m²</b></span></div><span className="edition-caption">公共広場の配置計画</span></div>)},
{value:"choice-3",label:"注記",content:(<div className="edition"><span className="edition-id">Open Plan / NOTES</span><label className="edition-note">注記<input type="text" placeholder="気づいたことを記録" aria-label="このタブの注記"/></label><span className="edition-caption">タブを切り替えても入力を保持します。</span></div>)}
];
export default function Example(){const[value,setValue]=useState('choice-1');return <OpenCornerTabs items={items} value={value} onValueChange={setValue} aria-label="Open Corner Tabs"/>;}
