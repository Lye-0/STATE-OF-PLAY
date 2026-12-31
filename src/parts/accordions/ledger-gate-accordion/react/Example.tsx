'use client';
import React from 'react';
import LedgerGateAccordion from './LedgerGateAccordion';
const items=[
{value:"section-1",title:"入金",subtitle:"月次帳簿",badge:"¥128,000",content:<><p>請求書と振込の記録を照合します。</p></>},
{value:"section-2",title:"支出",subtitle:"月次帳簿",badge:"¥42,300",content:<><p>領収書を費目ごとに整理して記録します。</p></>},
{value:"section-3",title:"残高",subtitle:"月次帳簿",badge:"¥85,700",content:<><p>月末の口座残高と帳簿を照合します。</p></>}
];
export default function Example(){return <LedgerGateAccordion items={items} defaultExpanded={['section-1']}/>;}
