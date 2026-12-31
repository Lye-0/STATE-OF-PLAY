import React,{useState} from 'react';
import WarmReadingTabs,{type TabItem} from './WarmReadingTabs';
// Stable values, not positional indices. Add/remove items here; layout is not fixed to 3.
const items:readonly TabItem[]=[
{value:"choice-1",label:"読書",content:(<div className="edition" data-print="cover"><span className="edition-id">FOLD / 48</span><strong className="edition-title">読書記録</strong><svg aria-hidden="true" className="edition-print" viewBox="0 0 100 100"><path className="ink" pathLength="1" d="M4 9l13 -6v62l-13 24z"/><path pathLength="1" d="M19 13l13 -6v62l-13 24z"/><path className="ink" pathLength="1" d="M34 17l13 -6v62l-13 24z"/><path pathLength="1" d="M49 21l13 -6v62l-13 24z"/><path className="ink" pathLength="1" d="M64 25l13 -6v62l-13 24z"/><path pathLength="1" d="M79 29l13 -6v62l-13 24z"/></svg><span className="edition-caption">今月読んだ本と感想</span></div>)},
{value:"choice-2",label:"集計",content:(<div className="edition"><span className="edition-id">読書記録 / DATA</span><div className="edition-facts" data-layout="folio"><span>読了<b>5 冊</b></span><span>合計<b>860 p</b></span></div><span className="edition-caption">今月読んだ本と感想</span></div>)},
{value:"choice-3",label:"感想",content:(<div className="edition"><span className="edition-id">読書記録 / NOTES</span><label className="edition-note">感想<input type="text" placeholder="気づいたことを記録" aria-label="このタブの感想"/></label><span className="edition-caption">タブを切り替えても入力を保持します。</span></div>)}
];
export default function Example(){const[value,setValue]=useState('choice-1');return <WarmReadingTabs items={items} value={value} onValueChange={setValue} aria-label="Warm Reading Tabs"/>;}
