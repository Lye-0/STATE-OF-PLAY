import React,{useState} from 'react';
import PlainDocumentTabs,{type TabItem} from './PlainDocumentTabs';
// Stable values, not positional indices. Add/remove items here; layout is not fixed to 3.
const items:readonly TabItem[]=[
{value:"choice-1",label:"原稿",content:(<div className="edition" data-print="cover"><span className="edition-id">FOLD / 32</span><strong className="edition-title">原稿管理</strong><svg aria-hidden="true" className="edition-print" viewBox="0 0 100 100"><path className="ink" pathLength="1" d="M4 9l13 -6v62l-13 24z"/><path pathLength="1" d="M19 13l13 -6v62l-13 24z"/><path className="ink" pathLength="1" d="M34 17l13 -6v62l-13 24z"/><path pathLength="1" d="M49 21l13 -6v62l-13 24z"/><path className="ink" pathLength="1" d="M64 25l13 -6v62l-13 24z"/><path pathLength="1" d="M79 29l13 -6v62l-13 24z"/></svg><span className="edition-caption">編集中のドキュメント</span></div>)},
{value:"choice-2",label:"校正",content:(<div className="edition"><span className="edition-id">原稿管理 / DATA</span><div className="edition-facts" data-layout="folio"><span>文字数<b>3,124</b></span><span>校正<b>2 回</b></span></div><span className="edition-caption">編集中のドキュメント</span></div>)},
{value:"choice-3",label:"メモ",content:(<div className="edition"><span className="edition-id">原稿管理 / NOTES</span><label className="edition-note">メモ<input type="text" placeholder="気づいたことを記録" aria-label="このタブのメモ"/></label><span className="edition-caption">タブを切り替えても入力を保持します。</span></div>)}
];
export default function Example(){const[value,setValue]=useState('choice-1');return <PlainDocumentTabs items={items} value={value} onValueChange={setValue} aria-label="Plain Document Tabs"/>;}
