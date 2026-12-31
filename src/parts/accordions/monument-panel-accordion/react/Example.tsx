'use client';
import React from 'react';
import MonumentPanelAccordion from './MonumentPanelAccordion';
const items=[
{value:"section-1",title:"石の回廊",subtitle:"建築散歩",badge:"",content:<><span aria-hidden="true" className="acc-study" data-art="pillars"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span><p>高い石柱の間に、午後の光が斜めに差します。</p></>},
{value:"section-2",title:"中庭",subtitle:"建築散歩",badge:"",content:<><span aria-hidden="true" className="acc-study" data-art="pillars"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span><p>中央の水盤に、周囲の建物が映ります。</p></>},
{value:"section-3",title:"展望室",subtitle:"建築散歩",badge:"",content:<><span aria-hidden="true" className="acc-study" data-art="pillars"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span><p>北側の窓から旧市街を一望できます。</p></>}
];
export default function Example(){return <MonumentPanelAccordion items={items} defaultExpanded={['section-1']}/>;}
