'use client';
import React from 'react';
import NotchedAccordion from './NotchedAccordion';
const items=[
{value:"section-1",title:"起動確認",subtitle:"機材点検",badge:"",content:<><p>電源ランプが点灯し、異音がないか確認します。</p></>},
{value:"section-2",title:"通信試験",subtitle:"機材点検",badge:"",content:<><p>試験信号を送り、応答の有無を確認します。</p></>},
{value:"section-3",title:"終了処理",subtitle:"機材点検",badge:"",content:<><p>ログを保存してから電源を切ります。</p></>}
];
export default function Example(){return <NotchedAccordion items={items} defaultExpanded={['section-1']}/>;}
