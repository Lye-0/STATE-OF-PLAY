'use client';
import React,{useState} from 'react';
import CompactTextEntry from './CompactTextEntry';
/** Native input value belongs to this component. No API or storage is required. */
export default function Example(){
 const [value,setValue]=useState('');
 return <CompactTextEntry label="管理番号" placeholder="例：A-042" description="番号の先頭にある英字も入力" caption="" name="compact-text-entry" value={value} onValueChange={setValue} maxLength={120}/>;
}
