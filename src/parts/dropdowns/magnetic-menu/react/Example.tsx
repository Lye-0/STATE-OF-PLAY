'use client';
import React,{useState} from 'react';
import MagneticMenu from './MagneticMenu';
const items=[
  {
    "value": "recent",
    "label": "更新順",
    "description": "最近進んだ仕事"
  },
  {
    "value": "name",
    "label": "件名",
    "description": "タイトルで整列"
  },
  {
    "value": "created",
    "label": "登録順",
    "description": "新規依頼から"
  },
  {
    "value": "priority",
    "label": "優先度",
    "description": "重要な仕事を先頭に"
  }
];
export default function Example(){const [value,setValue]=useState('recent');return <MagneticMenu label="タスクの並び順" name="sort" items={items} value={value} onValueChange={setValue}/>;}
