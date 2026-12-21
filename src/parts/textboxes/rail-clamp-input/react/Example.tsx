'use client';
import React,{useState} from 'react';
import RailClampInput from './RailClampInput';
/** Native input value belongs to this component. No API or storage is required. */
export default function Example(){
 const [value,setValue]=useState('');
 return <RailClampInput label="部品番号" placeholder="例：MX-024" description="組立図に記載された番号" caption="" name="rail-clamp-input" value={value} onValueChange={setValue} maxLength={120}/>;
}
