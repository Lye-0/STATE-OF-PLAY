'use client';
import React,{useState} from 'react';
import DenseListSelect from './DenseListSelect';
const items=[
  {
    "value": "draft",
    "label": "最小",
    "description": "24px",
    "icon": "S",
    "badge": ""
  },
  {
    "value": "review",
    "label": "標準",
    "description": "36px",
    "icon": "M",
    "badge": ""
  },
  {
    "value": "published",
    "label": "ゆったり",
    "description": "48px",
    "icon": "L",
    "badge": ""
  }
];
export default function Example(){
 const [value,setValue]=useState(items[0].value);
 return <DenseListSelect label="表示密度" name="choice" items={items} value={value} onValueChange={setValue}/>;
}
