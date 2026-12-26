'use client';
import React from 'react';
import GussetFileAccordion from './GussetFileAccordion';
const items=[
{value:"section-1",title:"契約書",subtitle:"保管資料",badge:"",content:<><p>契約日ごとに原本と更新履歴をまとめています。</p></>},
{value:"section-2",title:"見積書",subtitle:"保管資料",badge:"",content:<><p>案件名と発行日から見積もりを探せます。</p></>},
{value:"section-3",title:"納品書",subtitle:"保管資料",badge:"",content:<><p>受領印のある控えを年度別に保管しています。</p></>}
];
export default function Example(){return <GussetFileAccordion items={items} defaultExpanded={['section-1']}/>;}
