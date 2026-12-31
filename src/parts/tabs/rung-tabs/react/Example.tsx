import React,{useState} from 'react';
import RungTabs,{type TabItem} from './RungTabs';
// Stable values, not positional indices. Add/remove items here; layout is not fixed to 3.
const items:readonly TabItem[]=[
{value:"choice-1",label:"案内",content:(<div className="edition" data-print="cover"><span className="edition-id">CITY / 36</span><strong className="edition-title">フロア案内</strong><svg aria-hidden="true" className="edition-print" viewBox="0 0 100 100"><path className="ink" pathLength="1" d="M4 86V36L26 19V86H33V28L68 9V86H76V42H95V86Z"/><path pathLength="1" d="M4 94H95M38 23V10H43"/></svg><span className="edition-caption">各階の展示室</span></div>)},
{value:"choice-2",label:"展示",content:(<div className="edition"><span className="edition-id">フロア案内 / DATA</span><div className="edition-facts"><span>フロア<b>4F</b></span><span>展示<b>12 点</b></span></div><span className="edition-caption">各階の展示室</span></div>)},
{value:"choice-3",label:"手帳",content:(<div className="edition"><span className="edition-id">フロア案内 / NOTES</span><label className="edition-note">手帳<input type="text" placeholder="気づいたことを記録" aria-label="このタブの手帳"/></label><span className="edition-caption">タブを切り替えても入力を保持します。</span></div>)}
];
export default function Example(){const[value,setValue]=useState('choice-1');return <RungTabs items={items} value={value} onValueChange={setValue} aria-label="Rung Tabs"/>;}
