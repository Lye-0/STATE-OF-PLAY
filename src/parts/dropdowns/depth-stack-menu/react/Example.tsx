'use client';
import React,{useState} from 'react';
import DepthStackMenu from './DepthStackMenu';
const items=[
  {
    "value": "recent",
    "label": "最終編集",
    "description": "作業を再開する"
  },
  {
    "value": "name",
    "label": "タイトル",
    "description": "名前で探す"
  },
  {
    "value": "created",
    "label": "新規作成",
    "description": "追加した順"
  },
  {
    "value": "priority",
    "label": "要確認",
    "description": "レビューを優先"
  }
];
export default function Example(){const [value,setValue]=useState('recent');return <DepthStackMenu label="デザイン稿の並び順" name="sort" items={items} value={value} onValueChange={setValue}/>;}
