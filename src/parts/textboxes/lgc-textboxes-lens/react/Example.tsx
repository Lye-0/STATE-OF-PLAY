'use client';
import React,{useState} from 'react';
import LgcTextboxesLens from './LgcTextboxesLens';
/** Native input value belongs to this component. No API or storage is required. */
export default function Example(){
 const [value,setValue]=useState('');
 return <LgcTextboxesLens label="アルバム名" placeholder="例：水辺の風景" description="共有ページにも表示されます" caption="" name="lgc-textboxes-lens" value={value} onValueChange={setValue} maxLength={120}/>;
}
