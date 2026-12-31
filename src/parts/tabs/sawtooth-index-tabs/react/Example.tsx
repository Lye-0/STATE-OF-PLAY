import React,{useState} from 'react';
import SawtoothIndexTabs,{type TabItem} from './SawtoothIndexTabs';
// Stable values, not positional indices. Add/remove items here; layout is not fixed to 3.
const items:readonly TabItem[]=[
{value:"choice-1",label:"山行",content:(<div className="edition" data-print="recto"><span className="edition-id">PEAK / 37</span><strong className="edition-title">Ridgeline</strong><svg aria-hidden="true" className="edition-print" viewBox="0 0 100 100"><path className="ink" pathLength="1" d="M10 25a12 12 0 1 0 24 0a12 12 0 1 0 -24 0"/><path className="ink" pathLength="1" d="M2 86L38 40L49 53L70 22L98 86ZM33 86L56 60L63 72L77 56L89 86Z"/><path pathLength="1" d="M3 94H98"/></svg><span className="edition-caption">稜線を歩く縦走コース</span></div>)},
{value:"choice-2",label:"行程",content:(<div className="edition"><span className="edition-id">Ridgeline / DATA</span><div className="edition-facts" data-layout="figures"><span>距離<b>8.4 km</b></span><span>高低差<b>620 m</b></span></div><span className="edition-caption">稜線を歩く縦走コース</span></div>)},
{value:"choice-3",label:"記録",content:(<div className="edition"><span className="edition-id">Ridgeline / NOTES</span><label className="edition-note">記録<input type="text" placeholder="気づいたことを記録" aria-label="このタブの記録"/></label><span className="edition-caption">タブを切り替えても入力を保持します。</span></div>)}
];
export default function Example(){const[value,setValue]=useState('choice-1');return <SawtoothIndexTabs items={items} value={value} onValueChange={setValue} aria-label="Sawtooth Index Tabs"/>;}
