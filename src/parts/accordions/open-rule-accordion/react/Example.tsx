'use client';
import React from 'react';
import OpenRuleAccordion from './OpenRuleAccordion';
const items=[
{value:"section-1",title:"開く",subtitle:"キーボード",badge:"",content:<><p>見出しにフォーカスしてEnterかSpaceを押します。</p></>},
{value:"section-2",title:"移動する",subtitle:"キーボード",badge:"",content:<><p>上下キーで前後の見出しへ移動できます。</p></>},
{value:"section-3",title:"戻る",subtitle:"キーボード",badge:"",content:<><p>Homeキーで先頭の見出しに移動します。</p></>}
];
export default function Example(){return <OpenRuleAccordion items={items} defaultExpanded={['section-1']}/>;}
