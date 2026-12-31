import React,{useState} from 'react';
import BinderWingTabs,{type TabItem} from './BinderWingTabs';
// Stable values, not positional indices. Add/remove items here; layout is not fixed to 3.
const items:readonly TabItem[]=[
{value:"choice-1",label:"標本",content:(<div className="edition" data-print="cover"><span className="edition-id">LEAF / 02</span><strong className="edition-title">Herbarium</strong><svg aria-hidden="true" className="edition-print" viewBox="0 0 100 100"><path className="ink" pathLength="1" d="M49 90Q-13 79 16 8Q60 33 49 90 M53 73Q42 10 92 9Q98 56 53 73"/><path pathLength="1" d="M51 95L51 67M4 45Q-2 88 44 94"/></svg><span className="edition-caption">山野草の標本帳</span></div>)},
{value:"choice-2",label:"採集",content:(<div className="edition"><span className="edition-id">Herbarium / DATA</span><div className="edition-facts" data-layout="folio"><span>採取地<b>穂高</b></span><span>標本数<b>024</b></span></div><span className="edition-caption">山野草の標本帳</span></div>)},
{value:"choice-3",label:"手記",content:(<div className="edition"><span className="edition-id">Herbarium / NOTES</span><label className="edition-note">手記<input type="text" placeholder="気づいたことを記録" aria-label="このタブの手記"/></label><span className="edition-caption">タブを切り替えても入力を保持します。</span></div>)}
];
export default function Example(){const[value,setValue]=useState('choice-1');return <BinderWingTabs items={items} value={value} onValueChange={setValue} aria-label="Binder Wing Tabs"/>;}
