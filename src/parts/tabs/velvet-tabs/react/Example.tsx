import React,{useState} from 'react';
import VelvetTabs,{type TabItem} from './VelvetTabs';
// Stable values, not positional indices. Add/remove items here; layout is not fixed to 3.
const items:readonly TabItem[]=[
{value:"choice-1",label:"Collection",content:(<div className="edition" data-print="cover"><span className="edition-id">STARS / 47</span><strong className="edition-title">Nocturne</strong><svg aria-hidden="true" className="edition-print" viewBox="0 0 100 100"><path className="ink" pathLength="1" d="M50 2Q51 44 96 48Q52 51 50 98Q44 52 4 48Q48 42 50 2"/><path className="ink" pathLength="1" d="M10 16a6 6 0 1 0 12 0a6 6 0 1 0 -12 0"/><path className="ink" pathLength="1" d="M71 82a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"/><path className="ink" pathLength="1" d="M83 19a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"/></svg><span className="edition-caption">夜の演奏会プログラム</span></div>)},
{value:"choice-2",label:"Details",content:(<div className="edition"><span className="edition-id">Nocturne / DATA</span><div className="edition-facts" data-layout="folio"><span>開演<b>19:00</b></span><span>演目<b>8 曲</b></span></div><span className="edition-caption">夜の演奏会プログラム</span></div>)},
{value:"choice-3",label:"Notes",content:(<div className="edition"><span className="edition-id">Nocturne / NOTES</span><label className="edition-note">メモ<input type="text" placeholder="気づいたことを記録" aria-label="このタブのメモ"/></label><span className="edition-caption">タブを切り替えても入力を保持します。</span></div>)}
];
export default function Example(){const[value,setValue]=useState('choice-1');return <VelvetTabs items={items} value={value} onValueChange={setValue} aria-label="Velvet Tabs"/>;}
