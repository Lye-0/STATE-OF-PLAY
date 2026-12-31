'use client';
import React from 'react';
import SuspensionAccordion from './SuspensionAccordion';
const items=[
{value:"section-1",title:"吊り位置",subtitle:"展示設営",badge:"",content:<><span aria-hidden="true" className="acc-study" data-art="gallery"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span><p>作品の中心を目線の高さに合わせます。</p></>},
{value:"section-2",title:"照明",subtitle:"展示設営",badge:"",content:<><span aria-hidden="true" className="acc-study" data-art="gallery"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span><p>ガラスの映り込みを避けて角度を調整します。</p></>},
{value:"section-3",title:"導線",subtitle:"展示設営",badge:"",content:<><span aria-hidden="true" className="acc-study" data-art="gallery"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span><p>出入口に十分な通路幅を確保します。</p></>}
];
export default function Example(){return <SuspensionAccordion items={items} defaultExpanded={['section-1']}/>;}
