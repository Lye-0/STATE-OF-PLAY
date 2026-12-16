'use client';
import React,{useState} from 'react';
import CarbonRibbonField from './CarbonRibbonField';
/** Native input value belongs to this component. No API or storage is required. */
export default function Example(){
 const [value,setValue]=useState('');
 return <CarbonRibbonField label="原稿の見出し" placeholder="例：余白について" description="目次に使う短い見出し" caption="" name="carbon-ribbon-field" value={value} onValueChange={setValue} maxLength={120}/>;
}
