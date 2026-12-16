'use client';
import React,{useState} from 'react';
import PorcelainLipInput from './PorcelainLipInput';
/** Native input value belongs to this component. No API or storage is required. */
export default function Example(){
 const [value,setValue]=useState('');
 return <PorcelainLipInput label="作品名" placeholder="例：白磁の鉢" description="展示名札に使うタイトル" caption="" name="porcelain-lip-input" value={value} onValueChange={setValue} maxLength={120}/>;
}
