'use client';
import React,{useState} from 'react';
import WritingSaddle from './WritingSaddle';
/** Native input value belongs to this component. No API or storage is required. */
export default function Example(){
 const [value,setValue]=useState('');
 return <WritingSaddle label="著者名" placeholder="例：森 透" description="表紙に載せる名前" caption="" name="writing-saddle" value={value} onValueChange={setValue} maxLength={120}/>;
}
