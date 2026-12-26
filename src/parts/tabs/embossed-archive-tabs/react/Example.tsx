import React,{useState} from 'react';
import EmbossedArchiveTabs,{type TabItem} from './EmbossedArchiveTabs';
// Stable values, not positional indices. Add/remove items here; layout is not fixed to 3.
const items:readonly TabItem[]=[
{value:"choice-1",label:"表紙",content:(<div className="edition" data-print="cover"><span className="edition-id">FOLD / 08</span><strong className="edition-title">Archive</strong><svg aria-hidden="true" className="edition-print" viewBox="0 0 100 100"><path className="ink" pathLength="1" d="M4 9l13 -6v62l-13 24z"/><path pathLength="1" d="M19 13l13 -6v62l-13 24z"/><path className="ink" pathLength="1" d="M34 17l13 -6v62l-13 24z"/><path pathLength="1" d="M49 21l13 -6v62l-13 24z"/><path className="ink" pathLength="1" d="M64 25l13 -6v62l-13 24z"/><path pathLength="1" d="M79 29l13 -6v62l-13 24z"/></svg><span className="edition-caption">活版印刷の保存記録</span></div>)},
{value:"choice-2",label:"台帳",content:(<div className="edition"><span className="edition-id">Archive / DATA</span><div className="edition-facts" data-layout="folio"><span>年代<b>1964</b></span><span>所蔵数<b>82 冊</b></span></div><span className="edition-caption">活版印刷の保存記録</span></div>)},
{value:"choice-3",label:"記録",content:(<div className="edition"><span className="edition-id">Archive / NOTES</span><label className="edition-note">記録<input type="text" placeholder="気づいたことを記録" aria-label="このタブの記録"/></label><span className="edition-caption">タブを切り替えても入力を保持します。</span></div>)}
];
export default function Example(){const[value,setValue]=useState('choice-1');return <EmbossedArchiveTabs items={items} value={value} onValueChange={setValue} aria-label="Embossed Archive Tabs"/>;}
