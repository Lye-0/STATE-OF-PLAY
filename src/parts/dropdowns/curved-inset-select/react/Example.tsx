'use client';
import React,{useState} from 'react';
import CurvedInsetSelect from './CurvedInsetSelect';
const items=[
  {
    "value": "draft",
    "label": "スタジオ",
    "description": "近い響き",
    "icon": "S",
    "badge": ""
  },
  {
    "value": "review",
    "label": "ホール",
    "description": "豊かな余韻",
    "icon": "M",
    "badge": ""
  },
  {
    "value": "published",
    "label": "大聖堂",
    "description": "長い残響",
    "icon": "L",
    "badge": ""
  }
];
export default function Example(){
 const [value,setValue]=useState(items[0].value);
 return <CurvedInsetSelect label="空間の響き" name="choice" items={items} value={value} onValueChange={setValue}/>;
}
