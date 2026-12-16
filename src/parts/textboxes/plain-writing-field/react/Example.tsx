'use client';
import React,{useState} from 'react';
import PlainWritingField from './PlainWritingField';
/** Native input value belongs to this component. No API or storage is required. */
export default function Example(){
 const [value,setValue]=useState('');
 return <PlainWritingField label="件名" placeholder="例：次回の打ち合わせ" description="受信者に表示する件名" caption="" name="plain-writing-field" value={value} onValueChange={setValue} maxLength={120}/>;
}
