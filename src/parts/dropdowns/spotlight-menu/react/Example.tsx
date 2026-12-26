'use client';
import React,{useState} from 'react';
import SpotlightMenu from './SpotlightMenu';
const items=[
  {
    "value": "recent",
    "label": "最近の出演",
    "description": "直近の公演から"
  },
  {
    "value": "name",
    "label": "氏名",
    "description": "読みの順で探す"
  },
  {
    "value": "created",
    "label": "登録日",
    "description": "新しいメンバーから"
  },
  {
    "value": "priority",
    "label": "主役から",
    "description": "配役順に並べる"
  }
];
export default function Example(){const [value,setValue]=useState('recent');return <SpotlightMenu label="出演者の並び順" name="sort" items={items} value={value} onValueChange={setValue}/>;}
