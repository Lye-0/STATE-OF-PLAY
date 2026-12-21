'use client';
import React,{useState} from 'react';
import WaxTabletInput from './WaxTabletInput';
/** Native input value belongs to this component. No API or storage is required. */
export default function Example(){
 const [value,setValue]=useState('');
 return <WaxTabletInput label="覚え書き" placeholder="例：帰りに花を買う" description="自分だけのメモ" caption="" name="wax-tablet-input" value={value} onValueChange={setValue} maxLength={120}/>;
}
