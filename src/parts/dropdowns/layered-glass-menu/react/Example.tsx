'use client';
import React,{useState} from 'react';
import LayeredGlassMenu from './LayeredGlassMenu';
const items=[
  {
    "value": "recent",
    "label": "最終変更",
    "description": "編集中の要素から"
  },
  {
    "value": "name",
    "label": "名前",
    "description": "昇順で整列"
  },
  {
    "value": "created",
    "label": "作成順",
    "description": "新規レイヤーから"
  },
  {
    "value": "priority",
    "label": "固定を優先",
    "description": "保護された要素から"
  }
];
export default function Example(){const [value,setValue]=useState('recent');return <LayeredGlassMenu label="レイヤーの並び順" name="sort" items={items} value={value} onValueChange={setValue}/>;}
