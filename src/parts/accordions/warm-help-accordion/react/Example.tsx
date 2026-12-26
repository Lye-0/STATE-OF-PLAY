'use client';
import React from 'react';
import WarmHelpAccordion from './WarmHelpAccordion';
const items=[
{value:"section-1",title:"返品について",subtitle:"お届け後",badge:"",content:<><p>到着から14日以内に注文番号を添えてご連絡ください。</p></>},
{value:"section-2",title:"商品の交換",subtitle:"お届け後",badge:"",content:<><p>同じ商品の在庫がある場合に交換できます。</p></>},
{value:"section-3",title:"お問い合わせ",subtitle:"お届け後",badge:"",content:<><p>注文履歴で対象の商品を選び、サポートへご相談ください。</p></>}
];
export default function Example(){return <WarmHelpAccordion items={items} defaultExpanded={['section-1']}/>;}
