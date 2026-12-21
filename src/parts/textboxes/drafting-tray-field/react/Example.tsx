'use client';
import React,{useState} from 'react';
import DraftingTrayField from './DraftingTrayField';
/** Native input value belongs to this component. No API or storage is required. */
export default function Example(){
 const [value,setValue]=useState('');
 return <DraftingTrayField label="レイヤー名" placeholder="例：平面図" description="用途ごとに名前を付けます" caption="" name="drafting-tray-field" value={value} onValueChange={setValue} maxLength={120}/>;
}
