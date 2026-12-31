'use client';
import React,{useState} from 'react';
import AuroraFieldMenu from './AuroraFieldMenu';
const items=[
  {
    "value": "recent",
    "label": "最終観測日",
    "description": "新しい記録から"
  },
  {
    "value": "name",
    "label": "天体名",
    "description": "星図の索引順"
  },
  {
    "value": "created",
    "label": "発見日",
    "description": "新しく見つけた順"
  },
  {
    "value": "priority",
    "label": "観測優先度",
    "description": "限られた時間で見たい星"
  }
];
export default function Example(){const [value,setValue]=useState('recent');return <AuroraFieldMenu label="天体観測の並び順" name="sort" items={items} value={value} onValueChange={setValue}/>;}
