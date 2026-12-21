'use client';
import React,{useState} from 'react';
import WarmContactInput from './WarmContactInput';
/** Native input value belongs to this component. No API or storage is required. */
export default function Example(){
 const [value,setValue]=useState('');
 return <WarmContactInput label="お名前" placeholder="例：佐藤 美咲" description="ご連絡時にお呼びするお名前" caption="" name="warm-contact-input" value={value} onValueChange={setValue} maxLength={120}/>;
}
