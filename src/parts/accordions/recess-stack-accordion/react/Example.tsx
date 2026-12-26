'use client';
import React from 'react';
import RecessStackAccordion from './RecessStackAccordion';
const items=[
{value:"section-1",title:"A面",subtitle:"レコード",badge:"18:20",content:<><p>環境音とピアノを重ねた三つの小品。</p><span aria-hidden="true" className="acc-study" data-art="disc"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span></>},
{value:"section-2",title:"B面",subtitle:"レコード",badge:"22:40",content:<><p>夜の街を歩いて集めたフィールド録音。</p><span aria-hidden="true" className="acc-study" data-art="disc"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span></>},
{value:"section-3",title:"制作ノート",subtitle:"レコード",badge:"Studio 6",content:<><p>スタジオでの録音風景と機材の記録。</p><span aria-hidden="true" className="acc-study" data-art="disc"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span></>}
];
export default function Example(){return <RecessStackAccordion items={items} defaultExpanded={['section-1']}/>;}
