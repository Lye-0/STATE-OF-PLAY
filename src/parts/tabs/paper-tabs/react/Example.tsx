import React,{useState} from 'react';
import PaperTabs,{type TabItem} from './PaperTabs';
// Stable values, not positional indices. Add/remove items here; layout is not fixed to 3.
const items:readonly TabItem[]=[
{value:"choice-1",label:"表紙",content:(<div className="edition" data-print="cover"><span className="edition-id">LEAF / 31</span><strong className="edition-title">春の便り</strong><svg aria-hidden="true" className="edition-print" viewBox="0 0 100 100"><path className="ink" pathLength="1" d="M49 90Q-13 79 16 8Q60 33 49 90 M53 73Q42 10 92 9Q98 56 53 73"/><path pathLength="1" d="M51 95L51 67M4 45Q-2 88 44 94"/></svg><span className="edition-caption">季節の植物と暮らし</span></div>)},
{value:"choice-2",label:"目次",content:(<div className="edition"><span className="edition-id">春の便り / DATA</span><div className="edition-facts" data-layout="folio"><span>発行<b>4 月</b></span><span>記事<b>12 本</b></span></div><span className="edition-caption">季節の植物と暮らし</span></div>)},
{value:"choice-3",label:"メモ",content:(<div className="edition"><span className="edition-id">春の便り / NOTES</span><label className="edition-note">メモ<input type="text" placeholder="気づいたことを記録" aria-label="このタブのメモ"/></label><span className="edition-caption">タブを切り替えても入力を保持します。</span></div>)}
];
export default function Example(){const[value,setValue]=useState('choice-1');return <PaperTabs items={items} value={value} onValueChange={setValue} aria-label="Paper Tabs"/>;}
