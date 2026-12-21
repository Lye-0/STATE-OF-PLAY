'use client';
import React,{useState} from 'react';
import InterleafEntry from './InterleafEntry';
/** Native input value belongs to this component. No API or storage is required. */
export default function Example(){
 const [value,setValue]=useState('');
 return <InterleafEntry label="しおりの名前" placeholder="例：第二章の冒頭" description="読書中の位置を記録します" caption="" name="interleaf-entry" value={value} onValueChange={setValue} maxLength={120}/>;
}
