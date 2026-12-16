'use client';
import React,{useState} from 'react';
import LgcTextboxesMist from './LgcTextboxesMist';
/** Native input value belongs to this component. No API or storage is required. */
export default function Example(){
 const [value,setValue]=useState('');
 return <LgcTextboxesMist label="フォルダ名" placeholder="例：参考写真" description="保存先の名前" caption="" name="lgc-textboxes-mist" value={value} onValueChange={setValue} maxLength={120}/>;
}
