import React,{useState} from 'react';
import NotebookRegisterTabs,{type TabItem} from './NotebookRegisterTabs';
// Stable values, not positional indices. Add/remove items here; layout is not fixed to 3.
const items:readonly TabItem[]=[
{value:"choice-1",label:"週間",content:(<div className="edition" data-print="cover"><span className="edition-id">PLAN / 24</span><strong className="edition-title">Quadrant</strong><svg aria-hidden="true" className="edition-print" viewBox="0 0 100 100"><path pathLength="1" d="M4 4H94V94H4ZM4 36H52V4M64 4V74H34V94M64 44H94M16 10V30M22 10V30M28 10V30M34 10V30M40 10V30"/><path className="ink" pathLength="1" d="M8 41H48V68H28V88H8Z"/></svg><span className="edition-caption">手帳の週間計画</span></div>)},
{value:"choice-2",label:"予定",content:(<div className="edition"><span className="edition-id">Quadrant / DATA</span><div className="edition-facts" data-layout="figures"><span>予定<b>6 件</b></span><span>空き<b>2 日</b></span></div><span className="edition-caption">手帳の週間計画</span></div>)},
{value:"choice-3",label:"メモ",content:(<div className="edition"><span className="edition-id">Quadrant / NOTES</span><label className="edition-note">メモ<input type="text" placeholder="気づいたことを記録" aria-label="このタブのメモ"/></label><span className="edition-caption">タブを切り替えても入力を保持します。</span></div>)}
];
export default function Example(){const[value,setValue]=useState('choice-1');return <NotebookRegisterTabs items={items} value={value} onValueChange={setValue} aria-label="Notebook Register Tabs"/>;}
