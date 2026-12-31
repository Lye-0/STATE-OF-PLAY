'use client';
import React,{useState} from 'react';
import HexBolsterSelect from './HexBolsterSelect';
const items=[
  {
    "value": "draft",
    "label": "節電",
    "description": "負荷を抑える",
    "icon": "1×",
    "badge": ""
  },
  {
    "value": "review",
    "label": "標準",
    "description": "推奨設定",
    "icon": "2×",
    "badge": ""
  },
  {
    "value": "published",
    "label": "高精細",
    "description": "細部を優先",
    "icon": "4×",
    "badge": ""
  }
];
export default function Example(){
 const [value,setValue]=useState(items[0].value);
 return <HexBolsterSelect label="描画品質" name="choice" items={items} value={value} onValueChange={setValue}/>;
}
