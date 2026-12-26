'use client';
import React,{useState} from 'react';
import ThumbIndexSelect from './ThumbIndexSelect';
const items=[
  {
    "value": "draft",
    "label": "素材",
    "description": "紙とインク",
    "icon": "A",
    "badge": ""
  },
  {
    "value": "review",
    "label": "制作",
    "description": "版と刷り",
    "icon": "B",
    "badge": ""
  },
  {
    "value": "published",
    "label": "仕上げ",
    "description": "製本と加工",
    "icon": "C",
    "badge": ""
  }
];
export default function Example(){
 const [value,setValue]=useState(items[0].value);
 return <ThumbIndexSelect label="見出し索引" name="choice" items={items} value={value} onValueChange={setValue}/>;
}
