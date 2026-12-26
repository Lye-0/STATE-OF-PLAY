'use client';
import React,{useState} from 'react';
import EverydaySelect from './EverydaySelect';
const items=[
  {
    "value": "draft",
    "label": "すぐに",
    "description": "更新ごと",
    "icon": "1",
    "badge": ""
  },
  {
    "value": "review",
    "label": "まとめて",
    "description": "毎日18時",
    "icon": "2",
    "badge": ""
  },
  {
    "value": "published",
    "label": "週に一度",
    "description": "月曜の朝",
    "icon": "3",
    "badge": ""
  }
];
export default function Example(){
 const [value,setValue]=useState(items[0].value);
 return <EverydaySelect label="通知の頻度" name="choice" items={items} value={value} onValueChange={setValue}/>;
}
