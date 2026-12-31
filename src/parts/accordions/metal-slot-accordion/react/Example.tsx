'use client';
import React from 'react';
import MetalSlotAccordion from './MetalSlotAccordion';
const items=[
{value:"section-1",title:"入力設定",subtitle:"録音機",badge:"",content:<><span aria-hidden="true" className="acc-study" data-art="meters"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span><p>外部マイクを接続し、入力先を切り替えます。</p></>},
{value:"section-2",title:"レベル調整",subtitle:"録音機",badge:"",content:<><span aria-hidden="true" className="acc-study" data-art="meters"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span><p>一番大きな音に合わせてゲインを調節します。</p></>},
{value:"section-3",title:"モニター",subtitle:"録音機",badge:"",content:<><span aria-hidden="true" className="acc-study" data-art="meters"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span><p>ヘッドホンで左右の音量差を確認します。</p></>}
];
export default function Example(){return <MetalSlotAccordion items={items} defaultExpanded={['section-1']}/>;}
