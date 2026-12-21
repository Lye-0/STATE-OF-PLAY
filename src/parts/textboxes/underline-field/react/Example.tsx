'use client';
import React,{useState} from 'react';
import UnderlineField from './UnderlineField';
/** Native input value belongs to this component. No API or storage is required. */
export default function Example(){
 const [value,setValue]=useState('');
 return <UnderlineField label="タイトル" placeholder="シンプルな、はじまり。" description="一覧に表示する見出し" caption="" name="underline-field" value={value} onValueChange={setValue} maxLength={120}/>;
}
