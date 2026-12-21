'use client';
import React,{useState} from 'react';
import TerminalField from './TerminalField';
/** Native input value belongs to this component. No API or storage is required. */
export default function Example(){
 const [value,setValue]=useState('');
 return <TerminalField label="コマンドノート" placeholder="あなたのアイデアを記述…" description="実行せずに入力を試せます" caption="LOCAL INPUT" name="terminal-field" value={value} onValueChange={setValue} maxLength={120}/>;
}
