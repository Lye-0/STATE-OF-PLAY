'use client';
import React,{useState} from 'react';
import ElasticMenu from './ElasticMenu';
const items=[
  {
    "value": "recent",
    "label": "前回の練習",
    "description": "最近取り組んだ種目"
  },
  {
    "value": "name",
    "label": "種目名",
    "description": "五十音順"
  },
  {
    "value": "created",
    "label": "登録順",
    "description": "新しい種目から"
  },
  {
    "value": "priority",
    "label": "重点種目",
    "description": "今週の目標から"
  }
];
export default function Example(){const [value,setValue]=useState('recent');return <ElasticMenu label="練習メニューの並び順" name="sort" items={items} value={value} onValueChange={setValue}/>;}
