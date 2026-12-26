'use client';
import React from 'react';
import SpoolNotesAccordion from './SpoolNotesAccordion';
const items=[
{value:"section-1",title:"雨の舗道",subtitle:"録音ノート",badge:"02:18",content:<><p>傘に当たる雨音と、車の走行音を収録。</p><span aria-hidden="true" className="acc-study" data-art="wave"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span></>},
{value:"section-2",title:"駅のホーム",subtitle:"録音ノート",badge:"04:22",content:<><p>列車が過ぎたあとの残響を収録。</p><span aria-hidden="true" className="acc-study" data-art="wave"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span></>},
{value:"section-3",title:"海辺の朝",subtitle:"録音ノート",badge:"05:13",content:<><p>潮が満ちる前の波音を収録。</p><span aria-hidden="true" className="acc-study" data-art="wave"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span></>}
];
export default function Example(){return <SpoolNotesAccordion items={items} defaultExpanded={['section-1']}/>;}
