'use client';
import React from 'react';
import CompactDisclosure from './CompactDisclosure';
const items=[
{value:"section-1",title:"発送の目安",subtitle:"配送ガイド",badge:"",content:<><p>通常、ご注文から2営業日以内に発送します。</p></>},
{value:"section-2",title:"追跡方法",subtitle:"配送ガイド",badge:"",content:<><p>発送メールに記載された番号で配送状況を確認できます。</p></>},
{value:"section-3",title:"住所の修正",subtitle:"配送ガイド",badge:"",content:<><p>発送前であれば、注文履歴から配送先を変更できます。</p></>}
];
export default function Example(){return <CompactDisclosure items={items} defaultExpanded={['section-1']}/>;}
