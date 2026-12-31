import React,{useState} from 'react';
import UnderlineTabs,{type TabItem} from './UnderlineTabs';
// Stable values, not positional indices. Add/remove items here; layout is not fixed to 3.
const items:readonly TabItem[]=[
{value:"choice-1",label:"利用",content:(<div className="edition" data-print="cover"><span className="edition-id">LEVELS / 46</span><strong className="edition-title">統計情報</strong><svg aria-hidden="true" className="edition-print" viewBox="0 0 100 100"><path className="ink" pathLength="1" d="M4 86V80h5V86Z"/><path className="ink" pathLength="1" d="M14 86V65h5V86Z"/><path className="ink" pathLength="1" d="M24 86V39h5V86Z"/><path className="ink" pathLength="1" d="M34 86V23h5V86Z"/><path className="ink" pathLength="1" d="M44 86V26h5V86Z"/><path className="ink" pathLength="1" d="M54 86V38h5V86Z"/><path pathLength="1" d="M64 86V47h5V86Z"/><path pathLength="1" d="M74 86V49h5V86Z"/><path pathLength="1" d="M84 86V52h5V86Z"/><path pathLength="1" d="M94 86V59h5V86Z"/></svg><span className="edition-caption">今週の利用状況</span></div>)},
{value:"choice-2",label:"内訳",content:(<div className="edition"><span className="edition-id">統計情報 / DATA</span><div className="edition-facts" data-layout="figures"><span>訪問者<b>846</b></span><span>新規<b>124</b></span></div><span className="edition-caption">今週の利用状況</span></div>)},
{value:"choice-3",label:"記録",content:(<div className="edition"><span className="edition-id">統計情報 / NOTES</span><label className="edition-note">記録<input type="text" placeholder="気づいたことを記録" aria-label="このタブの記録"/></label><span className="edition-caption">タブを切り替えても入力を保持します。</span></div>)}
];
export default function Example(){const[value,setValue]=useState('choice-1');return <UnderlineTabs items={items} value={value} onValueChange={setValue} aria-label="Underline Tabs"/>;}
