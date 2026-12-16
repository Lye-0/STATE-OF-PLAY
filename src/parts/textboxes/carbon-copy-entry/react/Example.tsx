'use client';
import React,{useState} from 'react';
import CarbonCopyEntry from './CarbonCopyEntry';
/** Native input value belongs to this component. No API or storage is required. */
export default function Example(){
 const [value,setValue]=useState('');
 return <CarbonCopyEntry label="控えの宛名" placeholder="例：青山編集室" description="発行する控えに記載されます" caption="" name="carbon-copy-entry" value={value} onValueChange={setValue} maxLength={120}/>;
}
