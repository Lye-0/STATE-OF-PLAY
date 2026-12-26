'use client';
import React from 'react';
import OutlineAccordion from './OutlineAccordion';
const items=[
{value:"section-1",title:"カード払い",subtitle:"お支払い",badge:"",content:<><p>ご本人名義のカードをお使いください。</p></>},
{value:"section-2",title:"銀行振込",subtitle:"お支払い",badge:"",content:<><p>請求書の発行日から7日以内にお振り込みください。</p></>},
{value:"section-3",title:"領収書",subtitle:"お支払い",badge:"",content:<><p>決済後に注文履歴から取得できます。</p></>}
];
export default function Example(){return <OutlineAccordion items={items} defaultExpanded={['section-1']}/>;}
