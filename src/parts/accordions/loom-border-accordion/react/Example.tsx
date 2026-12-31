'use client';
import React from 'react';
import LoomBorderAccordion from './LoomBorderAccordion';
const items=[
{value:"section-1",title:"経糸を張る",subtitle:"手織り",badge:"",content:<><span aria-hidden="true" className="acc-study" data-art="warp"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span><p>長さを揃え、交互に糸を筬に通します。</p></>},
{value:"section-2",title:"緯糸を通す",subtitle:"手織り",badge:"",content:<><span aria-hidden="true" className="acc-study" data-art="warp"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span><p>杼を左右に渡し、隙間がないように打ち込みます。</p></>},
{value:"section-3",title:"端を結ぶ",subtitle:"手織り",badge:"",content:<><span aria-hidden="true" className="acc-study" data-art="warp"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span><p>少しずつ束に分け、ほどけないよう結びます。</p></>}
];
export default function Example(){return <LoomBorderAccordion items={items} defaultExpanded={['section-1']}/>;}
