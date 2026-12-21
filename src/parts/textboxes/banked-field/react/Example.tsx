'use client';
import React,{useState} from 'react';
import BankedField from './BankedField';
/** Native input value belongs to this component. No API or storage is required. */
export default function Example(){
 const [value,setValue]=useState('');
 return <BankedField label="口座の別名" placeholder="例：生活費" description="明細に表示する名前" caption="" name="banked-field" value={value} onValueChange={setValue} maxLength={120}/>;
}
