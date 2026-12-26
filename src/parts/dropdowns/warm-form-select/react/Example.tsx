'use client';
import React,{useState} from 'react';
import WarmFormSelect from './WarmFormSelect';
const items=[
  {
    "value": "draft",
    "label": "本人",
    "description": "登録メール",
    "icon": "自",
    "badge": ""
  },
  {
    "value": "review",
    "label": "代理人",
    "description": "担当者のメール",
    "icon": "代",
    "badge": ""
  },
  {
    "value": "published",
    "label": "窓口",
    "description": "共通アドレス",
    "icon": "窓",
    "badge": ""
  }
];
export default function Example(){
 const [value,setValue]=useState(items[0].value);
 return <WarmFormSelect label="返信先" name="choice" items={items} value={value} onValueChange={setValue}/>;
}
