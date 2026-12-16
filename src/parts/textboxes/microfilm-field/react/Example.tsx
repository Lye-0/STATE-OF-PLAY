'use client';
import React,{useState} from 'react';
import MicrofilmField from './MicrofilmField';
/** Native input value belongs to this component. No API or storage is required. */
export default function Example(){
 const [value,setValue]=useState('');
 return <MicrofilmField label="フィルム番号" placeholder="例：F-24 / 036" description="リールの側面にある番号" caption="" name="microfilm-field" value={value} onValueChange={setValue} maxLength={120}/>;
}
