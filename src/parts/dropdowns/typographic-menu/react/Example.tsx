'use client';
import React,{useState} from 'react';
import TypographicMenu from './TypographicMenu';
const items=[
  {
    "value": "recent",
    "label": "最近使用",
    "description": "編集を続ける"
  },
  {
    "value": "name",
    "label": "書体名",
    "description": "アルファベット順"
  },
  {
    "value": "created",
    "label": "追加日",
    "description": "新しい書体から"
  },
  {
    "value": "priority",
    "label": "お気に入り",
    "description": "選んだ書体を優先"
  }
];
export default function Example(){const [value,setValue]=useState('recent');return <TypographicMenu label="書体見本の並び順" name="sort" items={items} value={value} onValueChange={setValue}/>;}
