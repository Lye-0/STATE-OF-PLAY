'use client';
import React from 'react';
import LgcAccordionsLens from './LgcAccordionsLens';
const items=[
{value:"section-1",title:"成形",subtitle:"ガラス工房",badge:"",content:<><p>息を吹き込みながら、溶けたガラスを膨らませます。</p></>},
{value:"section-2",title:"徐冷",subtitle:"ガラス工房",badge:"",content:<><p>炉の温度を下げ、内部の歪みを取り除きます。</p></>},
{value:"section-3",title:"研磨",subtitle:"ガラス工房",badge:"",content:<><p>切り口を滑らかに整えます。</p></>}
];
export default function Example(){return <LgcAccordionsLens items={items} defaultExpanded={['section-1']}/>;}
