'use client';
import React,{useState} from 'react';
import PrismField from './PrismField';
/** Native input value belongs to this component. No API or storage is required. */
export default function Example(){
 const [value,setValue]=useState('');
 return <PrismField label="観測したことば" placeholder="A spectrum of ideas" description="内容を短い言葉で" caption="REFRACTION / 08" name="prism-field" value={value} onValueChange={setValue} maxLength={120}/>;
}
