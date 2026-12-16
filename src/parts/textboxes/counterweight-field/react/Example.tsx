'use client';
import React,{useState} from 'react';
import CounterweightField from './CounterweightField';
/** Native input value belongs to this component. No API or storage is required. */
export default function Example(){
 const [value,setValue]=useState('');
 return <CounterweightField label="荷物の内容" placeholder="例：写真集 2冊" description="発送ラベルに記載する品名" caption="" name="counterweight-field" value={value} onValueChange={setValue} maxLength={120}/>;
}
