'use client';
import React,{useState} from 'react';
import RibbonField from './RibbonField';
/** Native input value belongs to this component. No API or storage is required. */
export default function Example(){
 const [value,setValue]=useState('');
 return <RibbonField label="アイデアのタイトル" placeholder="ひらめきを、結んでおく。" description="見出しとして使う一言" caption="KEEP / 09" name="ribbon-field" value={value} onValueChange={setValue} maxLength={120}/>;
}
