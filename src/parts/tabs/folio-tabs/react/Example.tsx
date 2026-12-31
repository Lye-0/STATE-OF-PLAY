import React,{useState} from 'react';
import FolioTabs,{type TabItem} from './FolioTabs';
// Stable values, not positional indices. Add/remove items here; layout is not fixed to 3.
const items:readonly TabItem[]=[
{value:"choice-1",label:"Story",content:(<div className="edition" data-print="cover"><span className="edition-id">FOLD / 14</span><strong className="edition-title">Folio II</strong><svg aria-hidden="true" className="edition-print" viewBox="0 0 100 100"><path className="ink" pathLength="1" d="M4 9l13 -6v62l-13 24z"/><path pathLength="1" d="M19 13l13 -6v62l-13 24z"/><path className="ink" pathLength="1" d="M34 17l13 -6v62l-13 24z"/><path pathLength="1" d="M49 21l13 -6v62l-13 24z"/><path className="ink" pathLength="1" d="M64 25l13 -6v62l-13 24z"/><path pathLength="1" d="M79 29l13 -6v62l-13 24z"/></svg><span className="edition-caption">装丁のための紙見本</span></div>)},
{value:"choice-2",label:"Edition",content:(<div className="edition"><span className="edition-id">Folio II / DATA</span><div className="edition-facts" data-layout="folio"><span>判型<b>A5</b></span><span>部数<b>300</b></span></div><span className="edition-caption">装丁のための紙見本</span></div>)},
{value:"choice-3",label:"Notes",content:(<div className="edition"><span className="edition-id">Folio II / NOTES</span><label className="edition-note">メモ<input type="text" placeholder="気づいたことを記録" aria-label="このタブのメモ"/></label><span className="edition-caption">タブを切り替えても入力を保持します。</span></div>)}
];
export default function Example(){const[value,setValue]=useState('choice-1');return <FolioTabs items={items} value={value} onValueChange={setValue} aria-label="Folio Tabs"/>;}
