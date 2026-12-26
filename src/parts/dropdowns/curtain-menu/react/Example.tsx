'use client';
import React,{useState} from 'react';
import CurtainMenu from './CurtainMenu';
const items=[
  {
    "value": "recent",
    "label": "最終公演",
    "description": "直近の舞台から"
  },
  {
    "value": "name",
    "label": "演目名",
    "description": "読みの順で並べる"
  },
  {
    "value": "created",
    "label": "初演日",
    "description": "新作から見る"
  },
  {
    "value": "priority",
    "label": "おすすめ",
    "description": "注目公演を先頭に"
  }
];
export default function Example(){const [value,setValue]=useState('recent');return <CurtainMenu label="舞台の記録の並び順" name="sort" items={items} value={value} onValueChange={setValue}/>;}
