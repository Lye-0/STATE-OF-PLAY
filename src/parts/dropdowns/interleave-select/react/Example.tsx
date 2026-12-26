'use client';
import React,{useState} from 'react';
import InterleaveSelect from './InterleaveSelect';
const items=[
  {
    "value": "draft",
    "label": "加算",
    "description": "光を重ねる",
    "icon": "＋",
    "badge": ""
  },
  {
    "value": "review",
    "label": "乗算",
    "description": "影を重ねる",
    "icon": "×",
    "badge": ""
  },
  {
    "value": "published",
    "label": "通常",
    "description": "元の色を使う",
    "icon": "＝",
    "badge": ""
  }
];
export default function Example(){
 const [value,setValue]=useState(items[0].value);
 return <InterleaveSelect label="レイヤー合成" name="choice" items={items} value={value} onValueChange={setValue}/>;
}
