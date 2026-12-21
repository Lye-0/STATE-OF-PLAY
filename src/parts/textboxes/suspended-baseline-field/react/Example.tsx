'use client';
import React,{useState} from 'react';
import SuspendedBaselineField from './SuspendedBaselineField';
/** Native input value belongs to this component. No API or storage is required. */
export default function Example(){
 const [value,setValue]=useState('');
 return <SuspendedBaselineField label="副題" placeholder="例：時間と光の記録" description="タイトルの下に表示されます" caption="" name="suspended-baseline-field" value={value} onValueChange={setValue} maxLength={120}/>;
}
