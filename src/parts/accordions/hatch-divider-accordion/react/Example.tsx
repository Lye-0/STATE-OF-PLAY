'use client';
import React from 'react';
import HatchDividerAccordion from './HatchDividerAccordion';
const items=[
{value:"section-1",title:"網点",subtitle:"印刷仕様",badge:"",content:<><p>写真を細かな点に分け、濃淡を印刷に置き換えます。</p></>},
{value:"section-2",title:"見当合わせ",subtitle:"印刷仕様",badge:"",content:<><p>十字の印を重ねて版の位置を確認します。</p></>},
{value:"section-3",title:"色校正",subtitle:"印刷仕様",badge:"",content:<><p>実際の紙に試し刷りし、色の差を調整します。</p></>}
];
export default function Example(){return <HatchDividerAccordion items={items} defaultExpanded={['section-1']}/>;}
