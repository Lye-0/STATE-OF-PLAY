'use client';
import React,{useState} from 'react';
import BlueprintNote from './BlueprintNote';
/** Native input value belongs to this component. No API or storage is required. */
export default function Example(){
 const [value,setValue]=useState('');
 return <BlueprintNote label="設計メモ" placeholder="次の一手を、設計する。" description="仕様や寸法を行ごとに記録" caption="REV. 01 / DRAFT" name="blueprint-note" value={value} onValueChange={setValue} maxLength={500}/>;
}
