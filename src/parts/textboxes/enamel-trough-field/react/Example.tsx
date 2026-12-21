'use client';
import React,{useState} from 'react';
import EnamelTroughField from './EnamelTroughField';
/** Native input value belongs to this component. No API or storage is required. */
export default function Example(){
 const [value,setValue]=useState('');
 return <EnamelTroughField label="色の名前" placeholder="例：青磁" description="パレットに表示する名前" caption="" name="enamel-trough-field" value={value} onValueChange={setValue} maxLength={120}/>;
}
