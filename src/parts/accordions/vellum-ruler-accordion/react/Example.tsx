'use client';
import React from 'react';
import VellumRulerAccordion from './VellumRulerAccordion';
const items=[
{value:"section-1",title:"余白",subtitle:"版面設計",badge:"24 mm",content:<><p>紙の端から本文までの距離を決めます。</p><span aria-hidden="true" className="acc-study" data-art="rule"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span></>},
{value:"section-2",title:"段組み",subtitle:"版面設計",badge:"2 cols",content:<><p>一行の文字数に応じて段数を決めます。</p><span aria-hidden="true" className="acc-study" data-art="rule"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span></>},
{value:"section-3",title:"行送り",subtitle:"版面設計",badge:"18 pt",content:<><p>文字の大きさに合わせて行間を調整します。</p><span aria-hidden="true" className="acc-study" data-art="rule"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span></>}
];
export default function Example(){return <VellumRulerAccordion items={items} defaultExpanded={['section-1']}/>;}
