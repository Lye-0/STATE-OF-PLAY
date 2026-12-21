'use client';
import React,{useState} from 'react';
import PunchedField from './PunchedField';
/** Native input value belongs to this component. No API or storage is required. */
export default function Example(){
 const [value,setValue]=useState('');
 return <PunchedField label="整理番号" placeholder="例：A-031" description="台帳の左上にある番号" caption="" name="punched-field" value={value} onValueChange={setValue} maxLength={120}/>;
}
