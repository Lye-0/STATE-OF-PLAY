'use client';
import React from 'react';
import BookSpineAccordion from './BookSpineAccordion';
const items=[
{value:"section-1",title:"海辺の家",subtitle:"冬の短編集",badge:"",content:<><p>夜明け前の防波堤で、二人は古い鍵を拾った。</p></>},
{value:"section-2",title:"岬の灯り",subtitle:"冬の短編集",badge:"",content:<><p>霧の深い日だけ、対岸の窓に明かりがともる。</p></>},
{value:"section-3",title:"冬の手紙",subtitle:"冬の短編集",badge:"",content:<><p>雪のない町から、白紙の便りが届いた。</p></>}
];
export default function Example(){return <BookSpineAccordion items={items} defaultExpanded={['section-1']}/>;}
