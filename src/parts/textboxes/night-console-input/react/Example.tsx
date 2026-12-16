'use client';
import React,{useState} from 'react';
import NightConsoleInput from './NightConsoleInput';
/** Native input value belongs to this component. No API or storage is required. */
export default function Example(){
 const [value,setValue]=useState('');
 return <NightConsoleInput label="ホスト名" placeholder="例：studio-local" description="接続先を識別する名前" caption="" name="night-console-input" value={value} onValueChange={setValue} maxLength={120}/>;
}
