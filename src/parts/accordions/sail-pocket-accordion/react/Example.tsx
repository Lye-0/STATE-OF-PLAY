'use client';
import React from 'react';
import SailPocketAccordion from './SailPocketAccordion';
const items=[
{value:"section-1",title:"出航",subtitle:"航海日誌",badge:"",content:<><p>南西の風を受けて、湾を出ます。</p><span aria-hidden="true" className="acc-study" data-art="sail"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span></>},
{value:"section-2",title:"沖合",subtitle:"航海日誌",badge:"",content:<><p>水平線の近くに島影が見えます。</p><span aria-hidden="true" className="acc-study" data-art="sail"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span></>},
{value:"section-3",title:"帰港",subtitle:"航海日誌",badge:"",content:<><p>帆を降ろし、防波堤の内側へ進みます。</p><span aria-hidden="true" className="acc-study" data-art="sail"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span></>}
];
export default function Example(){return <SailPocketAccordion items={items} defaultExpanded={['section-1']}/>;}
