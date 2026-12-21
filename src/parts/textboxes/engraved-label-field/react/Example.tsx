'use client';
import React,{useState} from 'react';
import EngravedLabelField from './EngravedLabelField';
/** Native input value belongs to this component. No API or storage is required. */
export default function Example(){
 const [value,setValue]=useState('');
 return <EngravedLabelField label="刻印する文字" placeholder="例：H. Mori" description="大文字と小文字を区別します" caption="" name="engraved-label-field" value={value} onValueChange={setValue} maxLength={120}/>;
}
