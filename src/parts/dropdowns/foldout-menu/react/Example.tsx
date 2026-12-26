'use client';
import React,{useState} from 'react';
import FoldoutMenu from './FoldoutMenu';
const items=[
  {
    "value": "recent",
    "label": "最終訪問",
    "description": "直近の滞在先"
  },
  {
    "value": "name",
    "label": "地名",
    "description": "国と地域の名前"
  },
  {
    "value": "created",
    "label": "登録日",
    "description": "新しい旅程から"
  },
  {
    "value": "priority",
    "label": "次の候補",
    "description": "行きたい場所を優先"
  }
];
export default function Example(){const [value,setValue]=useState('recent');return <FoldoutMenu label="旅の記録の並び順" name="sort" items={items} value={value} onValueChange={setValue}/>;}
