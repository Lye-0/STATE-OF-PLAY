'use client';
import React from 'react';
import TopographicStepAccordion from './TopographicStepAccordion';
const items=[
{value:"section-1",title:"登山口",subtitle:"山歩き",badge:"620 m",content:<><p>沢沿いの道を進み、最初の分岐を右へ。</p><span aria-hidden="true" className="acc-study" data-art="map"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span></>},
{value:"section-2",title:"稜線",subtitle:"山歩き",badge:"984 m",content:<><p>低い尾根を越えると視界が開けます。</p><span aria-hidden="true" className="acc-study" data-art="map"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span></>},
{value:"section-3",title:"山頂",subtitle:"山歩き",badge:"1,206 m",content:<><p>三角点の先から湖が見えます。</p><span aria-hidden="true" className="acc-study" data-art="map"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span></>}
];
export default function Example(){return <TopographicStepAccordion items={items} defaultExpanded={['section-1']}/>;}
