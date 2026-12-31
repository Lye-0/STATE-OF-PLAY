'use client';
import React from 'react';
import GroupedSettingsFold from './GroupedSettingsFold';
const items=[
{value:"section-1",title:"メンバー権限",subtitle:"ワークスペース",badge:"",content:<><p>管理者は参加者の追加と権限の変更ができます。</p></>},
{value:"section-2",title:"共有リンク",subtitle:"ワークスペース",badge:"",content:<><p>リンクごとに有効期限と閲覧範囲を設定できます。</p></>},
{value:"section-3",title:"変更履歴",subtitle:"ワークスペース",badge:"",content:<><p>過去30日間の変更を記録します。</p></>}
];
export default function Example(){return <GroupedSettingsFold items={items} defaultExpanded={['section-1']}/>;}
