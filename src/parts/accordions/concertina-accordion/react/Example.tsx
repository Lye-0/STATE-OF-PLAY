'use client';
import React from 'react';
import ConcertinaAccordion from './ConcertinaAccordion';
const items=[
{value:"section-1",title:"前奏曲",subtitle:"演奏会",badge:"03:40",content:<><span aria-hidden="true" className="acc-study" data-art="score"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span><p>ピアノと弦楽四重奏による、ゆるやかな導入。</p></>},
{value:"section-2",title:"間奏曲",subtitle:"演奏会",badge:"04:15",content:<><span aria-hidden="true" className="acc-study" data-art="score"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span><p>短い休符のあと、独奏の旋律が始まります。</p></>},
{value:"section-3",title:"終曲",subtitle:"演奏会",badge:"07:30",content:<><span aria-hidden="true" className="acc-study" data-art="score"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span><p>すべての楽器が重なり、最初の主題へ戻ります。</p></>}
];
export default function Example(){return <ConcertinaAccordion items={items} defaultExpanded={['section-1']}/>;}
