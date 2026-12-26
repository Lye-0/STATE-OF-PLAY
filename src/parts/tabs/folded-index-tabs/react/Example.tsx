import React,{useState} from 'react';
import FoldedIndexTabs,{type TabItem} from './FoldedIndexTabs';
// Stable values, not positional indices. Add/remove items here; layout is not fixed to 3.
const items:readonly TabItem[]=[
{value:"choice-1",label:"折形",content:(<div className="edition" data-print="cover"><span className="edition-id">FOLD / 13</span><strong className="edition-title">Origami</strong><svg aria-hidden="true" className="edition-print" viewBox="0 0 100 100"><path className="ink" pathLength="1" d="M4 9l13 -6v62l-13 24z"/><path pathLength="1" d="M19 13l13 -6v62l-13 24z"/><path className="ink" pathLength="1" d="M34 17l13 -6v62l-13 24z"/><path pathLength="1" d="M49 21l13 -6v62l-13 24z"/><path className="ink" pathLength="1" d="M64 25l13 -6v62l-13 24z"/><path pathLength="1" d="M79 29l13 -6v62l-13 24z"/></svg><span className="edition-caption">紙の構造と折りの研究</span></div>)},
{value:"choice-2",label:"用紙",content:(<div className="edition"><span className="edition-id">Origami / DATA</span><div className="edition-facts" data-layout="folio"><span>用紙<b>和紙</b></span><span>厚さ<b>0.2 mm</b></span></div><span className="edition-caption">紙の構造と折りの研究</span></div>)},
{value:"choice-3",label:"手順",content:(<div className="edition"><span className="edition-id">Origami / NOTES</span><label className="edition-note">手順<input type="text" placeholder="気づいたことを記録" aria-label="このタブの手順"/></label><span className="edition-caption">タブを切り替えても入力を保持します。</span></div>)}
];
export default function Example(){const[value,setValue]=useState('choice-1');return <FoldedIndexTabs items={items} value={value} onValueChange={setValue} aria-label="Folded Index Tabs"/>;}
