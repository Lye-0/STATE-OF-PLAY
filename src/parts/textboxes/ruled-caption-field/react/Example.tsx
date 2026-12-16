'use client';
import React,{useState} from 'react';
import RuledCaptionField from './RuledCaptionField';
/** Native input value belongs to this component. No API or storage is required. */
export default function Example(){
 const [value,setValue]=useState('');
 return <RuledCaptionField label="キャプション" placeholder="例：霧の朝、松本にて" description="写真に添える短い一文" caption="" name="ruled-caption-field" value={value} onValueChange={setValue} maxLength={120}/>;
}
