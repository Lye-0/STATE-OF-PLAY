import React,{useState} from 'react';
import TicketTabs,{type TabItem} from './TicketTabs';
// Stable values, not positional indices. Add/remove items here; layout is not fixed to 3.
const items:readonly TabItem[]=[
{value:"choice-1",label:"Depart",content:(<div className="edition" data-print="cover"><span className="edition-id">CITY / 45</span><strong className="edition-title">Platform 2</strong><svg aria-hidden="true" className="edition-print" viewBox="0 0 100 100"><path className="ink" pathLength="1" d="M4 86V36L26 19V86H33V28L68 9V86H76V42H95V86Z"/><path pathLength="1" d="M4 94H95M38 23V10H43"/></svg><span className="edition-caption">夜行列車の乗車券</span></div>)},
{value:"choice-2",label:"Arrive",content:(<div className="edition"><span className="edition-id">Platform 2 / DATA</span><div className="edition-facts" data-layout="folio"><span>発車<b>22:10</b></span><span>到着<b>06:15</b></span></div><span className="edition-caption">夜行列車の乗車券</span></div>)},
{value:"choice-3",label:"Notes",content:(<div className="edition"><span className="edition-id">Platform 2 / NOTES</span><label className="edition-note">メモ<input type="text" placeholder="気づいたことを記録" aria-label="このタブのメモ"/></label><span className="edition-caption">タブを切り替えても入力を保持します。</span></div>)}
];
export default function Example(){const[value,setValue]=useState('choice-1');return <TicketTabs items={items} value={value} onValueChange={setValue} aria-label="Ticket Tabs"/>;}
