'use client';
import React,{useState} from 'react';
import ObsidianField from './ObsidianField';
/** Native input value belongs to this component. No API or storage is required. */
export default function Example(){
 const [value,setValue]=useState('');
 return <ObsidianField label="プロジェクト名" placeholder="Unknown territory" description="ワークスペースで使う名前" caption="OBSIDIAN \u2014 04" name="obsidian-field" value={value} onValueChange={setValue} maxLength={120}/>;
}
