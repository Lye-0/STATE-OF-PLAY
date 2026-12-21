'use client';
import React,{useState} from 'react';
import CornerScribeField from './CornerScribeField';
/** Native input value belongs to this component. No API or storage is required. */
export default function Example(){
 const [value,setValue]=useState('');
 return <CornerScribeField label="図面番号" placeholder="例：DWG-028" description="図面の右下にある番号" caption="" name="corner-scribe-field" value={value} onValueChange={setValue} maxLength={120}/>;
}
