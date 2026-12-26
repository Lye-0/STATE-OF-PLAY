'use client';
import React,{useState} from 'react';
import MarginaliaSelect from './MarginaliaSelect';
const items=[
  {
    "value": "draft",
    "label": "行間",
    "description": "本文のすぐ下",
    "icon": "a",
    "badge": ""
  },
  {
    "value": "review",
    "label": "欄外",
    "description": "左右の余白",
    "icon": "b",
    "badge": ""
  },
  {
    "value": "published",
    "label": "巻末",
    "description": "一覧で表示",
    "icon": "c",
    "badge": ""
  }
];
export default function Example(){
 const [value,setValue]=useState(items[0].value);
 return <MarginaliaSelect label="注釈の位置" name="choice" items={items} value={value} onValueChange={setValue}/>;
}
