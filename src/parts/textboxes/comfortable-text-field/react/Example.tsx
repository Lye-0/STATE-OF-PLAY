'use client';
import React,{useState} from 'react';
import ComfortableTextField from './ComfortableTextField';
/** Native input value belongs to this component. No API or storage is required. */
export default function Example(){
 const [value,setValue]=useState('');
 return <ComfortableTextField label="氏名" placeholder="例：山田 花子" description="姓と名の間にスペース" caption="" name="comfortable-text-field" value={value} onValueChange={setValue} maxLength={120}/>;
}
