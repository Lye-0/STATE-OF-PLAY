'use client';
import React from 'react';
import CradleFoldAccordion from './CradleFoldAccordion';
const items=[
{value:"section-1",title:"脚の取り付け",subtitle:"家具の組立",badge:"",content:<><span aria-hidden="true" className="acc-study" data-art="stand"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span><p>左右の脚を開き、横木の穴に合わせます。</p></>},
{value:"section-2",title:"天板の固定",subtitle:"家具の組立",badge:"",content:<><span aria-hidden="true" className="acc-study" data-art="stand"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span><p>四隅のねじを対角線の順に締めます。</p></>},
{value:"section-3",title:"高さの調整",subtitle:"家具の組立",badge:"",content:<><span aria-hidden="true" className="acc-study" data-art="stand"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span><p>床面に合わせて足元の調整ねじを回します。</p></>}
];
export default function Example(){return <CradleFoldAccordion items={items} defaultExpanded={['section-1']}/>;}
