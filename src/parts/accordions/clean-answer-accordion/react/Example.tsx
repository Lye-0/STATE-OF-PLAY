'use client';
import React from 'react';
import CleanAnswerAccordion from './CleanAnswerAccordion';
const items=[
{value:"section-1",title:"予約方法",subtitle:"予約案内",badge:"",content:<><p>空き日を選び、参加人数と連絡先を入力してください。</p></>},
{value:"section-2",title:"日程の変更",subtitle:"予約案内",badge:"",content:<><p>前日の正午まで、予約一覧から変更できます。</p></>},
{value:"section-3",title:"キャンセル",subtitle:"予約案内",badge:"",content:<><p>予約詳細の「取り消す」から手続きできます。</p></>}
];
export default function Example(){return <CleanAnswerAccordion items={items} defaultExpanded={['section-1']}/>;}
