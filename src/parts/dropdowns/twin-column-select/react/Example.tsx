'use client';
import React,{useState} from 'react';
import TwinColumnSelect from './TwinColumnSelect';
const items=[
  {
    "value": "draft",
    "label": "正方形",
    "description": "プロフィール",
    "icon": "1:1",
    "badge": ""
  },
  {
    "value": "review",
    "label": "縦位置",
    "description": "ポートレート",
    "icon": "4:5",
    "badge": ""
  },
  {
    "value": "published",
    "label": "横位置",
    "description": "風景",
    "icon": "3:2",
    "badge": ""
  }
];
export default function Example(){
 const [value,setValue]=useState(items[0].value);
 return <TwinColumnSelect label="写真の比率" name="choice" items={items} value={value} onValueChange={setValue}/>;
}
