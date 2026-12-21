'use client';
import React,{useState} from 'react';
import RibbonSlotEntry from './RibbonSlotEntry';
/** Native input value belongs to this component. No API or storage is required. */
export default function Example(){
 const [value,setValue]=useState('');
 return <RibbonSlotEntry label="贈る相手" placeholder="例：花子さんへ" description="カードの最初の行に印刷" caption="" name="ribbon-slot-entry" value={value} onValueChange={setValue} maxLength={120}/>;
}
