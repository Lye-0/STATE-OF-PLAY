'use client';
import React,{useState} from 'react';
import EssentialField from './EssentialField';
/** Native input value belongs to this component. No API or storage is required. */
export default function Example(){
 const [value,setValue]=useState('');
 return <EssentialField label="表示名" placeholder="例：ひなた" description="他のメンバーにも表示されます" caption="" name="essential-field" value={value} onValueChange={setValue} maxLength={120}/>;
}
