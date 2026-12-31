'use client';
import React from 'react';
import LinenTabAccordion from './LinenTabAccordion';
const items=[
{value:"section-1",title:"リネン",subtitle:"布見本",badge:"",content:<><span aria-hidden="true" className="acc-study" data-art="fabric"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span><p>吸水性が高く、使い込むほどに柔らかくなります。</p></>},
{value:"section-2",title:"コットン",subtitle:"布見本",badge:"",content:<><span aria-hidden="true" className="acc-study" data-art="fabric"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span><p>肌触りが柔らかく、日常の手入れも簡単です。</p></>},
{value:"section-3",title:"ウール",subtitle:"布見本",badge:"",content:<><span aria-hidden="true" className="acc-study" data-art="fabric"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span><p>繊維に含まれる空気が暖かさを保ちます。</p></>}
];
export default function Example(){return <LinenTabAccordion items={items} defaultExpanded={['section-1']}/>;}
